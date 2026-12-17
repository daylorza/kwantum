<script>
  import { getContext, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { page } from '$app/state';

  const studio = getContext('studio');
  let Dialog = $state.raw(null);
  let launcher = $state();
  let chat = $state();
  let failed = $state(false);

  function preload() {
    if (!browser) return;
    return import('$lib/SparkDialog.svelte').catch(() => null);
  }

  // Mount once on first use. Keeping the dialog mounted preserves the
  // conversation when a visitor follows a link or uses the room prompt.
  async function ask(message, inline = false) {
    if (!chat) {
      if (studio.busy) return;
      studio.busy = true;
      failed = false;
      const origin = page.url;
      const module = await preload();
      if (module) {
        Dialog = module.default;
        await tick();
      }
      studio.busy = false;
      if (page.url !== origin) return;
      if (!chat) {
        const text = 'Could not load SPARK. Please try again.';
        if (inline) studio.reply = { text, mode: 'error' };
        else failed = true;
        return;
      }
    }
    return chat.ask(message, inline);
  }
  studio.ask = ask;
</script>

{#snippet orb()}
  <span class="orb" aria-hidden="true"></span>
{/snippet}

<button class="launch" bind:this={launcher} aria-label="Ask SPARK" aria-haspopup="dialog"
  aria-busy={studio.busy && !Dialog} onpointerenter={preload} onfocus={preload} onclick={() => studio.ask()}>
  {@render orb()}<span>SPARK</span>
</button>
{#if failed}
  <p role="alert">Could not load SPARK. Please try again.</p>
{/if}
{#if Dialog}
  <Dialog bind:this={chat} {orb} {launcher} />
{/if}

<style>
  .launch {
    position: fixed; z-index: 34; right: clamp(1rem, 2vw, 2rem); bottom: calc(1.4rem + env(safe-area-inset-bottom));
    display: flex; align-items: center; gap: .6rem; padding: .42rem 1.08rem .42rem .42rem; border-radius: 3rem; cursor: pointer;
    font: .82rem var(--font-mono); letter-spacing: .11em; color: white; background: rgb(21 16 20 / .86);
    border: 1px solid rgb(255 255 255 / .5); box-shadow: 0 8px 30px #160b1733; backdrop-filter: blur(14px);
  }
  .launch[aria-busy="true"] { cursor: progress; opacity: .75; }
  p { position: fixed; z-index: 34; right: 1rem; bottom: 5rem; padding: .75rem; background: var(--tone-panel); }
  .orb {
    width: 38px; height: 38px; border-radius: 50%; position: relative; flex-shrink: 0;
    background: radial-gradient(circle at 32% 21%, #fff, transparent 20%), radial-gradient(ellipse at 60% 75%, #ffad79, transparent 45%),
      conic-gradient(from 200deg, #b0397a, #643d6a, #8df5e8, #275171, #ffc3d9, #b0397a);
    box-shadow: inset 0 0 2px 1px #ffffffba, inset 0 -3px 7px #21122166;
  }
  :global([data-theme="original"]) .orb { background: radial-gradient(circle at 35% 30%, white, var(--green) 22%, black 72%); }
  @media (max-width: 640px) {
    .launch { padding: .42rem; bottom: calc(.6rem + env(safe-area-inset-bottom)); }
    .launch span + span { display: none; }
  }
  .launch:is(:hover, :focus-visible) { border-color: white; }
</style>
