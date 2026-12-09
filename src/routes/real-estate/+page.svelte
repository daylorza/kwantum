<script>
  import Seo from "$lib/Seo.svelte";
  import MobileActionBar from "$lib/MobileActionBar.svelte";
  import LiquidGlassFilter from "$lib/LiquidGlassFilter.svelte";
  import fubSvg from "$lib/assets/brokerage/fub.svg?raw";
  import boldtrailSvg from "$lib/assets/brokerage/boldtrail.svg?raw";
  import loftySvg from "$lib/assets/brokerage/lofty.svg?raw";
  import dotloopSvg from "$lib/assets/brokerage/dotloop.svg?raw";
  import skyslopeSvg from "$lib/assets/brokerage/skyslope.svg?raw";
  import lonewolfSvg from "$lib/assets/brokerage/lonewolf.svg?raw";

  const integrations = [
    {
      id: "fub",
      name: "Follow Up Boss",
      role: "CRM",
      svg: fubSvg,
    },
    {
      id: "boldtrail",
      name: "BoldTrail",
      role: "kvCORE · Brokerage OS",
      svg: boldtrailSvg,
    },
    {
      id: "lofty",
      name: "Lofty",
      role: "CRM & IDX",
      svg: loftySvg,
    },
    {
      id: "dotloop",
      name: "Dotloop",
      role: "Transactions",
      svg: dotloopSvg,
    },
    {
      id: "skyslope",
      name: "SkySlope",
      role: "Compliance",
      svg: skyslopeSvg,
    },
    {
      id: "lonewolf",
      name: "Lone Wolf",
      role: "Back Office",
      svg: lonewolfSvg,
    },
  ];
</script>

<Seo
  title="Real Estate SaaS & AI Employees | Kwantum Tech"
  description="Custom SaaS and AI Employees for real estate teams — answering leads, booking showings, and following up automatically with custom brokerage software integrations."
  image="/assets/og/og-real-estate.png"
  imageAlt="Kwantum Tech — SaaS & AI Employees for Real Estate"
/>

<svelte:head>
  <link
    rel="preload"
    as="image"
    href="/assets/images/hero-real-estate-villa.avif"
    type="image/avif"
    fetchpriority="high"
  />
</svelte:head>

