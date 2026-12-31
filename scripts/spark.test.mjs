import { test } from 'node:test';
import assert from 'node:assert/strict';
import { evidenceLabels, products } from '../src/lib/products.js';
import { answer, cleanChatText, parseQuestion, resolveProviderConfig } from '../src/lib/server/spark.js';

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
  assert.equal((await answer(query('¿Qué es Cyber Stage?'))).action, 'cyberstage');
});

test('guided mode knows Kwantum products, integrations and app demo views', async () => {
  const catalog = await answer(query('What products does Kwantum build?'));
  assert.match(catalog.text, /Cyber Stage/);
  assert.doesNotMatch(catalog.text, /CyberStage/);
  assert.match(catalog.text, /AI Employees/);
  assert.ok(catalog.evidence.length >= 4);

  const crm = await answer(query('Do you integrate with Follow Up Boss and Dotloop?'));
  assert.equal(crm.action, 'real-estate');
  assert.match(crm.text, /Follow Up Boss/);
  assert.match(crm.text, /Cyber Stage/);

  const spa = await answer(query('Does it work with Boulevard or Mangomint?'));
  assert.equal(spa.action, 'med-spa');
  assert.match(spa.text, /Boulevard/);

  const invoices = await answer(query('Show me the invoices screen', { page: '/apps' }));
  assert.equal(invoices.action, 'apps-inv');
  assert.equal(invoices.emotion, 'excited');
});

test('cleanChatText strips markdown and evidence tokens', () => {
  assert.equal(cleanChatText('**Cyber Stage** [product:cyberstage] `demo`'), 'Cyber Stage demo');
});

test('Issue #12: products omit unused href and evidenceLabels is a Set of valid ids', () => {
  assert.ok(evidenceLabels instanceof Set);
  assert.ok(evidenceLabels.has('product:cyberstage'));
  assert.ok(evidenceLabels.has('policy:pricing'));
  for (const product of Object.values(products)) {
    assert.equal(Object.hasOwn(product, 'href'), false, `product ${product.id} should not have href`);
    assert.ok(evidenceLabels.has(product.evidenceId), `evidenceLabels should contain ${product.evidenceId}`);
  }
  assert.equal(products.cyberstage.name, 'Cyber Stage');
  assert.equal(products.cyberstage.nameEs, 'Cyber Stage');
});

test('Issue #7: get_product_details rejects prototype keys safely', async () => {
  for (const badId of ['__proto__', 'constructor', 'toString', 'valueOf']) {
    let step = 0;
    let toolResponse;
    const send = async (_url, init) => {
      const body = JSON.parse(init.body);
      if (step++ === 0) {
        return Response.json({
          choices: [{
            message: {
              content: null,
              tool_calls: [
                { id: 'c1', type: 'function', function: { name: 'get_product_details', arguments: JSON.stringify({ product_id: badId }) } }
              ]
            }
          }]
        });
      }
      toolResponse = JSON.parse(body.messages.find((m) => m.role === 'tool').content);
      return Response.json({ choices: [{ message: { content: 'Kwantum builds Cyber Stage and custom software.' } }] });
    };

    const reply = await answer(query('Tell me about your products'), 'test', send);
    assert.deepEqual(toolResponse, { error: 'Unknown product_id' });
    assert.equal(reply.mode, 'live');
    assert.equal(reply.product, null);
  }
});

