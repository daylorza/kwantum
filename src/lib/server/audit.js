const local = url => ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);

export class AuditEmailError extends Error {}

function schedulingUrl(env) {
  if (!URL.canParse(env.AUDIT_SCHEDULING_URL)) return null;
  const url = new URL(env.AUDIT_SCHEDULING_URL);
  if (url.origin !== 'https://calendly.com' || url.username || url.password ||
      !/^\/[\w-]+\/[\w-]+\/?$/.test(url.pathname) || /\/30min\/?$/.test(url.pathname)) return null;
  return url.href;
}

export function checkoutMode(env) {
  if (!/^price_[a-zA-Z0-9]+$/.test(env.STRIPE_AUDIT_PRICE_ID?.trim()) || !URL.canParse(env.DOMAIN)) return null;
  const url = new URL(env.DOMAIN);
  if (url.protocol !== 'https:' && !(local(url) && url.protocol === 'http:')) return null;
  const production = (env.prod ?? env.STRIPE_LIVE_ENABLED) === 'true';
  if (!production) return /^[rs]k_test_/.test(env.STRIPE_SECRET_KEY) ? 'test' : null;
  if (/^[rs]k_live_/.test(env.STRIPE_SECRET_KEY) &&
      !local(url) && env.STRIPE_WEBHOOK_SECRET && env.RESEND_API_KEY &&
      env.CONTACT_FROM_EMAIL && !/@resend\.dev\b/i.test(env.CONTACT_FROM_EMAIL) &&
      (!env.AUDIT_SCHEDULING_URL || schedulingUrl(env))) return 'live';
  return null;
}

function matchesTotal(session, env) {
  return session.amount_total === 24900 && session.currency === 'usd' &&
    session.livemode === /^[rs]k_live_/.test(env.STRIPE_SECRET_KEY);
}

export async function auditCheckout(stripe, env, origin) {
  const domain = new URL(env.DOMAIN);
  // Local Vite previews may run on a different port. Never trust a public Host header.
  const base = local(domain) && local(new URL(origin)) ? origin : domain.origin;
  const session = await stripe.checkout.sessions.create({
    ui_mode: 'hosted_page',
    mode: 'payment',
    billing_address_collection: 'auto',
    phone_number_collection: { enabled: false },
    automatic_tax: { enabled: false },
    allow_promotion_codes: false,
    submit_type: 'auto',
    integration_identifier: 'hosted_web_0001',
    origin_context: 'web',
    metadata: { service: 'ai-audit' },
    success_url: `${base}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/audit?checkout=cancelled`,
    line_items: [{ price: env.STRIPE_AUDIT_PRICE_ID.trim(), quantity: 1 }]
  });
  if (!session.url || !matchesTotal(session, env)) throw new Error('Unexpected audit checkout');
  return session.url;
}

async function getAudit(stripe, env, id) {
  if (!/^cs_(test|live)_[a-zA-Z0-9]+$/.test(id) || id.length > 255) return null;
  const session = await stripe.checkout.sessions.retrieve(id, { expand: ['line_items'] });
  const items = session.line_items;
  if (session.id !== id || session.metadata?.service !== 'ai-audit' ||
      session.mode !== 'payment' || session.status !== 'complete' || !matchesTotal(session, env) ||
      items?.data.length !== 1 || items.has_more || items.data[0].quantity !== 1 ||
      items.data[0].price?.id !== env.STRIPE_AUDIT_PRICE_ID?.trim()) return null;
  return session;
}

export async function auditReceipt(stripe, env, id) {
  const session = await getAudit(stripe, env, id);
  if (!session) return { state: 'unknown' };
  if (session.payment_status !== 'paid') {
    return { state: session.metadata.audit_payment_failed ? 'failed' : 'pending' };
  }
  return { state: 'paid', sandbox: !session.livemode, schedulingUrl: schedulingUrl(env) };
}

