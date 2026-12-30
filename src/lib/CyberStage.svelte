<script>
  import { getContext } from 'svelte';
  import PortfolioImage from '$lib/PortfolioImage.svelte';
  import { styles } from '$lib/studio.js';

  const studio = getContext('studio');
  const steps = [
    ['Capture', 'A broker records a walkthrough on a phone and adds the facts a camera can’t see.'],
    ['Understand', 'Computer vision picks out rooms, furniture and architectural features in the footage.'],
    ['Stage', 'The software creates furnishing options and drafts a description from the images and listing facts.'],
    ['Review', 'A separate check flags discrepancies. The broker reviews the work before buyers can explore it.']
  ];
  let prompt = $state('');
  let compare = $derived(studio.comparing);
  let split = $state(50);
  let style = $derived(studio.style);
  let caption = $derived(style === 'original' ? 'Original photograph'
    : style === '2142' ? 'AI-imagined concept · Not a verified depiction'
    : `AI-staged · ${styles[style]}`);

  function ask(event) {
    event.preventDefault();
    if (!prompt.trim() || studio.busy) return;
    studio.comparing = false;
    studio.ask(prompt.trim(), true);
    prompt = '';
  }
</script>

<section id="cyberstage" aria-labelledby="stage-title">
  <div class="wrap">
    <header>
      <div>
        <p class="eyebrow">Cyber Stage &middot; Built by Kwantum</p>
        <h2 id="stage-title">One room. <span>Five ways to see it.</span></h2>
      </div>
      <p>We built software that turns a phone walkthrough into an interactive listing. Restyle this Miami living room, then compare it with the photo the broker started with.</p>
    </header>
    <div class="console" id="room" tabindex="-1" role="group" aria-label="Cyber Stage room viewer">
      <div class="scene">
        <PortfolioImage src="/assets/images/stage-{style}.webp" alt="Miami waterfront living room, {caption}" width="1600" height="1000" />
        {#if compare && style !== 'original'}
          <picture>
            <source media="(max-width: 580px)" type="image/avif" srcset="/assets/images/stage-original-small.avif" />
            <img class="reference" src="/assets/images/stage-original.webp" alt="Original living room on the left" style:clip-path="inset(0 {100 - split}% 0 0)" />
          </picture>
          <div class="divider" style:left="{split}%" aria-hidden="true"><span>&harr;</span></div>
          <input aria-label="Compare with original" type="range" min="0" max="100" bind:value={split} aria-valuetext="{split}% original" />
        {/if}
        <span class="caption" aria-live="polite">{compare && style !== 'original' ? 'Original / ' : ''}{caption}</span>
      </div>
      <div class="controls">
        <p class="eyebrow">Miami &middot; Demo listing</p>
        <h3>Living room</h3>
        <div class="looks" role="group" aria-label="Staging style">
          {#each ['original', 'modern', 'coastal', 'minimal', '2142'] as key}
            <button disabled={studio.busy} aria-pressed={style === key} onclick={() => { studio.style = key; studio.comparing = false; studio.reply = null; }}>
              <i class={key === '2142' ? 'future' : key} aria-hidden="true"></i>
              {styles[key]}{#if key === '2142'}<small>Concept</small>{/if}
            </button>
          {/each}
        </div>
        <button class="compare" disabled={style === 'original'} aria-pressed={compare && style !== 'original'}
          onclick={() => { studio.comparing = !compare; split = 50; }}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M12 2v20M9 5H3v14h6M15 5h6v14h-6" />
          </svg>
          {compare && style !== 'original' ? 'Exit comparison' : 'Compare with original'}
        </button>
        <form onsubmit={ask}>
          <label for="stage-prompt">Ask SPARK</label>
          <div class="compose">
            <input id="stage-prompt" bind:value={prompt} maxlength="500" placeholder="Try a more minimal look" />
            <button aria-label="Send to SPARK" disabled={studio.busy || !prompt.trim()}>&uarr;</button>
          </div>
          <small>May use Meta AI. No private details.</small>
          <div role="status">
            {#if studio.busy}One moment&hellip;
            {:else if studio.reply}
              <p>{studio.reply.text}</p>
              <button class="continue" type="button" onclick={() => studio.ask()}>{studio.reply.mode === 'guided' ? 'Guided mode' : 'SPARK'} &middot; Open chat &rarr;</button>
            {/if}
          </div>
        </form>
      </div>
    </div>
    <div class="links">
      <a href="https://cyber-stage.fly.dev/p/lst_8c01f992609d/live" target="_blank" rel="noopener noreferrer">Explore Cyber Stage &nearr;</a>
      <a href="/contact">Discuss a project &rarr;</a>
    </div>
    <h3 class="behind">Beyond the finished room.</h3>
    <ol>
      {#each steps as step, i}
        <li><h4><span>0{i + 1}</span>{step[0]}</h4>{step[1]}</li>
      {/each}
    </ol>
  </div>
</section>

<style>
  section { background: var(--tone-void); }
  :global([data-theme="light"]) section { background: var(--light-ground-c); }
  .wrap { max-width: 1440px; padding: var(--sp-section) var(--gutter); margin: auto; }
  header, .links { display: flex; align-items: end; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
  header { margin-bottom: clamp(1.5rem, 4vw, 3rem); }
  header > p { max-width: 40ch; font-size: var(--text-lg); margin: 0; }
  h2 { font-size: clamp(2.25rem, 4.8vw, 4.9rem); font-weight: 400; margin-top: 1rem; }
  h2 span { display: block; }
  h3 { font-size: var(--text-xl); font-weight: 500; margin: .6rem 0 1rem; }
  .console { display: grid; grid-template-columns: minmax(0, 1fr) clamp(320px, 28vw, 385px); align-items: center;
    background: var(--surface-glass); box-shadow: var(--glass-shadow); border: 1px solid var(--line-strong); }
  .scene { position: relative; height: 100%; min-height: 0; background: var(--tone-panel); overflow: hidden; }
  .scene :global(img) { display: block; width: 100%; height: 100%; object-fit: cover; }
  .reference, .scene input { position: absolute; inset: 0; }
  .scene input { margin: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
  :global([data-theme="original"]) .looks i { background: transparent; border-color: currentColor; }
  :global([data-theme="original"]) .looks [aria-pressed="true"] i { background: currentColor; }
  .scene:has(:focus-visible) { outline: 3px solid var(--green); outline-offset: 3px; }
  .divider { position: absolute; top: 0; bottom: 0; width: 2px; background: white; }
  .divider span { position: absolute; top: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: white; color: #151010; font-size: 1.5rem; }
  .caption { pointer-events: none; position: absolute; left: 1rem; bottom: 1rem; max-width: calc(100% - 2rem);
    background: rgb(13 15 20 / .82); color: white; padding: .5rem .75rem; font: .78rem/1.4 var(--font-mono); letter-spacing: .08em; text-transform: uppercase; }
  .controls { min-width: 0; padding: clamp(1.2rem, 2.1vw, 2rem); }
  button, input { border: 0; background: transparent; color: var(--text-hi); font: 500 1rem var(--font-display); min-height: 44px; }
  button { cursor: pointer; display: flex; align-items: center; gap: .65rem; padding: .45rem .65rem; }
  button:disabled { cursor: default; opacity: .6; }
  .looks { display: grid; gap: .25rem; }
  .looks button { border: 1px solid transparent; }
  .looks button:hover { border-color: var(--line-strong); }
  .looks button[aria-pressed="true"] { background: var(--btn-solid-bg); color: var(--btn-solid-color); }
  i { width: 1.12rem; height: 1.12rem; border-radius: 50%; border: 1px solid #928780; }
  .modern { background: linear-gradient(125deg,#e7cdac 50%,#3c3735 50%); }
  .coastal { background: linear-gradient(125deg,#c2e7e7 50%,#cea77b 50%); }
  .minimal { background: linear-gradient(125deg,#fff6ea 50%,#ddc8b0 50%); }
  .future { background: linear-gradient(125deg,#95dfff,#33375b 45%,#fe87cd); }
  .looks small { margin-left: auto; font: .72rem var(--font-mono); text-transform: uppercase; }
  .compare, .continue { font-size: .9rem; padding-inline: 0; }
  form { margin-top: .6rem; border-top: 1px solid var(--line-strong); padding-top: 1rem; }
  label { font: 600 1rem var(--font-display); }
  .compose { display: flex; align-items: center; border-bottom: 1px solid var(--line-strong); transition: border-color var(--dur-micro) var(--ease-out); }
  .compose:focus-within { border-bottom-color: var(--text-hi); }
  .compose input { min-width: 0; flex: 1; font-weight: 400; }
  .compose input:focus, .compose input:focus-visible { outline: none; }
  .compose input::placeholder, form small { color: var(--text-dim); }
  .compose button { width: 44px; justify-content: center; font-size: 1.35rem; }
  form p { margin-bottom: 0; overflow-wrap: anywhere; }
  .links { margin-top: 1rem; }
  a { display: inline-flex; align-items: center; color: var(--text-hi); font: 500 1rem var(--font-display); text-underline-offset: .4rem; }
  a:hover, .continue { color: var(--green); }
  .behind { margin-top: var(--sp-section); font-size: var(--text-3xl); }
  ol { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; padding: 0; margin: 2rem 0 0; }
  li { border-top: 1px solid var(--line-strong); padding-top: 1rem; }
  h4 { font: 500 1.25rem var(--font-display); margin: 0 0 .75rem; color: var(--text-hi); }
  h4 span { margin-right: .7rem; color: var(--green); font: .9rem var(--font-mono); }
  @media (max-width: 980px) {
    .console { grid-template-columns: 100%; }
    .scene { aspect-ratio: 1.6; height: auto; }
    .looks { display: flex; flex-wrap: wrap; gap: .4rem; }
    .looks button { border-color: var(--line-strong); font-size: .9rem; }
    ol { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 540px) {
    .controls { padding: 1rem; }
    .controls h3 { display: none; }
    .looks { margin-top: .75rem; }
    .looks button { padding: .35rem .55rem; gap: .35rem; }
    .caption { left: .5rem; bottom: .5rem; font-size: .68rem; }
    ol { grid-template-columns: 1fr; gap: 1rem; }
    .links { gap: 0 1rem; }
  }
</style>
