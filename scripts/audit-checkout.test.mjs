import assert from 'node:assert/strict';
import { test } from 'node:test';
import Stripe from 'stripe';
import { auditCheckout, auditReceipt, checkoutMode, processWebhook } from '../src/lib/server/audit.js';

const env = {
  DOMAIN: 'http://localhost:3000',
  STRIPE_SECRET_KEY: 'rk_test_fixture',
  STRIPE_AUDIT_PRICE_ID: 'price_audit',
  STRIPE_WEBHOOK_SECRET: 'whsec_fixture',
  AUDIT_SCHEDULING_URL: 'https://calendly.com/example/paid-audit',
  STRIPE_TEST_EMAIL: 'tester@example.org',
  CONTACT_FROM_EMAIL: 'studio@example.org',
  CONTACT_TO_EMAILS: 'team@example.org',
  RESEND_API_KEY: 'fixture'
};

function fixture(overrides = {}) {
  const session = {
    id: 'cs_test_audit1', metadata: { service: 'ai-audit' }, livemode: false,
    mode: 'payment', status: 'complete', payment_status: 'paid',
    currency: 'usd', amount_total: 24900, customer_details: { email: 'buyer@example.org' },
    line_items: { data: [{ price: { id: 'price_audit' }, quantity: 1 }], has_more: false },
    ...overrides
  };
  const { webhooks } = new Stripe(env.STRIPE_SECRET_KEY);
  const sessions = {
    retrieve: async () => structuredClone(session),
    update: async (id, { metadata }) => {
      assert.equal(id, session.id);
      Object.assign(session.metadata, metadata);
    }
  };
  const stripe = { webhooks, checkout: { sessions } };
  const messages = [];
  async function deliver(url, options) {
    assert.equal(url, 'https://api.resend.com/emails');
    messages.push({ key: options.headers['Idempotency-Key'], ...JSON.parse(options.body) });
    return Response.json({ id: 'email1' });
  }
  function notify(type = 'completed', send = deliver, config = env) {
    const payload = JSON.stringify({ type: `checkout.session.${type}`, data: { object: session } });
    const signature = webhooks.generateTestHeaderString({ payload, secret: env.STRIPE_WEBHOOK_SECRET });
    return processWebhook(stripe, config, payload, signature, send);
  }
  return { session, stripe, sessions, messages, notify };
}

test('prod controls new purchases without changing the status of existing receipts', async () => {
  const live = { ...env, DOMAIN: 'https://example.org', STRIPE_SECRET_KEY: 'rk_live_fixture' };
  assert.equal(checkoutMode({ ...live, prod: 'true' }), 'live');
  assert.equal(checkoutMode({ ...live, prod: 'false', STRIPE_LIVE_ENABLED: 'true' }), null);
  assert.equal(checkoutMode({ ...live, prod: 'true', CONTACT_FROM_EMAIL: 'Studio <onboarding@resend.dev>' }), null);
  assert.equal(checkoutMode({ ...env, prod: 'false' }), 'test');
  assert.equal(checkoutMode({ ...env, prod: 'true' }), null);
  const { stripe, session } = fixture();
  const receipt = await auditReceipt(stripe, { ...env, prod: 'true' }, session.id);
  assert.equal(receipt.sandbox, true);
});

test('live checkout requires explicit activation and fulfillment, with optional self-scheduling', () => {
  const live = { ...env, DOMAIN: 'https://example.org', STRIPE_SECRET_KEY: 'rk_live_fixture', STRIPE_LIVE_ENABLED: 'true' };
  assert.equal(checkoutMode(live), 'live');
  for (const key of ['STRIPE_LIVE_ENABLED', 'STRIPE_WEBHOOK_SECRET', 'RESEND_API_KEY', 'CONTACT_FROM_EMAIL', 'STRIPE_AUDIT_PRICE_ID']) {
    assert.equal(checkoutMode({ ...live, [key]: '' }), null);
  }
  assert.equal(checkoutMode({ ...live, AUDIT_SCHEDULING_URL: '', CONTACT_TO_EMAILS: '' }), 'live');
  assert.equal(checkoutMode({ ...live, AUDIT_SCHEDULING_URL: 'https://calendly.com/kwantumconsulting/30min' }), null);
  assert.equal(checkoutMode({ ...env, STRIPE_WEBHOOK_SECRET: '' }), 'test');
});

