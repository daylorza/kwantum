<script>
  import Seo from "$lib/Seo.svelte";
  import AgentDemo from "$lib/AgentDemo.svelte";
  import { reveal } from "$lib/motion.js";
</script>

<Seo noindex title="Haven | Kwantum Tech"
  description="A preview of Haven, an AI Employee for Miami real estate teams. From an evening inquiry to your morning brief." />

<main>
  <section class="haven">
    <div class="intro">
      <p class="eyebrow">Kwantum Tech &middot; Product preview</p>
      <h1>Haven<span>.</span></h1>
      <p class="lead">An AI Employee for Miami real estate teams. From the last inquiry of the night to the first showing of the day.</p>
      <a href="#brief">Read the morning brief <span aria-hidden="true">&darr;</span></a>
    </div>
    <div class="night" aria-label="Illustrative timeline">
      <div><time>11:47 PM</time>Buyer inquiry</div>
      <div><time>11:49 PM</time>First reply</div>
      <div><time>7:02 AM</time>Morning brief</div>
      <small>Illustrative</small>
    </div>
  </section>

  <section id="brief">
    <div class="brief-inner">
      <div class="copy" use:reveal>
        <p class="eyebrow">7:02 AM &middot; Miami</p>
        <h2>Before your first call.</h2>
        <p>A buyer wants Saturday. An inspection came back. Haven brings both to you in one conversation, with the next decision clear.</p>
        <dl>
          <dt>Haven handles</dt>
          <dd>Routine questions, calendar checks, reminders and CRM notes.</dd>
          <dt>You approve</dt>
          <dd>Changes to a showing and anything sent in your name.</dd>
          <dt>Always yours</dt>
          <dd>Inspection advice, offers and every negotiation.</dd>
        </dl>
        <a class="btn btn--solid" href="/contact">Talk to our team</a>
      </div>
      <AgentDemo name="Haven" />
    </div>
  </section>
</main>

<style>
  .haven {
    min-height: clamp(700px, 96svh, 1080px);
    display: grid;
    align-content: space-between;
    grid-template-rows: 1fr auto;
    color: #fff9f3;
    background:
      linear-gradient(90deg, rgb(17 12 22 / .8), rgb(17 12 22 / .48) 43%, transparent 76%),
      linear-gradient(0deg, rgb(21 10 15 / .86), transparent 38%, transparent 78%, rgb(15 10 16 / .35)),
      url('/assets/images/hero-sunset-room-empty.jpg') center / cover;
  }
  :global([data-theme="dark"]) .haven { background-color: #b6bfdb; background-blend-mode: multiply; }
  :global([data-theme="original"]) .haven { background-color: #a2b6ac; background-blend-mode: multiply; }
  .intro, .night, .brief-inner { max-width: 1360px; width: 100%; margin: auto; padding-inline: var(--gutter); }
  .intro { padding-block: 8rem 5rem; }
  .intro .eyebrow { color: #ffe3ce; margin-bottom: clamp(1rem, 2.5vw, 2.5rem); }
  h1 { font: 300 clamp(5rem, 14vw, 13.5rem)/1 var(--font-display); letter-spacing: -.075em; color: inherit; }
  h1 span { color: var(--accent-cyan-hi); }
  .lead { font-size: clamp(1.12rem, 1.6vw, 1.5rem); max-width: 34ch; text-wrap: balance; }
  .intro a { color: inherit; text-decoration: none; display: inline-flex; gap: 1.5rem; min-height: 48px; align-items: center; border-bottom: 1px solid; }
  .intro a:hover { color: var(--accent-cyan-hi); }
  .night { display: grid; grid-template-columns: repeat(3, 1fr) auto; align-items: end; padding-bottom: 4rem; gap: 1.5rem; }
  .night div { border-top: 1px solid rgb(255 255 255 / .54); display: grid; gap: .4rem; position: relative; padding-top: 1.25rem; }
  .night div::before { content: ""; position: absolute; top: -4px; width: 7px; height: 7px; background: #ffe3ce; border-radius: 50%; box-shadow: 0 0 14px #ffe3ce; }
  time, small, dt { font: .82rem/1.5 var(--font-mono); text-transform: uppercase; letter-spacing: .14em; }
  #brief { scroll-margin-top: 4rem; background: var(--audit-glow); }
  .brief-inner { display: grid; grid-template-columns: 1.2fr 1fr; gap: 3rem; align-items: center; padding-block: var(--sp-section); }
  .copy { max-width: 48ch; }
  h2 { font-size: var(--text-3xl); font-weight: 500; margin: 1rem 0; }
  .copy p:not(.eyebrow) { font-size: var(--text-lg); }
  dl { margin: 2rem 0; }
  dt { border-top: 1px solid var(--line-strong); padding-top: 1rem; color: var(--green); }
  dd { margin: .4rem 0 1rem; }
  @media (max-width: 800px) {
    .brief-inner { grid-template-columns: minmax(0, 1fr); }
    .night { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .8rem; font-size: .85rem; }
    time { letter-spacing: .04em; }
    small { grid-column: 1/-1; }
    .haven { background-position: 64% center; background-color: #827884; background-blend-mode: multiply; }
  }
</style>
