<script>
  import Seo from "$lib/Seo.svelte";
  import MobileActionBar from "$lib/MobileActionBar.svelte";

  const integrations = [
    {
      id: "fub",
      name: "Follow Up Boss",
      role: "CRM",
    },
    {
      id: "kvcore",
      name: "kvCORE",
      role: "Brokerage OS",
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
          <a class="re-cta" href="/audit#book">Book My AI Audit</a>
          <p class="re-hero__note">5+ hours found or you don't pay.</p>
        </div>
      </div>
    </div>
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
          <li class="re-logo-tile">
            <span class="re-logo-mark" aria-hidden="true">
              {#if item.id === "fub"}
                <!-- Follow Up Boss: bold geometric forward-chevron monogram -->
                <svg viewBox="0 0 32 32" fill="none">
                  <rect x="3" y="3" width="26" height="26" rx="4" stroke="currentColor" stroke-width="1.6" opacity="0.35" />
                  <path d="M10 11h12M10 16h9M10 21l5-5" stroke="currentColor" stroke-width="2.1" stroke-linecap="square" />
                  <path d="M19 19l3 3 4-5" stroke="var(--accent-cyan, currentColor)" stroke-width="2" stroke-linecap="square" />
                </svg>
              {:else if item.id === "kvcore"}
                <!-- kvCORE: architectural interlocking core cube -->
                <svg viewBox="0 0 32 32" fill="none">
                  <polygon points="16,4 27,10.5 27,21.5 16,28 5,21.5 5,10.5" stroke="currentColor" stroke-width="1.7" />
                  <polygon points="16,10 22,13.5 22,18.5 16,22 10,18.5 10,13.5" fill="var(--accent-fuchsia, currentColor)" fill-opacity="0.18" stroke="var(--accent-fuchsia, currentColor)" stroke-width="1.6" />
                </svg>
              {:else if item.id === "lofty"}
                <!-- Lofty: ascending architectural twin spire / roofline -->
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M6 25V12l10-6 10 6v13" stroke="currentColor" stroke-width="1.8" stroke-linejoin="miter" />
                  <path d="M12 25v-8l4-2.5 4 2.5v8" stroke="var(--accent-cyan, currentColor)" stroke-width="1.8" />
                </svg>
              {:else if item.id === "dotloop"}
                <!-- Dotloop: continuous twin-loop signing node -->
                <svg viewBox="0 0 32 32" fill="none">
                  <circle cx="11.5" cy="16" r="6" stroke="currentColor" stroke-width="1.9" />
                  <circle cx="20.5" cy="16" r="6" stroke="var(--accent-fuchsia, currentColor)" stroke-width="1.9" />
                  <circle cx="16" cy="16" r="1.8" fill="currentColor" />
                </svg>
              {:else if item.id === "skyslope"}
                <!-- SkySlope: precision upward slope / peak mark -->
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M5 23L15.5 9l5.5 7 6-5" stroke="currentColor" stroke-width="1.9" stroke-linecap="square" stroke-linejoin="miter" />
                  <path d="M5 25.5h22" stroke="var(--accent-cyan, currentColor)" stroke-width="1.5" opacity="0.7" />
                </svg>
              {:else}
                <!-- Lone Wolf: faceted geometric crest -->
                <svg viewBox="0 0 32 32" fill="none">
                  <path d="M7 8l4 5h10l4-5-1.5 12L16 26l-7.5-6L7 8z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="miter" />
                  <path d="M12 16l4 3 4-3" stroke="var(--accent-fuchsia, currentColor)" stroke-width="1.6" />
                </svg>
              {/if}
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

  .re-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.92rem 2.1rem;
    border-radius: 1px;
    border: 1px solid rgb(251 247 242 / 0.58);
    background: rgb(18 20 32 / 0.4);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #fbf7f2;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 0.98rem;
    font-weight: 500;
    letter-spacing: 0.015em;
    transition: background var(--dur-micro) var(--ease-out),
      border-color var(--dur-micro) var(--ease-out),
      box-shadow var(--dur-micro) var(--ease-out);
  }

  .re-cta:hover {
    background: rgb(251 247 242 / 0.16);
    border-color: rgb(251 247 242 / 0.92);
    box-shadow: 0 0 24px rgb(244 132 178 / 0.24);
  }

  :global([data-theme="original"]) .re-cta {
    border-radius: 999px;
    background: var(--green);
    border-color: var(--green);
    color: #000000;
    font-weight: 600;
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
    font-size: var(--text-xs);
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--green);
  }

  .re-integrations__sub {
    margin: 0;
    max-width: 56ch;
    font-size: var(--text-sm);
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
    gap: 0.65rem;
    padding: 1.25rem 0.85rem;
    background: var(--surface-card);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    color: var(--text-hi);
    transition: transform 0.25s var(--ease-out),
      border-color 0.25s var(--ease-out),
      box-shadow 0.25s var(--ease-out);
  }

  :global([data-theme="original"]) .re-logo-tile {
    background: rgb(255 255 255 / 0.03);
  }

  .re-logo-tile:hover {
    border-color: var(--line-green);
    transform: translateY(-2px);
  }

  .re-logo-mark {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    color: var(--text-hi);
  }

  .re-logo-mark svg {
    width: 30px;
    height: 30px;
    display: block;
  }

  .re-logo-meta {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.14rem;
  }

  .re-logo-name {
    font-family: var(--font-display);
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: var(--text-hi);
    white-space: nowrap;
  }

  .re-logo-role {
    font-family: var(--font-mono);
    font-size: 0.6rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-faint);
  }

  .re-integrations__foot {
    margin: 0;
    font-family: var(--font-mono);
    font-size: 0.68rem;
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

  @media (max-width: 560px) {
    .re-logos {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .re-logo-tile:hover {
      transform: none;
    }
  }
</style>
