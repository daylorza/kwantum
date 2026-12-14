<script>
  let { sequence, label, caption = '' } = $props();
  const action = $derived(sequence.paused ? 'Resume' : 'Pause');
</script>

{#if !sequence.still}
  <button type="button" class="hero-playback" class:caption={!!caption} onclick={sequence.toggle}
    aria-label={`${action} ${label}`}>
    {#if caption}
      <span>{action} {caption}</span>
    {:else}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="currentColor" d={sequence.paused ? 'M8 5L19 12 8 19Z' : 'M7 5H10V19H7ZM14 5H17V19H14Z'} />
      </svg>
    {/if}
  </button>
{/if}

<style>
  button {
    padding: 0; width: 44px; height: 44px; display: grid; place-items: center;
    cursor: pointer; border-radius: 50%; color: white; border: none; background: none;
  }
  svg {
    width: 32px; padding: 5px; border-radius: 50%;
    background: rgb(18 13 16 / .44); border: 1px solid rgb(255 255 255 / .44);
  }
  button:hover svg, button:focus-visible svg { background: #181419; border-color: currentColor; }
  .caption {
    width: auto; padding-inline: .35rem; border-radius: .5rem;
    font: 500 .74rem var(--font-display);
  }
  .caption span { text-decoration: underline; text-underline-offset: .25em; text-decoration-color: #ffffff80; }
  .caption:hover span { text-decoration-color: currentColor; }
  @media (prefers-reduced-motion: reduce) { button { display: none; } }
</style>