function purchaseAlert(session, email, link) {
  const amount = `$${(session.amount_total / 100).toFixed(2)} ${session.currency.toUpperCase()}`;
  const payment = session.payment_intent;
  const name = session.customer_details?.name?.replace(/\s+/g, ' ').trim();
  return {
    to: 'hello@kwantumtech.com',
    reply_to: session.livemode ? email : undefined,
    subject: `AI Audit purchased | ${amount}`,
    text: [
      'Founding AI Audit | 45 minutes',
      `Customer: ${name || 'Not provided'}`,
      `Email: ${email || 'Not provided'}`,
      `Amount: ${amount}`,
      `Payment status: ${session.payment_status}`,
      `Checkout Session: ${session.id}`,
      `Payment Intent: ${typeof payment === 'string' ? payment : payment?.id || 'Not provided'}`,
      '',
      link ? 'The buyer can book through Calendly.' : 'Follow up with the buyer to arrange the audit.'
    ].join('\n')
  };
}

function invitation(session, email, link) {
  return {
    to: email,
    subject: 'Choose a time for your Kwantum AI Audit',
    text: [
      session.livemode ? 'We received your $249 payment.' : 'Sandbox checkout. No payment was taken.',
      `Choose your 45-minute session with an engineer: ${link}`,
      'Your time is reserved once you finish booking on Calendly.',
      'Think of one recent inquiry and the steps your team took to handle it. No client records or account access needed.',
      "You'll get a one-page Efficiency Scorecard. If we can't identify five hours a week to save, we'll refund the full $249.",
      'Kwantum Tech | Miami'
    ].join('\n\n')
  };
}

async function sendEmail(session, env, send, key, message) {
  const recipient = session.livemode ? message.to : env.STRIPE_TEST_EMAIL;
  if (!recipient || !env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL) {
    throw new AuditEmailError(`Resend ${key}: missing recipient or configuration`);
  }

  const response = await send('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `${key}/${session.id}`
    },
    signal: AbortSignal.timeout(5000),
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [recipient],
      reply_to: message.reply_to,
      subject: `${session.livemode ? '' : '[Test] '}${message.subject}`,
      text: message.text
    })
  }).catch(() => { throw new AuditEmailError(`Resend ${key}: request failed`); });
  if (!response.ok) throw new AuditEmailError(`Resend ${key}: HTTP ${response.status}`);
  const { id } = await response.json();
  if (!id) throw new AuditEmailError(`Resend ${key}: missing delivery confirmation`);
  return id;
}

export async function processWebhook(stripe, env, body, signature, send = fetch) {
  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return 400;
  }
  const failed = event.type === 'checkout.session.async_payment_failed';
  if (!failed && event.type !== 'checkout.session.completed' &&
      event.type !== 'checkout.session.async_payment_succeeded') return 200;
  const checkout = event.data.object;
  if (checkout.metadata?.service !== 'ai-audit') return 200;
  const session = await getAudit(stripe, env, checkout.id);
  if (!session) return 422;
  const sessions = stripe.checkout.sessions;
  if (failed) {
    if (session.payment_status !== 'paid') {
      await sessions.update(session.id, { metadata: { audit_payment_failed: 'true' } });
    }
    return 200;
  }
  if (session.payment_status !== 'paid') return event.type === 'checkout.session.completed' ? 200 : 503;
  if (!session.livemode && !env.STRIPE_TEST_EMAIL) return 200;

  // Resend deduplicates concurrent deliveries; Stripe keeps the marker across cold starts.
  const email = session.customer_details?.email || session.customer_email;
  const link = schedulingUrl(env);
  if (!session.metadata.audit_studio_email_id) {
    const id = await sendEmail(session, env, send, 'audit-purchase', purchaseAlert(session, email, link));
    await sessions.update(session.id, { metadata: { audit_studio_email_id: id } });
  }
  if (link && !session.metadata.audit_email_id) {
    const id = await sendEmail(session, env, send, 'audit-scheduling', invitation(session, email, link));
    await sessions.update(session.id, { metadata: { audit_email_id: id } });
  }
  return 200;
}
