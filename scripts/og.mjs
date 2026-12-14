#!/usr/bin/env node
/* OG card authoring tool: renders 1200x630 social share cards matching the
 * sunset-glass redesign (Raleway / Space Grotesk / Share Tech Mono, Kwantum
 * isometric cube mark, full-bleed architectural photography for Home & Real
 * Estate, luminous sunset frosted glass for AI Employees & AI Audit).
 *
 * Writes both assets/og/ (source) and static/assets/og/ (published).
 *
 * Usage: node scripts/og.mjs
 */
import puppeteer from 'puppeteer-core';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ROOT = resolve(import.meta.dirname, '..');

const font = (p) => readFileSync(resolve(ROOT, 'node_modules', p)).toString('base64');
const RALEWAY = font('@fontsource-variable/raleway/files/raleway-latin-wght-normal.woff2');
const GROTESK = font('@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2');
const MONO = font('@fontsource/share-tech-mono/files/share-tech-mono-latin-400-normal.woff2');
const HOME_HERO = readFileSync(resolve(ROOT, 'static/assets/images/hero-sunset-glass-clean.jpg')).toString('base64');
const RE_HERO = readFileSync(resolve(ROOT, 'static/assets/images/hero-real-estate-villa.jpg')).toString('base64');
const SPA_HERO = readFileSync(resolve(ROOT, 'static/assets/images/med-spa.jpg')).toString('base64');
const MARK_WHITE = readFileSync(resolve(ROOT, 'src/lib/assets/logo/kwantum-mark-white.svg')).toString('base64');

const CARDS = [
  {
    name: 'og-home',
    mode: 'photo',
    photo: HOME_HERO,
    photoPos: '54% 50%',
    eyebrow: 'MIAMI · SOUTH FLORIDA',
    headline: 'AI Employees for<br>Miami real estate<br>and wellness.',
    size: 62,
    trust: 'Custom software · AI Employees · AI Audits',
  },
  {
    name: 'og-real-estate',
    mode: 'photo',
    photo: RE_HERO,
    photoPos: '58% 50%',
    eyebrow: 'MIAMI REAL ESTATE',
    headline: 'Never miss a lead<br>while you’re<br>showing a home.',
    size: 62,
    trust: 'Follow Up Boss · kvCORE · Lofty · Dotloop · SkySlope · Lone Wolf',
  },
  {
    name: 'og-med-spa',
    mode: 'photo',
    photo: SPA_HERO,
    photoPos: '50% 42%',
    eyebrow: 'SOUTH FLORIDA · MED SPAS & WELLNESS',
    headline: 'Your front desk,<br>after hours.',
    size: 62,
    trust: 'AI Employees · Consultations · Reminders · Rebooking',
  },
  {
    name: 'og-ai-employees',
    mode: 'light',
    eyebrow: 'KWANTUM TECH · AI EMPLOYEES',
    headline: 'Hire AI Employees that <em>never clock out.</em>',
    size: 66,
    trust: 'Lead response · Appointment booking · 24/7 follow-up',
    badge: '24/7 AUTOMATION',
    statLabel: 'FIRST STEP',
    statVal: 'AI Audit',
  },
  {
    name: 'og-ai-audit',
    mode: 'light',
    eyebrow: 'KWANTUM TECH · AI AUDIT',
    headline: 'Every AI Audit ends in a <em>written plan.</em>',
    size: 66,
    trust: '45 minutes · Efficiency scorecard · 5+ hours found or you don’t pay',
    badge: 'EFFICIENCY SCORECARD',
    statLabel: 'HOURS HANDED BACK',
    statVal: '5+ / wk',
  },
];

