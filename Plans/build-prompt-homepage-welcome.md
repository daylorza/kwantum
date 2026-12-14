# Build prompt: kwantumtech.com welcoming homepage, light and dark, new hero video

Paste everything below this line into Antigravity Gemini 4 Neon. Attach the current homepage screenshot or a screen recording if you have one, so the new video stays similar in role to the current hero video.

---

You are updating the Kwantum Tech marketing site, `https://github.com/daylorza/kwantum` (SvelteKit 2 + Svelte 5 runes, Vite 7, `@sveltejs/adapter-netlify`, Node 22, Netlify).

This pass is the welcoming homepage. Make the landing page warmer and easier to understand, add a light version and a dark version of the whole site, and replace the hero video with one about building SaaS for real estate and for service businesses. Keep it universal enough that both kinds of business feel invited.

Use Google Nano Banana 3, released Dec 8, 2026, to make the homepage visual assets. Nano Banana 3 is an image model. It does not generate video by itself. Use it for the stills, layers, posters and light/dark variants. Then turn those stills into a short seamless looping video for the hero, with slow ambient motion like the current homepage video. If you cannot encode a video, ship the Nano Banana 3 poster and a slow CSS or GSAP motion, and leave a clear slot for the loop file. Do not pretend a video file exists if it does not.

## Branch and PR

- Base branch: `main`.
- Create branch: `revamp/2026-12-homepage`.
- Open one pull request into `main`. Do not merge it. Day reviews and merges.
- Put the Netlify deploy preview link in the PR.

## Read first

1. `README.md`: "Design system (locked)", "Tone maps", "Known constraints".
2. `src/routes/+page.svelte` (homepage and hero video).
3. `src/lib/Header.svelte`, `src/lib/Footer.svelte`, `src/app.html`.
4. `src/routes/audit/+page.svelte` (Scorecard).
5. `src/lib/seo/schema.js`, `src/lib/Seo.svelte`, `src/routes/sitemap.xml/+server.js`.

The current homepage still sells the old offer. Title: "Kwantum Tech | Software Engineering & AI Employees". Hero: "Elevating ambition through flawless digital execution." Lead talks about visionary leaders, high-impact enterprises, performance, security and discretion. The hero media is an ambient looping video with a `wave-terrain` poster. That tone is not welcoming. Replace the message. Keep the idea of a quiet looping hero video.

## Hard rules

- Client copy says "AI Employee" (capital E). Do not write "AI agent", "AI agents", "chatbot", "virtual assistant" or "copilot" in visible copy, metadata, schema or `llms.txt`. The URL `/ai-agents` may stay.
- No new prices or dollar amounts. Do not remove existing ones: the `/audit` "Est. recoverable: $2,300 / mo", the homepage "$0" chip, and the `/contact` budget ranges.
- Do not add the word "Haven". Do not create `/haven`. Do not change the existing "Haven: AI employee" label in `src/lib/AgentDemo.svelte`. Haven stays quiet until launch.
- Do not edit `/audit` copy or its schema.
- Honest claims only. No testimonials, client names, results, percentages or HIPAA claims. Sample Scorecards keep the "ILLUSTRATIVE" tag and "Illustrative — your report reflects your business."
- No browser pop-ups. No `alert()`, `confirm()` or `prompt()`.
- No vague engagement bait.
- Never hardcode keys.
- Do not touch `/contact`, `/privacy`, `/terms`, the contact API, or fonts except where the theme needs color tokens.
- Commit messages and PR text stay plain and short.

Yesterday's plan said the layout, colors and video stay. That was for a gentle copy update. This pass is allowed to change the homepage so it feels welcoming, to add light and dark themes, and to replace the hero video. Do not turn the site into a different brand.

## 1. Welcoming homepage

The first screen should feel like an invitation, not a pitch to elite enterprises.

**Metadata**

- title: `SaaS, Custom Software & AI Employees for Real Estate and Service Businesses | Kwantum Tech`
- description: `Kwantum Tech is a Miami studio building SaaS, custom software and AI Employees for real estate teams and service businesses. Start with an AI Audit. 5+ hours found or you don't pay.`
- Remove fintech, crypto and luxury wording from homepage metadata and keywords.

