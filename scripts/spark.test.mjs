import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answer, parseQuestion } from '../src/lib/server/spark.js';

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
  const input = payload.messages.at(-1).content;
  assert.match(input, /modern/);
  assert.match(input, /Show me the room/);
  assert.doesNotMatch(input, /private/);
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
  }
});

test('contact details are not sent on to the provider', async () => {
  let sent = false;
  const reply = await answer(query('email me at person@example.org'), 'test', () => { sent = true; });
  assert.equal(sent, false);
  assert.equal(reply.action, 'contact');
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
