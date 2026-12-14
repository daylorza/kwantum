<script>
  import Questions from "$lib/Questions.svelte";
  import { reveal } from "$lib/motion.js";

  let { faqs, heading, note, rows } = $props();
</script>

<section class="scope">
  <div class="wrap">
    <header use:reveal>
      <p class="eyebrow">Your rules</p>
      <h2>{heading}</h2>
      <p>{note}</p>
    </header>
    <div class="sheet" use:reveal={{ delay: 100 }}>
      <div class="label">Efficiency Scorecard <span>Illustrative</span></div>
      <dl>
        {#each rows as [label, measure]}
          <div><dt>{label}</dt><dd>{measure}</dd></div>
        {/each}
      </dl>
      <a href="/audit">How we count the hours <span aria-hidden="true">&rarr;</span></a>
    </div>
  </div>
</section>
<Questions {faqs} />
<section class="close">
  <p class="eyebrow">Founding AI Audit</p>
  <h2>What could you do with five more hours?</h2>
  <p>45 minutes with an engineer. One Efficiency Scorecard.
    If we don't find 5+ hours a week to save, you don't pay.</p>
  <a class="btn btn--solid" href="/audit#book">Book My AI Audit</a>
</section>

<style>
  .scope { background: var(--tone-paper); color: var(--ink); }
  :global([data-theme="light"]) .scope { background: var(--light-ground-c); }
  .wrap {
    max-width: 1360px;
    margin: auto;
    padding: var(--sp-section) var(--gutter);
    display: grid;
    align-items: center;
    grid-template-columns: 1fr 1.15fr;
    gap: clamp(2rem, 7vw, 7rem);
  }
  h2 {
    font-size: var(--text-3xl);
    font-weight: 500;
    color: inherit;
    text-wrap: balance;
    margin: 1rem 0;
  }
  header .eyebrow { color: var(--ink-dim); }
  header p:last-child { max-width: 45ch; font-size: var(--text-lg); }
  .sheet {
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    box-shadow: var(--glass-shadow, 0 22px 60px -38px rgb(0 0 0 / .45));
    padding: clamp(1.1rem, 3vw, 2.25rem);
  }
  .label {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-between;
    font: 500 var(--text-xl)/1.3 var(--font-display);
    letter-spacing: -.03em;
    gap: .5rem;
  }
  .label span { font: .72rem var(--font-mono); letter-spacing: .1em; text-transform: uppercase; color: var(--ink-dim); }
  dl div { display: grid; grid-template-columns: 1fr 2.1fr; gap: 1rem; border-top: 1px solid var(--line-ink); padding: 1rem 0; }
  dt { font: 500 1rem/1.5 var(--font-display); }
  dd { margin: 0; color: var(--ink-dim); }
  .sheet a { display: flex; justify-content: space-between; align-items: center; min-height: 48px; text-decoration: none; color: var(--chip-accent); background: var(--chip-bg); padding: .75rem 1rem; font-weight: 600; }
  .sheet a:hover { text-decoration: underline; text-underline-offset: .22em; }
  .close { text-align: center; padding: var(--sp-section) var(--gutter); background: var(--audit-glow); }
  .close h2 { max-width: 20ch; margin-inline: auto; }
  .close p:not(.eyebrow) { max-width: 50ch; margin-inline: auto; text-wrap: balance; }
  .close a { margin-top: 1.25rem; }
  @media (max-width: 880px) { .wrap { grid-template-columns: 1fr; } }
  @media (max-width: 540px) { dl div { grid-template-columns: 1fr; gap: .25rem; } }
</style>
