<script>
  /**
   * Sunset glass hero matching the approved golden-hour artwork (light)
   * and a midnight architectural glass treatment (dark).
   *
   * The tall front-center frosted glass panel carries an always-on, etched
   * vertical 3-step integration pipeline (Software -> AI Employee -> Broker)
   * cycling through three concise real-estate sync beats. The rear panels
   * share those beats so the input, handoff and result stay in sync.
   */

  import { onMount } from "svelte";
  import GlassSignals from "$lib/GlassSignals.svelte";
  import HeroPlayback from "$lib/HeroPlayback.svelte";
  import LiquidGlassFilter from "$lib/LiquidGlassFilter.svelte";
  import { heroSequence } from "$lib/heroSequence.svelte.js";

  let { variant = "light" } = $props();

  const BEATS = [
    {
      id: "crm",
      source: "CRM",
      sub: "Software",
      result: "Lead Synced",
    },
    {
      id: "calendar",
      source: "Calendar",
      sub: "Booking",
      result: "Visit booked",
    },
    {
      id: "inbox",
      source: "Inbox",
      sub: "Messages",
      result: "Follow-up Sent",
    },
  ];

  const phases = [1450, 1450, 2600];
  const beatDuration = phases.reduce((total, ms) => total + ms, 0);
  const sequence = heroSequence(BEATS.flatMap(() => phases), 2);
  const beatIndex = $derived(Math.floor(sequence.step / 3));
  const currentBeat = $derived(BEATS[beatIndex]);
  const phase = $derived(["source", "ai", "broker"][sequence.step % 3]);

  let showExplore = $state(false);

  onMount(() => {
    const onScroll = () => {
      showExplore = window.scrollY > 24;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  });
</script>

<section
  use:sequence.observe
  class:paused={!sequence.running}
  class="sunset-hero"
  class:sunset-hero--dark={variant === "dark"}
  id="hero"
  aria-labelledby="hero-title"
>
  <!-- Aspect-locked 16:9 stage so the background photo and center glass panel
       share one exact coordinate space at every viewport size. -->
  <div class="sunset-scene">
    <div class="sunset-stage">
      <picture class="sunset-picture">
        <source media="(max-width: 580px)" srcset="/assets/images/sunset-960.avif" type="image/avif" />
        <source
          media="(max-width: 760px)"
          srcset="/assets/images/hero-sunset-glass-mobile.avif"
          type="image/avif"
        />
        <source
          media="(max-width: 760px)"
          srcset="/assets/images/hero-sunset-glass-mobile.webp"
          type="image/webp"
        />
        <source
          media="(max-width: 760px)"
          srcset="/assets/images/hero-sunset-glass-mobile.jpg"
          type="image/jpeg"
        />
        <source srcset="/assets/images/hero-sunset-glass-clean.avif" type="image/avif" />
        <source srcset="/assets/images/hero-sunset-glass-clean.webp" type="image/webp" />
        <img
          class="sunset-bg"
          src="/assets/images/hero-sunset-glass-clean.jpg"
          alt="Sunset over Miami's waterfront through sculpted glass panels in a high-rise office"
          width="2720"
          height="1530"
          fetchpriority="high"
          decoding="async"
        />
      </picture>

      <GlassSignals {phase} workflow={currentBeat.id} {beatDuration} still={sequence.still} />

      <!-- ── Tall front-center frosted glass panel: etched live integration flow ── -->
      <div
        class="glass-panel glass-panel--center"
        role="img"
        aria-label="Illustrative workflow: an AI Employee qualifies leads, checks availability, books visits, sends follow-ups, alerts your team and updates your CRM."
      >
        <svg
          class="glass-panel__outline"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 100,10.7 100,89.3 0,100" />
        </svg>

        <div class="glass-plane" aria-hidden="true">
          <div
            class="glass-sync"
            data-phase={phase}
          >
          <div class="sync-head">
            <span class="sync-head__dot"></span>
            <span class="sync-head__label">Live Sync</span>
          </div>

          <div class="sync-pipeline">
            <!-- Node 1: Source software (CRM / Calendar / Inbox) -->
            <div
              class="sync-node sync-node--source"
              class:is-active={phase === "source"}
              class:is-done={phase === "ai" || phase === "broker"}
            >
              <span class="sync-icon">
                {#if currentBeat.id === "crm"}
                  <!-- CRM: stacked database/records icon -->
                  <svg viewBox="0 0 24 24" fill="none">
                    <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" stroke-width="1.5" />
                    <path d="M5 6.5v5.2c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6.5" stroke="currentColor" stroke-width="1.5" />
                    <path d="M5 11.7v5.3c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5.3" stroke="currentColor" stroke-width="1.5" />
                  </svg>
                {:else if currentBeat.id === "calendar"}
                  <!-- Calendar: crisp appointment booking grid icon -->
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3.5" y="5" width="17" height="15" rx="1" stroke="currentColor" stroke-width="1.5" />
                    <path d="M8 3.2V6.8M16 3.2V6.8M3.5 9.8h17" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
                    <path d="M9 14.2l2 2 4.2-4.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" />
                  </svg>
                {:else}
                  <!-- Inbox: crisp envelope icon -->
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="1" stroke="currentColor" stroke-width="1.5" />
                    <path d="M4 6.5l8 6.2 8-6.2" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter" />
                  </svg>
                {/if}
              </span>
              <span class="sync-node__meta">
                <span class="sync-node__title">{currentBeat.source}</span>
                <span class="sync-node__sub">{currentBeat.sub}</span>
              </span>
            </div>

            <!-- Connector 1: Software -> AI Employee -->
            <div
              class="sync-track sync-track--top"
              class:is-flowing={phase === "source"}
              class:is-lit={phase === "ai" || phase === "broker"}
            >
              <span class="sync-track__line"></span>
              <span class="sync-track__pulse"></span>
              <svg class="sync-track__arrow" viewBox="0 0 10 6" fill="none">
                <path d="M1.5 1.2L5 4.8l3.5-3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" />
              </svg>
            </div>

            <!-- Node 2: AI Employee Core -->
            <div
              class="sync-node sync-node--ai"
              class:is-active={phase === "ai"}
              class:is-done={phase === "broker"}
            >
              <span class="sync-icon sync-icon--ai">
                <span class="sync-ripple"></span>
                <!-- AI Employee: precision 4-point prism / neural core -->
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3.2l2.1 6.7 6.7 2.1-6.7 2.1L12 20.8l-2.1-6.7-6.7-2.1 6.7-2.1L12 3.2z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linejoin="miter"
                  />
                  <circle cx="12" cy="12" r="1.7" fill="currentColor" />
                </svg>
              </span>
              <span class="sync-node__meta">
                <span class="sync-node__title">AI Employee</span>
                <span class="sync-node__sub">Auto-sync</span>
              </span>
            </div>

            <!-- Connector 2: AI Employee -> Broker -->
            <div
              class="sync-track sync-track--bottom"
              class:is-flowing={phase === "ai"}
              class:is-lit={phase === "broker"}
            >
              <span class="sync-track__line"></span>
              <span class="sync-track__pulse"></span>
              <svg class="sync-track__arrow" viewBox="0 0 10 6" fill="none">
                <path d="M1.5 1.2L5 4.8l3.5-3.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="square" />
              </svg>
            </div>

            <!-- Node 3: Broker destination + synced confirmation -->
            <div
              class="sync-node sync-node--broker"
              class:is-active={phase === "broker"}
            >
              <span class="sync-icon sync-icon--broker">
                <!-- Broker: clean briefcase / brokerage badge with check state -->
                <svg class="sync-broker-glyph" viewBox="0 0 24 24" fill="none">
                  <rect x="3.5" y="7.5" width="17" height="11.5" rx="1" stroke="currentColor" stroke-width="1.5" />
                  <path d="M8.5 7.5V5.5h7v2" stroke="currentColor" stroke-width="1.5" />
                  <path d="M3.5 12.2h17" stroke="currentColor" stroke-width="1.35" opacity="0.7" />
                </svg>
                <svg class="sync-check-badge" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6.2" fill="currentColor" />
                  <path d="M4.2 7.1l1.9 1.9 3.7-3.9" stroke="#0d1718" stroke-width="1.65" stroke-linecap="square" />
                </svg>
              </span>
              <span class="sync-node__meta">
                <span class="sync-node__title">Your Team</span>
                <span class="sync-node__status" class:is-visible={phase === "broker"}>
                  {phase === "broker" ? currentBeat.result : "Waiting"}
                </span>
              </span>
            </div>
          </div>

          <div class="sync-foot">
            <span class="sync-dots">
              {#each BEATS as beat, i}
                <span class="sync-dot" class:is-current={i === beatIndex}></span>
              {/each}
            </span>
            <span class="sync-tag">Illustrative</span>
          </div>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Left copy column over the concrete wall (desktop); 3-tier split around glass animation (mobile) -->
  <div class="sunset-copy">
    <div class="sunset-copy__inner">
      <div class="sunset-copy__top">
        <h1 id="hero-title" class="sunset-title">
          A Miami digital studio.
        </h1>
        <p class="sunset-sub">
          Custom software. AI Employees.<br />Intelligent digital experiences.
        </p>
      </div>
      <div class="sunset-action">
        <a class="sunset-btn" href="/audit#book">
          <span class="sunset-btn__label">Book My AI Audit</span>
        </a>
        <a
          class="sunset-explore"
          class:is-visible={showExplore}
          href="#services"
          aria-hidden={!showExplore}
          tabindex={showExplore ? 0 : -1}
        >
          Explore our work &darr;
        </a>
      </div>
    </div>
  </div>

  <div class="playback">
    <HeroPlayback {sequence} label="glass panel animation" />
  </div>
  <LiquidGlassFilter id="sunset-liquid-glass" scale={0.8} />
</section>

<style>
  .sunset-hero {
    position: relative;
    width: 100%;
    height: 100svh;
    min-height: 620px;
    max-height: 1040px;
    overflow: hidden;
    background: #140e0e;
    isolation: isolate;
  }

  /* ── Aspect-locked background & center glass stage ── */
  .sunset-scene {
    position: absolute;
    inset: 0;
    overflow: hidden;
    container-type: size;
    z-index: 1;
  }

  .sunset-stage {
    position: absolute;
    top: 50%;
    left: 50%;
    width: max(100cqw, calc(100cqh * 2720 / 1530));
    height: max(100cqh, calc(100cqw * 1530 / 2720));
    transform: translate(-50%, -50%);
  }

  .sunset-picture {
    display: block;
    width: 100%;
    height: 100%;
  }

  .sunset-bg {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    user-select: none;
    pointer-events: none;
    transition: filter 0.45s var(--ease-out);
  }

  /* Midnight architectural glass grading for Dark theme */
  @media (min-width: 761px) {
    /* Keep the right network in frame on landscape tablets. On portrait
       tablets the center pane is the last full pane in the photograph. */
    @container (aspect-ratio >= 5/4) {
      .sunset-stage { left: min(50cqw, 98cqw - 69cqh); }
    }
    @container (aspect-ratio < 5/4) {
      .sunset-stage { left: min(50cqw, 98cqw - 45cqh); }
    }

    .sunset-hero:not(.sunset-hero--dark) .sunset-scene::after {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: linear-gradient(90deg, rgb(24 14 18 / .4) 0%, rgb(24 14 18 / .56) 39%, transparent 57%);
    }
  }

  .sunset-hero--dark {
    background: #090b0f;
  }

  .sunset-hero--dark .sunset-bg {
    filter: brightness(0.56) contrast(1.16) saturate(0.62) hue-rotate(-14deg);
  }

  .sunset-hero--dark .sunset-scene::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(
        95deg,
        rgb(6 9 14 / 0.72) 0%,
        rgb(8 13 22 / 0.34) 38%,
        rgb(12 20 34 / 0.18) 68%,
        rgb(8 14 24 / 0.32) 100%
      ),
      radial-gradient(
        ellipse 46% 52% at 66% 52%,
        rgb(124 228 220 / 0.1) 0%,
        transparent 72%
      );
  }

  .sunset-hero--dark .sunset-btn {
    background: linear-gradient(
      135deg,
      rgb(220 242 248 / 0.12) 0%,
      rgb(160 220 232 / 0.04) 50%,
      rgb(124 228 220 / 0.025) 100%
    );
    border-color: rgb(228 238 248 / 0.26);
    border-top-color: rgb(228 246 250 / 0.46);
  }

  .sunset-hero--dark .sunset-btn:hover {
    background: linear-gradient(
      135deg,
      rgb(148 238 232 / 0.16) 0%,
      rgb(124 228 220 / 0.07) 52%,
      rgb(124 228 220 / 0.03) 100%
    );
    border-color: rgb(124 228 220 / 0.68);
    box-shadow:
      inset 0 1px 1px rgb(224 252 250 / 0.44),
      0 14px 32px -10px rgb(124 228 220 / 0.3);
  }

  /* ── Tall front-center frosted glass panel (exact 2720x1530 bounds) ── */
  .glass-panel--center {
    position: absolute;
    left: 59.4%;
    top: 15.8%;
    width: 16.4%;
    height: 74.8%;
    z-index: 4;
    pointer-events: none;
    container-type: size;
  }

  /* Child of the container-type: size slab so cqw = exact pixel width of the glass pane.
     Vanishing point of the physical glass slab is 4.25 * W_slab from center:
     perspective(472cqw) * cot(48deg) = 472 * 0.9004 = 425cqw (exact match at every viewport). */
  .glass-plane {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 472cqw;
    perspective-origin: 50% 50%;
  }

  .glass-panel__outline {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }

  .glass-panel__outline polygon {
    fill: transparent;
    stroke: rgb(255 247 238 / 0.14);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }

  .sunset-hero--dark .glass-panel__outline polygon {
    stroke: rgb(156 234 228 / 0.18);
  }

  /* ── Etched vertical integration pipeline locked flush to the 3D glass plane ── */
  .glass-sync {
    position: relative;
    width: 118%;
    padding: 1.05rem 0.9rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.78rem;
    transform: rotateY(48deg);
    transform-origin: center center;
    backface-visibility: hidden;
    color: rgb(255 250 245 / 0.95);
    /* Let the sunset show through between the individual etched nodes. */
    background: linear-gradient(
      165deg,
      rgb(255 250 245 / .045) 0%,
      rgb(22 14 17 / .12) 52%,
      rgb(255 248 242 / .03) 100%
    );
    border: 1px solid rgb(255 252 248 / 0.16);
    border-top-color: rgb(255 242 228 / 0.36);
    border-left-color: rgb(255 244 232 / 0.26);
    border-bottom-color: rgb(164 238 232 / 0.22);
    backdrop-filter: blur(3px) saturate(1.06);
    -webkit-backdrop-filter: blur(3px) saturate(1.06);
    /* Whisper-soft luminous border highlight & drop glow */
    box-shadow:
      inset 0 1px 0 rgb(255 254 252 / 0.22),
      inset 1px 0 0 rgb(255 250 244 / 0.12),
      0 0 22px -5px rgb(255 236 218 / 0.2),
      0 10px 28px -18px rgb(255 240 224 / 0.16);
    transition: border-color 0.5s var(--ease-out), box-shadow 0.5s var(--ease-out);
  }

  .glass-sync[data-phase="broker"] {
    border-bottom-color: rgb(134 234 226 / 0.44);
    box-shadow:
      inset 0 1px 0 rgb(255 254 252 / 0.24),
      inset 1px 0 0 rgb(255 250 244 / 0.14),
      0 0 28px -6px rgb(134 234 226 / 0.22),
      0 10px 28px -18px rgb(255 240 224 / 0.18);
  }

  .sunset-hero--dark .glass-sync {
    background: linear-gradient(
      165deg,
      rgb(180 225 235 / 0.045) 0%,
      rgb(10 15 24 / 0.16) 54%,
      rgb(138 232 224 / 0.04) 100%
    );
    border-color: rgb(210 235 242 / 0.15);
    border-top-color: rgb(168 240 234 / 0.34);
    border-left-color: rgb(210 235 242 / 0.22);
    border-bottom-color: rgb(242 150 198 / 0.24);
    box-shadow:
      inset 0 1px 0 rgb(224 246 248 / 0.18),
      0 0 24px -6px rgb(138 232 224 / 0.18);
  }

  .sync-head {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding-bottom: 0.45rem;
    border-bottom: 1px solid rgb(255 248 240 / 0.14);
  }

  .sync-head__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #84e8df;
    box-shadow: 0 0 8px rgb(132 232 223 / 0.85);
    animation: sync-heartbeat 2.4s ease-in-out infinite;
  }

  .sync-head__label {
    font-family: var(--font-mono);
    font-size: 0.58rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgb(255 248 240 / 0.8);
    text-shadow: 0 1px 8px rgb(16 9 12 / 0.65);
  }

  .sync-pipeline {
    display: flex;
    flex-direction: column;
    align-items: stretch;
  }

  /* Etched glass nodes */
  .sync-node {
    display: flex;
    align-items: center;
    gap: 0.66rem;
    padding: 0.62rem 0.62rem;
    border: 1px solid rgb(255 248 240 / 0.2);
    background: rgb(22 14 17 / 0.16);
    transition:
      border-color 0.42s var(--ease-out),
      background 0.42s var(--ease-out),
      box-shadow 0.42s var(--ease-out);
  }

  .sync-node--source.is-active {
    border-color: rgb(255 212 162 / 0.72);
    background: rgb(255 206 154 / 0.12);
    box-shadow: 0 0 18px -4px rgb(255 196 138 / 0.42);
  }

  .sync-node--source.is-done {
    border-color: rgb(255 248 240 / 0.24);
  }

  .sync-node--ai.is-active {
    border-color: rgb(246 164 206 / 0.78);
    background: linear-gradient(
      135deg,
      rgb(255 206 158 / 0.12) 0%,
      rgb(242 142 194 / 0.14) 55%,
      rgb(132 232 223 / 0.12) 100%
    );
    box-shadow: 0 0 20px -4px rgb(242 146 196 / 0.44);
  }

  .sync-node--ai.is-done {
    border-color: rgb(138 232 224 / 0.36);
  }

  .sync-node--broker.is-active {
    border-color: rgb(134 234 226 / 0.82);
    background: rgb(120 228 220 / 0.13);
    box-shadow: 0 0 22px -4px rgb(126 232 224 / 0.46);
  }

  .sync-icon {
    position: relative;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgb(255 248 240 / 0.24);
    background: rgb(20 12 15 / 0.34);
    color: rgb(255 250 245 / 0.92);
    transition:
      border-color 0.4s var(--ease-out),
      color 0.4s var(--ease-out);
  }

  .sync-icon svg {
    width: 16px;
    height: 16px;
  }

  .sync-node--source.is-active .sync-icon {
    border-color: rgb(255 212 162 / 0.75);
    color: #ffe2be;
  }

  .sync-node--ai.is-active .sync-icon {
    border-color: rgb(246 164 206 / 0.8);
    color: #fff6f2;
  }

  .sync-node--broker.is-active .sync-icon {
    border-color: rgb(134 234 226 / 0.85);
    color: #9bf2ea;
  }

  /* Subtle concentric etched pulse on AI Employee node */
  .sync-ripple {
    position: absolute;
    inset: -1px;
    border: 1px solid rgb(246 172 210 / 0.7);
    opacity: 0;
    pointer-events: none;
  }

  .sync-node--ai.is-active .sync-ripple {
    animation: sync-ai-ripple 1s var(--ease-out) forwards;
  }

  /* Broker synced check badge */
  .sync-check-badge {
    position: absolute;
    right: -5px;
    bottom: -5px;
    width: 13px !important;
    height: 13px !important;
    color: #7ee8df;
    opacity: 0;
    transform: scale(0.55);
    filter: drop-shadow(0 0 6px rgb(126 232 223 / 0.7));
    transition:
      opacity 0.32s var(--ease-out),
      transform 0.36s var(--ease-out);
  }

  .sync-node--broker.is-active .sync-check-badge {
    opacity: 1;
    transform: scale(1);
  }

  .sync-node__meta {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
  }

  .sync-node__title {
    font-family: var(--font-display);
    font-size: 0.8rem;
    font-weight: 500;
    line-height: 1.15;
    letter-spacing: 0.01em;
    color: #fffaf4;
    text-shadow: 0 1px 10px rgb(14 8 10 / 0.6);
  }

  .sync-node__sub {
    font-family: var(--font-mono);
    font-size: 0.54rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: rgb(255 246 238 / 0.66);
    line-height: 1.2;
  }

  .sync-node__status {
    font-family: var(--font-mono);
    font-size: 0.56rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgb(255 246 238 / 0.56);
    line-height: 1.2;
    transition: color 0.35s var(--ease-out), text-shadow 0.35s var(--ease-out);
  }

  .sync-node__status.is-visible {
    color: #9bf4ec;
    text-shadow: 0 0 10px rgb(126 232 223 / 0.5);
  }

  /* Vertical etched connector tracks with gliding light packet */
  .sync-track {
    position: relative;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: visible;
  }

  .sync-track__line {
    position: absolute;
    top: 2px;
    bottom: 6px;
    left: 24px;
    width: 1px;
    background: rgb(255 248 240 / 0.24);
    transition: background 0.35s var(--ease-out);
  }

  .sync-track--top.is-lit .sync-track__line {
    background: linear-gradient(
      to bottom,
      rgb(255 212 162 / 0.65),
      rgb(246 164 206 / 0.65)
    );
  }

  .sync-track--bottom.is-lit .sync-track__line {
    background: linear-gradient(
      to bottom,
      rgb(246 164 206 / 0.6),
      rgb(134 234 226 / 0.85)
    );
  }

  .sync-track__pulse {
    position: absolute;
    top: 2px;
    left: 22.5px;
    width: 4px;
    height: 10px;
    border-radius: 2px;
    opacity: 0;
    pointer-events: none;
  }

  .sync-track--top .sync-track__pulse {
    background: linear-gradient(to bottom, transparent, #ffe0b5 60%, #fffaf4 100%);
    box-shadow: 0 0 10px rgb(255 212 162 / 0.9);
  }

  .sync-track--bottom .sync-track__pulse {
    background: linear-gradient(to bottom, transparent, #84ece3 60%, #ffffff 100%);
    box-shadow: 0 0 10px rgb(132 236 227 / 0.9);
  }

  .sync-track.is-flowing .sync-track__pulse {
    animation: sync-packet-drop 0.92s cubic-bezier(0.32, 0.04, 0.22, 1) forwards;
  }

  .sync-track__arrow {
    position: absolute;
    bottom: 2px;
    left: 19.5px;
    width: 10px;
    height: 6px;
    color: rgb(255 248 240 / 0.42);
    transition: color 0.35s var(--ease-out);
  }

  .sync-track--top.is-flowing .sync-track__arrow,
  .sync-track--top.is-lit .sync-track__arrow {
    color: rgb(255 216 172 / 0.9);
  }

  .sync-track--bottom.is-flowing .sync-track__arrow,
  .sync-track--bottom.is-lit .sync-track__arrow {
    color: rgb(134 234 226 / 0.92);
  }

  .sync-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.4rem;
    border-top: 1px solid rgb(255 248 240 / 0.12);
  }

  .sync-dots {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  .sync-dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgb(255 248 240 / 0.26);
    transition: background 0.35s var(--ease-out), transform 0.35s var(--ease-out);
  }

  .sync-dot.is-current {
    background: #84e8df;
    box-shadow: 0 0 6px rgb(132 232 223 / 0.75);
    transform: scale(1.2);
  }

  .sync-tag {
    font-family: var(--font-mono);
    font-size: 0.52rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgb(255 249 243 / 0.64);
    text-shadow: 0 1px 6px rgb(16 10 12 / 0.65);
  }

  @keyframes sync-packet-drop {
    0% {
      transform: translateY(-2px);
      opacity: 0;
    }
    18% {
      opacity: 1;
    }
    82% {
      opacity: 1;
    }
    100% {
      transform: translateY(18px);
      opacity: 0;
    }
  }

  @keyframes sync-ai-ripple {
    0% {
      opacity: 0.75;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(1.38);
    }
  }

  @keyframes sync-heartbeat {
    0%,
    100% {
      opacity: 0.55;
      transform: scale(0.92);
    }
    50% {
      opacity: 1;
      transform: scale(1.1);
    }
  }

  /* ── Hero copy over concrete wall ── */
  .sunset-copy {
    position: relative;
    z-index: 3;
    height: 100%;
    max-width: 1440px;
    margin: 0 auto;
    padding: 5.5rem clamp(1.25rem, 4.5vw, 4.5rem) 3rem;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .sunset-copy__inner {
    width: 100%;
    max-width: min(47vw, 680px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-top: 40px;
  }

  .sunset-copy__top {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .sunset-title {
    max-width: 13ch;
    text-wrap: balance;
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 4.1vw, 4.35rem);
    font-weight: 300;
    line-height: 1.07;
    letter-spacing: -0.025em;
    color: #f7f1e8;
    margin: 0 0 1.25rem;
    text-shadow: 0 2px 24px rgb(16 10 8 / 0.24);
  }

  .sunset-sub {
    margin: 0 0 1.85rem;
    font-family: var(--font-display);
    font-size: clamp(0.9rem, 1.02vw, 1.02rem);
    font-weight: 300;
    line-height: 1.5;
    color: #fffaf6;
    max-width: min(44ch, 40vw);
    text-shadow: 0 1px 14px rgb(16 10 8 / 0.38);
  }


  .sunset-action {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
    pointer-events: auto;
  }

  /* Liquid glass SVG-filter CTA — translucent crystal bevels & snappy spring hover */
  .sunset-btn {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.98rem 2.3rem;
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
    backdrop-filter: url(#sunset-liquid-glass) brightness(1.06) saturate(1.36);
    color: #ffffff;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 1rem;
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

  @supports not (backdrop-filter: url(#sunset-liquid-glass)) {
    .sunset-btn {
      -webkit-backdrop-filter: blur(12px) saturate(1.35);
      backdrop-filter: blur(12px) saturate(1.35);
    }
  }

  .sunset-btn::before {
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
    transition: opacity 0.2s var(--ease-out);
  }

  .sunset-btn::after {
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

  .sunset-btn__label {
    position: relative;
    z-index: 1;
    text-shadow: 0 1px 14px rgb(14 8 10 / 0.62);
  }

  .sunset-btn:hover {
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
      0 16px 36px -10px rgb(242 150 198 / 0.26);
  }

  .sunset-btn:hover::after {
    transform: translateX(55%);
  }

  .sunset-btn:active {
    transform: scale(0.985);
  }

  .sunset-btn:focus-visible {
    outline: 1.5px solid rgb(138 232 224 / 0.92);
    outline-offset: 3px;
  }

  .sunset-explore {
    display: inline-flex;
    align-items: center;
    text-underline-offset: .35em;
    margin: 0;
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 300;
    color: #fffaf6;
    text-shadow: 0 1px 10px rgb(16 10 8 / 0.35);
    opacity: 0;
    transform: translateY(6px);
    pointer-events: none;
    transition:
      opacity 0.35s var(--ease-out),
      transform 0.35s var(--ease-out),
      color 0.2s var(--ease-out);
  }

  .sunset-explore.is-visible {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  .sunset-explore:hover {
    color: #ffffff;
  }

  .sunset-explore:focus-visible {
    outline: 1.5px solid rgb(138 232 224 / 0.92);
    outline-offset: 3px;
  }

  /* ── Responsive: tablet & mobile ── */
  @media (max-width: 1180px) {
    .sunset-copy__inner {
      max-width: min(46vw, 440px);
    }

    .glass-sync {
      width: 118%;
      padding: 0.78rem 0.68rem 0.68rem;
      gap: 0.56rem;
      transform: rotateY(48deg);
    }

    .sync-node {
      gap: 0.5rem;
      padding: 0.48rem 0.48rem;
    }

    .sync-icon {
      width: 26px;
      height: 26px;
    }

    .sync-icon svg {
      width: 14px;
      height: 14px;
    }

    .sync-node__title {
      font-size: 0.74rem;
    }

    .sync-track {
      height: 24px;
    }

    .sync-track__line {
      left: 20px;
    }

    .sync-track__pulse {
      left: 18.5px;
    }

    .sync-track__arrow {
      left: 15.5px;
    }
  }

  .playback {
    position: absolute; bottom: 1.25rem; left: var(--gutter); z-index: 5;
  }

  .paused :global(*) {
    animation-play-state: paused !important;
  }

  @media (max-width: 760px) {
    .sunset-hero {
      height: 100svh;
      min-height: 760px;
      max-height: 920px;
    }

    /* Portrait 9:16 mobile hero stage — centered symmetrically with zero vertical crop */
    .sunset-stage {
      left: 50%;
      top: 50%;
      width: max(100cqw, calc(100cqh * 1530 / 2720));
      height: max(100cqh, calc(100cqw * 2720 / 1530));
      transform: translate(-50%, -50%);
    }

    /* Exact bounds of the straight-on front glass slab in hero-sunset-glass-mobile (1530x2720) */
    .glass-panel--center {
      left: 24.2%;
      top: 25.55%;
      width: 51%;
      height: 53.7%;
    }

    .glass-panel__outline {
      display: none;
    }

    /* Front glass panel is viewed straight-on on mobile: center flat in glass slab */
    .glass-plane {
      align-items: center;
      perspective: none;
      padding-top: 0;
      padding-bottom: 0;
    }

    .glass-sync {
      width: 82%;
      transform: none;
      padding: 0.56rem 0.56rem 0.52rem;
      gap: 0.42rem;
    }

    .sync-head {
      padding-bottom: 0.32rem;
    }

    .sync-node {
      padding: 0.4rem 0.46rem;
      gap: 0.48rem;
    }

    .sync-track {
      height: 16px;
    }

    .sync-foot {
      padding-top: 0.3rem;
    }

    /* 3-tier mobile rhythm: H1 balanced cleanly in ceiling band, middle flat glass sync, bottom CTA clear below glass slab */
    .sunset-copy {
      align-items: stretch;
      justify-content: center;
      padding: clamp(5.35rem, 10.7svh, 5.9rem) 1.25rem clamp(1.25rem, 3svh, 2.25rem);
      background: linear-gradient(
        to bottom,
        rgb(16 11 11 / 0.68) 0%,
        rgb(16 11 11 / 0.65) 25%,
        rgb(16 11 11 / 0.04) 36%,
        rgb(16 11 11 / 0) 72%,
        rgb(16 11 11 / 0.44) 100%
      );
    }

    .sunset-copy__inner {
      max-width: 340px;
      width: 100%;
      height: 100%;
      margin-top: 0;
      align-items: center;
      justify-content: space-between;
      text-align: center;
    }

    .sunset-copy__top {
      align-items: center;
      gap: 0;
    }

    .sunset-title {
      font-size: clamp(1.75rem, 7.6vw, 2.22rem);
      line-height: 1.07;
      margin: 0;
    }

    .sunset-sub { max-width: 100%; margin: .7rem 0 0; font-size: .86rem; }

    /* Keep CTAs centered on the floor band below the glass slab, clear of Live Sync and playback */
    .sunset-action {
      width: 100%;
      max-width: 220px;
      align-items: center;
      gap: 0.25rem;
      margin-top: 0;
    }

    .sunset-btn {
      width: 100%;
      background-color: rgb(22 13 16 / .5);
      backdrop-filter: blur(8px);
      padding: 0.74rem 0.95rem;
      font-size: 0.88rem;
    }

    .sunset-explore {
      padding-inline: 1rem;
      font-size: 0.84rem;
      line-height: 1.35;
      color: #ffffff;
      text-shadow: 0 1px 8px rgb(14 8 10 / 0.85);
    }
  }

  @media (min-width: 761px) and (max-width: 820px) {
    .sunset-btn { backdrop-filter: blur(10px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .sync-head__dot,
    .sync-ripple,
    .sync-track__pulse {
      animation: none !important;
    }

    .sync-node,
    .sync-icon,
    .sync-check-badge,
    .sync-node__status,
    .sync-track__line,
    .sync-dot,
    .sunset-btn,
    .sunset-explore {
      transition: none !important;
      transform: none !important;
    }
  }
</style>
