// Start once, with enough lead time to fetch before a section scrolls into view.
export function nearViewport(node, load) {
  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    load();
  }, { rootMargin: '240px 0px' });
  observer.observe(node);
  return { destroy: () => observer.disconnect() };
}