<main class="re-page">
  <!-- ══ 1 · FULL-BLEED ARCHITECTURAL HERO ══ -->
  <section class="re-hero" aria-labelledby="re-hero-title">
    <div class="re-hero__media" aria-hidden="true">
      <picture class="re-hero__picture">
        <source srcset="/assets/images/hero-real-estate-villa.avif" type="image/avif" />
        <source srcset="/assets/images/hero-real-estate-villa.webp" type="image/webp" />
        <img
          class="re-hero__img"
          src="/assets/images/hero-real-estate-villa.jpg"
          alt=""
          width="2720"
          height="1530"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <div class="re-hero__scrim"></div>
    </div>

    <div class="re-hero__inner">
      <div class="re-hero__copy">
        <p class="re-hero__eyebrow">Real Estate</p>
        <h1 id="re-hero-title">
          SaaS and<br />
          AI Employees<br />
          for real estate.
        </h1>
        <p class="re-hero__lead">
          Custom software that answers leads, books showings, and follows up —
          built for brokerages and teams that cannot afford missed inquiries.
        </p>
        <div class="re-hero__actions">
          <a class="re-cta" href="/audit#book">
            <span class="re-cta__label">Book My AI Audit</span>
          </a>
          <p class="re-hero__note">5+ hours found or you don't pay.</p>
        </div>
      </div>
    </div>

    <LiquidGlassFilter id="re-liquid-glass" scale={0.8} />
  </section>

  <!-- ══ 2 · BROKERAGE INTEGRATIONS LOGO STRIP ══ -->
  <section class="re-integrations" aria-labelledby="re-integrations-title">
    <div class="re-integrations__inner">
      <div class="re-integrations__head">
        <p id="re-integrations-title" class="re-integrations__eyebrow">
          Custom integrations with your favorite software
        </p>
        <p class="re-integrations__sub">
          Wired directly into the CRM, transaction, and back-office tools your brokerage already runs.
        </p>
      </div>

      <ul class="re-logos" aria-label="Supported real estate brokerage software integrations">
        {#each integrations as item}
          <li class="re-logo-tile re-logo-tile--{item.id}">
            <span class="re-logo-mark re-logo-mark--{item.id}" aria-hidden="true">
              {@html item.svg}
            </span>
            <span class="re-logo-meta">
              <span class="re-logo-name">{item.name}</span>
              <span class="re-logo-role">{item.role}</span>
            </span>
          </li>
        {/each}
      </ul>

      <p class="re-integrations__foot">
        Plus MLS / IDX feeds, ShowingTime, Calendly, and custom webhooks.
      </p>
    </div>
  </section>

  <!-- ══ 3 · CAPABILITY CARDS ══ -->
  <section class="re-grid-band" aria-label="Real estate capabilities">
    <div class="re-grid-band__inner">
      <article class="re-card">
        <span class="re-card__tag">AI Employee</span>
        <h2>Instant lead response</h2>
        <p>
          Answers late-night and weekend inquiries in your brokerage's voice,
          qualifies intent, and hands warm prospects straight to your calendar.
        </p>
      </article>

      <article class="re-card">
        <span class="re-card__tag">Showing</span>
        <h2>Automated showing booking</h2>
        <p>
          Coordinates availability, confirms times, and sends reminders so
          showings stay on schedule without back-and-forth texting.
        </p>
      </article>

      <article class="re-card">
        <span class="re-card__tag">Follow-up</span>
        <h2>Quiet, consistent follow-up</h2>
        <p>
          Checks back in with past leads and active buyers automatically so
          warm relationships never go cold between showings.
        </p>
      </article>
    </div>
  </section>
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

  .re-hero__picture {
    display: block;
    width: 100%;
    height: 100%;
  }

  .re-hero__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 58% 50%;
    user-select: none;
    pointer-events: none;
    transition: filter 0.45s var(--ease-out);
  }

  /* Subtle warm left atmospheric scrim keeps white editorial type crisp over golden sunset
     while preserving the glowing cantilevered glass villa on the right. */
  .re-hero__scrim {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(
        102deg,
        rgb(24 15 19 / 0.64) 0%,
        rgb(28 17 21 / 0.42) 38%,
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

  :global([data-theme="dark"]) .re-hero__img {
    filter: brightness(0.76) contrast(1.12) saturate(0.92);
  }

  :global([data-theme="original"]) .re-hero__img {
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
    color: rgb(251 247 242 / 0.88);
    text-shadow: 0 1px 14px rgb(10 12 22 / 0.45);
  }

  .re-hero__actions {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.8rem;
    margin-top: 0.45rem;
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
    color: rgb(251 247 242 / 0.78);
    text-shadow: 0 1px 10px rgb(10 12 22 / 0.45);
  }

  /* ═══ INTEGRATIONS LOGO STRIP (below hero, above next section) ═══ */
  .re-integrations {
    position: relative;
    padding: clamp(2.8rem, 6vh, 4.2rem) var(--gutter);
    background: var(--tone-void);
    border-bottom: 1px solid var(--line);
  }

  .re-integrations__inner {
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    gap: 1.85rem;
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
    font-size: 0.58rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--green);
  }

  .re-integrations__sub {
    margin: 0;
    max-width: 56ch;
    font-size: 0.68rem;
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
    padding: 1.08rem 0.76rem 0.92rem;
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
    font-size: 0.64rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: var(--text-dim);
    white-space: nowrap;
  }

  .re-logo-role {
    font-family: var(--font-mono);
    font-size: 0.48rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-faint);
    white-space: nowrap;
  }

  .re-integrations__foot {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.55rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-faint);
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
      min-height: 620px;
      align-items: flex-start;
    }

    .re-hero__picture {
    display: block;
    width: 100%;
    height: 100%;
  }

  .re-hero__img {
      object-position: 68% 60%;
    }

    .re-hero__scrim {
      background: linear-gradient(
        to bottom,
        rgb(16 18 30 / 0.78) 0%,
        rgb(18 20 34 / 0.56) 52%,
        rgb(16 14 24 / 0.25) 100%
      );
    }

    .re-hero__inner {
      padding: 6.2rem 1.35rem 3.5rem;
    }

    .re-hero__copy {
      max-width: 100%;
    }

    .re-grid-band__inner {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 760px) {
    .re-integrations__eyebrow {
      font-size: 0.54rem;
    }

    .re-integrations__sub {
      font-size: 0.64rem;
    }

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

    .re-logo-name {
      font-size: 0.6rem;
    }

    .re-logo-role {
      font-size: 0.45rem;
      letter-spacing: 0.1em;
    }

    .re-integrations__foot {
      font-size: 0.51rem;
    }
  }

  @media (max-width: 560px) {
    .re-logos {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.72rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .re-logo-tile:hover {
      transform: none;
    }
  }
</style>
