<script>
  import { onMount } from 'svelte';

  let { size = 24, variant = 'original' } = $props();

  const BOLD_TEXT = 'KWANTUM';
  const THIN_TEXT = 'TECH';
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&';

  let isRedesign = $derived(variant === 'redesign');

  // SSR renders the settled wordmark, so crawlers and reduced-motion users
  // never see scramble; the decode plays once on mount and stops.
  let displayBold = $state(BOLD_TEXT);
  let displayThin = $state(THIN_TEXT);
  let settled = $state(false);

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      settled = true;
      return;
    }

    const full = isRedesign ? `${BOLD_TEXT} ${THIN_TEXT}` : BOLD_TEXT;
    const DUR = 700;   // per-letter decode time
    const STAG = 65;   // per-letter stagger
    const t0 = performance.now();
    let raf;

    const tick = (t) => {
      let outBold = '';
      let outThin = '';
      let done = 0;

      for (let i = 0; i < full.length; i++) {
        const ch = full[i];
        let rendered;
        if (ch === ' ') {
          rendered = ' ';
          done += 1;
        } else if ((t - t0 - i * STAG) / DUR >= 1) {
          rendered = ch;
          done += 1;
        } else {
          rendered = CHARS[(Math.random() * CHARS.length) | 0];
        }

        if (i < BOLD_TEXT.length) {
          outBold += rendered;
        } else if (i > BOLD_TEXT.length) {
          outThin += rendered;
        }
      }

      displayBold = outBold;
      if (isRedesign) displayThin = outThin;

      if (done === full.length) {
        settled = true;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  });
</script>

{#if isRedesign}
  <span
    class="wordmark wordmark--redesign"
    style="font-size: {size}px"
    aria-label="Kwantum Tech"
  >
    <strong class="wordmark__bold" aria-hidden="true">{displayBold}</strong>
    <span class="wordmark__thin" aria-hidden="true">{displayThin}</span><span
      class="cursor cursor--redesign"
      class:cursor--on={settled}
      aria-hidden="true">|</span>
  </span>
{:else}
  <span class="wordmark" style="font-size: {size}px" aria-label="Kwantum">
    <span aria-hidden="true">{displayBold}</span><span
      class="cursor"
      class:cursor--on={settled}
      aria-hidden="true">|</span>
  </span>
{/if}

<style>
  .wordmark {
    font-family: var(--font-mono);
    font-weight: 400;
    letter-spacing: 0.08em;
    color: var(--green);
    /* the logo is one of the page's three sanctioned glow moments */
    text-shadow: 0 0 8px rgb(0 255 65 / 0.55);
    user-select: none;
    white-space: nowrap;
  }

  .wordmark--redesign {
    font-family: var(--font-display);
    font-weight: 300;
    letter-spacing: 0.12em;
    color: inherit;
    text-shadow: none;
    display: inline-flex;
    align-items: baseline;
    gap: 0.36em;
  }

  .wordmark__bold {
    font-weight: 600;
    color: var(--brand-bold-color, #fbf7f0);
  }

  .wordmark__thin {
    font-weight: 300;
    color: var(--brand-thin-color, rgb(248 243 236 / 0.88));
  }

  .cursor {
    opacity: 0;
    margin-left: 0.06em;
  }

  .cursor--redesign {
    margin-left: -0.22em;
    font-weight: 300;
    color: var(--brand-caret-color, rgb(248 243 236 / 0.72));
  }

  /* the blinking caret is the page's single looping animation */
  .cursor--on {
    animation: blink 1.1s step-end infinite;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    50.01%, 100% { opacity: 0; }
  }
</style>