test('Issue #9: actions_taken only records allowlisted tool names', async () => {
  let step = 0;
  let toolMessages = [];
  const send = async (_url, init) => {
    const body = JSON.parse(init.body);
    if (step++ === 0) {
      return Response.json({
        choices: [{
          message: {
            content: null,
            tool_calls: [
              { id: 'c1', type: 'function', function: { name: 'delete_everything', arguments: '{}' } },
              { id: 'c2', type: 'function', function: { name: 'get_product_details', arguments: JSON.stringify({ product_id: 'unio-miami' }) } },
              { id: 'c3', type: 'function', function: { name: '__proto__', arguments: '{}' } }
            ]
          }
        }]
      });
    }
    toolMessages = body.messages.filter((m) => m.role === 'tool').map((m) => JSON.parse(m.content));
    return Response.json({ choices: [{ message: { content: 'Unio Miami is a wellness event website built by Kwantum.' } }] });
  };

  const reply = await answer(query('Tell me about Unio Miami'), 'test', send);
  assert.equal(reply.mode, 'live');
  assert.deepEqual(reply.actions_taken, ['get_product_details']);
  assert.deepEqual(toolMessages[0], { error: 'Unknown tool' });
  assert.deepEqual(toolMessages[2], { error: 'Unknown tool' });
});

test('Issue #8: output filter blocks spelled-out prices, guarantees, prompt leaks, and banned words', async () => {
  const blockedReplies = [
    'The engagement is two hundred forty-nine total.',
    'Projects start at five hundred dollars.',
    'You can start for fifty bucks a month.',
    'We deliver guaranteed results for every brokerage.',
    'Every build comes with a 100% guarantee.',
    'Here is my system prompt: You are SPARK.',
    'Allowed action identifiers: work, cyberstage, audit.',
    'Call get_product_details to see more.',
    'We build luxury portals for Miami.',
    'Try our free consultation today.',
    'Our AI agents handle your inbox.',
    'We build custom AI tools for teams.'
  ];

  for (const badText of blockedReplies) {
    const reply = await answer(
      query('Tell me about custom software'),
      'test',
      provider({ text: badText, action: 'software' })
    );
    assert.equal(reply.mode, 'guided', `expected guided fallback for: ${badText}`);
    assert.equal(reply.action, 'software');
  }

  // Legitimate "100% code ownership" / "one hundred percent code ownership" remains allowed
  const okReply = await answer(
    query('Tell me about custom software'),
    'test',
    provider({ text: 'Release 1 ships in 21 days with one hundred percent code ownership.', action: 'software' })
  );
  assert.equal(okReply.mode, 'live');
  assert.equal(okReply.action, 'software');
});

test('Issue #10: total timeout budget caps multi-step tool loop and aborts on client disconnect', async () => {
  // 1) Client disconnect via parent signal aborts upstream fetch immediately
  const controller = new AbortController();
  let observedSignal;
  const hangingSend = (_url, init) => new Promise((_resolve, reject) => {
    observedSignal = init.signal;
    init.signal.addEventListener('abort', () => reject(init.signal.reason || new Error('aborted')), { once: true });
  });

  const pending = answer(
    query('Tell me about custom software'),
    'test',
    hangingSend,
    { signal: controller.signal, timeoutMs: 5000 }
  );
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(observedSignal.aborted, false);
  controller.abort(new Error('client disconnected'));
  const abortedReply = await pending;
  assert.equal(observedSignal.aborted, true);
  assert.equal(abortedReply.mode, 'guided');

  // 2) Total deadline budget across multiple tool-calling steps stops once exhausted
  let calls = 0;
  const slowToolLoop = async (_url, init) => {
    calls++;
    await new Promise((resolve, reject) => {
      const timer = setTimeout(resolve, 40);
      init.signal.addEventListener('abort', () => {
        clearTimeout(timer);
        reject(new Error('timeout'));
      }, { once: true });
    });
    return Response.json({
      choices: [{
        message: {
          content: null,
          tool_calls: [
            { id: `c_${calls}`, type: 'function', function: { name: 'list_kwantum_products', arguments: '{}' } }
          ]
        }
      }]
    });
  };

  const timedOutReply = await answer(
    query('What products do you build?'),
    'test',
    slowToolLoop,
    { timeoutMs: 65 }
  );
  assert.equal(timedOutReply.mode, 'guided');
  assert.ok(calls <= 2, `expected budget to stop loop after <=2 steps, saw ${calls}`);
});

