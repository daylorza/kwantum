<script>
  /**
   * Sunset glass hero matching the approved golden-hour artwork (light)
   * and a midnight architectural glass treatment (dark).
   * The shorter left glass sliver behind the concrete wall has NO hover action.
   * The three freestanding right-side frosted glass panels act as subtle interactive
   * surfaces that reveal translucent etched interfaces on hover, keyboard focus, or tap:
   *   1. Rear-left freestanding panel -> AI Employee reply
   *   2. Tall front-center panel (light streak) -> Showing confirmed
   *   3. Right freestanding panel -> Follow-up status
   */

  let { variant = "light" } = $props();

  let hoveredPanel = $state(null);
  let focusedPanel = $state(null);
  let tappedPanel = $state(null);

  let activePanel = $derived(hoveredPanel ?? focusedPanel ?? tappedPanel);

  function handlePointerEnter(id, e) {
    if (e.pointerType === "mouse") {
      hoveredPanel = id;
    }
  }

  function handlePointerLeave(id, e) {
    if (e.pointerType === "mouse" && hoveredPanel === id) {
      hoveredPanel = null;
    }
  }

  function handleFocus(id) {
    focusedPanel = id;
  }

  function handleBlur(id) {
    if (focusedPanel === id) {
      focusedPanel = null;
    }
  }

  function handleClick(id, e) {
    e.stopPropagation();
    tappedPanel = tappedPanel === id ? null : id;
  }

  function handleWindowClick(e) {
    if (tappedPanel && !(e.target instanceof Element && e.target.closest(".glass-panel"))) {
      tappedPanel = null;
    }
  }

  function handleKeydown(e) {
    if (e.key === "Escape") {
      tappedPanel = null;
      hoveredPanel = null;
      focusedPanel = null;
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} onclick={handleWindowClick} />

<section
  class="sunset-hero"
  class:sunset-hero--dark={variant === "dark"}
  id="hero"
  aria-labelledby="hero-title"
>
  <!-- Aspect-locked 16:9 stage so the background photo and panel hit areas
       share one exact coordinate space at every viewport size. -->
  <div class="sunset-scene">
    <div class="sunset-stage">
      <img
        class="sunset-bg"
        src="/assets/images/hero-sunset-glass-clean.jpg"
        alt=""
        width="2720"
        height="1530"
        fetchpriority="high"
        decoding="async"
      />

      <!-- ── Panel 1: Rear-left freestanding glass panel (no hover on left concrete-wall sliver) ── -->
      <button
        type="button"
        class="glass-panel glass-panel--rear"
        class:is-active={activePanel === "rear"}
        aria-label="Show AI Employee reply"
        aria-expanded={activePanel === "rear"}
        onpointerenter={(e) => handlePointerEnter("rear", e)}
        onpointerleave={(e) => handlePointerLeave("rear", e)}
        onfocus={() => handleFocus("rear")}
        onblur={() => handleBlur("rear")}
        onclick={(e) => handleClick("rear", e)}
      >
        <span class="glass-panel__sheen" aria-hidden="true"></span>
        <svg
          class="glass-panel__outline"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,3.2 100,0 100,100 0,95.4" />
        </svg>

        <span class="glass-ui glass-ui--rear" aria-hidden={activePanel !== "rear"}>
          <span class="glass-ui__head">
            <span class="glass-ui__dot glass-ui__dot--fuchsia"></span>
            <span class="glass-ui__label">AI Employee</span>
          </span>
          <span class="glass-ui__line--muted">New lead · 11:47 PM</span>
          <span class="glass-ui__rule"></span>
          <span class="glass-ui__reply">
            Thanks for reaching out. I can book a showing.
          </span>
          <span class="glass-ui__foot">
            <span class="glass-ui__status">Replied</span>
            <span class="glass-ui__tag">Illustrative</span>
          </span>
        </span>
      </button>

      <!-- ── Panel 2: Tall center panel with warm light streak ── -->
      <button
        type="button"
        class="glass-panel glass-panel--center"
        class:is-active={activePanel === "center"}
        aria-label="Show booked showing confirmation"
        aria-expanded={activePanel === "center"}
        onpointerenter={(e) => handlePointerEnter("center", e)}
        onpointerleave={(e) => handlePointerLeave("center", e)}
        onfocus={() => handleFocus("center")}
        onblur={() => handleBlur("center")}
        onclick={(e) => handleClick("center", e)}
      >
        <span class="glass-panel__sheen" aria-hidden="true"></span>
        <svg
          class="glass-panel__outline"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 100,10.5 100,89.5 0,100" />
        </svg>

        <span class="glass-ui glass-ui--center" aria-hidden={activePanel !== "center"}>
          <span class="glass-ui__head">
            <span class="glass-ui__dot glass-ui__dot--turquoise"></span>
            <span class="glass-ui__label">Showing</span>
          </span>
          <span class="glass-ui__primary">Tomorrow · 4:30 PM</span>
          <span class="glass-ui__confirmed">Confirmed</span>
          <span class="glass-ui__lit-rule" aria-hidden="true"></span>
          <span class="glass-ui__foot">
            <span class="glass-ui__tag">Illustrative</span>
          </span>
        </span>
      </button>

      <!-- ── Panel 3: Right frosted glass panel ── -->
      <button
        type="button"
        class="glass-panel glass-panel--right"
        class:is-active={activePanel === "right"}
        aria-label="Show follow-up activity"
        aria-expanded={activePanel === "right"}
        onpointerenter={(e) => handlePointerEnter("right", e)}
        onpointerleave={(e) => handlePointerLeave("right", e)}
        onfocus={() => handleFocus("right")}
        onblur={() => handleBlur("right")}
        onclick={(e) => handleClick("right", e)}
      >
        <span class="glass-panel__sheen" aria-hidden="true"></span>
        <svg
          class="glass-panel__outline"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,3.8 100,0 100,100 0,94.8" />
        </svg>

        <span class="glass-ui glass-ui--right" aria-hidden={activePanel !== "right"}>
          <span class="glass-ui__head">
            <span class="glass-ui__dot glass-ui__dot--fuchsia"></span>
            <span class="glass-ui__label">Follow-up</span>
          </span>
          <span class="glass-ui__rows">
            <span class="glass-ui__row">Past lead</span>
            <span class="glass-ui__row">Checked in</span>
            <span class="glass-ui__row">Still warm</span>
          </span>
          <span class="glass-ui__foot">
            <span class="glass-ui__tag">Illustrative</span>
          </span>
        </span>
      </button>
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

  /* ── Aspect-locked background & interactive glass stage ── */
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

  /* ── Interactive frosted glass panels (all 3 on the freestanding right sculpture) ── */
  .glass-panel {
    position: absolute;
    padding: 0;
    margin: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    text-align: left;
    color: #fbf6ef;
    -webkit-tap-highlight-color: transparent;
    outline: none;
    z-index: 2;
  }

  /* Exact coordinates measured against hero-sunset-glass-clean.jpg (2720x1530) */
  .glass-panel--rear {
    left: 51.1%;
    top: 24.1%;
    width: 7.7%;
    height: 61.1%;
    z-index: 3;
  }

  .glass-panel--rear.is-active {
    z-index: 5;
  }

  .glass-panel--center {
    left: 58.8%;
    top: 15.6%;
    width: 15.1%;
    height: 75.2%;
    z-index: 4;
  }

  .glass-panel--right {
    left: 73.9%;
    top: 26.8%;
    width: 15.1%;
    height: 57%;
    z-index: 3;
  }

  .glass-panel__sheen {
    position: absolute;
    inset: 0;
    opacity: 0;
    background: linear-gradient(
      145deg,
      rgb(255 246 238 / 0.14) 0%,
      rgb(240 126 184 / 0.06) 52%,
      rgb(108 229 220 / 0.08) 100%
    );
    backdrop-filter: blur(4px) brightness(1.07);
    -webkit-backdrop-filter: blur(4px) brightness(1.07);
    transition: opacity 0.45s var(--ease-out);
    pointer-events: none;
  }

  .glass-panel--rear .glass-panel__sheen {
    clip-path: polygon(0% 3.2%, 100% 0%, 100% 100%, 0% 95.4%);
  }

  .glass-panel--center .glass-panel__sheen {
    clip-path: polygon(0% 0%, 100% 10.5%, 100% 89.5%, 0% 100%);
  }

  .glass-panel--right .glass-panel__sheen {
    clip-path: polygon(0% 3.8%, 100% 0%, 100% 100%, 0% 94.8%);
  }

  .glass-panel.is-active .glass-panel__sheen {
    opacity: 1;
  }

  /* Subtle hairline edge at rest; catches soft fuchsia/turquoise glow on hover/focus */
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
    transition: stroke 0.45s var(--ease-out), filter 0.45s var(--ease-out);
  }

  .glass-panel--rear.is-active .glass-panel__outline polygon {
    stroke: rgb(242 150 198 / 0.72);
    filter: drop-shadow(0 0 8px rgb(242 150 198 / 0.45));
  }

  .glass-panel--center.is-active .glass-panel__outline polygon {
    stroke: rgb(138 232 224 / 0.74);
    filter: drop-shadow(0 0 10px rgb(138 232 224 / 0.44));
  }

  .glass-panel--right.is-active .glass-panel__outline polygon {
    stroke: rgb(242 156 196 / 0.68);
    filter: drop-shadow(0 0 8px rgb(242 156 196 / 0.4));
  }

  .glass-panel:focus-visible .glass-panel__outline polygon {
    stroke-width: 1.6;
  }

  /* ── Translucent interfaces etched onto the glass ── */
  .glass-ui {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    opacity: 0;
    transform: translateY(5px);
    transition: opacity 0.45s var(--ease-out), transform 0.45s var(--ease-out);
    pointer-events: none;
    color: rgb(252 246 239 / 0.94);
    text-shadow: 0 1px 10px rgb(18 10 12 / 0.55);
  }

  .glass-panel.is-active .glass-ui {
    opacity: 1;
    transform: translateY(0);
  }

  /* Rear-left panel of the right glass cluster — stays well right of all hero copy */
  .glass-ui--rear {
    right: -4%;
    top: 38%;
    width: clamp(164px, 12.2vw, 188px);
    padding: 0.74rem 0.8rem;
    background: linear-gradient(
      155deg,
      rgb(22 14 18 / 0.44) 0%,
      rgb(22 14 18 / 0.24) 100%
    );
    border-top: 1px solid rgb(242 150 198 / 0.5);
    border-bottom: 1px solid rgb(255 247 238 / 0.18);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .glass-ui--center {
    left: 10%;
    right: 10%;
    top: 40%;
    padding: 0.85rem 0.9rem;
    background: linear-gradient(
      165deg,
      rgb(18 13 17 / 0.26) 0%,
      rgb(18 13 17 / 0.14) 100%
    );
    border-top: 1px solid rgb(138 232 224 / 0.36);
    border-bottom: 1px solid rgb(255 247 238 / 0.16);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }

  .glass-ui--right {
    left: 10%;
    right: 10%;
    top: 34%;
    padding: 0.8rem 0.85rem;
    background: linear-gradient(
      165deg,
      rgb(20 13 18 / 0.28) 0%,
      rgb(20 13 18 / 0.15) 100%
    );
    border-top: 1px solid rgb(242 156 196 / 0.34);
    border-bottom: 1px solid rgb(255 247 238 / 0.16);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }

  .glass-ui__head {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
  }

  .glass-ui__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .glass-ui__dot--fuchsia {
    background: #f28ec2;
    box-shadow: 0 0 8px rgb(242 142 194 / 0.8);
  }

  .glass-ui__dot--turquoise {
    background: #7ee4dc;
    box-shadow: 0 0 8px rgb(126 228 220 / 0.8);
  }

  .glass-ui__label {
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgb(252 246 239 / 0.74);
  }

  .glass-ui__line--muted {
    font-family: var(--font-display);
    font-size: 0.72rem;
    font-weight: 400;
    color: rgb(252 246 239 / 0.78);
    letter-spacing: 0.01em;
  }

  .glass-ui__rule {
    display: block;
    height: 1px;
    width: 100%;
    background: rgb(252 246 239 / 0.2);
  }

  .glass-ui__reply {
    font-family: var(--font-display);
    font-size: 0.76rem;
    font-weight: 300;
    line-height: 1.4;
    color: rgb(255 250 245 / 0.94);
  }

  .glass-ui__primary {
    font-family: var(--font-display);
    font-size: 0.92rem;
    font-weight: 400;
    letter-spacing: 0.01em;
    color: #fffaf4;
    margin-top: 0.15rem;
  }

  .glass-ui__confirmed {
    font-family: var(--font-display);
    font-size: 0.78rem;
    font-weight: 300;
    color: rgb(168 240 233 / 0.92);
    letter-spacing: 0.03em;
  }

  /* Thin horizontal rule lit softly at one end */
  .glass-ui__lit-rule {
    display: block;
    height: 1px;
    width: 100%;
    margin: 0.25rem 0 0.1rem;
    background: linear-gradient(
      90deg,
      rgb(138 232 224 / 0.95) 0%,
      rgb(255 244 235 / 0.45) 32%,
      rgb(255 244 235 / 0.08) 100%
    );
    box-shadow: -2px 0 10px rgb(138 232 224 / 0.55);
  }

  .glass-ui__rows {
    display: flex;
    flex-direction: column;
    margin-top: 0.1rem;
  }

  .glass-ui__row {
    font-family: var(--font-display);
    font-size: 0.78rem;
    font-weight: 300;
    padding: 0.36rem 0;
    border-bottom: 1px solid rgb(252 246 239 / 0.16);
    color: rgb(255 249 243 / 0.9);
    letter-spacing: 0.01em;
  }

  .glass-ui__row:last-child {
    border-bottom: 0;
    padding-bottom: 0.1rem;
  }

  .glass-ui__foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-top: 0.15rem;
  }

  .glass-ui__status {
    font-family: var(--font-mono);
    font-size: 0.6rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgb(246 174 210 / 0.9);
  }

  .glass-ui__tag {
    font-family: var(--font-mono);
    font-size: 0.58rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgb(255 249 243 / 0.72);
    text-shadow: 0 1px 6px rgb(16 10 12 / 0.65);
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

  /* ── Responsive: tablet & mobile ── */
  @media (max-width: 1100px) {
    .sunset-copy__inner {
      max-width: min(48vw, 440px);
    }

    .glass-ui--rear {
      width: 175px;
    }
  }

  @media (max-width: 760px) {
    .sunset-hero {
      height: 100svh;
      min-height: 660px;
      max-height: none;
    }

    /* Frame the stage on portrait mobile so the glowing center glass panel
       sits cleanly inside the 375px viewport with no right-edge clipping. */
    .sunset-stage {
      left: 50%;
      transform: translate(-66%, -50%);
    }

    .sunset-copy {
      align-items: flex-start;
      padding: 5.75rem 1.35rem 2.25rem;
      background: linear-gradient(
        to bottom,
        rgb(18 12 12 / 0.68) 0%,
        rgb(18 12 12 / 0.42) 48%,
        rgb(18 12 12 / 0) 72%
      );
    }

    .sunset-copy__inner {
      max-width: 100%;
    }

    .sunset-title {
      font-size: clamp(2.25rem, 10vw, 3.1rem);
      margin-bottom: 0.85rem;
    }

    .sunset-sub {
      font-size: 0.96rem;
      margin-bottom: 1.25rem;
      max-width: 34ch;
    }

    .sunset-btn {
      padding: 0.82rem 1.65rem;
      font-size: 0.95rem;
    }

    .sunset-guarantee {
      font-size: 0.82rem;
      color: rgb(252 246 239 / 0.86);
    }

    /* Keep visible center panel interface anchored cleanly inside the 375px frame
       below the CTA so it never overlaps copy or clips off the right edge. */
    .glass-ui--rear {
      left: 4%;
      right: auto;
      top: 52%;
      width: 175px;
    }

    .glass-ui--center {
      top: 53%;
      left: 6%;
      right: 10%;
      padding: 0.7rem 0.75rem;
    }

    .glass-ui--right {
      top: 46%;
      left: 6%;
      right: 10%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .glass-panel__sheen,
    .glass-panel__outline polygon,
    .glass-ui {
      transition: none !important;
      transform: none !important;
    }
  }
</style>
