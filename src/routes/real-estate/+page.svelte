<script>
  import Seo from "$lib/Seo.svelte";
  import MobileActionBar from "$lib/MobileActionBar.svelte";
  import LiquidGlassFilter from "$lib/LiquidGlassFilter.svelte";
  import VideoPanel from "$lib/VideoPanel.svelte";
  import CyberStage from "$lib/CyberStage.svelte";
  import IndustryClose from "$lib/IndustryClose.svelte";
  import { industrySchema } from "$lib/seo/schema.js";
  import { nearViewport } from "$lib/nearViewport.js";

  const description = "Try Cyber Stage, an interactive staging demo. We build custom listing experiences, brokerage software and AI Employees for Miami real estate teams.";
  const rooms = [
    ["Entry", "New inquiry answered"],
    ["Piano room", "Buyer preferences noted"],
    ["Living room", "Showing requested"],
    ["Study", "Follow-up scheduled"],
    ["Terrace", "Morning brief ready"]
  ];
  let room = $state(0);
  let paused = $state(false);
  let touring = $state(false);
  const faqs = [
    { question: "Do you work across South Florida?", answer: "Yes. We work with agents, teams and brokerages across Miami-Dade, Broward and Palm Beach counties." },
    { question: "Do I need a different CRM?", answer: "We start with your current CRM and lead sources. We check permissions, routing rules and calendar access with your brokerage before we agree on the integration." },
    { question: "Can it confirm a showing on its own?", answer: "Only if you authorize that workflow and the required approvals are in place. Otherwise it holds the request for you. It never negotiates or sends as you without your OK." },
    { question: "How much does it cost?", answer: "We scope it on a call. Your lead sources, software and approval rules determine the work. You'll know the price before you commit." }
  ];
  let logos = $state.raw({});
  function loadLogos() {
    // Keep the theme-aware SVGs inline, but ship them only once and on demand.
    import("$lib/brokerage.js").then(module => logos = module.default).catch(() => {});
  }
  const integrations = [
    {
      id: "fub",
      name: "Follow Up Boss",
      role: "CRM",
    },
    {
      id: "boldtrail",
      name: "BoldTrail",
      role: "kvCORE · Brokerage OS",
    },
    {
      id: "lofty",
      name: "Lofty",
      role: "CRM & IDX",
    },
    {
      id: "dotloop",
      name: "Dotloop",
      role: "Transactions",
    },
    {
      id: "skyslope",
      name: "SkySlope",
      role: "Compliance",
    },
    {
      id: "lonewolf",
      name: "Lone Wolf",
      role: "Back Office",
    },
  ];
</script>

<Seo
  title="Miami Real Estate Software & AI Employees | Kwantum Tech"
  {description}
  schema={industrySchema("/real-estate", "Miami Real Estate", description, faqs)}
  image="/assets/og/og-real-estate.png"
  imageAlt="A glass house over the water at dusk — custom software for Miami real estate teams"
/>

<svelte:head>
  <link rel="preload" as="image" href="/assets/images/villa-1600.avif" media="(max-width: 820px)" type="image/avif" fetchpriority="high" />
  <link
    rel="preload"
    as="image"
    href="/assets/images/hero-real-estate-villa.avif"
    media="(min-width: 821px)"
    type="image/avif"
    fetchpriority="high"
  />
</svelte:head>

