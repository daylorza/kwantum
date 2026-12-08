<script>
  import RevolvingGlassScene from "$lib/RevolvingGlassScene.svelte";

  /**
   * Sunset glass hero matching the approved golden-hour artwork (light)
   * and a midnight architectural glass treatment (dark).
   * The shorter left glass sliver behind the concrete wall is static (no hover).
   * The freestanding right-side glass sculpture is a real Three.js 3D revolving
   * frosted glass door with 3 live 3D WebGL animations (AI Employees, Custom Software, AI Audits).
   */

  let { variant = "light" } = $props();

  const WINGS = [
    {
      id: "ai-employees",
      no: "01",
      title: "AI Employees",
      line: "Answers leads, books showings & follows up 24/7.",
      href: "/ai-agents",
      cta: "Explore AI Employees",
      accent: "fuchsia",
    },
    {
      id: "custom-software",
      no: "02",
      title: "Custom Software",
      line: "SaaS, web & mobile apps built to your spec.",
      href: "/apps",
      cta: "Explore SaaS & Apps",
      accent: "turquoise",
    },
    {
      id: "ai-audits",
      no: "03",
      title: "AI Audits",
      line: "5+ hours found or you don't pay.",
      href: "/audit",
      cta: "About the AI Audit",
      accent: "gold",
    },
  ];

  let activeIndex = $state(0);
  let controlsHovered = $state(false);
  let sceneRef = $state(null);

  let activeWing = $derived(WINGS[activeIndex] ?? WINGS[0]);

  function handleKeydown(e) {
    if (e.key === "ArrowRight") {
      sceneRef?.stepBy(1);
    } else if (e.key === "ArrowLeft") {
      sceneRef?.stepBy(-1);
    }
  }
</script>

<section
  class="sunset-hero"
  class:sunset-hero--dark={variant === "dark"}
  id="hero"
  aria-labelledby="hero-title"