test('checkout uses one server-priced audit and returns locally to the actual dev port', async () => {
  const { stripe, sessions } = fixture();
  let params;
  sessions.create = async input => {
    params = input;
    return { url: 'https://checkout.stripe.com/test', amount_total: 24900, currency: 'usd', livemode: false };
  };
  assert.equal(await auditCheckout(stripe, env, 'http://localhost:5173'), 'https://checkout.stripe.com/test');
  assert.equal(params.success_url, 'http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(params.cancel_url, 'http://localhost:5173/audit?checkout=cancelled');
  assert.deepEqual(params.line_items, [{ price: 'price_audit', quantity: 1 }]);
  assert.equal(params.mode, 'payment');
  assert.equal(params.ui_mode, 'hosted_page');
  assert.equal(params.metadata.service, 'ai-audit');
  sessions.create = async () => ({ url: 'https://checkout.stripe.com/test', amount_total: 100, currency: 'usd', livemode: false });
  await assert.rejects(auditCheckout(stripe, env, 'https://example.org'));
});

test('only verified paid audits unlock scheduling, never customer data', async () => {
  const { stripe, session } = fixture();
  assert.deepEqual(await auditReceipt(stripe, env, session.id), {
    state: 'paid', sandbox: true, schedulingUrl: env.AUDIT_SCHEDULING_URL
  });
  for (const change of [
    { amount_total: 249 }, { currency: 'eur' }, { mode: 'subscription' }, { livemode: true },
    { metadata: {} }, { status: 'open' }, { line_items: { data: [{ price: { id: 'price_other' }, quantity: 1 }] } }
  ]) {
    const scenario = fixture(change);
    assert.deepEqual(await auditReceipt(scenario.stripe, env, session.id), { state: 'unknown' });
    await scenario.notify();
    assert.equal(scenario.messages.length, 0);
  }
});

test('invalid signature is rejected before processing', async () => {
  const { stripe } = fixture();
  assert.equal(await processWebhook(stripe, env, '{}', 'invalid'), 400);
});

test('delayed payment waits for settlement and coalesces repeated deliveries by Session', async () => {
  const { session, notify, messages, stripe } = fixture({ payment_status: 'unpaid' });
  assert.deepEqual(await auditReceipt(stripe, env, session.id), { state: 'pending' });
  await notify();
  assert.equal(messages.length, 0);
  await notify('async_payment_failed');
  assert.deepEqual(await auditReceipt(stripe, env, session.id), { state: 'failed' });
  assert.equal(messages.length, 0);
  session.payment_status = 'paid';
  assert.equal(await notify('async_payment_succeeded'), 200);
  await notify();
  assert.equal(messages.length, 2);
  for (const message of messages) {
    assert.deepEqual(message.to, [env.STRIPE_TEST_EMAIL]);
    assert.ok(!message.bcc && !message.reply_to);
  }
  assert.ok(messages.some(message => message.text.includes(env.AUDIT_SCHEDULING_URL)));
  assert.equal(session.metadata.audit_email_id, 'email1');
});

test('a paid audit without Calendly notifies only the studio with Stripe purchase details', async () => {
  const { notify, messages } = fixture({
    livemode: true, id: 'cs_live_audit1', payment_intent: 'pi_test123',
    customer_details: { name: 'Jamie Smith', email: 'buyer@example.org', address: { line1: 'Private address' } }
  });
  const config = { ...env, STRIPE_SECRET_KEY: 'rk_live_fixture', AUDIT_SCHEDULING_URL: '' };
  await notify('completed', undefined, config);
  await notify('async_payment_succeeded', undefined, config);
  assert.equal(messages.length, 1);
  const [alert] = messages;
  assert.deepEqual(alert.to, ['hello@kwantumtech.com']);
  assert.equal(alert.reply_to, 'buyer@example.org');
  assert.ok(!alert.bcc);
  for (const detail of ['AI Audit', 'Jamie Smith', 'buyer@example.org', '$249.00 USD', 'paid', 'cs_live_audit1', 'pi_test123']) {
    assert.ok(alert.text.includes(detail), detail);
  }
  assert.doesNotMatch(alert.text, /Private address/);
});

test('live purchase alert and buyer invitation use independent retry keys and recipients', async () => {
  const { notify, messages, sessions } = fixture({ livemode: true, id: 'cs_live_audit1' });
  const live = { ...env, DOMAIN: 'https://example.org', STRIPE_SECRET_KEY: 'rk_live_fixture' };
  const update = sessions.update;
  sessions.update = async () => { throw new Error('temporary Stripe outage'); };
  await assert.rejects(notify('completed', undefined, live));
  sessions.update = update;
  await notify('completed', undefined, live);
  assert.deepEqual(messages[0].to, ['hello@kwantumtech.com']);
  assert.ok(messages[0].key.includes('cs_live_audit1'));
  assert.equal(messages[0].key, messages[1].key);
  assert.notEqual(messages[1].key, messages[2].key);
  assert.deepEqual(messages[2].to, ['buyer@example.org']);
  assert.ok(!messages[2].bcc);
  assert.doesNotMatch(messages[2].text, /cs_live_audit1|hello@kwantumtech/);
});

test('a failed invitation retries without resending the accepted studio alert', async () => {
  const { notify, messages } = fixture();
  let attempts = 0;
  await assert.rejects(notify('completed', async () => {
    if (++attempts === 1) return Response.json({ id: 'studio1' });
    return new Response(null, { status: 503 });
  }));
  await notify();
  assert.equal(messages.length, 1);
  assert.ok(messages[0].text.includes(env.AUDIT_SCHEDULING_URL));
});

test('Resend denial reports the delivery step and HTTP status without the raw response', async () => {
  const { notify, session } = fixture();
  const denied = async () => Response.json({ message: 'Private buyer@example.org' }, { status: 403 });
  await assert.rejects(notify('completed', denied), { message: 'Resend audit-purchase: HTTP 403' });
  assert.equal(session.metadata.audit_studio_email_id, undefined);
});

test('failed mail is retryable; sandbox never defaults to real recipients', async () => {
  const { notify, messages, session } = fixture();
  await assert.rejects(notify('completed', async () => new Response(null, { status: 503 })));
  assert.equal(session.metadata.audit_email_id, undefined);
  await notify('completed', undefined, { ...env, STRIPE_TEST_EMAIL: '' });
  assert.equal(messages.length, 0);
  await notify();
  assert.equal(messages.length, 2);
});
