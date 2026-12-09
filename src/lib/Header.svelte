<script>
  import Logo from "$lib/Logo.svelte";
  import mark from "$lib/assets/logo/kwantum-mark.svg";
  import markWhite from "$lib/assets/logo/kwantum-mark-white.svg";
  import { page } from "$app/stores";
  import { themeState, THEMES } from "$lib/theme.svelte.js";

  const calendly = "https://calendly.com/kwantumconsulting/30min";

  const originalLinks = [
    { href: "/", label: "Home" },
    { href: "/audit", label: "Audit" },
    { href: "/apps", label: "Apps" },
    { href: "/ai-agents", label: "AI Employees" },
    { href: "/contact", label: "Contact" },
  ];

  const aiToolsLinks = [
    { href: "/ai-agents", label: "AI Employees", note: "24/7 automation" },
    { href: "/audit", label: "AI Audit", note: "Workflow scorecard" },
  ];

  const redesignLinks = [
    { href: "/apps", label: "SaaS & Apps" },
    { id: "ai-tools", label: "AI Tools", children: aiToolsLinks },
    { href: "/real-estate", label: "Real Estate" },
    { href: "/contact", label: "Contact" },
  ];

  let open = $state(false);
  let aiToolsOpen = $state(false);
  let mobileAiToolsOpen = $state(false);
  let themeOpen = $state(false);
  let mobileThemeOpen = $state(false);
  let scrolled = $state(false);
  let aiToolsCloseTimer = 0;

  const closeAll = () => {
    open = false;
    aiToolsOpen = false;
    mobileAiToolsOpen = false;
    themeOpen = false;
    mobileThemeOpen = false;
    if (aiToolsCloseTimer) {
      window.clearTimeout(aiToolsCloseTimer);
      aiToolsCloseTimer = 0;
    }
  };

  function openAiTools() {
    if (aiToolsCloseTimer) {
      window.clearTimeout(aiToolsCloseTimer);
      aiToolsCloseTimer = 0;
    }
    themeOpen = false;
    aiToolsOpen = true;
  }

  function scheduleCloseAiTools() {
    if (aiToolsCloseTimer) window.clearTimeout(aiToolsCloseTimer);
    aiToolsCloseTimer = window.setTimeout(() => {
      aiToolsOpen = false;
      aiToolsCloseTimer = 0;
    }, 130);
  }

  let currentPath = $derived($page.url.pathname);
  let isHome = $derived(
    currentPath === "/" || currentPath === "/preview" || currentPath === "/real-estate"
  );
  let isAiToolsActive = $derived(
    aiToolsLinks.some((child) => currentPath === child.href)
  );
  let theme = $derived(themeState.current);
  let isOriginal = $derived(theme === "original");
  let isRedesign = $derived(!isOriginal);
  let isHeroOverlay = $derived(isRedesign && isHome && !scrolled);
  let activeLinks = $derived(isOriginal ? originalLinks : redesignLinks);
  let activeThemeMeta = $derived(THEMES.find((t) => t.id === theme) ?? THEMES[0]);

  function selectTheme(id) {
    themeState.set(id);
    themeOpen = false;
  }

  function handleWindowClick(e) {
    if (themeOpen && !(e.target instanceof Element && e.target.closest(".theme-menu"))) {
      themeOpen = false;
    }
    if (aiToolsOpen && !(e.target instanceof Element && e.target.closest(".nav-dropdown"))) {
      aiToolsOpen = false;
    }
  }

  function handleKeydown(e) {
    if (e.key === "Escape") {
      closeAll();
    }
  }

  $effect(() => {
    if (currentPath) closeAll();
  });
</script>

<svelte:window
  onkeydown={handleKeydown}
  onclick={handleWindowClick}
  onscroll={() => (scrolled = window.scrollY > 36)}
/>

<header
  class="site-header"
  class:site-header--redesign={isRedesign}
  class:site-header--overlay={isHeroOverlay}
  class:site-header--light-surface={isRedesign && theme === "light" && !isHeroOverlay}
  class:site-header--dark-surface={isRedesign && theme === "dark" && !isHeroOverlay}
  class:site-header--fixed={isRedesign && isHome}
