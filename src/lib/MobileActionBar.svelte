<script>
  import { onMount } from 'svelte';

  /** Thumb-reachable sticky CTA for phones: rises once the hero has scrolled
   * away, retracts when the retract target (a form or the footer) is in view
   * so it never covers the thing it points to. */
  let { href, label = 'Book a Call', retract = '.site-footer, form' } = $props();

  let pastHero = $state(false);
  let nearEnd = $state(false);

  onMount(() => {
    if (!window.matchMedia('(max-width: 640px)').matches) return;

    const hero = document.querySelector('main section');
    const ios = [];

    if (hero) {
      const heroIo = new IntersectionObserver(
        ([e]) => (pastHero = !e.isIntersecting),
        { rootMargin: '-15% 0px 0px 0px' }
      );
      heroIo.observe(hero);
      ios.push(heroIo);
    }

    const ends = document.querySelectorAll(retract);
    if (ends.length) {
      const visibleEnds = new Set();
      const endIo = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleEnds.add(entry.target);
          else visibleEnds.delete(entry.target);
        }
        nearEnd = visibleEnds.size > 0;
      });
      ends.forEach((el) => endIo.observe(el));
      ios.push(endIo);
    }

    return () => ios.forEach((io) => io.disconnect());
  });
</script>

<div class="bar" class:bar--on={pastHero && !nearEnd} aria-hidden={!(pastHero && !nearEnd)}>
  <a class="bar__cta" {href} tabindex={pastHero && !nearEnd ? 0 : -1}>{label}</a>
</div>

<style>
  .bar {
    display: none;
  }

  @media (max-width: 640px) {
    .bar {
      display: block;
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 30;
      padding: 0.75rem 5.2rem calc(0.75rem + env(safe-area-inset-bottom)) var(--gutter);
      background: var(--surface-glass);
      backdrop-filter: blur(18px) saturate(1.4);
      -webkit-backdrop-filter: blur(18px) saturate(1.4);
      border-top: 1px solid var(--line);
      transform: translateY(110%);
      transition: transform 0.45s var(--ease-out);
    }

    :global([data-theme="light"]) .bar {
      background: linear-gradient(
        90deg,
        rgb(255 253 251 / 0.9) 0%,
        rgb(255 246 238 / 0.88) 54%,
        rgb(242 253 252 / 0.9) 100%
      );
      border-top-color: rgb(224 148 114 / 0.34);
      box-shadow: 0 -10px 30px -16px rgb(120 56 40 / 0.22);
    }

    :global([data-theme="light"]) .bar__cta {
      border-radius: 2px;
      font-weight: 500;
      box-shadow: 0 8px 22px -12px rgb(24 18 16 / 0.45);
    }

    :global([data-theme="dark"]) .bar__cta {
      border-radius: 2px;
    }

    @supports not (backdrop-filter: blur(1px)) {
      .bar {
        background: var(--tone-void);
      }
    }

    .bar--on {
      transform: translateY(0);
    }

    .bar__cta {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      border-radius: var(--btn-radius);
      background: var(--btn-solid-bg);
      color: var(--btn-solid-color);
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: 0.02em;
      text-decoration: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .bar {
        transition: none;
      }
    }
  }
</style>
