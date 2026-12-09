<script>
  import Seo from "$lib/Seo.svelte";
  import SunsetHero from "$lib/SunsetHero.svelte";
  import OriginalHero from "$lib/OriginalHero.svelte";
  import MobileActionBar from "$lib/MobileActionBar.svelte";
  import { reveal, revealChildren, rollNumber } from "$lib/motion.js";
  import { themeState } from "$lib/theme.svelte.js";
  import {
    organizationSchema,
    websiteSchema,
    professionalServiceSchema,
  } from "$lib/seo/schema.js";

  const calendly = "https://calendly.com/kwantumconsulting/30min";
  let theme = $derived(themeState.current);

  const industries = [
    "Real Estate & Brokerages",
    "Med Spas & Clinics",
    "Home Services",
    "Professional Practices",
    "Web3 & DeFi",
  ];

  /* Illustrative engagement report — same artifact language as the brand's
     LinkedIn report concept. Numbers are deliberately generic. */
  const scorecard = [
    { area: "Lead follow-up", before: "F", tone: "f", after: "A+" },
    { area: "Invoicing & chasing", before: "D", tone: "d", after: "A+" },
    { area: "Scheduling", before: "C", tone: "c", after: "A" },
    { area: "Reporting", before: "D", tone: "d", after: "A" },
  ];

  const process = [
    {
      day: "Day 0",
      title: "Scoping call",
      copy: "30 minutes. You describe how the business runs; we ask the engineering questions. Free either way.",
      pay: "$0",
    },
    {
      day: "Day 1",
      title: "Scope signed, build starts",
      copy: "Written scope: included, excluded, timeline, fixed price. If it doesn't make sense, walk away having paid nothing.",
      pay: "40%",
    },
    {
      day: "Day ~10",
      title: "Mid-build demo",
      copy: "Demos every few days along the way. The second payment lands only after you've seen it working — not before.",
      pay: "30%",
    },
    {
      day: "Day 21",
      title: "Release 1 ships",
      copy: "Deployed, documented, handed off. Production-ready core — Releases 2 and 3 add depth once it's earning.",
      pay: "30%",
    },
  ];
</script>

<Seo
  title="Kwantum Tech | SaaS & AI Tools for Your Small Business"
  description="Custom software and AI Tools for your small business — answering leads, booking appointments, and following up."
  image="/assets/og/og-home.png"
  keywords={[
    "software engineering firm",
    "SaaS for small business",
    "AI Tools",
    "small business automation",
    "custom web development",
    "custom mobile app development",
    "AI Audit",
  ]}
  schema={[organizationSchema, websiteSchema, professionalServiceSchema]}
/>

<svelte:head>
  <link
    rel="preload"
    as="image"
    href="/assets/images/hero-sunset-glass-mobile.avif"
    type="image/avif"
    media="(max-width: 760px)"
    fetchpriority="high"
  />
  <link
    rel="preload"
    as="image"
    href="/assets/images/hero-sunset-glass-clean.avif"
    type="image/avif"
    media="(min-width: 761px)"
    fetchpriority="high"
  />
</svelte:head>