const photoHtml = (c) => `<!doctype html><html><head><style>
  @font-face { font-family: R; src: url(data:font/woff2;base64,${RALEWAY}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: M; src: url(data:font/woff2;base64,${MONO}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #140e0e; color: #fbf7f0; }
  .card { position: relative; width: 100%; height: 100%; }
  .bg { position: absolute; right: 0; width: ${c.name === 'og-med-spa' ? '76%' : '100%'}; height: 100%; object-fit: cover; object-position: ${c.photoPos}; mask-image: linear-gradient(90deg, transparent, black ${c.name === 'og-med-spa' ? '26%' : '0%'}); }
  .scrim {
    position: absolute; inset: 0;
    background:
      linear-gradient(102deg, rgb(20 12 15 / 0.82) 0%, rgb(22 14 17 / 0.56) 44%, rgb(18 12 16 / 0.14) 72%, rgb(16 10 14 / 0.18) 100%),
      linear-gradient(to bottom, rgb(18 11 14 / 0.42) 0%, transparent 28%, transparent 78%, rgb(18 11 14 / 0.52) 100%);
  }
  .frame {
    position: absolute; inset: 26px;
    border: 1px solid rgb(255 248 240 / 0.16);
    pointer-events: none;
  }
  .copy {
    position: relative; z-index: 2; width: 100%; height: 100%;
    padding: 58px 66px; display: flex; flex-direction: column; justify-content: space-between;
  }
  .brand { display: flex; align-items: center; gap: 14px; }
  .brand img { width: 38px; height: 38px; filter: drop-shadow(0 0 10px rgb(255 248 240 / 0.25)); }
  .brand__word { font-family: R; font-size: 22px; letter-spacing: 0.14em; font-weight: 300; color: rgb(251 247 240 / 0.9); }
  .brand__word strong { font-weight: 600; color: #fffaf4; }
  .main { max-width: 680px; }
  .eyebrow { font: 16px M; letter-spacing: 0.26em; color: #ffd9be; margin-bottom: 18px; }
  h1 { font-family: R; font-weight: 300; font-size: ${c.size}px; line-height: 1.07; letter-spacing: -0.025em; color: #fffaf4; text-shadow: 0 4px 28px rgb(12 8 10 / 0.45); }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; padding-top: 22px; border-top: 1px solid rgb(255 248 240 / 0.18); }
  .trust { font: 15px M; letter-spacing: 0.1em; color: rgb(251 247 240 / 0.78); text-transform: uppercase; }
  .domain { font: 16px M; letter-spacing: 0.14em; color: #84e8df; white-space: nowrap; }
</style></head><body>
  <div class="card">
    <img class="bg" src="data:image/jpeg;base64,${c.photo}" />
    <div class="scrim"></div>
    <div class="frame"></div>
    <div class="copy">
      <div class="brand">
        <img src="data:image/svg+xml;base64,${MARK_WHITE}" />
        <span class="brand__word"><strong>KWANTUM</strong> TECH</span>
      </div>
      <div class="main">
        <div class="eyebrow">${c.eyebrow}</div>
        <h1>${c.headline}</h1>
      </div>
      <div class="foot">
        <span class="trust">${c.trust}</span>
        <span class="domain">kwantumtech.com</span>
      </div>
    </div>
  </div>
</body></html>`;

