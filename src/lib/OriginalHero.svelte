<script>
  import VideoPanel from "$lib/VideoPanel.svelte";
  import { reveal, revealChildren, tilt } from "$lib/motion.js";

  const calendly = "https://calendly.com/kwantumconsulting/30min";

  const capabilities = [
    "AI Audit & Efficiency Assessment",
    "AI Employees",
    "Workflow Automation",
    "Mobile & Web Engineering",
    "Security & Privacy",
  ];
</script>

<section class="hero" id="hero" aria-labelledby="hero-title">
  <div class="hero__media" aria-hidden="true">
    <VideoPanel sizes="(max-width: 640px) 100vw, 44vw" position="50% 42%" />
  </div>

  <div class="hero__inner">
    <div class="hero__copy" use:revealChildren={{ step: 110 }}>
      <p class="eyebrow hero__eyebrow">
        Kwantum Tech <span class="hero__sep">·</span> Premium Software Engineering
      </p>
      <h1 id="hero-title">
        Elevating ambition through
        <em class="hero__key">flawless</em> digital execution.
      </h1>
      <p class="hero__lead">
        Custom-built mobile and web applications engineered for visionary
        leaders and high-impact enterprises where performance, security, and
        discretion are non-negotiable.
      </p>
    </div>

    <div class="hero__panel-zone">
      <div class="cta-panel" use:tilt={{ zone: ".hero", max: 8 }} use:reveal={{ delay: 300 }}>
        <span class="cta-panel__eyebrow">Ready to start?</span>
        <h2 class="cta-panel__title">Make your idea a reality.</h2>
        <p class="cta-panel__copy">
          A 30-minute walkthrough tailored to your business — no pressure,
          just possibilities.
        </p>
        <a class="btn btn--solid" href={calendly}>
          Book a Strategy Call
        </a>
      </div>
    </div>
  </div>

  <div class="hero__ticker" aria-label="Capabilities">
    {#each capabilities as cap, i}
      {#if i > 0}<span class="hero__tick-sep" aria-hidden="true">/</span>{/if}
      <span>{cap}</span>
    {/each}
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: min(88vh, 980px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    overflow: hidden;
    border-bottom: 1px solid var(--line);
    background: var(--tone-void);
  }

  .hero__media {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: min(44vw, 760px);
    background: var(--black);
    border-left: 1px solid var(--line-strong);
  }

  .hero__inner {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(300px, 400px);
    align-items: center;
    column-gap: var(--sp-5);
    width: 100%;
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-section) var(--gutter);
    flex: 1;
  }

  .hero__copy {
    max-width: calc(56vw - var(--gutter));
  }

  .hero__eyebrow {
    margin-bottom: var(--sp-3);
  }

  .hero__sep {
    color: var(--text-faint);
    margin: 0 0.4rem;
  }

  .hero h1 {
    font-size: var(--text-display);
    font-weight: 600;
    max-width: 14ch;
    margin: 0 0 var(--sp-3);
  }

  .hero__key {
    font-style: normal;
    color: var(--green);
    text-shadow: var(--glow);
  }

  .hero__lead {
    font-size: var(--text-lg);
    line-height: 1.65;
    max-width: 46ch;
    color: var(--text);
    margin: 0;
  }

  .hero__panel-zone {
    justify-self: end;
    width: 100%;
    max-width: 400px;
    perspective: 900px;
  }

  .cta-panel {
    display: grid;
    gap: var(--sp-2);
    justify-items: start;
    padding: var(--sp-4);
    border-radius: 20px;
    border: 1px solid var(--line-strong);
    background: rgb(0 0 0 / 0.62);
    backdrop-filter: blur(26px) saturate(1.55);
    -webkit-backdrop-filter: blur(26px) saturate(1.55);
    will-change: transform;
  }

  @supports not (backdrop-filter: blur(1px)) {
    .cta-panel {
      background: rgb(2 6 3 / 0.96);
    }
  }

  .cta-panel__eyebrow {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--green);
  }

  .cta-panel__title {
    font-size: var(--text-xl);
    letter-spacing: -0.02em;
  }

  .cta-panel__copy {
    color: var(--text-dim);
    font-size: var(--text-sm);
    line-height: 1.6;
    margin: 0;
  }

  .hero__ticker {
    position: relative;
    z-index: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 0.9rem;
    padding: 1.1rem var(--gutter);
    border-top: 1px solid var(--line);
    background: rgb(0 0 0 / 0.55);
    backdrop-filter: blur(20px) saturate(1.4);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  @supports not (backdrop-filter: blur(1px)) {
    .hero__ticker {
      background: rgb(0 0 0 / 0.94);
    }
  }

  .hero__tick-sep {
    color: rgb(0 255 65 / 0.55);
  }

  @media (max-width: 900px) {
    .hero {
      display: block;
    }

    .hero__media {
      position: relative;
      width: 100%;
      height: 46vh;
      border-left: 0;
      border-bottom: 1px solid var(--line-strong);
    }

    .hero__inner {
      grid-template-columns: 1fr;
      row-gap: var(--sp-4);
    }

    .hero__copy {
      max-width: none;
    }

    .hero__panel-zone {
      justify-self: start;
    }
  }

  @media (max-width: 640px) {
    .hero {
      min-height: 0;
    }

    .hero__media {
      height: 42vh;
    }

    .hero__inner {
      padding-block: clamp(2.2rem, 6vh, 4rem);
    }

    .hero h1 {
      font-size: clamp(2.1rem, 8.6vw, 2.7rem);
    }

    .hero__lead {
      font-size: var(--text-base);
    }

    .hero__ticker {
      display: none;
    }

    .cta-panel {
      max-width: none;
      padding: var(--sp-3);
    }
  }
</style>
