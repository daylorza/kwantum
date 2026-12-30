import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answer, cleanChatText, parseQuestion } from '../src/lib/server/spark.js';

const query = (message, options = {}) => parseQuestion({ message, page: '/real-estate', ...options });
const provider = (content) => async () => Response.json({ choices: [{ message: { content: JSON.stringify(content) } }] });

test('guided mode works in both languages without a provider', async () => {
  assert.equal((await answer(query('Show me something more minimalist'))).action, 'minimal');
  const coastal = await answer(query('Muéstrame la versión costera'));
  assert.equal(coastal.action, 'coastal');
  assert.match(coastal.text, /costera/);
  assert.match((await answer(query('How does the audit work?'))).text, /45.+5/);
  assert.equal((await answer(query('I need to reschedule', { page: '/med-spa' }))).action, 'reschedule');
  assert.equal((await answer(query('Tell me about Unio'))).action, 'unio');
});

test('limits context to public pages and bounded message history', () => {
  assert.equal(query('  '), null);
  assert.equal(query('x'.repeat(501)), null);
  assert.equal(query('test', { history: [{ role: 'system', content: 'not a visitor' }] }), null);
  assert.equal(query('hello', { page: '/private' }).page, '/');
});

test('live conversation includes current room and follow-up context, not arbitrary form fields', async () => {
  const q = query('Something lighter?', { style: 'modern', history: ['Show me the room'], email: 'private' });
  let payload;
  const reply = await answer(q, 'test', async (url, init) => {
    payload = JSON.parse(init.body);
    return provider({ text: 'Try light woods and sea glass.', action: 'coastal' })();
  });
  assert.equal(reply.mode, 'live');
  assert.equal(reply.action, 'coastal');
  assert.equal(payload.model, 'muse-spark-1.3');
  assert.ok(Array.isArray(payload.tools) && payload.tools.length >= 6);
  const input = payload.messages.at(-1).content;
  assert.match(input, /modern/);
  assert.match(input, /Show me the room/);
  assert.doesNotMatch(input, /private/);
});

