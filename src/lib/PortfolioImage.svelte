<script>
  import { nearViewport } from '$lib/nearViewport.js';

  let { src, alt = '', width, height } = $props();
  let ready = $state(false);
</script>

<picture>
  <!-- Native lazy loading can fetch several screens ahead. Keep the real
       image as the fallback for visitors without scripting. -->
  {#if !ready}
    <source media="(scripting: enabled)" srcset="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2010'/%3E" />
  {/if}
  <source media="(max-width: 580px)" type="image/avif" srcset={src.replace('.webp', '-small.avif')} />
  <img {src} {width} {height} {alt} use:nearViewport={() => ready = true} decoding="async" loading="lazy" />
</picture>

<style>
  picture { display: contents; }
  source { display: none; }
</style>