>
  <!-- Aspect-locked 16:9 stage: room plate + Three.js 3D revolving glass door share
       one exact perspective coordinate space at every viewport size. -->
  <div class="sunset-scene">
    <div class="sunset-stage">
      <img
        class="sunset-bg"
        src="/assets/images/hero-sunset-room-empty.jpg"
        alt=""
        width="1344"
        height="756"
        fetchpriority="high"
        decoding="async"
      />

      <RevolvingGlassScene
        bind:this={sceneRef}
        bind:activeIndex
        {variant}
        paused={controlsHovered}
      />
    </div>
  </div>

  <!-- Left copy column over the concrete wall -->
  <div class="sunset-copy">
    <div class="sunset-copy__inner">
      <h1 id="hero-title" class="sunset-title">
        SaaS and<br />
        AI Employees<br />
        for real estate.
      </h1>
      <p class="sunset-sub">
        Custom software that answers leads, books showings, and follows up.
      </p>
      <div class="sunset-action">
        <a class="sunset-btn" href="/audit">Book My AI Audit</a>
        <p class="sunset-guarantee">5+ hours found or you don't pay.</p>
      </div>
    </div>
  </div>

  <!-- Viewport-anchored etched glass HUD & revolving door controls (bottom-right on desktop, bottom-center on mobile) -->
  <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
  <div
    class="revolver-ui"
    role="region"
    aria-label="Revolving glass showcase controls"
    onkeydown={handleKeydown}
    onmouseenter={() => (controlsHovered = true)}
    onmouseleave={() => (controlsHovered = false)}
  >
    <div class="wing-hud wing-hud--{activeWing.accent}" aria-live="polite">
      <div class="wing-hud__top">
        <span class="wing-hud__dot" aria-hidden="true"></span>
        <span class="wing-hud__no">{activeWing.no}</span>
        <span class="wing-hud__title">{activeWing.title}</span>
        <span class="wing-hud__tag">Illustrative</span>
      </div>
      <p class="wing-hud__line">{activeWing.line}</p>
      <a class="wing-hud__link" href={activeWing.href}>
        {activeWing.cta} <span aria-hidden="true">→</span>
      </a>
    </div>

    <div class="revolver-controls" role="tablist" aria-label="Revolve glass panels">
      <button
        type="button"
        class="revolver-arrow"
        aria-label="Previous glass panel"
        onclick={() => sceneRef?.stepBy(-1)}
      >
        ‹
      </button>
      {#each WINGS as wing, idx}
        <button
          type="button"
          role="tab"
          aria-selected={activeIndex === idx}
          class="revolver-tab"
          class:revolver-tab--active={activeIndex === idx}
          onclick={() => sceneRef?.goToIndex(idx)}
        >
          <span class="revolver-tab__no">{wing.no}</span>
          <span class="revolver-tab__label">{wing.title}</span>
        </button>
      {/each}
      <button
        type="button"
        class="revolver-arrow"
        aria-label="Next glass panel"
        onclick={() => sceneRef?.stepBy(1)}
      >
        ›
      </button>
    </div>
  </div>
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

  /* ── Aspect-locked background & 3D revolving glass stage ── */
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
    width: max(100cqw, calc(100cqh * 16 / 9));
    height: max(100cqh, calc(100cqw * 9 / 16));
    transform: translate(-50%, -50%);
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
    background: rgb(14 18 26 / 0.52);
    border-color: rgb(228 238 248 / 0.44);
  }

  .sunset-hero--dark .sunset-btn:hover {
    background: rgb(124 228 220 / 0.16);
    border-color: rgb(124 228 220 / 0.88);
    box-shadow: 0 0 24px rgb(124 228 220 / 0.22);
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
    max-width: min(39vw, 540px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .sunset-title {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 4.1vw, 4.25rem);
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
    color: rgb(247 241 232 / 0.88);
    max-width: 58ch;
    text-shadow: 0 1px 14px rgb(16 10 8 / 0.38);
  }

  @media (min-width: 1180px) {
    .sunset-sub {
      white-space: nowrap;
    }
  }

  .sunset-action {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
    pointer-events: auto;
  }

  .sunset-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.92rem 2.15rem;
    border-radius: 1px;
    border: 1px solid rgb(247 241 232 / 0.56);
    background: rgb(26 18 16 / 0.36);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    color: #fbf7f0;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 500;
    letter-spacing: 0.015em;
    transition: background var(--dur-micro) var(--ease-out),
      border-color var(--dur-micro) var(--ease-out),
      box-shadow var(--dur-micro) var(--ease-out);
  }

  .sunset-btn:hover {
    background: rgb(247 241 232 / 0.14);
    border-color: rgb(247 241 232 / 0.9);
    box-shadow: 0 0 22px rgb(242 150 198 / 0.18);
  }

  .sunset-btn:focus-visible {
    outline: 1.5px solid rgb(138 232 224 / 0.92);
    outline-offset: 3px;
  }

  .sunset-guarantee {
    margin: 0;
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 300;
    color: rgb(247 241 232 / 0.72);
    text-shadow: 0 1px 10px rgb(16 10 8 / 0.35);
  }

  /* ── Revolving glass HUD & selector controls ── */
  .revolver-ui {
    position: absolute;
    right: clamp(1.25rem, 4.5vw, 4.5rem);
    bottom: clamp(1.4rem, 4vh, 2.75rem);
    z-index: 5;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.65rem;
    pointer-events: none;
  }

  .wing-hud {
    width: min(336px, 28vw);
    padding: 0.88rem 1.05rem;
    background: linear-gradient(
      148deg,
      rgb(20 14 18 / 0.48) 0%,
      rgb(20 14 18 / 0.28) 100%
    );
    border-top: 1px solid rgb(255 246 238 / 0.36);
    border-bottom: 1px solid rgb(255 246 238 / 0.18);
    backdrop-filter: blur(14px) saturate(1.3);
    -webkit-backdrop-filter: blur(14px) saturate(1.3);
    color: #fff9f2;
    pointer-events: auto;
    display: grid;
    gap: 0.38rem;
    text-shadow: 0 1px 10px rgb(12 8 10 / 0.55);
  }

  .wing-hud--fuchsia {
    border-top-color: rgb(244 114 182 / 0.78);
  }

  .wing-hud--turquoise {
    border-top-color: rgb(56 232 222 / 0.82);
  }

  .wing-hud--gold {
    border-top-color: rgb(251 191 36 / 0.82);
  }

  .wing-hud__top {
    display: flex;
    align-items: center;
    gap: 0.45rem;
  }

  .wing-hud__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .wing-hud--fuchsia .wing-hud__dot {
    background: #f472b6;
    box-shadow: 0 0 9px rgb(244 114 182 / 0.9);
  }

  .wing-hud--turquoise .wing-hud__dot {
    background: #38e8de;
    box-shadow: 0 0 9px rgb(56 232 222 / 0.9);
  }

  .wing-hud--gold .wing-hud__dot {
    background: #fbbf24;
    box-shadow: 0 0 9px rgb(251 191 36 / 0.9);
  }

  .wing-hud__no {
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.16em;
    color: rgb(255 246 238 / 0.65);
  }

  .wing-hud__title {
    font-family: var(--font-display);
    font-size: 0.92rem;
    font-weight: 500;
    letter-spacing: 0.01em;
    color: #fffaf4;
  }

  .wing-hud__tag {
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 0.54rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgb(255 246 238 / 0.65);
  }

  .wing-hud__line {
    margin: 0;
    font-family: var(--font-display);
    font-size: 0.8rem;
    font-weight: 300;
    line-height: 1.45;
    color: rgb(255 246 238 / 0.9);
  }

  .wing-hud__link {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    width: fit-content;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #fffaf4;
    text-decoration: none;
    border-bottom: 1px solid rgb(255 246 238 / 0.38);
    padding-bottom: 0.1rem;
    transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
  }

  .wing-hud__link:hover {
    color: #38e8de;
    border-bottom-color: #38e8de;
  }

  .revolver-controls {
    display: inline-flex;
    align-items: center;
    gap: 0.22rem;
    padding: 0.28rem;
    background: rgb(18 12 16 / 0.5);
    border: 1px solid rgb(255 244 234 / 0.26);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    pointer-events: auto;
  }

  .revolver-arrow,
  .revolver-tab {
    background: transparent;
    border: 1px solid transparent;
    color: rgb(255 246 238 / 0.74);
    font-family: var(--font-display);
    font-size: 0.74rem;
    padding: 0.4rem 0.66rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.36rem;
    border-radius: 1px;
    white-space: nowrap;
    transition: background 0.2s var(--ease-out),
      border-color 0.2s var(--ease-out),
      color 0.2s var(--ease-out);
  }

  .revolver-arrow {
    font-size: 1rem;
    line-height: 1;
    padding: 0.3rem 0.54rem;
  }

  .revolver-arrow:hover,
  .revolver-tab:hover {
    color: #fffaf4;
    background: rgb(255 246 238 / 0.1);
  }

  .revolver-tab--active {
    color: #fffaf4;
    background: rgb(255 246 238 / 0.15);
    border-color: rgb(255 212 164 / 0.55);
  }

  .revolver-tab__no {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    opacity: 0.66;
  }

  .revolver-tab:focus-visible,
  .revolver-arrow:focus-visible,
  .wing-hud__link:focus-visible {
    outline: 1.5px solid #38e8de;
    outline-offset: 2px;
  }

  /* ── Responsive: tablet & mobile ── */
  @media (max-width: 1100px) {
    .sunset-copy__inner {
      max-width: min(48vw, 440px);
    }

    .wing-hud {
      width: 280px;
    }
  }

  @media (max-width: 760px) {
    .sunset-hero {
      height: 100svh;
      min-height: 700px;
      max-height: none;
    }

    /* Frame the stage on portrait mobile so the active 3D revolving glass wing
       sits cleanly framed in the lower half of the 375px viewport. */
    .sunset-stage {
      left: 50%;
      transform: translate(-71%, -50%);
    }

    .sunset-copy {
      align-items: flex-start;
      padding: 5.5rem 1.35rem 2.25rem;
      background: linear-gradient(
        to bottom,
        rgb(16 11 12 / 0.78) 0%,
        rgb(16 11 12 / 0.52) 44%,
        rgb(16 11 12 / 0) 70%
      );
    }

    .sunset-copy__inner {
      max-width: 100%;
    }

    .sunset-title {
      font-size: clamp(2.15rem, 9.5vw, 3rem);
      margin-bottom: 0.75rem;
    }

    .sunset-sub {
      font-size: 0.94rem;
      margin-bottom: 1.1rem;
      max-width: 34ch;
    }

    .sunset-btn {
      padding: 0.78rem 1.55rem;
      font-size: 0.92rem;
    }

    .sunset-guarantee {
      font-size: 0.8rem;
      color: rgb(252 246 239 / 0.86);
    }

    .revolver-ui {
      left: 1rem;
      right: 1rem;
      bottom: 1.1rem;
      align-items: stretch;
    }

    .wing-hud {
      width: 100%;
      padding: 0.75rem 0.9rem;
    }

    .revolver-controls {
      justify-content: space-between;
    }

    .revolver-tab {
      padding: 0.36rem 0.42rem;
      font-size: 0.68rem;
    }

    .revolver-tab__no {
      display: none;
    }
  }
</style>
