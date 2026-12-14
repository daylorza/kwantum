<script>
  /**
   * Sunset glass hero matching the approved golden-hour artwork (light)
   * and a midnight architectural glass treatment (dark).
   *
   * The tall front-center frosted glass panel carries an always-on, etched
   * vertical 3-step integration pipeline (Software -> AI Employee -> Broker)
   * cycling through three concise real-estate sync beats. All other glass
   * panels remain clean architectural artwork with no hover UI.
   */

  import LiquidGlassFilter from "$lib/LiquidGlassFilter.svelte";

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
      result: "Appt Booked",
    },
    {
      id: "inbox",
      source: "Inbox",
      sub: "Messages",
      result: "Follow-up Sent",
    },
  ];

  let beatIndex = $state(0);
  // Phases per beat: "source" -> "ai" -> "broker"
  let phase = $state("source");
  let reducedMotion = $state(false);

  let currentBeat = $derived(BEATS[beatIndex]);

  /* ── Right-hand glass panel: 7-node intermittent etched network ── */
  const MESH_NODES = [
    { id: 0, x: 42, y: 34 },
    { id: 1, x: 136, y: 40 },
    { id: 2, x: 88, y: 86 },
    { id: 3, x: 32, y: 124 },
    { id: 4, x: 146, y: 128 },
    { id: 5, x: 74, y: 168 },
    { id: 6, x: 128, y: 198 },
  ];

  const MESH_EDGES = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 4],
    [2, 3],
    [2, 4],
    [2, 5],
    [3, 5],
    [4, 5],
    [4, 6],
    [5, 6],
  ];

  // Curated intermittent peer-to-peer dialogue sequence (single hops & 2-hop relays)
  const MESH_DIALOGUES = [
    { hops: [{ from: 0, to: 2, tone: "gold" }, { from: 2, to: 4, tone: "cyan" }], pause: 1650 },
    { hops: [{ from: 4, to: 6, tone: "rose" }], pause: 2150 },
    { hops: [{ from: 3, to: 5, tone: "gold" }, { from: 5, to: 2, tone: "cyan" }], pause: 1800 },
    { hops: [{ from: 1, to: 2, tone: "rose" }, { from: 2, to: 0, tone: "cyan" }], pause: 2400 },
    { hops: [{ from: 6, to: 5, tone: "gold" }, { from: 5, to: 3, tone: "cyan" }], pause: 1550 },
    { hops: [{ from: 1, to: 4, tone: "gold" }, { from: 4, to: 5, tone: "rose" }], pause: 2050 },
  ];

  let activeSignal = $state(null); // { key, from, to, tone, arrived }
  let meshSignalSeq = 0;

  $effect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPref = () => {
      reducedMotion = mq.matches;
      if (mq.matches) {
        beatIndex = 0;
        phase = "broker";
        activeSignal = null;
      }
    };
    syncMotionPref();
    mq.addEventListener("change", syncMotionPref);

    let timerA = 0;
    let timerB = 0;
    let timerNext = 0;
    let meshTimers = [];
    let cancelled = false;

    const clearTimers = () => {
      window.clearTimeout(timerA);
      window.clearTimeout(timerB);
      window.clearTimeout(timerNext);
      meshTimers.forEach((id) => window.clearTimeout(id));
      meshTimers = [];
    };

    const scheduleMesh = (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      meshTimers.push(id);
      return id;
    };

    const runDialogue = (dIdx) => {
      if (cancelled || mq.matches) return;
      const dialogue = MESH_DIALOGUES[dIdx];
      let offset = 0;

      dialogue.hops.forEach((hop) => {
        const startAt = offset;
        scheduleMesh(() => {
          if (cancelled || mq.matches) return;
          meshSignalSeq += 1;
          activeSignal = {
            key: meshSignalSeq,
            from: hop.from,
            to: hop.to,
            tone: hop.tone,
            arrived: false,
          };
        }, startAt);

        scheduleMesh(() => {
          if (cancelled || mq.matches) return;
          if (activeSignal && activeSignal.from === hop.from && activeSignal.to === hop.to) {
            activeSignal = { ...activeSignal, arrived: true };
          }
        }, startAt + 660);

        offset += 980;
      });

      // Quiet idle window between intermittent conversations
      scheduleMesh(() => {
        if (cancelled || mq.matches) return;
        activeSignal = null;
      }, offset + 220);

      scheduleMesh(() => {
        if (cancelled || mq.matches) return;
        runDialogue((dIdx + 1) % MESH_DIALOGUES.length);
      }, offset + dialogue.pause);
    };

    const runBeat = (idx) => {
      if (cancelled || mq.matches) return;
      beatIndex = idx;
      phase = "source";

      timerA = window.setTimeout(() => {
        if (cancelled || mq.matches) return;
        phase = "ai";
      }, 1050);

      timerB = window.setTimeout(() => {
        if (cancelled || mq.matches) return;
        phase = "broker";
      }, 2100);

      timerNext = window.setTimeout(() => {
        if (cancelled || mq.matches) return;
        runBeat((idx + 1) % BEATS.length);
      }, 4000);
    };

    if (!mq.matches) {
      runBeat(0);
      scheduleMesh(() => runDialogue(0), 650);
    }

    return () => {
      cancelled = true;
      clearTimers();
      mq.removeEventListener("change", syncMotionPref);
    };
  });