const lightHtml = (c) => `<!doctype html><html><head><style>
  @font-face { font-family: R; src: url(data:font/woff2;base64,${RALEWAY}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: G; src: url(data:font/woff2;base64,${GROTESK}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: M; src: url(data:font/woff2;base64,${MONO}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden; color: #161110;
    background:
      radial-gradient(ellipse 68% 60% at 12% 14%, rgb(255 198 154 / 0.56) 0%, transparent 66%),
      radial-gradient(ellipse 56% 58% at 88% 18%, rgb(242 154 196 / 0.36) 0%, transparent 64%),
      radial-gradient(ellipse 62% 58% at 82% 92%, rgb(110 226 218 / 0.34) 0%, transparent 64%),
      linear-gradient(155deg, #fffdf9 0%, #fff4ea 52%, #f4fcfb 100%);
  }
  .wrap { width: 100%; height: 100%; padding: 48px 56px; display: flex; }
  .glass {
    position: relative; width: 100%; height: 100%; padding: 48px 54px;
    background: linear-gradient(145deg, rgb(255 255 255 / 0.78) 0%, rgb(255 250 245 / 0.68) 58%, rgb(244 254 253 / 0.74) 100%);
    border: 1.5px solid rgb(224 148 114 / 0.42);
    box-shadow: 0 28px 64px -26px rgb(120 56 40 / 0.18), inset 0 1px 0 rgb(255 255 255 / 0.9);
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 13px; }
  .brand img { width: 34px; height: 34px; filter: brightness(0) opacity(0.88); }
  .brand__word { font-family: R; font-size: 20px; letter-spacing: 0.14em; font-weight: 300; color: rgb(25 20 18 / 0.8); }
  .brand__word strong { font-weight: 600; color: #161110; }
  .pill { font: 14px M; letter-spacing: 0.18em; padding: 8px 14px; border: 1px solid rgb(196 40 116 / 0.34); color: #b8296d; background: rgb(255 255 255 / 0.72); }
  .body { display: grid; grid-template-columns: 1fr 270px; gap: 40px; align-items: end; }
  .eyebrow { font: 15px M; letter-spacing: 0.22em; color: #b8296d; margin-bottom: 18px; }
  h1 { font-family: G; font-weight: 600; font-size: ${c.size}px; line-height: 1.05; letter-spacing: -0.03em; color: #161110; }
  h1 em { font-style: normal; color: #b8296d; }
  .stat {
    padding: 26px 24px;
    background: linear-gradient(145deg, rgb(255 255 255 / 0.88) 0%, rgb(242 253 252 / 0.86) 100%);
    border: 1px solid rgb(22 152 146 / 0.36);
    display: flex; flex-direction: column; gap: 10px;
  }
  .stat__k { font: 12px M; letter-spacing: 0.18em; color: rgb(22 17 16 / 0.56); }
  .stat__v { font-family: G; font-size: 46px; font-weight: 600; letter-spacing: -0.03em; color: #0e8b85; line-height: 1; }
  .foot { display: flex; align-items: center; justify-content: space-between; padding-top: 22px; border-top: 1px solid rgb(210 132 104 / 0.28); }
  .trust { font: 15px M; letter-spacing: 0.08em; color: rgb(22 17 16 / 0.68); text-transform: uppercase; }
  .domain { font: 16px M; letter-spacing: 0.12em; color: #0e8b85; }
</style></head><body>
  <div class="wrap">
    <div class="glass">
      <div class="top">
        <div class="brand">
          <img src="data:image/svg+xml;base64,${MARK_WHITE}" />
          <span class="brand__word"><strong>KWANTUM</strong> TECH</span>
        </div>
        <span class="pill">${c.badge}</span>
      </div>
      <div class="body">
        <div>
          <div class="eyebrow">${c.eyebrow}</div>
          <h1>${c.headline}</h1>
        </div>
        <div class="stat">
          <span class="stat__k">${c.statLabel}</span>
          <span class="stat__v">${c.statVal}</span>
        </div>
      </div>
      <div class="foot">
        <span class="trust">${c.trust}</span>
        <span class="domain">kwantumtech.com</span>
      </div>
    </div>
  </div>
</body></html>`;

mkdirSync(resolve(ROOT, 'assets/og'), { recursive: true });
mkdirSync(resolve(ROOT, 'static/assets/og'), { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

for (const c of CARDS) {
  const markup = c.mode === 'photo' ? photoHtml(c) : lightHtml(c);
  await page.setContent(markup, { waitUntil: 'load', timeout: 60000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  const srcOut = resolve(ROOT, 'assets/og', `${c.name}.png`);
  const staticOut = resolve(ROOT, 'static/assets/og', `${c.name}.png`);
  await page.screenshot({ path: srcOut });
  execFileSync('magick', [srcOut, '-strip', '+dither', '-colors', '256', `PNG8:${srcOut}`]);
  copyFileSync(srcOut, staticOut);
  console.log('wrote', staticOut);
}

await browser.close();