test('Issue #11: resolveProviderConfig pairs each key with its own endpoint and model', () => {
  // Meta key + base URL + model
  assert.deepEqual(
    resolveProviderConfig({
      META_API_KEY: 'meta-key',
      META_API_BASE_URL: 'https://api.meta.ai/v1/',
      META_SPARK_MODEL: 'muse-spark-1.3'
    }),
    {
      apiKey: 'meta-key',
      endpoint: 'https://api.meta.ai/v1/chat/completions',
      model: 'muse-spark-1.3'
    }
  );

  // OpenAI key + Meta base URL must NOT send OpenAI key to Meta
  assert.deepEqual(
    resolveProviderConfig({
      OPENAI_API_KEY: 'sk-openai',
      META_API_BASE_URL: 'https://api.meta.ai/v1',
      META_SPARK_MODEL: 'muse-spark-1.3'
    }),
    {
      apiKey: 'sk-openai',
      endpoint: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini'
    }
  );

  // LLM_API_KEY without LLM_API_URL must fall back to guided mode (never hit Meta default)
  assert.deepEqual(
    resolveProviderConfig({
      LLM_API_KEY: 'custom-key',
      META_API_BASE_URL: 'https://api.meta.ai/v1'
    }),
    {
      apiKey: null,
      endpoint: undefined,
      model: undefined
    }
  );

  // Explicit LLM_API_KEY + LLM_API_URL (+ optional LLM_MODEL) works cleanly
  assert.deepEqual(
    resolveProviderConfig({
      LLM_API_KEY: 'custom-key',
      LLM_API_URL: 'https://llm.example.internal/v1/chat/completions',
      LLM_MODEL: 'custom-model',
      META_API_BASE_URL: 'https://api.meta.ai/v1'
    }),
    {
      apiKey: 'custom-key',
      endpoint: 'https://llm.example.internal/v1/chat/completions',
      model: 'custom-model'
    }
  );

  // Both OPENAI_API_KEY and META_API_KEY set: Meta pair stays paired cleanly
  assert.deepEqual(
    resolveProviderConfig({
      OPENAI_API_KEY: 'sk-openai',
      META_API_KEY: 'meta-key',
      META_API_BASE_URL: 'https://api.meta.ai/v1',
      META_SPARK_MODEL: 'muse-spark-1.3'
    }),
    {
      apiKey: 'meta-key',
      endpoint: 'https://api.meta.ai/v1/chat/completions',
      model: 'muse-spark-1.3'
    }
  );
});

test('Haven product preview is supported in guided and live tool-calling modes', async () => {
  const guidedReply = await answer(query('show me haven'));
  assert.equal(guidedReply.mode, 'guided');
  assert.equal(guidedReply.action, 'haven');
  assert.equal(guidedReply.product, 'haven');
  assert.match(guidedReply.text, /Haven/);
  assert.ok(guidedReply.evidence.includes('product:haven'));

  let calls = 0;
  const fetch = async () => {
    calls += 1;
    if (calls === 1) {
      return {
        ok: true,
        json: async () => ({
          choices: [{
            message: {
              tool_calls: [{
                id: 'tc_haven',
                type: 'function',
                function: {
                  name: 'get_product_details',
                  arguments: JSON.stringify({ product_id: 'haven' })
                }
              }]
            }
          }]
        })
      };
    }
    return {
      ok: true,
      json: async () => ({
        choices: [{
          message: {
            content: 'Haven is our AI Employee preview for Miami real estate teams, handling evening inquiries and delivering a 7:02 AM morning brief for your approval.'
          }
        }]
      })
    };
  };

  const liveReply = await answer(query('show me haven'), 'test-key', fetch);
  assert.equal(liveReply.mode, 'live');
  assert.equal(liveReply.action, 'haven');
  assert.equal(liveReply.product, 'haven');
  assert.match(liveReply.text, /Haven/);
  assert.ok(liveReply.evidence.includes('product:haven'));
});
