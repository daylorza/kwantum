<script>
  import { onMount } from "svelte";

  let { id = "liquid-glass", scale = 0.8 } = $props();

  let feImgEl = $state(null);

  onMount(() => {
    if (matchMedia("(max-width: 820px)").matches) return;
    let objUrl = "";
    let cancelled = false;

    fetch("/assets/images/liquid-glass-map.png")
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (cancelled || !blob || !feImgEl) return;
        objUrl = URL.createObjectURL(blob);
        feImgEl.setAttribute("href", objUrl);
      })
      .catch(() => {
        /* Fallback blur handles offline/unsupported browsers gracefully */
      });

    return () => {
      cancelled = true;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  });
</script>

<svg class="liquid-glass-defs" aria-hidden="true" focusable="false">
  <filter
    {id}
    x="-50%"
    y="-50%"
    width="200%"
    height="200%"
    primitiveUnits="objectBoundingBox"
  >
    <feImage
      bind:this={feImgEl}
      x="-50%"
      y="-50%"
      width="200%"
      height="200%"
      preserveAspectRatio="none"
      result="map"
    />
    <feGaussianBlur in="SourceGraphic" stdDeviation="0.02" result="blur" />
    <feDisplacementMap
      in="blur"
      in2="map"
      {scale}
      xChannelSelector="R"
      yChannelSelector="G"
    />
  </filter>
</svg>

<style>
  .liquid-glass-defs {
    position: absolute;
    width: 0;
    height: 0;
    pointer-events: none;
  }
</style>
