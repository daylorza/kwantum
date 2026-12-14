<script>
  import HeroPlayback from '$lib/HeroPlayback.svelte';
  import { heroSequence } from '$lib/heroSequence.svelte.js';

  const sequence = heroSequence([1600, 1400, 2900, 2000, 1350, 3900], 5);
  const step = $derived(sequence.step);
  const checking = $derived(step === 1 || step === 4);
</script>

<div class="projection" use:sequence.observe class:paused={!sequence.running} class:still={sequence.still}>
  <div class="messenger" data-phase={step}>
    <div class="identity">
      <div class="voice" class:speaking={checking} aria-hidden="true">
        <div class="iris"></div>
        {#each [5, 11, 18, 9, 5] as height, i}
          <i style:height={`${height}px`} style:animation-delay={`${i * -130}ms`}></i>
        {/each}
      </div>
      <div class="byline">
        <strong>AI Front Desk</strong>
        <small>8:42 PM &middot; {sequence.paused ? 'Paused' : 'Demo'}</small>
      </div>
      <HeroPlayback {sequence} caption="demo" label="demo of the after-hours conversation" />
    </div>

    <div class="exchange" role="img"
      aria-label="After-hours example: A client asks for an evening consult. The AI Employee checks the calendar, offers Thursday at 5:30 PM and books it after the client agrees. A reminder is scheduled.">
      <div class="thread" aria-hidden="true">
        {#key step >= 3}
          <div class="guest">{step >= 3 ? 'Yes, please book it.' : 'Any consults after work?'}</div>
        {/key}
        {#key step}
          <div class="answer" class:receipt={step === 5}>
            {#if step === 5}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <rect x="3" y="5" width="18" height="16" rx="3"/>
                <path d="M7 2V8M17 2V8M3 10H21M8 15L11 18L16 13"/>
              </svg>
              <span><strong>Thu, 5:30 PM booked</strong><small>Reminder scheduled</small></span>
            {:else if step === 2 || step === 3}
              <span>Does Thursday at 5:30 PM work?</span>
            {:else}
              <span class="typing"><i></i><i></i><i></i></span>
              {step === 0 ? 'Inquiry received' : step === 1 ? 'Checking calendar' : 'Booking consult'}
            {/if}
          </div>
        {/key}
      </div>
    </div>
    <div class="tether" aria-hidden="true"><i></i></div>
  </div>
</div>

<style>
  .projection {
    position: absolute; inset: 0; pointer-events: none; container-type: size;
    --ink: #241617; --pearl: #fff4e6; --aqua: #bafff0; --smoke: rgb(36 23 25 / .81);
  }
  :global([data-theme="dark"]) .projection { --smoke: rgb(10 22 32 / .84); --pearl: #e3f7fa; }
  :global([data-theme="original"]) .projection {
    --ink: #000; --pearl: #e0ffe0; --aqua: #00ff41; --smoke: rgb(0 0 0 / .94);
  }
  /* Project the monitor's location through the same cover crop as the photo.
     The two masters have different optical centers. */
  .messenger {
    --pin-x: calc(55cqw + max(11.5cqw, 18.4cqh));
    --pin-y: calc(48cqh + max(14cqh, 8.75cqw));
    --center: min(var(--pin-x), 100cqw - 10rem);
    position: absolute; left: var(--center); top: min(var(--pin-y), 72cqh);
    transform: translate(-50%, -100%); width: 19rem;
    font: 400 .94rem/1.38 var(--font-body); color: #fff;
  }
  .identity, .answer, .guest {
    background: var(--smoke);
    border: 1px solid rgb(255 250 230 / .38);
    box-shadow: inset 0 1px rgb(255 255 255 / .14), 0 9px 25px -9px rgb(23 10 6 / .45);
    backdrop-filter: blur(14px) saturate(1.28);
    -webkit-backdrop-filter: blur(14px) saturate(1.28);
  }
  .identity {
    display: flex; align-items: center; gap: .78rem; padding: .58rem .45rem .58rem .78rem;
    border-radius: 1rem; background: linear-gradient(105deg, rgb(255 255 255 / .1), transparent 50%), var(--smoke);
  }
  .identity :global(button) { pointer-events: auto; }
  .byline { flex: 1; }
  strong { display: block; font: 600 1rem/1.3 var(--font-display); }
  small {
    display: block; margin-top: .22rem; color: var(--pearl);
    font: .71rem/1.2 var(--font-mono); letter-spacing: .11em; text-transform: uppercase;
  }
  .voice {
    position: relative; width: 42px; height: 42px; display: flex;
    align-items: center; justify-content: center; gap: 2px;
    background: radial-gradient(circle at 42% 60%, #714454, #161423 70%);
    border-radius: 50%; box-shadow: 0 0 16px rgb(255 210 178 / .18);
  }
  .iris {
    position: absolute; inset: 0; border-radius: inherit;
    background: conic-gradient(from 25deg, #ffc47c, #fff, #f9959a, #74556c, #9efff1, #fff, #ffc47c);
    mask: radial-gradient(circle closest-side, transparent 73%, #000 94%);
    animation: revolve 5s linear infinite;
  }
  :global([data-theme="original"]) .voice { background: var(--ink); }
  :global([data-theme="original"]) .iris { background: var(--aqua); }
  .voice i { width: 2px; border-radius: 2px; background: white; }
  .speaking i { animation: speak .76s ease-in-out infinite alternate; }
  .thread { display: flex; flex-direction: column; gap: .52rem; margin-top: .65rem; }
  .guest, .answer {
    padding: .65rem .95rem; animation: arrive .48s var(--ease-out) both;
    transform-origin: bottom left; background: color-mix(in srgb, var(--smoke) 86%, transparent);
  }
  .guest {
    align-self: end; font-weight: 500; background: color-mix(in srgb, var(--pearl) 84%, transparent); color: var(--ink);
    border-radius: 1rem 1rem .22rem 1rem; transform-origin: bottom right;
  }
  .answer {
    align-self: start; display: flex; gap: .65rem; align-items: center; min-height: 3.9rem;
    min-width: 66%; max-width: 85%; text-wrap: balance; border-radius: 1rem 1rem 1rem .22rem;
  }
  /* Keep the newest message at the bottom when the client replies. */
  [data-phase="3"] .answer { order: -1; animation-name: lift; }
  [data-phase="4"] .guest { animation-name: lift; }
  [data-phase="5"] .guest { animation: none; }
  .typing { display: flex; gap: 3px; }
  .typing i { width: 4px; height: 4px; border-radius: 50%; background: var(--aqua); animation: type 1s ease infinite; }
  .typing i:nth-child(2) { animation-delay: .14s; }
  .typing i:nth-child(3) { animation-delay: .28s; }
  .receipt { border-color: var(--aqua); }
  .receipt svg { width: 24px; color: var(--aqua); animation: arrive .48s .18s var(--ease-out) both; }
  .receipt small { color: var(--aqua); }
  .tether {
    position: relative; left: calc(50% + var(--pin-x) - var(--center)); width: 1px;
    height: clamp(24px, 5cqh, 56px); background: linear-gradient(var(--pearl), #fff);
  }
  .tether i, .tether::before, .tether::after {
    position: absolute; bottom: -3px; left: -3px; width: 7px; height: 7px; border-radius: 50%;
    background: white; box-shadow: 0 0 8px var(--pearl), 0 0 18px var(--pearl);
  }
  .tether i { animation: transmit 2.1s ease-in-out infinite; }
  .tether::before, .tether::after {
    content: ""; bottom: -4px; left: -16px; width: 33px; height: 9px;
    border: 1px solid var(--pearl); background: none;
  }
  .tether::after { animation: radiate 2.1s .88s ease-out infinite; }
  @keyframes arrive { from { opacity: 0; transform: translateY(9px) scale(.94); } }
  @keyframes lift { from { transform: translateY(85%); } }
  @keyframes transmit {
    0% { transform: translateY(-19px) scale(.4); opacity: 0; }
    42%, 80% { transform: none; opacity: 1; }
    100% { opacity: 0; }
  }
  @keyframes radiate { to { transform: scale(2.4); opacity: 0; } }
  @keyframes speak { from { transform: scaleY(.32); } to { transform: scaleY(1.2); } }
  @keyframes type { 0%, 65%, 100% { transform: translateY(0); opacity: .6; } 35% { transform: translateY(-3px); opacity: 1; } }
  @keyframes revolve { to { transform: rotate(360deg); } }
  .paused *, .paused .tether::after { animation-play-state: paused !important; }
  .still *, .still .tether::after { animation: none; }
  @media (max-width: 900px) {
    .projection { bottom: 44%; }
    .messenger {
      --pin-x: calc(62cqw + max(4.5cqw, 7.2cqh));
      --pin-y: calc(54cqh + max(8cqh, 5cqw));
    }
  }
  @container (height < 600px) {
    .messenger { width: 15.25rem; --center: min(var(--pin-x), 100cqw - 8.45rem); font-size: .81rem; }
    .identity { padding: 0 .1rem 0 .54rem; border-radius: .75rem; gap: .55rem; }
    strong { font-size: .84rem; }
    small { font-size: .6rem; margin-top: .1rem; }
    .voice { width: 32px; height: 32px; }
    .thread { margin-top: .35rem; gap: .35rem; }
    .answer, .guest { padding: .38rem .72rem; }
    .answer { min-height: 3.15rem; max-width: 91%; }
    .tether { height: 20px; }
  }
  @media (max-width: 580px) {
    .messenger { --pin-x: 61cqw; --pin-y: calc(54cqh + max(8cqh, 10cqw)); }
  }
  @media (max-width: 360px) {
    .projection { bottom: 48%; }
  }
</style>
