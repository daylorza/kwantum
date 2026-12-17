# Build prompt: kwantumtech.com homepage from the sunset glass assets

Paste everything below this line into Antigravity Gemini 4 Neon.

Attach both approved images:
1. `hero-sunset-glass-clean.jpg`: the background asset, with no text.
2. `hero-sunset-glass-homepage.jpg`: the homepage look to match, with the header, headline, and button already placed.

These are the approved visuals. Build the homepage to match them. Do not redesign the scene.

---

You are building the above-the-fold homepage of the Kwantum Tech marketing site, `https://github.com/daylorza/kwantum` (SvelteKit 2 + Svelte 5 runes, Vite 7, `@sveltejs/adapter-netlify`, Node 22, Netlify).

The approved direction is elegant cyberpunk, inspired by CyberStage but not a copy of it. The approved hero is a golden-hour Miami sunset seen through a concrete interior, with freestanding frosted glass panels and a warm streak of light moving through the glass. The color is richer than night: gold, peach, soft pink, and a small turquoise reflection on the floor. Keep that saturation. Do not mute it back to night, and do not push it into loud Vice City neon.

Use the clean image as the hero background. Put the interface on top in HTML and CSS, matching the composed homepage image. Do not bake the headline into the image.

## Branch and PR

- If `revamp/2026-12-homepage` exists, continue on it. Otherwise create it from `main`.
- Open one pull request into `main`. Do not merge it. Day reviews and merges.
- Put the Netlify deploy preview link in the PR.
- Attach the two approved images and screenshots of the built homepage, including each panel's hover state.

## Scope

This pass is the homepage first screen, the header on it, and the hover interaction on the frosted panels.

- Match the approved homepage image.
- Add a hover interaction to each frosted glass panel.
- If `/real-estate` already exists, do not rewrite its copy.
- Do not build `/wellness` or `/med-spa`. The v2 vertical is called wellness, and it waits for v2.
- Do not create `/haven`. Do not name Haven.

## Hard rules

- Client copy says "AI Employee" (capital E). Do not write "AI agent", "AI agents", "chatbot", "virtual assistant" or "copilot" in visible copy. The URL `/ai-agents` may stay.
- No new prices or dollar amounts. Do not remove existing ones elsewhere on the site.
- Do not add the word "Haven".
- Do not edit `/audit`.
- No browser pop-ups. No `alert()`, `confirm()` or `prompt()`.
- Never hardcode keys.
- Honest sample UI only. No client names, testimonials, results, or percentages. If a small interface shows sample activity, label it `Illustrative`.
- Do not include the words `SWIPE TO EXPLORE`. They appear faintly on one approved mockup and are not part of the design.

## Hero, match the approved image

Background:
- Full-bleed `hero-sunset-glass-clean.jpg`, edge to edge, including behind the header.
- Golden-hour sunset, concrete wall on the left, frosted glass panels standing in the room, city and water beyond the windows.
- Keep the image's color. Do not add a beige overlay. Do not darken it back to night.

Header, matching the composed image:
- Left: `KWANTUM TECH`, with `MIAMI` small beneath it.
- Center, small: `SaaS & Apps`, `AI Employees`, `Real Estate`, `AI Audit`, `Contact`.
- Right: `Book an AI Audit`, a sharp rectangle with a thin edge. Not a rounded pill.
- The header sits on the image, transparent or only lightly darkened. No beige bar.

Copy, on the left, over the concrete wall, matching the composed image:
- H1, large, light weight, warm off-white, stacked:

```
SaaS and
AI Employees
for real estate.
```

- One line under it: `Custom software that answers leads, books showings, and follows up.`
- Button: `Book My AI Audit` → `/audit`. Sharp or barely softened rectangle, thin edge, translucent dark fill. Not a pill.
- Small line under the button: `5+ hours found or you don't pay.`

Do not add a paragraph, service pills, dashboard cards, or extra buttons.

## Frosted panels: hover

