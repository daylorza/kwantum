import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { answer, parseQuestion } from '$lib/server/spark.js';

// Per warm function instance; an edge quota is still needed for a global cap.
const buckets = new Map();
const headers = { 'cache-control': 'no-store' };
const byteLimit = 16384;

export async function POST({ request, url, getClientAddress }) {
  if (request.headers.get('origin') !== url.origin) return new Response(null, { status: 403 });
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return new Response(null, { status: 415 });
  }
  if (Number(request.headers.get('content-length')) > byteLimit) {
    return new Response(null, { status: 413 });
  }
  const now = Date.now();
  for (const [ip, bucket] of buckets) if (bucket.expires <= now) buckets.delete(ip);
  const address = getClientAddress();
  const bucket = buckets.get(address) ?? { count: 0, expires: now + 60000 };
  if (++bucket.count > 12 || (buckets.size >= 2000 && !buckets.has(address))) {
    return new Response(null, { status: 429, headers: { ...headers, 'retry-after': '60' } });
  }
  buckets.set(address, bucket);

  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const decoder = new TextDecoder();
  let size = 0;
  let raw = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    // Cancelling the incoming Node stream also destroys the response socket.
    if (size > byteLimit) return new Response(null, { status: 413 });
    raw += decoder.decode(value, { stream: true });
  }
  let question;
  try {
    question = parseQuestion(JSON.parse(raw + decoder.decode()));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!question) return new Response(null, { status: 400 });
  const apiKey = env.LLM_API_KEY || env.OPENAI_API_KEY || env.META_API_KEY;
  const useOpenAI = Boolean(env.OPENAI_API_KEY && !env.LLM_API_KEY && !env.META_API_KEY);
  const metaEndpoint = env.META_API_BASE_URL
    ? `${env.META_API_BASE_URL.replace(/\/$/, '')}/chat/completions`
    : undefined;
  const endpoint = env.LLM_API_URL || (useOpenAI ? 'https://api.openai.com/v1/chat/completions' : metaEndpoint);
  const model = env.LLM_MODEL || env.META_SPARK_MODEL || (useOpenAI ? 'gpt-4o-mini' : undefined);
  return json(await answer(question, apiKey, fetch, { endpoint, model }), { headers });
}
