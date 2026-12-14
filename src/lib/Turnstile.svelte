<script>
  import { onMount } from "svelte";

  let { siteKey = "", onToken = () => {}, theme = "auto" } = $props();
  let container = $state();
  let widgetId = $state();

  export function reset() {
    if (widgetId !== undefined) window.turnstile?.reset(widgetId);
  }

  onMount(() => {
    if (!siteKey) return;

    const render = () => {
      if (!window.turnstile || !container || widgetId !== undefined) return;
      widgetId = window.turnstile.render(container, {
        sitekey: siteKey,
        action: "turnstile-spin-v2",
        theme,
        size: container.clientWidth < 300 ? "compact" : "flexible",
        callback: (token) => onToken(token),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken("")
      });
    };

    let script = document.querySelector("script[data-turnstile]");
    if (window.turnstile) render();
    else if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.turnstile = "true";
      document.head.appendChild(script);
    }
    script?.addEventListener("load", render);
    return () => {
      script?.removeEventListener("load", render);
      if (widgetId !== undefined) window.turnstile?.remove(widgetId);
    };
  });
</script>

{#if siteKey}<div class="cf-turnstile turnstile" data-action="turnstile-spin-v2" bind:this={container}></div>{/if}

<style>
  .turnstile { min-height: 65px; margin: .25rem 0 1rem; padding: 10px 0; }
</style>
