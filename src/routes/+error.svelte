<script>
  import { page } from '$app/state';

  let missing = $derived(page.status === 404);
  let title = $derived(missing ? 'Page not found' : 'This page is unavailable');
</script>

<svelte:head>
  <title>{title} | Kwantum Tech</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<main>
  <div class="vista" aria-hidden="true">{page.status}</div>
  <h1>{title}</h1>
  <p>{missing ? "That address doesn't lead to a page on our site." : "Please try again in a moment."}</p>
  <nav aria-label="Find your way back">
    <a class="btn btn--solid" href="/">Back home</a>
    <a href="/real-estate">Real Estate</a>
    <a href="/med-spa">Med Spas &amp; Wellness</a>
    <a href="/audit">AI Audit</a>
    <a href="/contact">Contact</a>
  </nav>
</main>

<style>
  main {
    background: var(--audit-glow);
    text-align: center;
    padding: var(--sp-section) var(--gutter);
    min-height: 72svh;
    display: grid;
    align-content: center;
    justify-items: center;
  }
  .vista {
    font: 700 clamp(8rem, 26vw, 22rem)/1 var(--font-display);
    letter-spacing: -0.08em;
    padding-right: 0.08em;
    background: var(--green) url('/assets/images/hero-sunset-room-empty.jpg') center 61% / cover;
    background-clip: text;
    color: transparent;
    margin-bottom: var(--sp-3);
  }
  h1 { font-size: var(--text-3xl); font-weight: 500; }
  nav { display: flex; align-items: center; justify-content: center; gap: 0 var(--sp-3); flex-wrap: wrap; margin-top: var(--sp-3); }
  a:not(.btn) { color: var(--text); line-height: 3; text-underline-offset: 5px; }
  a:hover:not(.btn) { color: var(--green); }
</style>