**Hero**

- eyebrow: `Kwantum Tech · Miami`
- H1: `Software that gives real estate and service businesses their time back.`
  Keep one highlighted word with the existing `<em class="hero__key">`. Highlight `time back`.
- lead: `Kwantum Tech builds SaaS, custom software and AI Employees for real estate teams and for service businesses. We start with an AI Audit and a one-page Efficiency Scorecard. We find 5+ hours a week, or you don't pay.`
- CTA panel eyebrow: `Start with the AI Audit`
- CTA panel heading: `5+ hours found or you don't pay.`
- CTA panel copy: `45 minutes with you, then a one-page Efficiency Scorecard showing where your week goes and what to fix first.`
- primary button: `Book My AI Audit` → `/audit`
- secondary link: `See a sample Scorecard ↓` → `#proof`. Add `id="proof"` to the proof section if it has none.

Remove "Elevating ambition", "flawless digital execution", "visionary leaders", "high-impact enterprises", "discretion", "elite" and similar lines from the homepage.

**Ticker**

`SaaS & Custom Software` / `AI Employees` / `AI Audit & Efficiency Scorecard` / `Workflow Automation` / `Mobile & Web Apps`

## 2. Keep yesterday's homepage suggestions

**Scorecard section**

- Keep the Scorecard artifact and its styles.
- Rows:
  - `Lead response time`: F to A+
  - `Follow-up consistency`: C to A+
  - `After-hours coverage`: F to A+
  - `Booking & reminders`: C to A
- h2 stays `Every AI Audit ends in a report like this.`
- Lead: `45 minutes of your time going in, a written Scorecard coming out. We find 5+ hours a week, or you don't pay.`
- Add a short list titled `How we count the hours`:
  - `Missed calls and slow first replies`
  - `Follow-ups that depend on memory`
  - `After-hours inquiries`
  - `Reminders, rebooking and no-shows`
  Labels only. No numbers.
- Facts strip stays: `45 minutes` · `One written plan` · `5+ hours found or you don't pay` · `By an engineer, not a salesperson`.

**Who it's for**

Replace the old "What We Solve" service cards. Real estate first, service businesses second.

- eyebrow: `Who It's For`
- h2: `Built for real estate and service businesses.`
- lead: `Two kinds of businesses lose the most hours to leads, follow-ups and bookings. We start there.`

Panel 1, first: `Miami real estate agents & brokers`
`New leads come in at 11 PM from Zillow, portals and your sign calls. An AI Employee answers in minutes, qualifies the buyer or seller, books the showing, and keeps past leads warm for months. You approve anything that goes out as you.`
Link: `Start with an AI Audit →` to `/audit`

Panel 2, second: `Service businesses`
`Med spas, wellness clinics, home services and professional practices lose hours at the front desk. Consult requests, rebooking, reminders and after-hours messages pile up. We find where the hours go, then build the software and follow-ups that hand them back.`
Link: `AI Employees for med spas →` to `/med-spa`

Industries row: `Real Estate & Brokerages` / `Med Spas & Wellness Clinics` / `Home Services` / `Professional Practices`
Remove `Web3 & DeFi`.

Remove the old cards "Private & Secure Tools", "Performance Overhauls", and "Elite challenges require elite execution." Custom software stays reachable from the nav "Apps" link.

**Process and final CTA**

- Keep "Twenty-one days, four milestones, zero mystery." Leave the existing `$0` chip.
- Final CTA h2: `Find 5+ hours a week, or don't pay.`
- Paragraph: `The AI Audit finds the repetitive tasks worth automating in your business. 45 minutes, one written Efficiency Scorecard, and a clear order to fix things in.`
- Button stays `Get your AI Audit` → `/audit`.

Section order stays hero → proof → who it's for → process → final CTA. In dark mode, do not put two dark sections next to each other. In light mode, keep the same rhythm with light equivalents, so neighboring sections still differ.

## 3. Light version and dark version

Add a light theme and a dark theme for the whole site, not only the homepage.

