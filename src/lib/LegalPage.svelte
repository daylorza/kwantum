<script>
  import Seo from '$lib/Seo.svelte';

  let { title, description, children } = $props();
</script>

<Seo title={`${title} | Kwantum Tech`} {description} />

<main class="legal">
  <header class="band legal__header">
    <div class="band__inner legal__inner">
      <p class="eyebrow">Kwantum Tech / Legal</p>
      <h1>{title}</h1>
      <p class="legal__date">Effective date: <time datetime="2026-10-14">October 14, 2026</time></p>
    </div>
  </header>

  <div class="band band--paper">
    <article class="band__inner legal__inner" aria-label={title}>
      {@render children()}
    </article>
  </div>
</main>

<style>
  .legal__inner {
    max-width: 76ch;
  }

  .legal__header h1 {
    margin-top: var(--sp-2);
    font-size: var(--text-display);
    font-weight: 600;
  }

  .legal__date {
    margin: var(--sp-3) 0 0;
    color: var(--text-dim);
  }

  article {
    font-size: clamp(1rem, 2vw, var(--text-lg));
    line-height: 1.85;
    overflow-wrap: anywhere;
  }

  article :global(section) {
    margin-top: var(--sp-5);
    scroll-margin-top: 7rem;
  }

  article :global(h2) {
    margin-bottom: var(--sp-3);
    color: var(--ink);
    font-size: var(--text-2xl);
    line-height: 1.2;
    font-weight: 600;
  }

  article :global(p) {
    margin: 0 0 var(--sp-3);
  }

  article :global(ul) {
    padding-left: var(--sp-3);
    margin: 0 0 var(--sp-3);
  }

  article :global(li + li) {
    margin-top: var(--sp-1);
  }

  article :global(a) {
    color: inherit;
    text-underline-offset: 0.2em;
    text-decoration-thickness: 1px;
  }

  article :global(a:hover) {
    text-decoration-thickness: 2px;
  }

  :global([data-theme="light"]) .legal__header {
    background: var(--light-ground-b);
    border-bottom: 1px solid rgb(224 148 114 / 0.26);
  }

  :global([data-theme="light"]) article {
    position: relative;
    padding: clamp(1rem, 4vw, 3rem);
    background: var(--glass-bg-strong);
    backdrop-filter: blur(20px) saturate(1.4);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
  }

  :global([data-theme="light"]) article::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: var(--glass-edge);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }
</style>
