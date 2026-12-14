# Kwantum Tech

Home of **Kwantum Tech**, the flagship site for **Kwantum Consulting LLC** —
SvelteKit 2 and Svelte 5 on Netlify, with a serverless contact API. The site is the product
demo: every decision below is measured, not eyeballed. Read this before undoing
anything.

## Development

```bash
npm install
npm run dev        # vite dev (honours $PORT)
npm run build      # production build (adapter-netlify, Node 22)
npm run preview -- --port 53711
node scripts/check-site.mjs  # in a second terminal
```

Keep individual names and direct inboxes out of public pages, structured
data and `llms.txt`. Link to `/contact` for inquiries and privacy requests.
Filter Netlify function logs for `conversion` to count `contact_click`,
`calendly_click` and `audit_submit`. Audit inquiries count only after the
email provider accepts the message. A booking click is not a booked call.

The $249 AI Audit uses the booking form until `PUBLIC_STRIPE_AUDIT_URL`
contains a Stripe Payment Link (`https://buy.stripe.com/...`). Use the
public link, not an API key. Confirm the amount, scheduling handoff and
five-hour guarantee with the payment owner before enabling checkout.

## SPARK studio guide

Set `META_API_KEY` in the local untracked `.env` and restart the server to
enable Muse Spark 1.3. Never use a `PUBLIC_` key. Without a key, or if the
provider is unavailable, SPARK labels its built-in English and Spanish
answers as guided mode. Both modes can operate the local room and front
desk demos. Try “Show me something more minimal” or “Ver la sala costera”.

`POST /api/spark` accepts a same-origin JSON message (500 characters),
the public page, language, selected style and up to three recent turns.
No forms, provider responses or messages are logged by the handler.
The limiter allows 12 requests per minute per address per warm instance.
Set a provider spending limit or shared edge quota before enabling live
traffic; separate Netlify instances do not share in-memory counters.
`node --test scripts/spark.test.mjs` exercises the guide without a paid call.

## Design system

Light (default) uses sunset glass; Dark uses midnight glass. The footer
switcher also offers Original. Use the theme tokens in `src/app.css`; the
black/green/mint palette, glow limits and legacy tone maps below apply to
**Original only**, not to Light or Dark.

### Original theme only

The brand triad is **locked** — never add colors
(canonical spec: `Kwantum LinkedIn design system/CLAUDE.md`):

| Token | Value | Role |
|---|---|---|
| `--black` | `#000000` | canvas |
| `--green` | `#00ff41` | accent ONLY — logo, one highlighted word per page, primary CTA |
| `--mint`  | `#e0ffe0` | body text on dark (sanctioned opacity steps in `src/app.css`) |

Derived tones: `--tone-panel #050a06` (elevated dark), `--tone-paper #f2f8f1`
(light bands, ink text `#0b130d`). **Green never sits on white** — on paper,
green metrics live on black chips (`.grade--pass`).

**Type**: Space Grotesk (display, wght ≤700 — heavier synthesizes), Raleway
(body), Share Tech Mono (labels/eyebrows/metrics). All self-hosted via
Fontsource — no render-blocking third-party font CSS.

**The green glow is the only special effect**, rationed to three moments per
page: the logo, one highlighted headline word, the primary CTA.

### Tone maps (no two dark sections adjacent — keep these sequences)

- **Home**: hero (void+video) → selected work (panel) → proof report (paper) →
  process (paper) → AI-audit CTA (void) → footer (chrome)
- **/ai-audit**: hero (void, white report artifact) → trust strip → ladder
  (paper) → problem (panel) → how (paper) → final CTA (void)
- **/ai-agents**: hero (void) → timeline strip → problem (paper) →
  solution+showcase (panel) → industries (paper) → how (void) → scenarios
  (paper) → FAQ (void) → boundaries (paper) → final (void)
