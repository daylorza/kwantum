// Run against `npm run preview` or a Netlify preview. Check the HTML crawlers see.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const base = process.argv[2] || 'http://localhost:53711';
const publicPages = ['/', '/real-estate', '/med-spa', '/audit', '/ai-agents', '/apps', '/contact', '/privacy', '/terms'];
const hidden = ['/preview', '/haven', '/apps-v1', '/success', '/missing-page'];

for (const path of [...publicPages, ...hidden]) {
  test(path, async () => {
    const response = await fetch(base + path);
    const html = await response.text();
    assert.ok(!/mailto:|@kwantumtech\.com|"founder":/i.test(html), 'Private contact details exposed');
    assert.equal(response.status, path === '/missing-page' ? 404 : 200);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.equal(html.split('</head>')[0].match(/<title>[^<]+<\/title>/g)?.length, 1);
    const robots = [...html.matchAll(/<meta name="robots" content="([^"]+)"/g)];
    assert.equal(robots.length, 1);
    assert.equal(robots[0][1].startsWith('noindex'), hidden.includes(path));
    if (path === '/haven') assert.equal(response.headers.get('x-robots-tag'), 'noindex');
    if (path === '/success') {
      assert.match(response.headers.get('cache-control'), /no-store/);
      assert.equal(response.headers.get('referrer-policy'), 'strict-origin',
        'Hide the session URL without suppressing the Origin of subsequent form posts');
      assert.doesNotMatch(html, /Payment confirmed|Test checkout complete|Choose my time/);
    }
    assert.ok(!/<a\b[^>]*href="(?:https:\/\/kwantumtech.com)?\/haven/i.test(html));
    const data = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1] || '[]';
    const schemas = [JSON.parse(data)].flat();
    const copy = html.replace(/<script\b[^>]*>.*?<\/script>|<style\b[^>]*>.*?<\/style>/gs, '');
    const banned = /\b(?:crypto|web3|defi|fintech|luxury|worldwide|AI agents?|AI tools|free|trading|testimonials?|Port St\. Lucie)\b|\$0\b|\$500\b/i;
    assert.equal((copy + data).match(banned)?.[0], undefined);
    if (path !== '/haven') assert.ok(!/\bhaven\b/i.test(copy + data));
    if (path === '/') {
      assert.ok(html.includes('Miami digital studio'));
      assert.ok(html.includes('/real-estate#cyberstage') && html.includes('/med-spa#unio'));
      for (const pattern of [/<title>(.*?)<\/title>/, /<h1\b[^>]*>(.*?)<\/h1>/s, /<meta name="description" content="([^"]+)"/]) {
        assert.match(html.match(pattern)?.[1] || '', /Miami/);
      }
    }
    if (path === '/real-estate') {
      assert.ok(html.includes('id="cyberstage"') && html.includes('cyber-stage.fly.dev'));
      const tools = html.indexOf('id="re-integrations-title"');
      assert.ok(tools > html.indexOf('id="re-hero-title"') && tools < html.indexOf('id="cyberstage"'));
    }
    if (path === '/audit') {
      assert.match(copy, /\$249\b/);
      assert.match(copy.slice(copy.indexOf('id="book"')), /\$249\b/);
      assert.match(copy, /5\+ hours a week/);
    }
    if (path === '/med-spa') {
      assert.ok(html.includes('id="unio"') && html.includes('uniomiami.com/preview'));
    }
    if (['/real-estate', '/med-spa', '/audit'].includes(path)) {
      for (const type of ['Service', 'FAQPage', 'BreadcrumbList']) {
        assert.ok(schemas.some(s => s['@type'] === type), type);
      }
      assert.ok(!data.includes('"price"'));
    }
  });
}

test('public discovery', async () => {
  for (const path of ['/sitemap.xml', '/llms.txt']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const text = await response.text();
    assert.ok(!/mailto:|@kwantumtech\.com/i.test(text));
    assert.match(text, /\/med-spa/);
    assert.doesNotMatch(text, /\/(?:preview|haven|apps-v1|success)/);
  }
});

for (const [from, to] of [['/wellness', '/med-spa'], ['/ai-employees', '/ai-agents']]) {
  test(from, async () => {
    const res = await fetch(base + from, { redirect: 'manual' });
    assert.equal(res.status, 301);
    assert.equal(new URL(res.headers.get('location'), base).pathname, to);
  });
}