The glass panels in the background are the interactive surfaces. Each panel gets its own subtle interface, hidden until hover or keyboard focus.

There are three clear panels:
1. The shorter panel on the left, partly behind the concrete wall.
2. The tall center panel, with the light streak.
3. The panel on the right.

Place a hit area over each panel, aligned to the glass in the image. If the hit areas cannot stay aligned as the image crops, rebuild the panels as real frosted layers positioned over the same places, and keep them looking like the glass in the photograph.

Resting state:
- The panels look like the approved image. Plain frosted glass.
- No interface visible at rest, except a very faint edge so the panels feel interactive. Do not add labels that clutter the scene.

Hover or focus:
- The glass brightens slightly.
- The thin edge catches a soft glow, with a touch of fuchsia or turquoise, kept elegant.
- That panel's interface fades in on the glass, as if the interface is part of the glass. Not a solid card floating in front of it.
- Only the hovered panel reveals its interface. The others stay plain.
- Motion is slow and small. No bouncing, no large slides.

Each panel, a different interface:

1. Left panel, AI Employee reply.
   - Small label: `AI Employee`
   - One short incoming line: `New lead · 11:47 PM`
   - One short reply: `Thanks for reaching out. I can book a showing.`
   - Tiny status: `Replied`
   - Label the block `Illustrative`.

2. Center panel, showing booked.
   - Small label: `Showing`
   - One line: `Tomorrow · 4:30 PM`
   - One line: `Confirmed`
   - A thin horizontal rule, lit at one end.
   - Label the block `Illustrative`.

3. Right panel, follow-up.
   - Small label: `Follow-up`
   - Three quiet rows, no numbers that look like results:
     - `Past lead`
     - `Checked in`
     - `Still warm`
   - Label the block `Illustrative`.

Style of these interfaces:
- Thin type, small, warm off-white.
- Hairline dividers.
- Frosted, translucent, elegant cyberpunk.
- A touch of color only: soft fuchsia or turquoise on a status dot, an edge, or one thin line.
- No charts, no dense dashboards, no bright neon, no rounded app cards.

Leaving the panel returns it to plain glass.

Phone and touch:
- There is no hover. A tap on a panel reveals its interface, and a tap elsewhere hides it.
- Do not use a pop-up or modal.
- Keep the headline and button readable. If the panels are cropped on a small screen, keep whichever panels remain visible interactive.

Keyboard:
- Each panel hit area is focusable.
- Focus shows the same interface as hover.
- The accessible name says what the panel shows, for example `Show AI Employee reply`.

Reduced motion:
- Show and hide the interface without animation.

The interface must not cover the headline or the button.

## Checks before opening the PR

1. `npm ci && npm run build` passes.
2. The homepage first screen matches the approved sunset glass image, not the night version, not the beige split version, and not the CyberStage living room.
3. The headline, supporting line, button, and guarantee match the copy above.
4. Buttons are rectangles, not pills.
5. `SWIPE TO EXPLORE` is not visible.
6. Each visible glass panel reveals a different interface on hover, and returns to plain glass after.
7. Visible copy does not say "AI agent" or "AI agents".
8. No "Haven". `/wellness` and `/med-spa` are not created.
9. Screenshots at 375 and 1440 px: resting hero, and each panel hovered. Attach them to the PR.
10. No new `alert()`, `confirm()` or `prompt()`.

## Done when

- The first screen looks like the approved golden-hour glass homepage.
- The color stays rich and warm, with only a touch of fuchsia and turquoise.
- Each frosted panel has its own subtle futuristic interface on hover.
- The page still feels minimal, and the vibe is elegant cyberpunk.
- One PR is open, not merged, with the preview link and screenshots.

## PR

Title: `Homepage hero: sunset glass panels with hover interfaces`

Body: built from the approved sunset glass assets. What changed. Hover behavior. Checks. Screenshots. Left for later: the wellness page in v2, and Haven.