- **/contact**: dark ground + NeuralField, with the **form card as the paper
  counterweight** (also defuses Chrome's opaque autofill boxes)
- **/web-apps**: committed single-tone blueprint concept (mint-tinted grid) —
  the white browser-demo artifact and title-block form carry the light.

## Asset pipeline — two trees, split enforced

```
assets/          source art  — hand-managed, NEVER served
static/assets/   GENERATED   — never edited by hand (static/ ≡ public/)
```

`scripts/media.py` rebuilds the terrain, icons, OG and med spa exports without
removing the separately produced hero art. Use Pillow, ImageMagick and ffmpeg.
`node scripts/og.mjs` refreshes the social cards with Chrome and ImageMagick.

```bash
scripts/.venv/bin/python scripts/media.py --verify
```

`python3 scripts/villa.py` cuts the blue-hour shot of the local unserved
`assets/video/glass-house-master.mp4` into a 10-second silent loop (1440x1080 and 960x720) and
extracts its JPEG poster. Run `scripts/media.py` next to rebuild the other
formats and `node scripts/og.mjs` for sharing cards. `VideoPanel` waits for
poster decode and visibility, and leaves motion off for reduced motion or
data saver. The mobile and desktop controls pause the tour.

`assets/images/hero-med-spa.jpeg` is the 2560x1600 wellness master.
`scripts/media.py` keeps the entire frame for desktop and crops around
the desk and pendant lights for phones. Run `node scripts/og.mjs` after
regenerating the hero. Previous concepts live in `assets/images/alternates/`.

The stage WebPs are 1600px exports of the
source frame and four styles for CyberStage demo `lst_8c01f992609d`.
`unio.webp` is a capture of the Unio Miami website preview. These portfolio
images are local snapshots, not requests to third-party apps at runtime.
`scripts/media.py` also derives the 880px mobile AVIFs from those WebPs.
`PortfolioImage` starts loading 240px before the viewport; keep hero
images outside this component so the browser can prioritize them immediately.

Original-theme terrain:

- Hero loop: forward-only, last second cross-dissolved into the first
  (palindromes read as a glitch). Grade baked into the encode
  (`eq=brightness=-0.05:contrast=1.04:saturation=1.15`), never CSS filters.
  H.264 high only — never HEVC. Tier ladder 1080/720/540 (4.3/2.6/1.4 MB,
  CRF 30/30/31 chosen by A/B frame inspection; hqdn3d + 24fps cut 12MB → 4.3MB).
- Posters are the encoded loop's own first frame (no jump/colour shift),
  AVIF/WebP/JPEG srcset ladders, explicit width/height.
- Unsharp after every resize: `radius=1.1, percent=58, threshold=3`.
- Runtime tier pick: `src/lib/videoTier.js` — panel width × dpr ÷ 1.3 (upscale
  limit), capped by `navigator.connection`; absent API ⇒ assume quality.
- Video costs nothing until visible: no `autoplay` attr, `preload="none"`,
  src attached by IntersectionObserver, paused off-screen
  (`src/lib/VideoPanel.svelte`).

## Motion system

Hand-rolled (`src/lib/motion.js`): reveal/revealChildren (IO → `--p` custom
property, CSS derives everything), tilt (rAF chase), magnetic CTAs (distance
falloff + spring release), rollNumber. `cubic-bezier(0.16,1,0.3,1)`, 18px
travel, opacity/transform only. Everything collapses under
`prefers-reduced-motion`. `--p` is registered via `@property` in CSS **and**
`CSS.registerProperty` in JS — some engines miss `@property` in injected
stylesheets and every reveal sticks at 0 without the JS mirror.

**GSAP survives on `/web-apps` only** — its ScrollTrigger choreography
(sticky-dock hand-off, scrubbed timeline) is the concrete reason; SvelteKit
code-splits it away from every other route. Don't add it elsewhere.

The glass panels and the after-hours desk use `heroSequence.svelte.js`.
Each illustration has one clock and a pause control. Leaving the viewport
or switching tabs suspends playback; reduced motion and data saver show
the completed example. The logo caret only blinks in Original.

## Measured results (2026-08-19)

Harnesses: `scripts/contrast.mjs` (canvas-samples the real composited ground
under each text element's own bbox — worst pixel unplated, mean behind
backdrop-blur plates, worst frame across the 9s video loop),
`scripts/sweep.mjs` (nowrap/overflow, 320→1600px in 20px steps),
`scripts/shoot.mjs` (full-page shots at 320/375/768/1100/1440).

- **Contrast: 15 targets, 0 failures.** Worst cases: contact `.lead` 5.86:1
  worst-pixel over NeuralField (needs 4.5 — the field runs at `opacity: 0.42`
  *because* 0.5 measured 4.42:1; don't raise it), ai-agents `h1` 5.61:1,
  everything else ≥7.6:1. CTA plate over video: ≥13.8:1 mean across all frames
  (plate: `rgb(0 0 0/0.62)` + `blur(26px) saturate(1.55)`, opaque
  `@supports` fallback).
- **Nowrap sweep: no horizontal overflow at any width on any route.**
  Tightest case sitewide: header wordmark 86.8% @320px (flag line is 92%).
- **Focus**: every interactive element keyboard-reachable; links/buttons show
  the global 2px green `:focus-visible` ring; form fields swap border to
  green/ink + 2px underline (intentional — no bare `outline: none`).
- **First-view payload (prod, 1440px)**: ~350 KB before media
  (JS 110 · poster 105 · fonts 82 · CSS 27 · HTML 25), hero video streams
  progressively on top (was 18 MB ×2 + 6.5 MB before).

## Known constraints — don't rediscover these

- Solid buttons on dark grounds hover **lighter** (`#66ff8f`), never darker —
  a darkening fill vanishes into the ground.
- Input styles are scoped to field-wrapper classes, and every form input
  carries `transition: background-color 9999s` for Chrome autofill.
- The hero copy column sits on solid void by design: this video cannot carry
  unplated type at worst-pixel standards without a full-frame wash that
  buries it (measured — that's why the old full-bleed layout died).
- `.hero__seam` is a seam blend (≤14% width, fully released), not a wash;
  never extend it under type.
- Poster `<img>` is positioned absolutely because a `<picture>` wrapper
  breaks a child's `height: 100%`.
- tilt() writes inline transforms — never give those elements a CSS
  transform; wrap instead (`.hero__panel-zone` holds the perspective).
- Testimonial-style content must stay **explicitly illustrative** (the
  `/ai-agents` scenario cards) until real, permissioned client proof exists.
  Never reintroduce invented names/roles/cities.