- Dark theme keeps the current look: black background, green `#00ff41`, mint.
- Light theme is a warm paper version of the same brand, not a generic white template. Background around `#F6F1E8`, text near `#141414`, panels slightly different from the page so sections still separate.
- `#00ff41` on a light background fails contrast. On the light theme, use a darker green for text and small accents, and keep the bright green only where contrast still passes, such as a filled button with dark text.
- Put a theme control in the header. It must be a real button, keyboard reachable, with an accessible name such as "Switch to light theme" or "Switch to dark theme". No pop-up.
- Remember the choice in `localStorage`.
- On a first visit, follow `prefers-color-scheme`. If that is unavailable, start in dark, which is the current brand.
- Set the theme before first paint, with a small inline script in `src/app.html`, so the page does not flash the wrong theme.
- Update `theme-color` to match the active theme.
- Check every page: `/`, `/audit`, `/apps`, `/ai-agents`, `/contact`, `/med-spa`, and the 404 page.
- Both themes must pass the repo contrast script.

## 4. Homepage video

Keep the current hero video behavior: muted, looping, playsinline, poster first, no sound, no controls. The new video should feel similar to today's ambient hero video: quiet, premium, slow. Change what it shows.

Subject: building SaaS for real estate and for service businesses, in one universal visual. Do not make it only a house, and do not make it only a spa. A good direction is a calm product scene: a clean software interface with two quiet motifs, a property or listing card and a booking or front-desk card, sharing one layout. No fake client logos. No readable fake customer names. No crypto, charts of coins, or luxury clichés.

Use Nano Banana 3 to:

1. Make the hero still, in the same aspect as the current hero media. The current poster is portrait, 1080×1920. Match the current hero media shape.
2. Make a light-theme variant and a dark-theme variant, or layered assets that can sit on either background.
3. Keep the style consistent across frames: same interface, same lighting, same colors.
4. Export posters as AVIF, WebP and JPG, like the current `wave-terrain-poster` set.
5. Make a short seamless loop from those frames, slow enough to sit behind or beside the headline without fighting the copy.

The video must not cover the headline or the CTA. On reduced motion, show the poster only. On small screens, the poster must load first and the video must not block the page.

If the current video is loaded lazily, keep that behavior.

Save the generation notes in the PR: what you asked Nano Banana 3 for, and which files you added. Do not commit API keys.

## 5. New `/med-spa` page and site hygiene

Include yesterday's supporting pages, because the service-business link needs a destination.

Create `src/routes/med-spa/+page.svelte`, modeled on `src/routes/ai-agents/+page.svelte`.

- title: `AI Employee for Miami Med Spas & Wellness Clinics | Kwantum Tech`
- description: `Kwantum Tech builds AI Employees and automations for Miami med spas, wellness studios and IV and recovery clinics. Start with an AI Audit: 5+ hours found or you don't pay.`
- eyebrow: `Med Spas & Wellness · Miami`
- H1: `An AI Employee for Miami med spas and wellness clinics.` Highlight `Miami`.
- lead: `Consult requests, rebooking and after-hours messages eat the front desk's week. We find those hours, write them down in an Efficiency Scorecard, and build the follow-ups and bookings that hand them back.`
- CTA: `Book My AI Audit` → `/audit`
- note: `5+ hours found or you don't pay`

In short:
`Kwantum Tech is a Miami studio that builds AI Employees for med spas, wellness studios and IV and recovery clinics in Miami and South Florida. An AI Employee answers new inquiries, follows up on consult requests, sends reminders and helps with rebooking. Every engagement starts with an AI Audit and a one-page Efficiency Scorecard.`

Where the hours go:
1. `Inquiry comes in`: `A DM, a web form or a call, often after hours.`
2. `First reply`: `If nobody answers soon, the lead books somewhere else.`
3. `Consult booked`: `Reminders and confirmations take staff time every day.`
4. `Rebooking and follow-up`: `Past clients slip away when nobody follows up.`

Sample Scorecard rows:
- `Inquiry response time`: F to A+
- `Consult follow-up`: D to A
- `Reminders & no-shows`: C to A
- `Rebooking past clients`: D to A+
Strip: `Hours handed back` `6 / week`. Keep it labelled illustrative.

