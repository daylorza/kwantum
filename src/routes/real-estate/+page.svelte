<script>
  import Seo from "$lib/Seo.svelte";
</script>

<Seo
  title="Real Estate SaaS & AI Employees | Kwantum Tech"
  description="Custom SaaS and AI Employees for real estate teams — answering leads, booking showings, and following up automatically."
  image="/assets/og/og-home.png"
/>

<main class="re-page">
  <section class="re-hero">
    <div class="re-hero__inner">
      <p class="eyebrow">Real Estate</p>
      <h1>SaaS and AI Employees for real estate.</h1>
      <p class="re-hero__lead">
        Custom software that answers leads, books showings, and follows up —
        built for brokerages and teams that cannot afford missed inquiries.
      </p>
      <div class="re-hero__actions">
        <a class="re-cta" href="/audit">Book My AI Audit</a>
        <p class="re-hero__note">5+ hours found or you don't pay.</p>
      </div>
    </div>
  </section>

  <section class="re-grid-band">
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

<style>
  .re-page {
    background: var(--tone-void);
    color: var(--text);
  }

  .re-hero {
    padding: clamp(5rem, 12vh, 8.5rem) var(--gutter) clamp(3.5rem, 8vh, 5.5rem);
    border-bottom: 1px solid var(--line);
  }

  .re-hero__inner {
    max-width: 1120px;
    margin: 0 auto;
    display: grid;
    gap: 1.4rem;
    justify-items: start;
  }

  .re-hero h1 {
    font-size: var(--text-display);
    font-weight: 500;
    max-width: 16ch;
    color: var(--text-hi);
  }

  .re-hero__lead {
    margin: 0;
    max-width: 52ch;
    font-size: var(--text-lg);
    line-height: 1.65;
    color: var(--text);
  }

  .re-hero__actions {
    display: grid;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  .re-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.9rem 1.8rem;
    border: 1px solid var(--btn-solid-bg);
    border-radius: var(--btn-radius);
    background: var(--btn-solid-bg);
    color: var(--btn-solid-color);
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    transition: background var(--dur-micro) var(--ease-out),
      border-color var(--dur-micro) var(--ease-out),
      color var(--dur-micro) var(--ease-out);
  }

  .re-cta:hover {
    background: var(--btn-solid-hover-bg);
    border-color: var(--btn-solid-hover-bg);
    color: var(--btn-solid-hover-color);
  }

  .re-hero__note {
    margin: 0;
    font-size: var(--text-sm);
    color: var(--text-dim);
  }

  .re-grid-band {
    padding: var(--sp-section) var(--gutter);
    background: var(--tone-panel);
  }

  .re-grid-band__inner {
    max-width: 1120px;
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

  @media (max-width: 820px) {
    .re-grid-band__inner {
      grid-template-columns: 1fr;
    }
  }

  /* ── Light theme: luminous sunset glass ── */
  :global([data-theme="light"]) .re-hero {
    background: var(--light-ground-a);
    border-bottom-color: rgb(224 148 114 / 0.28);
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

  :global([data-theme="light"]) .re-cta {
    border-color: rgb(255 186 116 / 0.45);
    box-shadow: 0 12px 28px -14px rgb(120 52 38 / 0.42), 0 0 16px -6px rgb(224 72 148 / 0.24);
  }

  :global([data-theme="light"]) .re-cta:hover {
    border-color: rgb(56 232 222 / 0.78);
    box-shadow: 0 16px 34px -14px rgb(120 52 38 / 0.48), 0 0 22px -4px rgb(34 202 192 / 0.34);
  }
</style>