<main class="page">
  <!-- ══ 1 · HERO — adapts to Light (Sunset), Dark (Midnight Glass), or Original ══ -->
  {#if theme === "original"}
    <OriginalHero />
  {:else}
    <SunsetHero variant={theme} />
  {/if}

  <!-- ══ 2 · PROOF — tone: paper ══ -->
  <section class="proof" aria-labelledby="proof-title">
    <div class="proof__inner">
      <header class="proof__head" use:reveal>
        <p class="eyebrow proof__eyebrow">The AI Audit</p>
        <h2 id="proof-title">Every AI Audit ends in a report like this.</h2>
        <p class="proof__lead">
          45 minutes of your time going in, a written scorecard coming out. No
          adjectives — the numbers carry the argument.
          <a class="proof__link" href="/audit">About the AI Audit →</a>
        </p>
      </header>

      <div class="report" use:reveal={{ delay: 120 }}>
        <div class="report__bar">
          <span>AI AUDIT · EFFICIENCY SCORECARD</span>
          <span class="report__tag">ILLUSTRATIVE</span>
        </div>
        <ul class="report__rows">
          {#each scorecard as row}
            <li class="report__row">
              <span class="report__area">{row.area}</span>
              <span class="report__grades">
                <b class="grade grade--{row.tone}">{row.before}</b>
                <svg class="grade__arrow" viewBox="0 0 24 8" aria-hidden="true"><path d="M0 4h20m0 0-4-3.2M20 4l-4 3.2" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>
                <b class="grade grade--a">{row.after}</b>
              </span>
            </li>
          {/each}
        </ul>
        <div class="report__strip">
          <span class="report__strip-label">Hours handed back</span>
          <span class="report__strip-value">
            <b use:rollNumber={{ to: 7 }}>7</b>&nbsp;/ week
          </span>
        </div>
        <p class="report__note">
          Illustrative — your report reflects your business.
        </p>
      </div>

      <ul class="proof__facts" use:revealChildren={{ step: 90 }}>
        <li>45 minutes</li>
        <li>One written plan</li>
        <li>5+ hours found or you don't pay</li>
        <li>By an engineer, not a salesperson</li>
      </ul>
    </div>
  </section>

  <!-- ══ 3 · SERVICES — tone: dark panel ══ -->
  <section class="services" id="services" aria-labelledby="services-title">
    <div class="services__inner">
      <header use:reveal>
        <p class="eyebrow">What We Solve</p>
        <h2 id="services-title">Elite challenges require elite execution.</h2>
        <p class="services__lead">
          Targeted builds and optimizations that deliver breakthrough
          performance, flawless design, and absolute discretion.
        </p>
      </header>

      <div class="services__grid" use:revealChildren={{ step: 100 }}>
        <article>
          <span class="services__no">01</span>
          <h3>Custom Mobile &amp; Web Apps</h3>
          <p>
            Custom-built applications that load instantly, look impeccable, and
            keep your operations private.
          </p>
          <a class="services__link" href="/apps">
            Scoped in writing · Release 1 in 21 days
            <span class="services__arrows" aria-hidden="true"><i>→</i><i>→</i></span>
          </a>
        </article>
        <article>
          <span class="services__no">02</span>
          <h3>AI Customization</h3>
          <p>
            Custom AI Employees trained on your documents and workflows to cut
            busywork and help your team focus on higher-value work.
          </p>
          <a class="services__link" href="/ai-agents">
            Meet the AI Employees
            <span class="services__arrows" aria-hidden="true"><i>→</i><i>→</i></span>
          </a>
        </article>
        <article>
          <span class="services__no">03</span>
          <h3>Private &amp; Secure Tools</h3>
          <p>
            Discreet, fortified solutions for sensitive operations — from
            finance and crypto to scheduling and proprietary workflows.
          </p>
        </article>
        <article>
          <span class="services__no">04</span>
          <h3>Performance Overhauls</h3>
          <p>
            Transforming slow or legacy systems into high-speed, modern
            infrastructure that meets the highest standards.
          </p>
        </article>
      </div>

      <p class="services__industries" use:reveal>
        <span class="services__industries-label">Industries</span>
        {#each industries as ind, i}
          {#if i > 0}<span class="hero__tick-sep" aria-hidden="true">/</span>{/if}
          <span>{ind}</span>
        {/each}
      </p>
    </div>
  </section>

  <!-- ══ 4 · PROCESS — tone: paper ══ -->
  <section class="process" aria-labelledby="process-title">
    <div class="process__inner">
      <header use:reveal>
        <p class="eyebrow proof__eyebrow">How it runs</p>
        <h2 id="process-title">Twenty-one days, four milestones, zero mystery.</h2>
        <p class="process__lead">
          The same engagement whatever we build for you — web apps, mobile
          apps, custom software, workflow automations.
        </p>
      </header>

      <ol class="process__steps" use:revealChildren={{ step: 120 }}>
        {#each process as step}
          <li class="process__step">
            <span class="process__day">{step.day}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
            <span class="process__pay" class:process__pay--zero={step.pay === "$0"}>{step.pay}</span>
          </li>
        {/each}
      </ol>

      <p class="process__more" use:reveal>
        The full walkthrough — drawings, guarantee, and the working demo — is on
        <a href="/apps">the Apps page</a>.
      </p>
    </div>
  </section>

  <!-- ══ 5 · AI AUDIT CTA — tone: void ══ -->
  <section class="audit" aria-labelledby="audit-title">
    <div class="audit__inner">
      <div class="audit__copy" use:revealChildren={{ step: 100 }}>
        <p class="eyebrow">New · AI Audit</p>
        <h2 id="audit-title">Automate your <em class="audit__key">to-do list.</em></h2>
        <p>
          The AI Audit finds repetitive tasks worth automating to make your
          business more efficient — 45 minutes, one written plan, 5+ hours back
          a week.
        </p>
        <a class="btn btn--solid" href="/audit#book">Get your AI Audit</a>
      </div>
      <div class="audit__stat" use:reveal={{ delay: 150 }}>
        <span class="audit__stat-label">Hours handed back</span>
        <span class="audit__stat-value"><b use:rollNumber={{ to: 7 }}>7</b> / week</span>
        <span class="audit__stat-note">Illustrative — your report reflects your business.</span>
      </div>
    </div>
  </section>
</main>

<MobileActionBar
  href={theme === "original" ? calendly : "/audit#book"}
  label={theme === "original" ? "Book a Strategy Call" : "Book My AI Audit"}
/>

<style>
  .page {
    background: var(--tone-void);
  }

  .hero__tick-sep {
    color: var(--green-soft);
  }

  /* ═══ PROOF (paper) ═══ */
  .proof {
    background: var(--tone-paper);
    color: var(--ink);
  }

  .proof__inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-section) var(--gutter);
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: var(--sp-5);
    align-items: center;
  }

  .proof__head h2 {
    color: var(--ink);
    font-size: var(--text-3xl);
    font-weight: 600;
    letter-spacing: -0.025em;
    max-width: 18ch;
    margin: var(--sp-2) 0 var(--sp-3);
  }

  .proof__eyebrow {
    color: var(--ink-dim);
  }

  .proof__eyebrow::before {
    content: "▸ ";
    color: var(--green-on-paper);
  }

  .proof__lead {
    color: var(--ink-dim);
    max-width: 44ch;
    line-height: 1.7;
    margin: 0;
  }

  .proof__link {
    display: block;
    width: fit-content;
    margin-top: 0.8rem;
    color: var(--ink);
    font-weight: 600;
    text-decoration-color: var(--green-on-paper);
    text-underline-offset: 3px;
  }

  .proof__facts {
    grid-column: 1 / -1;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.7rem 2.4rem;
    margin: 0;
    padding: var(--sp-3) 0 0;
    border-top: 1px solid var(--line-ink);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ink-dim);
  }

  .proof__facts li::before {
    content: "✓ ";
    color: var(--green-on-paper);
  }

  /* the report artifact — card surface adapts per theme */
  .report {
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    box-shadow: 0 24px 60px -30px rgb(11 19 13 / 0.25);
    overflow: hidden;
  }

  .report__bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.9rem 1.4rem;
    background: var(--chip-bg);
    color: var(--chip-text);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.2em;
  }

  .report__tag {
    color: var(--chip-muted);
    font-size: 0.62rem;
    border: 1px solid var(--chip-border);
    padding: 0.15rem 0.5rem;
    border-radius: 2px;
  }

  .report__rows {
    list-style: none;
    margin: 0;
    padding: 0.4rem 1.4rem;
  }

  .report__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 0;
    border-bottom: 1px solid var(--line-ink);
    font-size: var(--text-sm);
    font-weight: 600;
  }

  .report__row:last-child {
    border-bottom: 0;
  }

  .report__grades {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
  }

  .grade {
    display: inline-grid;
    place-items: center;
    min-width: 2rem;
    height: 2rem;
    padding: 0 0.4rem;
    border-radius: 3px;
    font-family: var(--font-mono);
    font-size: 0.85rem;
  }

  .grade--f { background: var(--grade-f-bg); color: var(--grade-f-color); }
  .grade--d { background: var(--grade-d-bg); color: var(--grade-d-color); }
  .grade--c { background: var(--grade-c-bg); color: var(--grade-c-color); }

  .grade--a { background: var(--chip-bg); color: var(--chip-accent); }

  .grade__arrow {
    width: 22px;
    color: var(--ink-faint);
  }

  .report__strip {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin: 0.6rem 1.4rem 0;
    padding: 1rem 1.2rem;
    border-radius: var(--card-radius);
    background: var(--chip-bg);
    color: var(--chip-text);
  }

  .report__strip-label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--chip-muted);
  }

  .report__strip-value {
    font-family: var(--font-display);
    font-size: var(--text-xl);
    font-weight: 600;
    color: var(--chip-text);
  }

  .report__strip-value b {
    color: var(--chip-accent);
    font-size: 1.25em;
  }

  .report__note {
    margin: 0;
    padding: 0.8rem 1.4rem 1.2rem;
    font-size: 0.72rem;
    color: var(--ink-faint);
  }

  /* ═══ SERVICES ═══ */
  .services {
    background: var(--tone-panel);
    border-block: 1px solid var(--line);
  }

  .services__inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-section) var(--gutter);
  }

  .services h2 {
    font-size: var(--text-3xl);
    font-weight: 600;
    margin: var(--sp-2) 0 var(--sp-2);
    max-width: 20ch;
  }

  .services__lead {
    max-width: var(--measure);
    color: var(--text-dim);
    line-height: 1.7;
    margin: 0 0 var(--sp-5);
  }

  .services__grid {
    display: grid;
    gap: 1px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: var(--line);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    overflow: hidden;
  }

  .services__grid article {
    position: relative;
    background: var(--tone-panel);
    padding: var(--sp-4);
    display: grid;
    gap: var(--sp-2);
    align-content: start;
  }

  .services__grid article::after {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    height: 2px;
    width: 100%;
    background: var(--green);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.45s var(--ease-out);
  }

  .services__grid article:hover::after {
    transform: scaleX(1);
  }

  .services__no {
    font-family: var(--font-mono);
    color: var(--green-soft);
    letter-spacing: 0.2em;
    font-size: var(--text-sm);
  }

  .services__grid h3 {
    font-size: var(--text-xl);
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .services__grid p {
    margin: 0;
    color: var(--text-dim);
    line-height: 1.65;
  }

  .services__link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.4rem;
    color: var(--green);
    font-weight: 600;
    font-size: var(--text-sm);
    text-decoration: none;
    width: fit-content;
  }

  /* two-arrow exchange: one exits right as the next enters from the left */
  .services__arrows {
    position: relative;
    display: inline-block;
    width: 1.1em;
    height: 1em;
    overflow: hidden;
  }

  .services__arrows i {
    position: absolute;
    inset: 0;
    font-style: normal;
    transition: transform 0.3s var(--ease-out), opacity 0.3s var(--ease-out);
  }

  .services__arrows i:last-child {
    transform: translateX(-130%);
    opacity: 0;
  }

  .services__link:hover .services__arrows i:first-child {
    transform: translateX(130%);
    opacity: 0;
  }

  .services__link:hover .services__arrows i:last-child {
    transform: translateX(0);
    opacity: 1;
  }

  .services__industries {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 0.9rem;
    margin: var(--sp-5) 0 0;
    padding-top: var(--sp-3);
    border-top: 1px solid var(--line);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  .services__industries-label {
    color: var(--green);
  }

  /* ═══ PROCESS (paper) ═══ */
  .process {
    background: var(--tone-paper);
    color: var(--ink);
  }

  .process__inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-section) var(--gutter);
  }

  .process h2 {
    color: var(--ink);
    font-size: var(--text-3xl);
    font-weight: 600;
    letter-spacing: -0.025em;
    margin: var(--sp-2) 0 0;
    max-width: 22ch;
  }

  .process__lead {
    color: var(--ink-dim);
    line-height: 1.7;
    max-width: 52ch;
    margin: 1rem 0 var(--sp-5);
  }

  .process__steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--sp-4);
  }

  .process__step {
    position: relative;
    padding-top: var(--sp-3);
    border-top: 2px solid var(--line-ink);
  }

  .process__day {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-dim);
  }

  .process__step h3 {
    color: var(--ink);
    font-size: var(--text-lg);
    font-weight: 600;
    letter-spacing: -0.015em;
    margin: 0.6rem 0;
  }

  .process__step p {
    color: var(--ink-dim);
    font-size: var(--text-sm);
    line-height: 1.65;
    margin: 0 0 1rem;
  }

  .process__pay {
    display: inline-grid;
    place-items: center;
    padding: 0.3rem 0.8rem;
    border-radius: var(--btn-radius);
    background: var(--chip-bg);
    color: var(--chip-accent);
    font-family: var(--font-mono);
    font-size: var(--text-sm);
  }

  .process__pay--zero {
    background: transparent;
    border: 1px solid var(--line-ink);
    color: var(--ink-dim);
  }

  .process__more {
    margin: var(--sp-5) 0 0;
    color: var(--ink-dim);
    font-size: var(--text-sm);
  }

  .process__more a {
    color: var(--ink);
    font-weight: 600;
    text-decoration-color: var(--green-on-paper);
    text-underline-offset: 3px;
  }

  /* ═══ AI AUDIT (void) ═══ */
  .audit {
    background: var(--audit-glow), var(--tone-void);
  }

  .audit__inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-section) var(--gutter);
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    align-items: center;
    gap: var(--sp-5);
  }

  .audit h2 {
    font-size: var(--text-3xl);
    font-weight: 600;
    margin: var(--sp-2) 0;
  }

  .audit__key {
    font-style: normal;
    color: var(--green);
  }

  .audit__copy p:not(.eyebrow) {
    max-width: 46ch;
    color: var(--text-dim);
    line-height: 1.7;
    margin: 0 0 var(--sp-4);
  }

  .audit__stat {
    justify-self: end;
    display: grid;
    gap: 0.6rem;
    text-align: center;
    padding: var(--sp-4) var(--sp-4);
    border-radius: var(--card-radius);
    background: var(--chip-bg);
    border: 1px solid var(--line-green);
  }

  .audit__stat-label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--chip-muted);
  }

  .audit__stat-value {
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    font-weight: 600;
    color: var(--chip-text);
  }

  .audit__stat-value b {
    color: var(--chip-accent);
    font-size: 1.3em;
  }

  .audit__stat-note {
    font-size: 0.72rem;
    color: var(--chip-muted);
    max-width: 24ch;
    margin: 0 auto;
    line-height: 1.45;
  }

  /* ═══ RESPONSIVE — recomposed, not shrunk ═══ */

  @media (max-width: 1024px) {
    .process__steps {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 900px) {
    .proof__inner {
      grid-template-columns: 1fr;
      gap: var(--sp-4);
    }

    .audit__inner {
      grid-template-columns: 1fr;
      gap: var(--sp-4);
    }

    .audit__stat {
      justify-self: stretch;
    }
  }

  @media (max-width: 720px) {
    .services__grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .process__steps {
      grid-template-columns: 1fr;
      gap: var(--sp-3);
    }

    .process__step {
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-areas: "day pay" "title title" "copy copy";
      align-items: center;
      column-gap: 1rem;
    }

    .process__day { grid-area: day; }
    .process__pay { grid-area: pay; justify-self: end; }
    .process__step h3 { grid-area: title; }
    .process__step p { grid-area: copy; margin: 0; }
  }

  /* ═══════════════════════════════════════════════════════════════════════
     LIGHT THEME ONLY — Golden-Hour Sunset Glass Below the Hero
     Strictly scoped to [data-theme="light"] so Dark & Original stay untouched.
     ═══════════════════════════════════════════════════════════════════════ */

  :global([data-theme="light"]) .page {
    background: #fffcfa;
  }

  /* Seamless warm golden-hour fade from the bottom of the sunset hero into Proof */
  :global([data-theme="light"]) .proof {
    position: relative;
    background: var(--light-ground-a);
    border-top: 1px solid rgb(255 206 146 / 0.55);
  }

  :global([data-theme="light"]) .proof::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 112px;
    background: linear-gradient(
      to bottom,
      rgb(104 62 36 / 0.24) 0%,
      rgb(255 186 112 / 0.22) 34%,
      rgb(255 152 132 / 0.08) 68%,
      transparent 100%
    );
    pointer-events: none;
    z-index: 0;
  }

  :global([data-theme="light"]) .proof__inner {
    position: relative;
    z-index: 1;
  }

  :global([data-theme="light"]) .proof__eyebrow {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .proof__eyebrow::before {
    color: var(--accent-cyan);
  }

  :global([data-theme="light"]) .proof__link {
    text-decoration-color: var(--accent-cyan);
    transition: color var(--dur-micro) var(--ease-out);
  }

  :global([data-theme="light"]) .proof__link:hover {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .proof__facts {
    border-top-color: rgb(220 144 114 / 0.26);
  }

  :global([data-theme="light"]) .proof__facts li::before {
    color: var(--accent-cyan);
  }

  :global([data-theme="light"]) .report__bar {
    background: linear-gradient(
      112deg,
      rgb(255 246 238 / 0.92) 0%,
      rgb(255 234 226 / 0.84) 52%,
      rgb(226 250 248 / 0.9) 100%
    );
    color: #151010;
    border-bottom: 1px solid rgb(224 148 114 / 0.3);
  }

  :global([data-theme="light"]) .report__tag {
    background: rgb(255 255 255 / 0.72);
    color: var(--accent-fuchsia);
    border-color: rgb(196 40 116 / 0.3);
  }

  :global([data-theme="light"]) .report__row {
    border-bottom-color: rgb(168 96 76 / 0.14);
  }

  :global([data-theme="light"]) .grade--a {
    background: linear-gradient(135deg, rgb(14 176 168 / 0.13) 0%, rgb(56 232 222 / 0.24) 100%);
    color: #056f69;
    border: 1px solid rgb(11 158 150 / 0.38);
  }

  :global([data-theme="light"]) .report__strip {
    background: linear-gradient(
      112deg,
      rgb(255 245 236 / 0.92) 0%,
      rgb(255 234 226 / 0.8) 46%,
      rgb(218 250 248 / 0.9) 100%
    );
    color: #151010;
    border: 1px solid rgb(11 158 150 / 0.32);
    border-radius: 2px;
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.85);
  }

  :global([data-theme="light"]) .report__strip-label {
    color: rgb(21 16 16 / 0.64);
  }

  :global([data-theme="light"]) .report__strip-value {
    color: #151010;
  }

  :global([data-theme="light"]) .report__strip-value b {
    color: #078c84;
    text-shadow: 0 0 16px rgb(16 196 186 / 0.24);
  }

  /* Services: sunset glass gallery with floating frosted glass cards */
  :global([data-theme="light"]) .services {
    position: relative;
    background: var(--light-ground-b);
    border-block: 1px solid rgb(224 148 114 / 0.28);
  }

  :global([data-theme="light"]) .services__grid {
    gap: 1.35rem;
    background: transparent;
    border: 0;
    border-radius: 0;
    overflow: visible;
  }

  :global([data-theme="light"]) .services__grid article {
    position: relative;
    background: var(--glass-bg);
    backdrop-filter: blur(22px) saturate(1.45);
    -webkit-backdrop-filter: blur(22px) saturate(1.45);
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .services__grid article::before {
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
    transition: opacity 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .services__grid article:hover,
  :global([data-theme="light"]) .services__grid article:focus-within {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .services__grid article:hover::before,
  :global([data-theme="light"]) .services__grid article:focus-within::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .services__grid article::after {
    background: linear-gradient(90deg, #e89b3c 0%, #c42874 52%, #0b9e96 100%);
  }

  :global([data-theme="light"]) .services__no {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .services__link {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .services__link:hover {
    color: var(--accent-cyan);
  }

  :global([data-theme="light"]) .services__industries {
    border-top-color: rgb(220 144 114 / 0.28);
  }

  :global([data-theme="light"]) .services__industries-label {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .hero__tick-sep {
    color: var(--accent-cyan);
  }

  /* Process: luminous sunset wash + frosted glass timeline steps */
  :global([data-theme="light"]) .process {
    background: var(--light-ground-a);
    border-bottom: 1px solid rgb(224 148 114 / 0.26);
  }

  :global([data-theme="light"]) .process__steps {
    gap: 1.25rem;
  }

  :global([data-theme="light"]) .process__step {
    position: relative;
    padding: 1.65rem 1.4rem 1.5rem;
    border-top: 0;
    border-radius: 3px;
    background: var(--glass-bg);
    backdrop-filter: blur(20px) saturate(1.42);
    -webkit-backdrop-filter: blur(20px) saturate(1.42);
    box-shadow: var(--glass-shadow);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .process__step::before {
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

  :global([data-theme="light"]) .process__step::after {
    content: "";
    position: absolute;
    left: 1px;
    right: 1px;
    top: 1px;
    height: 2px;
    background: linear-gradient(90deg, rgb(232 155 60 / 0.85) 0%, rgb(196 40 116 / 0.55) 45%, rgb(11 158 150 / 0.15) 100%);
    pointer-events: none;
  }

  :global([data-theme="light"]) .process__step:hover,
  :global([data-theme="light"]) .process__step:focus-within {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .process__step:hover::before,
  :global([data-theme="light"]) .process__step:focus-within::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .process__day {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .process__pay {
    background: linear-gradient(135deg, rgb(196 40 116 / 0.10) 0%, rgb(255 186 116 / 0.16) 100%);
    color: #a61d60;
    border: 1px solid rgb(196 40 116 / 0.34);
    border-radius: 2px;
  }

  :global([data-theme="light"]) .process__pay--zero {
    background: rgb(255 255 255 / 0.72);
    border: 1px solid rgb(11 158 150 / 0.34);
    color: #067871;
  }

  /* Closing AI Audit band + frosted glass turquoise stat card */
  :global([data-theme="light"]) .audit {
    background: var(--light-ground-c);
  }

  :global([data-theme="light"]) .audit__key {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .audit__stat {
    position: relative;
    background: var(--glass-bg-strong);
    backdrop-filter: blur(24px) saturate(1.5);
    -webkit-backdrop-filter: blur(24px) saturate(1.5);
    border: 0;
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
    padding: var(--sp-4) clamp(2rem, 4vw, 3.2rem);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .audit__stat::before {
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

  :global([data-theme="light"]) .audit__stat:hover,
  :global([data-theme="light"]) .audit__stat:focus-within {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .audit__stat:hover::before,
  :global([data-theme="light"]) .audit__stat:focus-within::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .audit__stat-label {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .audit__stat-value {
    color: var(--text-hi);
  }

  :global([data-theme="light"]) .audit__stat-value b {
    color: #089c94;
    text-shadow: 0 0 22px rgb(16 196 186 / 0.26);
  }

  :global([data-theme="light"]) .audit__stat-note {
    color: var(--text-dim);
  }

  @media (prefers-reduced-motion: reduce) {
    :global([data-theme="light"]) .services__grid article,
    :global([data-theme="light"]) .process__step,
    :global([data-theme="light"]) .audit__stat {
      transition: none;
    }
  }
</style>
