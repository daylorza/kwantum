// One clock per illustration. Freeze the current beat, including the time
// left to read it, when paused, scrolled away or in a background tab.
export function heroSequence(durations, stillFrame) {
  let step = $state(0);
  let paused = $state(false);
  let visible = $state(false);
  let still = $state(false);
  const running = $derived(visible && !paused && !still);
  let remaining = durations[0];

  $effect(() => {
    if (!running) return;
    const next = (step + 1) % durations.length;
    const start = performance.now();
    let advanced = false;
    const timer = setTimeout(() => {
      advanced = true;
      remaining = durations[next];
      step = next;
    }, remaining);
    return () => {
      clearTimeout(timer);
      if (!advanced) remaining = Math.max(0, remaining - (performance.now() - start));
    };
  });

  function observe(node) {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = true;
    function sync() {
      still = motion.matches || !!navigator.connection?.saveData;
      visible = inView && !document.hidden;
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
      inView = entries.at(-1).isIntersecting;
      sync();
    });
    observer?.observe(node);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
    return { destroy() {
      observer?.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    } };
  }

  return {
    observe,
    get step() { return still ? stillFrame : step; },
    get still() { return still; },
    get running() { return running; },
    get paused() { return paused; },
    toggle() { paused = !paused; }
  };
}
