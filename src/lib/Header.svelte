<script>
  import Logo from "$lib/Logo.svelte";
  import mark from "$lib/assets/logo/kwantum-mark.svg";
  import { page } from "$app/stores";

  const calendly = "https://calendly.com/kwantumconsulting/30min";

  const links = [
    { href: "/", label: "Home" },
    { href: "/audit", label: "Audit" },
    { href: "/apps", label: "Apps" },
    { href: "/ai-agents", label: "AI Employees" },
    { href: "/contact", label: "Contact" },
  ];

  const homeLinks = [
    { href: "/apps", label: "SaaS & Apps" },
    { href: "/ai-agents", label: "AI Employees" },
    { href: "/real-estate", label: "Real Estate" },
    { href: "/audit", label: "AI Audit" },
    { href: "/contact", label: "Contact" },
  ];

  let open = $state(false);
  let scrolled = $state(false);
  const close = () => (open = false);

  // Close the mobile menu whenever the route changes
  let currentPath = $derived($page.url.pathname);
  let isHome = $derived(currentPath === "/");
  let activeLinks = $derived(isHome ? homeLinks : links);

  $effect(() => {
    if (currentPath) open = false;
  });
</script>

<svelte:window
  onkeydown={(e) => e.key === "Escape" && close()}
  onscroll={() => (scrolled = window.scrollY > 36)}
/>

<header
  class="site-header"
  class:site-header--sunset={isHome}
  class:site-header--scrolled={isHome && scrolled}