<main class="re-page">
  <!-- ══ 1 · FULL-BLEED ARCHITECTURAL HERO ══ -->
  <section class="re-hero" aria-labelledby="re-hero-title">
    <div class="re-hero__media">
      <VideoPanel villa sizes="100vw" position="var(--villa-position, 58% 50%)"
        alt="A glass villa with a white piano on a terrace overlooking the water at dusk"
        {paused} onPlayback={(active) => touring = active}
        onTime={(seconds) => room = Math.floor(seconds / 2) % rooms.length} />
      <div class="re-hero__scrim"></div>
    </div>

    <div class="re-hero__inner">
      <div class="re-hero__copy">
        <p class="re-hero__eyebrow">Real Estate &middot; Miami</p>
        <h1 id="re-hero-title">From the first look to the first showing.</h1>
        <div class="booking">
          <p class="re-hero__lead">
            Give buyers a listing they can restyle. Give your agents an AI Employee
            to answer inquiries and coordinate showings while they're with a client.
          </p>
          <div class="re-hero__actions">
            <a class="re-cta" href="#cyberstage">
              <span class="re-cta__label">Try Cyber Stage &darr;</span>
            </a>
            <a class="re-hero__note" href="/audit#book">Book My AI Audit &rarr;</a>
          </div>
        </div>
      </div>
    </div>

    {#if touring}
    <div class="room-track">
      <button type="button" aria-label={paused ? "Play villa tour" : "Pause villa tour"} onclick={() => paused = !paused}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d={paused ? "M6 4L20 12 6 20Z" : "M6 5h4v14H6zM14 5h4v14h-4z"} />
        </svg>
      </button>
      <div>
        <small>Illustrative &middot; {rooms[room][0]}</small>
        <span>{rooms[room][1]}</span>
        <div class="track" aria-hidden="true">
          {#each rooms as _, i}<i class:lit={i === room}></i>{/each}
        </div>
      </div>
    </div>
    {/if}
    <LiquidGlassFilter id="re-liquid-glass" scale={0.8} />
  </section>

  <aside class="re-integrations" aria-labelledby="re-integrations-title">
    <div class="re-integrations__inner">
      <div class="re-integrations__head">
        <p id="re-integrations-title" class="re-integrations__eyebrow">
          Start with the CRM you already use
        </p>
        <p class="re-integrations__sub">
          Keep your current setup. We connect lead follow-up, showings and transaction updates to the tools your brokerage already uses.
        </p>
      </div>

      <ul class="re-logos" use:nearViewport={loadLogos} aria-label="Examples of brokerage tools we can integrate">
        {#each integrations as item}
          <li class="re-logo-tile re-logo-tile--{item.id}">
            <span class="re-logo-mark re-logo-mark--{item.id}" aria-hidden="true">
              {@html logos[item.id] ?? ''}
            </span>
            <span class="re-logo-meta">
              <span class="re-logo-name">{item.name}</span>
              <span class="re-logo-role">{item.role}</span>
            </span>
          </li>
        {/each}
      </ul>

      <p class="re-integrations__foot">
        We also work with MLS/IDX feeds, ShowingTime, Calendly and custom webhooks. We confirm access with your brokerage first.
      </p>
    </div>
  </aside>

  <CyberStage />

  <section class="re-grid-band" aria-label="A night in the glass house">
    <header class="story">
      <p class="eyebrow">Inside the glass house &middot; Illustrative</p>
      <h2>Who answers at 11:47 PM?</h2>
      <p>At 11:47 PM a buyer asks to see a listing in Coconut Grove. Left in the portal until morning, that message could be one of several the buyer sends. Here's how your AI Employee handles it instead.</p>
    </header>
    <div class="re-grid-band__inner">
      <article class="re-card">
        <span class="re-card__tag">11:47 PM &middot; Entry &amp; piano room</span>
        <h2>Answer the door.</h2>
        <p>
          Your AI Employee replies with approved listing details and asks about
          timing. The buyer is in town until Sunday and wants a Saturday tour.
        </p>
      </article>

      <article class="re-card">
        <span class="re-card__tag">11:55 PM &middot; Living room &amp; study</span>
        <h2>Hold the time.</h2>
        <p>
          Saturday at noon fits your calendar. The request goes to the listing
          team for approval. Your CRM gets the notes and a follow-up task.
        </p>
      </article>

      <article class="re-card">
        <span class="re-card__tag">7:00 AM &middot; Terrace</span>
        <h2>Start with the brief.</h2>
        <p>
          Over coffee, you see the showing status, past leads due for a call and
          one question only you can answer: would the seller consider an offer?
        </p>
      </article>
    </div>
  </section>
  <section class="custom">
    <p class="eyebrow">Custom brokerage software</p>
    <h2>What happens before a listing goes live?</h2>
    <p>When photos, approvals and listing notes live in separate inboxes, a private portal can give your team one place to review each property. We can connect it to your inventory and build a branded presentation for buyers.</p>
    <a class="btn btn--solid" href="/contact">Plan a custom build &rarr;</a>
  </section>
  <IndustryClose {faqs} heading="Keep the negotiation yours."
    note="Nothing goes out as you without your OK. Your AI Employee never negotiates. We check your approval rules alongside the hours you could save."
    rows={[
      ["First reply", "Time between portal alert and response"],
      ["After hours", "Inquiries left until the next shift"],
      ["Follow-up", "Showing requests missing a next step"],
      ["Past leads", "Contacts due for a personal call"]
    ]} />
</main>

<MobileActionBar href="/audit#book" label="Book My AI Audit" />

<style>
  .re-page {
    background: var(--tone-void);
    color: var(--text);
  }

  /* ═══ HERO — full-bleed architectural glass villa ═══ */
  .re-hero {
    position: relative;
    width: 100%;
    height: 92svh;
    min-height: 620px;
    max-height: 940px;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: #1b1315;
    isolation: isolate;
  }

  .re-hero__media {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .room-track {
    position: absolute; z-index: 3; right: var(--gutter); bottom: max(7rem, 12%);
    display: flex; align-items: center; gap: 1rem; color: white;
    text-shadow: 0 1px 5px black;
  }
  .room-track button {
    display: grid; place-items: center; width: 48px; height: 48px;
    background: rgb(15 11 18 / 0.36); border: 1px solid rgb(255 255 255 / .6);
    border-radius: 50%; cursor: pointer; color: white; backdrop-filter: blur(8px);
  }
  .room-track button:hover { background: rgb(15 11 18 / .7); }
  .room-track small { font: .74rem var(--font-mono); letter-spacing: .15em; text-transform: uppercase; }
  .room-track span { display: block; font: 400 1.25rem/1.6 var(--font-display); }
  .track { display: flex; gap: 5px; margin-top: 8px; width: 270px; }
  .track i { height: 2px; flex: 1; background: rgb(255 255 255 / .35); }
  .track .lit { background: #ffdeb8; box-shadow: 0 0 10px #ffb768; }
  .story { max-width: 1280px; margin: 0 auto 3rem; }
  .story h2 { font-size: var(--text-3xl); font-weight: 500; margin: 1rem 0; }
  .story p:last-child { max-width: 67ch; font-size: var(--text-lg); }
  .custom { max-width: 1360px; padding: var(--sp-section) var(--gutter); margin: auto; }
  .custom h2 { font-size: var(--text-3xl); max-width: 24ch; margin-top: 1rem; }
  .custom p:not(.eyebrow) { max-width: 62ch; font-size: var(--text-lg); margin-bottom: 2rem; }
  a.re-hero__note { display: inline-flex; align-items: center; text-underline-offset: .35rem; }

  /* Subtle warm left atmospheric scrim keeps white editorial type crisp over golden sunset
     while preserving the glowing cantilevered glass villa on the right. */
  .re-hero__scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        102deg,
        rgb(24 15 19 / 0.76) 0%,
        rgb(28 17 21 / 0.62) 38%,
        rgb(24 15 18 / 0.12) 64%,
        rgb(18 12 16 / 0.08) 100%
      ),
      linear-gradient(
        to bottom,
        rgb(20 13 17 / 0.34) 0%,
        transparent 24%,
        transparent 80%,
        rgb(22 14 17 / 0.38) 100%
      );
  }

  :global([data-theme="dark"]) .re-hero__media {
    filter: brightness(0.76) contrast(1.12) saturate(0.92);
  }

  :global([data-theme="original"]) .re-hero__media {
    filter: brightness(0.62) contrast(1.15) saturate(0.72);
  }

  .re-hero__inner {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 6rem clamp(1.25rem, 4.5vw, 4.5rem) 3.5rem;
  }

  .re-hero__copy {
    max-width: min(44vw, 540px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1.2rem;
  }

  .re-hero__eyebrow {
    margin: 0;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: rgb(255 218 196 / 0.9);
    text-shadow: 0 1px 12px rgb(12 12 20 / 0.45);
  }

  :global([data-theme="original"]) .re-hero__eyebrow {
    color: var(--green);
  }

  .re-hero h1 {
    text-wrap: balance;
    font-family: var(--font-display);
    font-size: clamp(2.55rem, 4.2vw, 4.35rem);
    font-weight: 300;
    line-height: 1.07;
    letter-spacing: -0.025em;
    color: #fbf7f2;
    margin: 0;
    text-shadow: 0 2px 26px rgb(10 12 22 / 0.42);
  }

  .re-hero__lead {
    margin: 0;
    max-width: 48ch;
    font-family: var(--font-display);
    font-size: clamp(0.95rem, 1.08vw, 1.08rem);
    font-weight: 300;
    line-height: 1.58;
    color: #fbf7f2;
    text-shadow: 0 1px 14px rgb(10 12 22 / 0.45);
  }

  .re-hero__actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
    margin-top: 1.65rem;
  }

  /* Liquid glass SVG-filter hero CTA — translucent crystal bevels & snappy spring hover */
  .re-cta {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.98rem 2.25rem;
    border-radius: 1px;
    border: 1px solid rgb(255 255 255 / 0.24);
    border-top-color: rgb(255 255 255 / 0.48);
    border-left-color: rgb(255 255 255 / 0.34);
    background: linear-gradient(
      135deg,
      rgb(255 255 255 / 0.13) 0%,
      rgb(255 248 242 / 0.04) 48%,
      rgb(255 255 255 / 0.06) 100%
    );
    backdrop-filter: url(#re-liquid-glass) brightness(1.06) saturate(1.36);
    color: #ffffff;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 0.98rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    box-shadow:
      inset 0 1px 1px rgb(255 255 255 / 0.46),
      inset 0 -1px 4px rgb(255 212 184 / 0.16),
      inset 1px 0 4px rgb(255 255 255 / 0.16),
      inset -1px 0 4px rgb(132 232 223 / 0.16),
      0 12px 30px -12px rgb(10 5 8 / 0.48);
    transition:
      transform 0.32s cubic-bezier(0.22, 1.35, 0.36, 1),
      background 0.2s var(--ease-out),
      border-color 0.2s var(--ease-out),
      box-shadow 0.2s var(--ease-out);
  }

  @supports not (backdrop-filter: url(#re-liquid-glass)) {
    .re-cta {
      -webkit-backdrop-filter: blur(12px) saturate(1.35);
      backdrop-filter: blur(12px) saturate(1.35);
    }
  }

  .re-cta::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      115deg,
      rgb(255 255 255 / 0.18) 0%,
      rgb(255 255 255 / 0.03) 34%,
      transparent 54%,
      rgb(255 224 196 / 0.08) 82%,
      rgb(134 234 226 / 0.1) 100%
    );
    pointer-events: none;
  }

  .re-cta::after {
    content: "";
    position: absolute;
    inset: -30% -60%;
    background: linear-gradient(
      108deg,
      transparent 40%,
      rgb(255 255 255 / 0.28) 50%,
      transparent 60%
    );
    transform: translateX(-55%);
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  .re-cta__label {
    position: relative;
    z-index: 1;
    text-shadow: 0 1px 14px rgb(14 8 10 / 0.62);
  }

  .re-cta:hover {
    transform: scale(1.045);
    background: linear-gradient(
      135deg,
      rgb(255 255 255 / 0.18) 0%,
      rgb(255 248 242 / 0.07) 48%,
      rgb(255 255 255 / 0.1) 100%
    );
    border-color: rgb(255 255 255 / 0.58);
    box-shadow:
      inset 0 1px 1.5px rgb(255 255 255 / 0.62),
      inset 0 -2px 6px rgb(255 212 184 / 0.24),
      inset 2px 0 6px rgb(255 255 255 / 0.22),
      inset -2px 0 6px rgb(132 232 223 / 0.24),
      0 16px 36px -10px rgb(244 132 178 / 0.26);
  }

  .re-cta:hover::after {
    transform: translateX(55%);
  }

  .re-cta:active {
    transform: scale(0.985);
  }

  :global([data-theme="original"]) .re-cta {
    border-radius: 999px;
    background: var(--green);
    border-color: var(--green);
    color: #000000;
    font-weight: 600;
    backdrop-filter: none;
    box-shadow: none;
  }

  :global([data-theme="original"]) .re-cta::before,
  :global([data-theme="original"]) .re-cta::after {
    display: none;
  }

  :global([data-theme="original"]) .re-cta__label {
    text-shadow: none;
  }

  .re-hero__note {
    margin: 0;
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 300;
    color: #fbf7f2;
    text-shadow: 0 1px 10px rgb(10 12 22 / 0.45);
  }

  /* ═══ INTEGRATIONS LOGO STRIP (below hero, above next section) ═══ */
  .re-integrations {
    position: relative;
    padding: clamp(1.8rem, 3.6vh, 2.75rem) var(--gutter);
    background: var(--tone-void);
    border-bottom: 1px solid var(--line);
  }

  .re-integrations__inner {
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    gap: 1.25rem;
    text-align: center;
  }

  .re-integrations__head {
    display: grid;
    gap: 0.5rem;
    justify-items: center;
  }

  .re-integrations__eyebrow {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--green);
  }

  .re-integrations__sub {
    margin: 0;
    max-width: 74ch;
    font-size: 1rem;
    color: var(--text-dim);
    line-height: 1.55;
  }

  .re-logos {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 0.9rem;
  }

  .re-logo-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.56rem;
    padding: .8rem .5rem;
    background: var(--surface-card);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    color: var(--text-hi);
    --lw-ink: #e8f3ee;
    transition: transform 0.25s var(--ease-out),
      border-color 0.25s var(--ease-out),
      box-shadow 0.25s var(--ease-out);
  }

  :global([data-theme="light"]) .re-logo-tile {
    --lw-ink: #233d2d;
  }

  :global([data-theme="original"]) .re-logo-tile {
    background: rgb(255 255 255 / 0.03);
  }

  .re-logo-tile:hover {
    border-color: var(--line-green);
    transform: translateY(-2px);
  }

  .re-logo-mark {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 30px;
    color: var(--text-hi);
  }

  .re-logo-mark :global(svg) {
    max-width: 106px;
    max-height: 27px;
    width: auto;
    height: auto;
    display: block;
  }

  .re-logo-mark--fub :global(svg) {
    max-height: 29px;
  }

  .re-logo-mark--dotloop :global(svg) {
    max-height: 30px;
  }

  .re-logo-mark--skyslope :global(svg) {
    max-height: 18px;
    max-width: 112px;
  }

  .re-logo-mark--boldtrail :global(svg) {
    max-height: 19px;
    max-width: 109px;
  }

  .re-logo-mark--lofty :global(svg) {
    max-height: 22px;
    max-width: 94px;
  }

  .re-logo-mark--lonewolf :global(svg) {
    max-height: 19px;
    max-width: 109px;
  }

  .re-logo-meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.12rem;
  }

  .re-logo-name {
    font-family: var(--font-display);
    font-size: 0.82rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: var(--text-dim);
  }

  .re-logo-role {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  .re-integrations__foot {
    margin: 0;
    font-size: .86rem;
    color: var(--text-dim);
  }

  /* ═══ CAPABILITY CARDS ═══ */
  .re-grid-band {
    padding: var(--sp-section) var(--gutter);
    background: var(--tone-panel);
  }

  .re-grid-band__inner {
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .re-card {
    padding: 2rem;
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    background: var(--surface-card);
    display: grid;
    gap: 0.85rem;
    align-content: start;
  }

  :global([data-theme="original"]) .re-card {
    background: rgb(255 255 255 / 0.02);
  }

  .re-card__tag {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--green);
  }

  .re-card h2 {
    font-size: var(--text-xl);
    font-weight: 500;
    color: var(--text-hi);
  }

  .re-card p {
    margin: 0;
    color: var(--text-dim);
    line-height: 1.65;
  }

  /* ═══ LIGHT THEME: Luminous Sunset Glass Continuity ═══ */
  :global([data-theme="light"]) .re-integrations {
    background: var(--light-ground-a);
    border-top: 1px solid rgb(255 206 168 / 0.45);
    border-bottom-color: rgb(224 148 114 / 0.28);
  }

  :global([data-theme="light"]) .re-integrations::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 76px;
    background: linear-gradient(
      to bottom,
      rgb(46 42 66 / 0.14) 0%,
      rgb(255 182 146 / 0.14) 42%,
      transparent 100%
    );
    pointer-events: none;
  }

  :global([data-theme="light"]) .re-integrations__inner {
    position: relative;
    z-index: 1;
  }

  :global([data-theme="light"]) .re-logo-tile {
    background: var(--glass-bg);
    backdrop-filter: blur(20px) saturate(1.42);
    -webkit-backdrop-filter: blur(20px) saturate(1.42);
    border: 0;
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
  }

  :global([data-theme="light"]) .re-logo-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: var(--glass-edge);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  :global([data-theme="light"]) .re-logo-tile:hover {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .re-logo-tile:hover::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .re-grid-band {
    background: var(--light-ground-b);
  }

  :global([data-theme="light"]) .re-card {
    position: relative;
    background: var(--glass-bg);
    backdrop-filter: blur(22px) saturate(1.45);
    -webkit-backdrop-filter: blur(22px) saturate(1.45);
    border: 0;
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .re-card::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: var(--glass-edge);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  :global([data-theme="light"]) .re-card:hover,
  :global([data-theme="light"]) .re-card:focus-within {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .re-card:hover::before,
  :global([data-theme="light"]) .re-card:focus-within::before {
    background: var(--glass-edge-hover);
  }

  /* ═══ RESPONSIVE ═══ */
  @media (max-width: 1120px) {
    .re-logos {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (max-width: 820px) {
    .re-hero {
      height: auto;
      min-height: max(760px, 96svh);
      align-items: flex-start;
    }

    .re-hero { background: #100e18; }
    .re-hero__media { --villa-position: 73% 50%; bottom: 28%; }
    .re-cta { backdrop-filter: blur(10px); }
    .room-track { bottom: 1.6rem; right: auto; left: 1.35rem; gap: .7rem; }
    .room-track span { font-size: 1rem; }
    .room-track small { font-size: .66rem; }
    .track { width: min(215px, 54vw); }

    .re-hero__scrim {
      background: linear-gradient(
        to bottom,
        rgb(16 18 30 / .78), rgb(18 20 34 / .6) 35%,
        transparent 50%, transparent 64%, rgb(16 14 24 / .85) 76%, #100e18
      );
    }

    .re-hero__inner {
      padding: 6.2rem 1.35rem 7.5rem;
      min-height: inherit;
      display: flex;
    }

    .re-hero__copy {
      max-width: 100%;
    }
    .re-hero h1 { font-size: clamp(2rem, 8.9vw, 2.55rem); max-width: 17ch; }
    .booking { margin-top: auto; padding-top: 12rem; }

    .re-grid-band__inner {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 760px) {

    .re-logo-tile {
      gap: 0.46rem;
      padding: 0.9rem 0.62rem 0.78rem;
    }

    .re-logo-mark {
      height: 28px;
    }

    .re-logo-mark :global(svg) {
      max-width: 99px;
      max-height: 25px;
    }

    .re-logo-mark--fub :global(svg) {
      max-height: 27px;
    }

    .re-logo-mark--dotloop :global(svg) {
      max-height: 28px;
    }

    .re-logo-mark--skyslope :global(svg) {
      max-height: 16px;
      max-width: 105px;
    }

    .re-logo-mark--boldtrail :global(svg) {
      max-height: 18px;
      max-width: 102px;
    }

    .re-logo-mark--lofty :global(svg) {
      max-height: 21px;
      max-width: 88px;
    }

    .re-logo-mark--lonewolf :global(svg) {
      max-height: 18px;
      max-width: 102px;
    }

    .re-logo-role {
      letter-spacing: 0.1em;
    }
  }

  @media (max-width: 560px) {
    .re-logos {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.72rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .room-track { display: none; }
    .re-logo-tile:hover {
      transform: none;
    }
  }
</style>