>
  <div class="site-header__inner">
    {#if isRedesign}
      <a class="sunset-brand" href="/" aria-label="Kwantum Tech home" onclick={closeAll}>
        <img class="sunset-brand__mark" src={markWhite} alt="" width="30" height="30" />
        <Logo size={17} variant="redesign" />
      </a>
    {:else}
      <a class="logo" href="/" aria-label="Kwantum Tech home" onclick={closeAll}>
        <img class="logo__mark" src={mark} alt="" width="32" height="32" />
        <Logo size={20} />
      </a>
    {/if}

    <nav class="site-nav" class:site-nav--redesign={isRedesign} aria-label="Primary">
      {#each activeLinks as link, i}
        {#if isRedesign && i > 0}
          <span class="site-nav__dot" aria-hidden="true">·</span>
        {/if}

        {#if link.children}
          <!-- Hoverable & clickable AI Tools dropdown -->
          <div
            class="nav-dropdown"
            role="presentation"
            onmouseenter={openAiTools}
            onmouseleave={scheduleCloseAiTools}
          >
            <button
              type="button"
              class="site-nav__link nav-dropdown__trigger"
              class:site-nav__link--active={isAiToolsActive}
              class:theme-menu__trigger--open={aiToolsOpen}
              aria-haspopup="menu"
              aria-expanded={aiToolsOpen}
              aria-controls="desktop-ai-tools-submenu"
              onclick={(e) => {
                e.stopPropagation();
                themeOpen = false;
                aiToolsOpen = !aiToolsOpen;
              }}
            >
              <span>{link.label}</span>
              <svg class="theme-menu__chev" viewBox="0 0 10 6" aria-hidden="true">
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
              </svg>
            </button>

            {#if aiToolsOpen}
              <div
                id="desktop-ai-tools-submenu"
                class="theme-submenu nav-dropdown__menu"
                role="menu"
                aria-label="AI Tools"
              >
                {#each link.children as child}
                  <a
                    href={child.href}
                    role="menuitem"
                    class="theme-submenu__item nav-dropdown__item"
                    class:theme-submenu__item--active={currentPath === child.href}
                    aria-current={currentPath === child.href ? "page" : undefined}
                    onclick={closeAll}
                  >
                    <span class="theme-submenu__text">
                      <span class="theme-submenu__label">{child.label}</span>
                      <span class="theme-submenu__note">{child.note}</span>
                    </span>
                    <span class="nav-dropdown__arrow" aria-hidden="true">→</span>
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        {:else}
          <a
            class="site-nav__link"
            class:site-nav__link--active={currentPath === link.href}
            aria-current={currentPath === link.href ? "page" : undefined}
            href={link.href}
          >
            {link.label}
          </a>
        {/if}
      {/each}

      {#if isRedesign}
        <span class="site-nav__dot" aria-hidden="true">·</span>
      {/if}

      <!-- Theme submenu inside nav -->
      <div class="theme-menu">
        <button
          type="button"
          class="site-nav__link theme-menu__trigger"
          class:theme-menu__trigger--open={themeOpen}
          aria-haspopup="menu"
          aria-expanded={themeOpen}
          aria-controls="desktop-theme-submenu"
          onclick={(e) => {
            e.stopPropagation();
            aiToolsOpen = false;
            themeOpen = !themeOpen;
          }}
        >
          <span class="theme-dot theme-dot--{theme}" aria-hidden="true"></span>
          <span>Theme</span>
          <svg class="theme-menu__chev" viewBox="0 0 10 6" aria-hidden="true">
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
          </svg>
        </button>

        {#if themeOpen}
          <div
            id="desktop-theme-submenu"
            class="theme-submenu"
            role="menu"
            aria-label="Color theme"
          >
            {#each THEMES as item}
              <button
                type="button"
                role="menuitemradio"
                aria-checked={theme === item.id}
                class="theme-submenu__item"
                class:theme-submenu__item--active={theme === item.id}
                onclick={() => selectTheme(item.id)}
              >
                <span class="theme-dot theme-dot--{item.id}" aria-hidden="true"></span>
                <span class="theme-submenu__text">
                  <span class="theme-submenu__label">{item.label}</span>
                  <span class="theme-submenu__note">{item.note}</span>
                </span>
                {#if theme === item.id}
                  <span class="theme-submenu__check" aria-hidden="true">✓</span>
                {/if}
              </button>
            {/each}
          </div>
        {/if}
      </div>

      {#if isOriginal}
        <a class="site-nav__cta" href={calendly} target="_blank" rel="noopener">
          Book a Call
        </a>
      {/if}
    </nav>

    {#if isRedesign}
      <a class="sunset-cta" href="/audit">Book an AI Audit</a>
    {/if}

    <button
      type="button"
      class="nav-toggle"
      class:nav-toggle--redesign={isRedesign}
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
    <nav
      id="mobile-nav"
      class="mobile-nav"
      class:mobile-nav--redesign={isRedesign}
      class:mobile-nav--light={isRedesign && theme === "light"}
      aria-label="Mobile"
    >
      {#each activeLinks as link}
        {#if link.children}
          <div class="mobile-theme">
            <button
              type="button"
              class="mobile-nav__link mobile-theme__trigger"
              class:mobile-nav__link--active={isAiToolsActive}
              aria-expanded={mobileAiToolsOpen}
              aria-controls="mobile-ai-tools-submenu"
              onclick={() => (mobileAiToolsOpen = !mobileAiToolsOpen)}
            >
              <span class="mobile-theme__left">
                <span>{link.label}</span>
              </span>
              <svg
                class="theme-menu__chev"
                class:theme-menu__chev--open={mobileAiToolsOpen}
                viewBox="0 0 10 6"
                aria-hidden="true"
              >
                <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
              </svg>
            </button>

            {#if mobileAiToolsOpen}
              <div id="mobile-ai-tools-submenu" class="mobile-theme__list">
                {#each link.children as child}
                  <a
                    href={child.href}
                    class="mobile-theme__option mobile-subnav__link"
                    class:mobile-theme__option--active={currentPath === child.href}
                    aria-current={currentPath === child.href ? "page" : undefined}
                    onclick={closeAll}
                  >
                    <span>{child.label}</span>
                    <span class="mobile-theme__note">{child.note}</span>
                  </a>
                {/each}
              </div>
            {/if}
          </div>
        {:else}
          <a
            class="mobile-nav__link"
            class:mobile-nav__link--active={currentPath === link.href}
            aria-current={currentPath === link.href ? "page" : undefined}
            href={link.href}
            onclick={closeAll}
          >
            {link.label}
          </a>
        {/if}
      {/each}

      <!-- Mobile Theme submenu -->
      <div class="mobile-theme">
        <button
          type="button"
          class="mobile-nav__link mobile-theme__trigger"
          aria-expanded={mobileThemeOpen}
          aria-controls="mobile-theme-submenu"
          onclick={() => (mobileThemeOpen = !mobileThemeOpen)}
        >
          <span class="mobile-theme__left">
            <span class="theme-dot theme-dot--{theme}" aria-hidden="true"></span>
            <span>Theme</span>
            <span class="mobile-theme__current">{activeThemeMeta.label}</span>
          </span>
          <svg
            class="theme-menu__chev"
            class:theme-menu__chev--open={mobileThemeOpen}
            viewBox="0 0 10 6"
            aria-hidden="true"
          >
            <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="square" />
          </svg>
        </button>

        {#if mobileThemeOpen}
          <div id="mobile-theme-submenu" class="mobile-theme__list" role="radiogroup" aria-label="Color theme">
            {#each THEMES as item}
              <button
                type="button"
                role="radio"
                aria-checked={theme === item.id}
                class="mobile-theme__option"
                class:mobile-theme__option--active={theme === item.id}
                onclick={() => {
                  selectTheme(item.id);
                  open = false;
                }}
              >
                <span class="theme-dot theme-dot--{item.id}" aria-hidden="true"></span>
                <span>{item.label}</span>
                <span class="mobile-theme__note">{item.note}</span>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      {#if isRedesign}
        <a class="mobile-nav__cta mobile-nav__cta--redesign" href="/audit" onclick={closeAll}>
          Book an AI Audit
        </a>
      {:else}
        <a
          class="mobile-nav__cta"
          href={calendly}
          target="_blank"
          rel="noopener"
          onclick={closeAll}
        >
          Book a Call
        </a>
      {/if}
    </nav>
  {/if}
</header>

<style>
  /* ── Base / Original Header ── */
  .site-header {
    position: sticky;
    top: 0;
    z-index: 40;
    background: rgb(0 0 0 / 0.78);
    backdrop-filter: blur(18px) saturate(1.4);
    -webkit-backdrop-filter: blur(18px) saturate(1.4);
    border-bottom: 1px solid var(--line);
    transition: background 0.3s var(--ease-out), border-color 0.3s var(--ease-out);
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
    gap: 1.75rem;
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
    background: transparent;
    border: 0;
    cursor: pointer;
    transition: color var(--dur-micro) var(--ease-out);
  }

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

  /* ── Desktop Dropdowns (AI Tools + Theme) ── */
  .nav-dropdown,
  .theme-menu {
    position: relative;
    display: inline-flex;
    align-items: center;
  }

  .nav-dropdown__trigger,
  .theme-menu__trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    white-space: nowrap;
  }

  .nav-dropdown__menu {
    left: 0;
    right: auto;
    min-width: 224px;
  }

  /* Invisible hover bridge across the vertical gap so moving cursor from trigger
     down into submenu items never flickers or closes the dropdown. */
  .nav-dropdown__menu::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: -0.85rem;
    height: 0.85rem;
  }

  .nav-dropdown__item {
    text-decoration: none;
  }

  .nav-dropdown__arrow {
    font-size: 0.78rem;
    opacity: 0.48;
    transition: transform 0.18s var(--ease-out), opacity 0.18s var(--ease-out);
  }

  .nav-dropdown__item:hover .nav-dropdown__arrow {
    opacity: 0.92;
    transform: translateX(2px);
  }

  .theme-menu__chev {
    width: 9px;
    height: 6px;
    opacity: 0.72;
    transition: transform 0.2s var(--ease-out);
  }

  .theme-menu__trigger--open .theme-menu__chev,
  .theme-menu__chev--open {
    transform: rotate(180deg);
  }

  .theme-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 1px solid rgb(255 255 255 / 0.35);
  }

  .theme-dot--light {
    background: linear-gradient(135deg, #f5cfa0 0%, #d47b96 100%);
    border-color: rgb(156 61 104 / 0.45);
  }

  .theme-dot--dark {
    background: linear-gradient(135deg, #161822 0%, #7ce4dc 100%);
    border-color: rgb(124 228 220 / 0.6);
  }

  .theme-dot--original {
    background: linear-gradient(135deg, #000000 30%, #00ff41 100%);
    border-color: rgb(0 255 65 / 0.65);
  }

  .theme-submenu {
    position: absolute;
    top: calc(100% + 0.75rem);
    right: 0;
    min-width: 210px;
    padding: 0.4rem;
    background: rgb(10 12 11 / 0.96);
    border: 1px solid var(--line-strong);
    border-radius: 4px;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 20px 44px rgb(0 0 0 / 0.42);
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    z-index: 60;
  }

  .theme-submenu__item {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    width: 100%;
    padding: 0.6rem 0.75rem;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 2px;
    color: rgb(245 240 232 / 0.88);
    text-align: left;
    cursor: pointer;
    font-family: var(--font-display);
    transition: background 0.18s var(--ease-out), border-color 0.18s var(--ease-out);
  }

  .theme-submenu__item:hover {
    background: rgb(255 255 255 / 0.08);
  }

  .theme-submenu__item--active {
    background: rgb(255 255 255 / 0.1);
    border-color: rgb(255 255 255 / 0.18);
  }

  .theme-submenu__text {
    display: flex;
    flex-direction: column;
    gap: 0.08rem;
    flex: 1;
  }

  .theme-submenu__label {
    font-size: 0.84rem;
    font-weight: 500;
    line-height: 1.2;
  }

  .theme-submenu__note {
    font-family: var(--font-mono);
    font-size: 0.62rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.62;
  }

  .theme-submenu__check {
    font-size: 0.78rem;
    color: var(--green);
  }

  /* ── Redesign Header (Light & Dark themes across all pages) ── */
  .site-header--fixed {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
  }

  .site-header--redesign .site-header__inner {
    max-width: 1440px;
    padding: 1.02rem clamp(1.25rem, 4.5vw, 4.5rem);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 1.25rem;
  }

  .site-header--overlay {
    background: linear-gradient(
      to bottom,
      rgb(22 14 14 / 0.56) 0%,
      rgb(22 14 14 / 0.24) 100%
    );
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-bottom: 1px solid rgb(245 240 232 / 0.18);
  }

  .site-header--light-surface {
    background: linear-gradient(
      90deg,
      rgb(255 253 251 / 0.86) 0%,
      rgb(255 247 240 / 0.84) 55%,
      rgb(244 253 252 / 0.86) 100%
    );
    backdrop-filter: blur(18px) saturate(1.4);
    -webkit-backdrop-filter: blur(18px) saturate(1.4);
    border-bottom: 1px solid rgb(224 148 114 / 0.28);
    box-shadow: 0 8px 28px -18px rgb(120 56 40 / 0.16);
  }

  .site-header--dark-surface {
    background: rgb(12 11 14 / 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgb(248 243 236 / 0.14);
  }

  .sunset-brand {
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 0.62rem;
    text-decoration: none;
    line-height: 1;
    --brand-bold-color: #fbf7f0;
    --brand-thin-color: rgb(248 243 236 / 0.88);
    --brand-caret-color: rgb(248 243 236 / 0.7);
  }

  .sunset-brand__mark {
    display: block;
    width: 30px;
    height: 30px;
    flex-shrink: 0;
    filter: drop-shadow(0 0 8px rgb(255 248 240 / 0.24));
    transition: filter 0.3s var(--ease-out);
  }

  .site-nav--redesign {
    justify-self: center;
    gap: 0.85rem;
  }

  .site-nav--redesign .site-nav__dot {
    color: rgb(248 243 236 / 0.42);
    font-size: 0.85rem;
    user-select: none;
  }

  .site-nav--redesign .site-nav__link {
    font-family: var(--font-display);
    font-size: 0.85rem;
    font-weight: 400;
    text-transform: none;
    letter-spacing: 0.01em;
    color: rgb(248 243 236 / 0.86);
    padding: 0.25rem 0;
  }

  .site-nav--redesign .site-nav__link::after {
    background: rgb(248 243 236 / 0.82);
  }

  .site-nav--redesign .site-nav__link:hover,
  .site-nav--redesign .site-nav__link--active {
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
      color var(--dur-micro) var(--ease-out),
      box-shadow var(--dur-micro) var(--ease-out);
  }

  .sunset-cta:hover {
    background: rgb(248 243 236 / 0.14);
    border-color: rgb(248 243 236 / 0.85);
    box-shadow: 0 0 18px rgb(244 148 188 / 0.18);
  }

  /* Light surface adjustments (scrolled homepage + inner pages in Light theme) */
  .site-header--light-surface .sunset-brand {
    --brand-bold-color: #191412;
    --brand-thin-color: rgb(25 20 18 / 0.78);
    --brand-caret-color: var(--green);
  }

  .site-header--light-surface .sunset-brand__mark {
    filter: brightness(0) opacity(0.86);
  }

  .site-header--light-surface .site-nav__dot {
    color: rgb(25 20 18 / 0.34);
  }

  .site-header--light-surface .site-nav__link {
    color: rgb(25 20 18 / 0.76);
  }

  .site-header--light-surface .site-nav__link::after {
    background: var(--green);
  }

  .site-header--light-surface .site-nav__link:hover,
  .site-header--light-surface .site-nav__link--active {
    color: #191412;
  }

  .site-header--light-surface .sunset-cta {
    border-color: rgb(196 40 116 / 0.42);
    background: rgb(255 255 255 / 0.62);
    color: #151010;
  }

  .site-header--light-surface .sunset-cta:hover {
    background: #171112;
    border-color: #171112;
    color: #fffaf6;
    box-shadow: 0 0 18px rgb(28 198 188 / 0.26);
  }

  .site-header--light-surface .theme-submenu {
    background: linear-gradient(155deg, rgb(255 255 255 / 0.96) 0%, rgb(255 248 242 / 0.96) 100%);
    border-color: rgb(224 148 114 / 0.34);
    box-shadow: 0 18px 40px rgb(116 54 38 / 0.16);
  }

  .site-header--light-surface .theme-submenu__item {
    color: #191412;
  }

  .site-header--light-surface .theme-submenu__item:hover {
    background: rgb(25 20 18 / 0.06);
  }

  .site-header--light-surface .theme-submenu__item--active {
    background: rgb(156 61 104 / 0.09);
    border-color: rgb(156 61 104 / 0.24);
  }

  .site-header--overlay .theme-submenu,
  .site-header--dark-surface .theme-submenu {
    background: rgb(16 13 18 / 0.96);
    border-color: rgb(248 243 236 / 0.22);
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

  .nav-toggle--redesign {
    justify-self: end;
    border-radius: 2px;
    border-color: rgb(248 243 236 / 0.36);
  }

  .nav-toggle--redesign span {
    background: #fbf7f0;
    height: 1.5px;
    border-radius: 0;
  }

  .site-header--light-surface .nav-toggle--redesign {
    border-color: rgb(25 20 18 / 0.28);
  }

  .site-header--light-surface .nav-toggle--redesign span {
    background: #191412;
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
    padding: 0.95rem 0.2rem;
    color: var(--text);
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.92rem;
    text-transform: uppercase;
    letter-spacing: 0.16em;
    border: 0;
    border-bottom: 1px solid var(--line);
    background: transparent;
    text-align: left;
    cursor: pointer;
    width: 100%;
  }

  .mobile-nav__link--active {
    color: var(--green);
  }

  .mobile-theme__trigger {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .mobile-theme__left {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
  }

  .mobile-theme__current {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    opacity: 0.62;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .mobile-theme__list {
    display: grid;
    gap: 0.35rem;
    padding: 0.65rem 0 0.9rem;
    border-bottom: 1px solid var(--line);
  }

  .mobile-theme__option {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    width: 100%;
    padding: 0.68rem 0.75rem;
    background: transparent;
    border: 1px solid var(--line);
    border-radius: 2px;
    color: inherit;
    font-family: var(--font-display);
    font-size: 0.88rem;
    cursor: pointer;
    text-align: left;
    text-decoration: none;
  }

  .mobile-theme__option--active {
    border-color: var(--green);
    background: var(--green-tint);
  }

  .mobile-theme__note {
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.65;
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

  .mobile-nav--redesign {
    background: rgb(16 12 16 / 0.97);
    border-bottom: 1px solid rgb(248 243 236 / 0.18);
    color: #fbf7f0;
  }

  .mobile-nav--redesign .mobile-nav__link {
    font-family: var(--font-display);
    text-transform: none;
    letter-spacing: 0.02em;
    font-size: 0.96rem;
    color: rgb(248 243 236 / 0.88);
    border-bottom-color: rgb(248 243 236 / 0.12);
  }

  .mobile-nav--redesign .mobile-theme__option {
    border-color: rgb(248 243 236 / 0.16);
  }

  .mobile-nav__cta--redesign {
    border-radius: 2px;
    background: rgb(248 243 236 / 0.1);
    border: 1px solid rgb(248 243 236 / 0.5);
    color: #fbf7f0;
    font-family: var(--font-display);
    font-weight: 500;
  }

  .mobile-nav--light {
    background: linear-gradient(165deg, #fffdfb 0%, #fff7f1 68%, #f4fcfb 100%);
    border-bottom-color: rgb(224 148 114 / 0.32);
    color: #151010;
  }

  .mobile-nav--light .mobile-nav__link {
    color: #151010;
    border-bottom-color: rgb(156 84 68 / 0.14);
  }

  .mobile-nav--light .mobile-theme__option {
    border-color: rgb(156 84 68 / 0.2);
  }

  .mobile-nav--light .mobile-nav__cta--redesign {
    background: #171112;
    border-color: #171112;
    color: #fffaf6;
  }

  /* ── Breakpoints ── */
  @media (max-width: 1020px) {
    .site-header--redesign .site-header__inner {
      grid-template-columns: 1fr auto;
      padding-top: 0.8rem;
      padding-bottom: 0.8rem;
      gap: 0.75rem;
    }

    .site-nav--redesign,
    .sunset-cta {
      display: none;
    }

    .nav-toggle--redesign {
      display: inline-flex;
    }

    .mobile-nav--redesign {
      display: flex;
    }
  }

  @media (max-width: 880px) {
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