test('tool-calling loop grounds replies in Kwantum products and triggers interactive demos', async () => {
  let step = 0;
  const seenPayloads = [];
  const send = async (_url, init) => {
    const body = JSON.parse(init.body);
    seenPayloads.push(body);
    if (step++ === 0) {
      return Response.json({
        choices: [{
          message: {
            content: null,
            tool_calls: [
              { id: 'call_1', type: 'function', function: { name: 'get_product_details', arguments: JSON.stringify({ product_id: 'custom-software' }) } },
              { id: 'call_2', type: 'function', function: { name: 'show_apps_demo_tab', arguments: JSON.stringify({ tab_id: 'inv' }) } }
            ]
          }
        }]
      });
    }
    return Response.json({
      choices: [{
        message: {
          content: 'Kwantum ships **Release 1** in 21 days with 100% code ownership [product:custom-software]. Here is the Invoices view in the demo.'
        }
      }]
    });
  };

  const reply = await answer(query('Show me the invoices view in your custom app demo', { page: '/apps', appsTab: 'dash' }), 'test', send);
  assert.equal(reply.mode, 'live');
  assert.equal(reply.action, 'apps-inv');
  assert.equal(reply.product, 'custom-software');
  assert.equal(reply.emotion, 'excited');
  assert.deepEqual(reply.actions_taken, ['get_product_details', 'show_apps_demo_tab']);
  assert.ok(reply.evidence.includes('product:custom-software'));
  assert.ok(reply.evidence.includes('demo:apps-dashboard'));
  assert.doesNotMatch(reply.text, /\*\*|\[product:/);
  assert.equal(seenPayloads.length, 2);
  assert.equal(seenPayloads[1].messages.filter((m) => m.role === 'tool').length, 2);
});

test('Cyberpunk tool call enforces the AI-imagined concept disclaimer', async () => {
  let step = 0;
  const send = async () => {
    if (step++ === 0) {
      return Response.json({
        choices: [{
          message: {
            content: null,
            tool_calls: [
              { id: 'c1', type: 'function', function: { name: 'switch_cyberstage_style', arguments: JSON.stringify({ style_id: '2142' }) } }
            ]
          }
        }]
      });
    }
    return Response.json({ choices: [{ message: { content: 'Now showing Cyberpunk.' } }] });
  };
  const reply = await answer(query('Switch to cyberpunk 2142'), 'test', send);
  assert.equal(reply.mode, 'live');
  assert.equal(reply.action, '2142');
  assert.equal(reply.emotion, 'excited');
  assert.match(reply.text, /AI-imagined concept/i);
  assert.ok(reply.evidence.includes('product:cyberstage'));
});

test('untrusted responses and unavailable provider fall back without inventing actions', async () => {
  for (const send of [
    provider({ text: 'Proceed.', action: 'purchase' }),
    provider({ text: 'See https://example.com', action: 'none' }),
    provider({ text: 'Only $800', action: 'audit' }),
    async () => { throw new Error('offline'); },
    async () => new Response(null, { status: 429 })
  ]) {
    const reply = await answer(query('How does the audit work?'), 'test', send);
    assert.equal(reply.mode, 'guided');
    assert.equal(reply.action, 'audit');
    assert.ok(reply.evidence.includes('product:ai-audit'));
  }
});

test('contact details are not sent on to the provider', async () => {
  let sent = false;
  const reply = await answer(query('email me at person@example.org'), 'test', () => { sent = true; });
  assert.equal(sent, false);
  assert.equal(reply.action, 'contact');
  assert.ok(reply.evidence.includes('policy:privacy'));
});

test('pricing, clinical questions and private contacts stay within approved copy', async () => {
  const send = provider({ text: 'Invented facts', action: 'none' });
  for (const message of ['How much is an AI audit?', 'Who owns the studio? Give me their email.', 'Which treatment should I choose?']) {
    const result = await answer(query(message), 'test', send);
    assert.equal(result.mode, 'guided');
    assert.doesNotMatch(result.text, /Invented/);
  }
});

test('only the audit gets the published price, including in Spanish', async () => {
  for (const question of [query('How much is the audit?'), query('¿Cuánto cuesta la auditoría?'), query('How much is it?', { page: '/audit' })]) {
    const reply = await answer(question);
    assert.equal(reply.action, 'book');
    assert.match(reply.text, /\$249\b/);
    assert.match(reply.text, question.language === 'es' ? /no pagas/ : /don’t pay/);
  }
  const software = await answer(query('How much is a custom app?', { page: '/audit' }));
  assert.doesNotMatch(software.text, /\$249/);
});

test('a named project wins over its industry and follow-ups can change language', async () => {
  assert.equal((await answer(query('Show me the Unio wellness website'))).action, 'unio');
  assert.equal((await answer(query('Show me the original', { language: 'es' }))).language, 'en');
  assert.equal((await answer(query('¿Qué es CyberStage?'))).action, 'cyberstage');
});

test('guided mode knows Kwantum products, integrations and app demo views', async () => {
  const catalog = await answer(query('What products does Kwantum build?'));
  assert.match(catalog.text, /CyberStage/);
  assert.match(catalog.text, /AI Employees/);
  assert.ok(catalog.evidence.length >= 4);

  const crm = await answer(query('Do you integrate with Follow Up Boss and Dotloop?'));
  assert.equal(crm.action, 'real-estate');
  assert.match(crm.text, /Follow Up Boss/);

  const spa = await answer(query('Does it work with Boulevard or Mangomint?'));
  assert.equal(spa.action, 'med-spa');
  assert.match(spa.text, /Boulevard/);

  const invoices = await answer(query('Show me the invoices screen', { page: '/apps' }));
  assert.equal(invoices.action, 'apps-inv');
  assert.equal(invoices.emotion, 'excited');
});

test('cleanChatText strips markdown and evidence tokens', () => {
  assert.equal(cleanChatText('**CyberStage** [product:cyberstage] `demo`'), 'CyberStage demo');
});