</script>

<section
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

      <!-- ── Tall front-center frosted glass panel: etched live integration flow ── -->
      <div
        class="glass-panel glass-panel--center"
        role="img"
        aria-label="Illustrative integration flow: software such as CRM, calendar, and inbox syncs through an AI Employee directly to your team."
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
            class:glass-sync--reduced={reducedMotion}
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
                  {currentBeat.result}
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

      <!-- ── Right-hand frosted glass panel: 7-node intermittent etched network ── -->
      <div
        class="glass-panel glass-panel--right"
        role="img"
        aria-label="Illustrative 7-node automation network communicating intermittently across connected systems."
      >
        <div class="glass-plane glass-plane--right" aria-hidden="true">
          <div
            class="glass-mesh"
            class:glass-mesh--active={Boolean(activeSignal)}
            data-tone={activeSignal?.tone ?? "idle"}
          >
            <div class="sync-head">
              <span class="mesh-head__dot" class:is-live={Boolean(activeSignal)}></span>
              <span class="sync-head__label">Network · 7</span>
            </div>

            <svg class="mesh-svg" viewBox="0 0 180 228" fill="none">
              <!-- Etched mesh edges -->
              {#each MESH_EDGES as [a, b]}
                {@const nA = MESH_NODES[a]}
                {@const nB = MESH_NODES[b]}
                {@const isEdgeActive =
                  activeSignal &&
                  ((activeSignal.from === a && activeSignal.to === b) ||
                    (activeSignal.from === b && activeSignal.to === a))}
                <line
                  x1={nA.x}
                  y1={nA.y}
                  x2={nB.x}
                  y2={nB.y}
                  class="mesh-edge"
                  class:mesh-edge--active={isEdgeActive}
                  class:mesh-edge--gold={isEdgeActive && activeSignal.tone === "gold"}
                  class:mesh-edge--rose={isEdgeActive && activeSignal.tone === "rose"}
                  class:mesh-edge--cyan={isEdgeActive && activeSignal.tone === "cyan"}
                />
              {/each}

              <!-- Gliding luminous signal packet along active link -->
              {#if activeSignal && !reducedMotion}
                {@const src = MESH_NODES[activeSignal.from]}
                {@const dst = MESH_NODES[activeSignal.to]}
                {#key activeSignal.key}
                  <g transform={`translate(${src.x}, ${src.y})`}>
                    <circle
                      cx="0"
                      cy="0"
                      r="3.2"
                      class="mesh-packet mesh-packet--{activeSignal.tone}"
                      style="--dx: {dst.x - src.x}px; --dy: {dst.y - src.y}px;"
                    />
                  </g>
                {/key}
              {/if}

              <!-- 7 architectural network nodes -->
              {#each MESH_NODES as node}
                {@const isSender = activeSignal?.from === node.id}
                {@const isReceiver = activeSignal?.to === node.id && activeSignal?.arrived}
                <g
                  class="mesh-node"
                  class:mesh-node--sender={isSender}
                  class:mesh-node--receiver={isReceiver}
                  class:mesh-node--gold={isSender && activeSignal.tone === "gold"}
                  class:mesh-node--rose={isSender && activeSignal.tone === "rose"}
                  class:mesh-node--cyan={isSender && activeSignal.tone === "cyan"}
                  transform={`translate(${node.x}, ${node.y})`}
                >
                  {#if isSender || isReceiver}
                    <circle cx="0" cy="0" r="10" class="mesh-ping" />
                  {/if}
                  <circle cx="0" cy="0" r="9.5" class="mesh-ring" />
                  <circle cx="0" cy="0" r="3.4" class="mesh-core" />
                </g>
              {/each}
            </svg>

            <div class="sync-foot">
              <span class="mesh-state" class:is-live={Boolean(activeSignal)}>
                {activeSignal ? "Talking" : "Listening"}
              </span>
              <span class="sync-tag">Mesh</span>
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
          <span class="sunset-title__lead">AI Employees</span><br />
          for Miami<br />
          real estate teams.
        </h1>
        <p class="sunset-sub">
          We build custom software that answers leads, books showings and follows up. We also serve South Florida med spas and wellness studios.
        </p>
      </div>
      <div class="sunset-action">
        <a class="sunset-btn" href="/audit#book">
          <span class="sunset-btn__label">Book My AI Audit</span>
        </a>
        <p class="sunset-guarantee">5+ hours found or you don't pay.</p>
      </div>
    </div>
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
    /* Ultra-subtle translucent parent veil so the glass slab shows right through */
    background: linear-gradient(
      165deg,
      rgb(255 250 245 / 0.045) 0%,
      rgb(22 14 17 / 0.06) 52%,
      rgb(255 248 242 / 0.03) 100%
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

  /* ── Right-hand frosted glass panel: 7-node intermittent etched network ── */
  .glass-panel--right {
    position: absolute;
    left: 76.2%;
    top: 26.8%;
    width: 13.4%;
    height: 56.8%;
    z-index: 3;
    pointer-events: none;
    container-type: size;
  }

  /* Right slab faces almost straight forward, receding gently to the left */
  .glass-plane--right {
    perspective: 420cqw;
    perspective-origin: 50% 50%;
  }

  .glass-mesh {
    position: relative;
    width: 88%;
    padding: 0.82rem 0.7rem 0.72rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    transform: rotateY(-16deg) translateY(2%);
    transform-origin: center center;
    backface-visibility: hidden;
    color: rgb(255 250 245 / 0.94);
    background: linear-gradient(
      195deg,
      rgb(255 250 245 / 0.04) 0%,
      rgb(22 14 17 / 0.06) 54%,
      rgb(255 248 242 / 0.03) 100%
    );
    border: 1px solid rgb(255 252 248 / 0.15);
    border-top-color: rgb(255 242 228 / 0.34);
    border-right-color: rgb(255 244 232 / 0.24);
    border-bottom-color: rgb(164 238 232 / 0.2);
    backdrop-filter: blur(3px) saturate(1.06);
    -webkit-backdrop-filter: blur(3px) saturate(1.06);
    box-shadow:
      inset 0 1px 0 rgb(255 254 252 / 0.2),
      0 0 22px -6px rgb(255 236 218 / 0.16);
    transition: border-color 0.45s var(--ease-out), box-shadow 0.45s var(--ease-out);
  }

  .glass-mesh--active {
    border-bottom-color: rgb(134 234 226 / 0.38);
    box-shadow:
      inset 0 1px 0 rgb(255 254 252 / 0.22),
      0 0 26px -6px rgb(134 234 226 / 0.18);
  }

  .sunset-hero--dark .glass-mesh {
    background: linear-gradient(
      195deg,
      rgb(180 225 235 / 0.04) 0%,
      rgb(10 15 24 / 0.18) 54%,
      rgb(138 232 224 / 0.04) 100%
    );
    border-color: rgb(210 235 242 / 0.15);
    border-top-color: rgb(168 240 234 / 0.32);
    border-bottom-color: rgb(242 150 198 / 0.22);
    box-shadow:
      inset 0 1px 0 rgb(224 246 248 / 0.16),
      0 0 24px -6px rgb(138 232 224 / 0.16);
  }

  .mesh-head__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: rgb(255 248 240 / 0.42);
    transition: background 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out);
  }

  .mesh-head__dot.is-live {
    background: #84e8df;
    box-shadow: 0 0 8px rgb(132 232 223 / 0.85);
  }

  .mesh-svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .mesh-edge {
    stroke: rgb(255 248 240 / 0.2);
    stroke-width: 0.9;
    transition: stroke 0.35s var(--ease-out), stroke-width 0.35s var(--ease-out);
  }

  .mesh-edge--active {
    stroke-width: 1.45;
  }

  .mesh-edge--gold {
    stroke: rgb(255 216 168 / 0.78);
    filter: drop-shadow(0 0 4px rgb(255 210 156 / 0.55));
  }

  .mesh-edge--rose {
    stroke: rgb(246 164 206 / 0.78);
    filter: drop-shadow(0 0 4px rgb(244 150 198 / 0.55));
  }

  .mesh-edge--cyan {
    stroke: rgb(134 234 226 / 0.82);
    filter: drop-shadow(0 0 4px rgb(134 234 226 / 0.55));
  }

  .mesh-ring {
    fill: rgb(22 14 17 / 0.22);
    stroke: rgb(255 248 240 / 0.32);
    stroke-width: 1;
    transition: stroke 0.35s var(--ease-out), fill 0.35s var(--ease-out);
  }

  .mesh-core {
    fill: rgb(255 250 245 / 0.76);
    transition: fill 0.35s var(--ease-out), transform 0.35s var(--ease-out);
  }

  .mesh-node--sender.mesh-node--gold .mesh-ring {
    stroke: rgb(255 218 168 / 0.9);
    fill: rgb(255 206 154 / 0.16);
  }

  .mesh-node--sender.mesh-node--gold .mesh-core {
    fill: #ffe6c4;
    filter: drop-shadow(0 0 6px rgb(255 212 162 / 0.9));
  }

  .mesh-node--sender.mesh-node--rose .mesh-ring {
    stroke: rgb(246 164 206 / 0.9);
    fill: rgb(242 142 194 / 0.18);
  }

  .mesh-node--sender.mesh-node--rose .mesh-core {
    fill: #ffd4ea;
    filter: drop-shadow(0 0 6px rgb(246 164 206 / 0.9));
  }

  .mesh-node--sender.mesh-node--cyan .mesh-ring,
  .mesh-node--receiver .mesh-ring {
    stroke: rgb(134 234 226 / 0.92);
    fill: rgb(120 228 220 / 0.18);
  }

  .mesh-node--sender.mesh-node--cyan .mesh-core,
  .mesh-node--receiver .mesh-core {
    fill: #a2f6ee;
    filter: drop-shadow(0 0 6px rgb(134 234 226 / 0.9));
  }

  .mesh-ping {
    fill: none;
    stroke: rgb(255 248 240 / 0.65);
    stroke-width: 1;
    animation: mesh-node-ping 0.85s var(--ease-out) forwards;
  }

  .mesh-node--receiver .mesh-ping {
    stroke: rgb(134 234 226 / 0.85);
  }

  .mesh-packet {
    animation: mesh-packet-travel 0.68s cubic-bezier(0.32, 0.04, 0.22, 1) forwards;
  }

  .mesh-packet--gold {
    fill: #fff2dc;
    filter: drop-shadow(0 0 6px rgb(255 206 148 / 0.95));
  }

  .mesh-packet--rose {
    fill: #ffe2f1;
    filter: drop-shadow(0 0 6px rgb(246 156 202 / 0.95));
  }

  .mesh-packet--cyan {
    fill: #e4fffc;
    filter: drop-shadow(0 0 6px rgb(132 236 227 / 0.95));
  }

  .mesh-state {
    font-family: var(--font-mono);
    font-size: 0.52rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgb(255 249 243 / 0.56);
    transition: color 0.35s var(--ease-out);
  }

  .mesh-state.is-live {
    color: #9bf4ec;
    text-shadow: 0 0 8px rgb(132 232 223 / 0.5);
  }

  @keyframes mesh-packet-travel {
    0% {
      transform: translate(0, 0) scale(0.75);
      opacity: 0;
    }
    16% {
      opacity: 1;
    }
    86% {
      opacity: 1;
    }
    100% {
      transform: translate(var(--dx), var(--dy)) scale(0.9);
      opacity: 0;
    }
  }

  @keyframes mesh-node-ping {
    0% {
      transform: scale(0.95);
      opacity: 0.78;
    }
    100% {
      transform: scale(1.95);
      opacity: 0;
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
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 4.1vw, 4.35rem);
    font-weight: 300;
    line-height: 1.07;
    letter-spacing: -0.025em;
    color: #f7f1e8;
    margin: 0 0 1.25rem;
    text-shadow: 0 2px 24px rgb(16 10 8 / 0.24);
  }

  .sunset-title__lead {
    white-space: nowrap;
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

  .sunset-guarantee {
    margin: 0;
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 300;
    color: #fffaf6;
    text-shadow: 0 1px 10px rgb(16 10 8 / 0.35);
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

    .glass-panel--right {
      display: none;
    }

    /* Front glass panel is viewed straight-on on mobile: align flat in upper-middle of slab */
    .glass-plane {
      align-items: center;
      perspective: none;
      padding-top: 0;
      padding-bottom: 24%;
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

    /* 3-tier mobile rhythm: H1 balanced cleanly in ceiling band, middle flat glass sync, bottom CTA inside glass slab */
    .sunset-copy {
      align-items: stretch;
      justify-content: center;
      padding: clamp(5.35rem, 10.7svh, 5.9rem) 1.25rem 11.4rem;
      background: linear-gradient(
        to bottom,
        rgb(16 11 11 / 0.68) 0%,
        rgb(16 11 11 / 0.42) 22%,
        rgb(16 11 11 / 0.04) 32%,
        rgb(16 11 11 / 0) 72%,
        rgb(16 11 11 / 0.22) 100%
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

    .sunset-sub {
      display: none;
    }

    /* Keep CTA + guarantee neatly within both vertical edges & above bottom rail of the glass slab */
    .sunset-action {
      width: 100%;
      max-width: 194px;
      align-items: center;
      gap: 0.48rem;
      margin-top: 0;
    }

    .sunset-btn {
      width: 100%;
      background-color: rgb(22 13 16 / .5);
      backdrop-filter: blur(8px);
      padding: 0.74rem 0.95rem;
      font-size: 0.88rem;
    }

    .sunset-guarantee {
      font-size: 0.72rem;
      line-height: 1.35;
      color: white;
      text-shadow: 0 1px 4px rgb(14 8 10 / 0.9);
    }
  }

  @media (min-width: 761px) and (max-width: 820px) {
    .sunset-btn { backdrop-filter: blur(10px); }
  }

  @media (prefers-reduced-motion: reduce) {
    .sync-head__dot,
    .sync-ripple,
    .sync-track__pulse,
    .mesh-ping,
    .mesh-packet {
      animation: none !important;
    }

    .sync-node,
    .sync-icon,
    .sync-check-badge,
    .sync-node__status,
    .sync-track__line,
    .sync-dot,
    .sunset-btn {
      transition: none !important;
      transform: none !important;
    }
  }
</style>