>
  <div class="site-header__inner">
    {#if isHome}
      <a class="sunset-brand" href="/" aria-label="Kwantum Tech home" onclick={close}>
        <span class="sunset-brand__name">
          <strong>KWANTUM</strong> TECH
        </span>
        <span class="sunset-brand__loc">MIAMI</span>
      </a>
    {:else}
      <a class="logo" href="/" aria-label="Kwantum Tech home" onclick={close}>
        <img class="logo__mark" src={mark} alt="" width="32" height="32" />
        <Logo size={20} />
      </a>
    {/if}

    <nav class="site-nav" class:site-nav--sunset={isHome} aria-label="Primary">
      {#each activeLinks as link, i}
        {#if isHome && i > 0}
          <span class="site-nav__dot" aria-hidden="true">·</span>
        {/if}
        <a
          class="site-nav__link"
          class:site-nav__link--active={currentPath === link.href}
          aria-current={currentPath === link.href ? "page" : undefined}
          href={link.href}
        >
          {link.label}
        </a>
      {/each}
      {#if !isHome}
        <a class="site-nav__cta" href={calendly} target="_blank" rel="noopener">
          Book a Call
        </a>
      {/if}
    </nav>

    {#if isHome}
      <a class="sunset-cta" href="/audit">Book an AI Audit</a>
    {/if}

    <button
      class="nav-toggle"
      class:nav-toggle--sunset={isHome}
      class:nav-toggle--open={open}
      aria-expanded={open}
      aria-controls="mobile-nav"
      aria-label={open ? "Close menu" : "Open menu"}
      onclick={() => (open = !open)}
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
  </div>

  {#if open}
    <nav id="mobile-nav" class="mobile-nav" class:mobile-nav--sunset={isHome} aria-label="Mobile">
      {#each activeLinks as link}
        <a
          class="mobile-nav__link"
          class:mobile-nav__link--active={currentPath === link.href}
          aria-current={currentPath === link.href ? "page" : undefined}
          href={link.href}
          onclick={close}
        >
          {link.label}
        </a>
      {/each}
      {#if isHome}
        <a class="mobile-nav__cta mobile-nav__cta--sunset" href="/audit" onclick={close}>
          Book an AI Audit
        </a>
      {:else}
        <a
          class="mobile-nav__cta"
          href={calendly}
          target="_blank"
          rel="noopener"
          onclick={close}
        >
          Book a Call
        </a>
      {/if}
    </nav>
  {/if}
</header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: rgb(0 0 0 / 0.78);
    backdrop-filter: blur(18px) saturate(1.4);
    -webkit-backdrop-filter: blur(18px) saturate(1.4);
    border-bottom: 1px solid var(--line);
  }

  @supports not (backdrop-filter: blur(1px)) {
    .site-header {
      background: rgb(0 0 0 / 0.96);
    }
  }

  .site-header__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1360px;
    margin: 0 auto;
    padding: 1.1rem var(--gutter);
    gap: 2rem;
  }

  .logo {
    display: inline-flex;
    align-items: center;
    gap: 0.7rem;
    text-decoration: none;
  }

  .logo__mark {
    display: block;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
  }

  .site-nav {
    display: flex;
    align-items: center;
    gap: 1.9rem;
  }

  .site-nav__link {
    position: relative;
    color: var(--text-dim);
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    padding: 0.35rem 0;
    transition: color var(--dur-micro) var(--ease-out);
  }

  /* hover rule draws in from the left over the static baseline */
  .site-nav__link::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    height: 1px;
    width: 100%;
    background: var(--green);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--dur-micro) var(--ease-out);
  }

  .site-nav__link:hover {
    color: var(--text);
  }

  .site-nav__link:hover::after,
  .site-nav__link--active::after {
    transform: scaleX(1);
  }

  .site-nav__link--active {
    color: var(--green);
  }

  .site-nav__cta {
    padding: 0.55rem 1.25rem;
    border-radius: 999px;
    border: 1px solid var(--line-green);
    color: var(--green);
    text-decoration: none;
    font-size: 0.82rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    white-space: nowrap;
    transition: background var(--dur-micro) var(--ease-out),
                color var(--dur-micro) var(--ease-out),
                border-color var(--dur-micro) var(--ease-out);
  }

  .site-nav__cta:hover {
    background: var(--green);
    border-color: var(--green);
    color: var(--black);
  }

  /* ── Hamburger toggle (mobile only) ── */
  .nav-toggle {
    display: none;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 44px;
    height: 44px;
    padding: 10px;
    background: transparent;
    border: 1px solid var(--line-strong);
    border-radius: 10px;
    cursor: pointer;
    transition: border-color var(--dur-micro) var(--ease-out);
  }

  .nav-toggle:hover {
    border-color: var(--green);
  }

  .nav-toggle span {
    display: block;
    height: 2px;
    width: 100%;
    background: var(--green);
    border-radius: 2px;
    transition: transform 0.25s var(--ease-out), opacity 0.2s var(--ease-out);
    transform-origin: center;
  }

  .nav-toggle--open span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }

  .nav-toggle--open span:nth-child(2) {
    opacity: 0;
  }

  .nav-toggle--open span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  /* ── Mobile dropdown panel ── */
  .mobile-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 0.6rem var(--gutter) 1.4rem;
    background: rgb(0 0 0 / 0.97);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--line-green);
    animation: menu-in 0.22s var(--ease-out);
  }

  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-8px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .mobile-nav__link {
    padding: 1rem 0.2rem;
    color: var(--text);
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.92rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    border-bottom: 1px solid var(--line);
  }

  .mobile-nav__link--active {
    color: var(--green);
  }

  .mobile-nav__cta {
    margin-top: 1.2rem;
    padding: 0.9rem 1.2rem;
    text-align: center;
    border-radius: 999px;
    background: var(--green);
    color: var(--black);
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  /* ── Sunset homepage header variant ── */
  .site-header--sunset {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: linear-gradient(
      to bottom,
      rgb(22 14 14 / 0.56) 0%,
      rgb(22 14 14 / 0.26) 100%
    );
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 1px solid rgb(245 240 232 / 0.18);
    transition: background 0.3s var(--ease-out), border-color 0.3s var(--ease-out);
  }

  .site-header--sunset.site-header--scrolled {
    background: rgb(14 10 12 / 0.86);
    border-bottom-color: rgb(245 240 232 / 0.14);
  }

  .site-header--sunset .site-header__inner {
    max-width: 1440px;
    padding: 1.05rem clamp(1.25rem, 4.5vw, 4.5rem);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1.5rem;
  }

  .sunset-brand {
    justify-self: start;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    line-height: 1.15;
    gap: 0.14rem;
  }

  .sunset-brand__name {
    font-family: var(--font-display);
    font-size: 1.05rem;
    font-weight: 300;
    letter-spacing: 0.12em;
    color: rgb(248 243 236 / 0.92);
    white-space: nowrap;
  }

  .sunset-brand__name strong {
    font-weight: 600;
    color: #fbf7f0;
  }

  .sunset-brand__loc {
    font-family: var(--font-display);
    font-size: 0.62rem;
    font-weight: 400;
    letter-spacing: 0.32em;
    color: rgb(248 243 236 / 0.62);
    padding-left: 0.32em;
  }

  .site-nav--sunset {
    justify-self: center;
    gap: 0.95rem;
  }

  .site-nav--sunset .site-nav__dot {
    color: rgb(248 243 236 / 0.42);
    font-size: 0.85rem;
    user-select: none;
  }

  .site-nav--sunset .site-nav__link {
    font-family: var(--font-display);
    font-size: 0.86rem;
    font-weight: 400;
    text-transform: none;
    letter-spacing: 0.01em;
    color: rgb(248 243 236 / 0.84);
    padding: 0.25rem 0;
  }

  .site-nav--sunset .site-nav__link::after {
    background: rgb(248 243 236 / 0.82);
  }

  .site-nav--sunset .site-nav__link:hover,
  .site-nav--sunset .site-nav__link--active {
    color: #fffaf3;
  }

  .sunset-cta {
    justify-self: end;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.62rem 1.35rem;
    border-radius: 1px;
    border: 1px solid rgb(248 243 236 / 0.48);
    background: rgb(22 15 16 / 0.28);
    color: #fbf7f0;
    text-decoration: none;
    font-family: var(--font-display);
    font-size: 0.84rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    white-space: nowrap;
    transition: background var(--dur-micro) var(--ease-out),
      border-color var(--dur-micro) var(--ease-out),
      box-shadow var(--dur-micro) var(--ease-out);
  }

  .sunset-cta:hover {
    background: rgb(248 243 236 / 0.14);
    border-color: rgb(248 243 236 / 0.85);
    box-shadow: 0 0 18px rgb(244 148 188 / 0.18);
  }

  .sunset-cta:focus-visible,
  .site-header--sunset a:focus-visible,
  .nav-toggle--sunset:focus-visible {
    outline: 1.5px solid rgb(120 226 218 / 0.9);
    outline-offset: 3px;
  }

  .nav-toggle--sunset {
    justify-self: end;
    border-radius: 2px;
    border-color: rgb(248 243 236 / 0.36);
  }

  .nav-toggle--sunset:hover {
    border-color: rgb(248 243 236 / 0.75);
  }

  .nav-toggle--sunset span {
    background: #fbf7f0;
    height: 1.5px;
    border-radius: 0;
  }

  .mobile-nav--sunset {
    background: rgb(16 11 13 / 0.96);
    border-bottom: 1px solid rgb(248 243 236 / 0.2);
  }

  .mobile-nav--sunset .mobile-nav__link {
    font-family: var(--font-display);
    text-transform: none;
    letter-spacing: 0.02em;
    font-size: 0.96rem;
    color: rgb(248 243 236 / 0.88);
    border-bottom-color: rgb(248 243 236 / 0.12);
  }

  .mobile-nav__cta--sunset {
    border-radius: 2px;
    background: rgb(248 243 236 / 0.1);
    border: 1px solid rgb(248 243 236 / 0.5);
    color: #fbf7f0;
    font-family: var(--font-display);
    font-weight: 500;
  }

  /* ── Breakpoint: swap inline nav for hamburger ── */
  @media (max-width: 960px) {
    .site-header--sunset .site-header__inner {
      grid-template-columns: 1fr auto;
      padding-top: 0.8rem;
      padding-bottom: 0.8rem;
      gap: 0.75rem;
    }

    .site-nav--sunset,
    .sunset-cta {
      display: none;
    }

    .nav-toggle--sunset {
      display: inline-flex;
    }

    .mobile-nav--sunset {
      display: flex;
    }
  }

  @media (max-width: 820px) {
    .site-header__inner {
      padding-top: 0.8rem;
      padding-bottom: 0.8rem;
      gap: 0.75rem;
    }

    .logo__mark {
      width: 28px;
      height: 28px;
    }

    .site-nav {
      display: none;
    }

    .nav-toggle {
      display: inline-flex;
    }

    .mobile-nav {
      display: flex;
    }
  }
</style>