How the Audit works:
1. `Talk`: `A 45-minute call. You walk us through how your front desk and bookings run.`
2. `Scorecard`: `We write a one-page Efficiency Scorecard: the hours you'd get back, and the order we'd fix things in.`
3. `Build`: `If you want it built, we start with the quickest wins. You keep the Scorecard either way.`
Add: `We find 5+ hours a week, or you don't pay.`

FAQ:
1. `What does an AI Employee do for a med spa?` `It answers new inquiries, follows up on consult requests, sends appointment reminders and helps rebook past clients. Your team approves anything that needs a person.`
2. `What is the AI Audit?` `A 45-minute call followed by a one-page Efficiency Scorecard. It shows where your week goes and what to fix first. We find 5+ hours a week, or you don't pay.`
3. `How is the guarantee measured?` `We look at missed calls, first-reply times, follow-ups, reminders and rebooking, and estimate the weekly hours each one takes. The Scorecard shows the before and after, and how we counted.`
4. `Will it replace my front desk?` `No. It takes the repetitive replies, reminders and follow-ups off their plate so they can focus on clients in the room.`
5. `Do you work with clinics in Miami and South Florida?` `Yes. Kwantum Tech is based in Miami and works with med spas and wellness clinics across Miami-Dade, Broward and Palm Beach.`
6. `How much does it cost?` `It depends on what we build. We go over pricing on a call, after the Audit shows what's worth fixing.`

No dollar amounts. No HIPAA claims.

`/med-spa` schema: `Service`, `FAQPage` from the same FAQ array, and `BreadcrumbList`. No offers or prices.

**Schema and footer**

- Organization and website descriptions: `Kwantum Tech is a Miami studio that builds SaaS, custom software, AI Employees and AI Audits for real estate teams and service businesses.`
- Service area: Miami, Miami-Dade County, Broward County, Palm Beach County. Locality only. No street address.
- Footer brand line: `Miami studio building SaaS, custom software and AI Employees for real estate and service businesses.`
- Footer: add `Med Spas` → `/med-spa`.

**Sitemap, llms.txt, 404**

- Add `/med-spa` to the sitemap. Do not add `/haven`.
- Add `static/llms.txt` describing Kwantum Tech as a Miami studio building SaaS, custom software and AI Employees for real estate teams and service businesses, including med spas. No Haven. No prices.
- 404 page: title `Page not found | Kwantum Tech`, `noindex`, links back to the main pages.

## Out of scope

- `/haven` and any new Haven mention
- Live talk-to-Haven demo
- `/audit` wording for the free versus paid audit
- Removing existing dollar amounts
- Bilingual copy
- Merging the PR

## Checks before opening the PR

1. `npm ci && npm run build` passes.
2. `/med-spa` returns 200. `/haven` returns 404. `/llms.txt` returns 200. Sitemap includes `/med-spa`.
3. Homepage HTML has no "fintech", "crypto", "luxury", "elite", or "Elevating ambition".
4. No new "Haven" on `/` or `/med-spa`.
5. Visible copy does not say "AI agent" or "AI agents".
6. JSON-LD parses.
7. Screenshots at 375 and 1440 px, in both light and dark, for `/` and `/med-spa`. Attach them to the PR.
8. Contrast script: 0 failures in both themes.
9. Overflow sweep from 320 to 1600 px.
10. No new `alert()`, `confirm()` or `prompt()`.
11. Theme persists after reload, and the first paint does not flash the wrong theme.
12. Reduced motion shows the poster, not the moving video.

## Done when

- The homepage feels welcoming and says, in plain language, that Kwantum builds SaaS, custom software and AI Employees for real estate and service businesses.
- Real estate is first, service businesses second.
- The guarantee and the sample Scorecard are still easy to find.
- Light and dark both look finished on desktop and phone.
- The hero still has a quiet video, or a clearly marked poster fallback, about that universal SaaS idea.
- One PR is open, not merged, with the preview link and screenshots.

## PR

Title: `Welcoming homepage, light and dark themes, new hero video`

Body: why, what changed, checks, screenshots in both themes, and what is still waiting on Day: Haven, the live demo, and `/audit` wording.
