<script>
  import { onMount } from 'svelte';
  import { pickTier, videoSrc, posterSrcset } from '$lib/videoTier.js';

  /** One hero video panel: poster paints immediately (it IS the loop's first
   * frame, same grade), the video costs nothing until the panel is visible —
   * preload="none", src attached via
   * IntersectionObserver, paused again when scrolled away.
   * Under prefers-reduced-motion the poster simply stays. */
  let {
    mirrored = false, sizes = '50vw', position = '50% 30%',
    villa = false, alt = '', paused = false, onTime = () => {}, onPlayback = () => {}
  } = $props();

  const poster = $derived(villa ? '/assets/images/hero-real-estate-villa' : '/assets/images/wave-terrain-poster-1080');
  let videoEl, panelEl, image;
  let visible = $state(false);
  let ready = $state(false);
  let reduced = $state(true);
  let playing = $state(false);

  onMount(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => {
      reduced = motion.matches || !!navigator.connection?.saveData;
      visible = inView && !document.hidden;
    };
    sync();
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(panelEl);
    image.decode().catch(() => {}).then(() => {
      if (!videoEl || !image) return;
      videoEl.poster = image.currentSrc;
      requestAnimationFrame(() => ready = true);
    });
    return () => {
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      io.disconnect();
    };
  });

  $effect(() => {
    if (!ready || !visible || reduced || paused) {
      videoEl.pause();
      if (reduced) {
        playing = false;
        onPlayback(false);
      }
      return;
    }
    if (!videoEl.src) {
      const tier = pickTier(panelEl.clientWidth);
      const small = panelEl.clientWidth <= 820 || tier < 1080;
      videoEl.src = villa
        ? `/assets/video/glass-house${small ? '-mobile' : ''}.mp4`
        : videoSrc(tier);
    }
    videoEl.play().then(() => {
      playing = true;
      onPlayback(true);
    }).catch(() => {});
  });
</script>

<div
  class="panel"
  class:panel--mirrored={mirrored}
  style="--pos: {position}"
  bind:this={panelEl}
  aria-hidden={alt ? undefined : "true"}
>
  <picture>
    {#if villa}
      <source media="(max-width: 820px)" type="image/avif" srcset="/assets/images/villa-1600.avif" />
    {/if}
    <source type="image/avif" srcset={villa ? `${poster}.avif` : posterSrcset('avif')} {sizes} />
    <source type="image/webp" srcset={villa ? `${poster}.webp` : posterSrcset('webp')} {sizes} />
    <!-- <picture> breaks a child img's height:100%, so the img is positioned
         absolutely by the .panel class instead (known trap) -->
    <img
      class="panel__media"
      bind:this={image}
      src="{poster}.jpg"
      srcset={villa ? undefined : posterSrcset('jpg')}
      {sizes}
      width={villa ? 1440 : 1080}
      height={villa ? 1080 : 1920}
      {alt}
      fetchpriority="high"
      decoding="async"
    />
  </picture>
  <video
    class="panel__media panel__video"
    class:panel__video--on={(playing || (villa && ready)) && !reduced}
    bind:this={videoEl}
    aria-hidden="true"
    onerror={() => onPlayback(false)}
    autoplay={villa && visible && !paused && !reduced}
    ontimeupdate={() => onTime(videoEl.currentTime)}
    muted
    loop
    playsinline
    preload="none"
  ></video>
</div>

<style>
  .panel {
    position: relative;
    overflow: hidden;
    height: 100%;
  }

  .panel__media {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* portrait master in a landscape panel: bias the crop toward the darker
       sky band so the copy column sits over the calmest region */
    object-position: var(--pos, 50% 30%);
  }

  .panel__video {
    opacity: 0;
    transition: opacity 1.2s var(--ease-out);
  }

  .panel__video--on {
    opacity: 1;
  }

  .panel--mirrored .panel__media {
    transform: scaleX(-1);
  }
</style>
