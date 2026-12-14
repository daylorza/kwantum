<script>
  import mark from "$lib/assets/logo/kwantum-mark.svg";
  import markWhite from "$lib/assets/logo/kwantum-mark-white.svg";
  import { themeState, THEMES } from "$lib/theme.svelte.js";

  let theme = $derived(themeState.current);
  let isOriginal = $derived(theme === "original");
</script>

<footer class="site-footer">
  <div class="site-footer__inner">
    <div class="footer__brand">
      {#if isOriginal}
        <a class="footer__logo footer__logo--original" href="/" aria-label="Kwantum Tech home">
          <img class="footer__mark" src={mark} alt="" width="28" height="28" />
          <span>KWANTUM <em class="footer__tech">TECH</em></span>
        </a>
      {:else}
        <a class="footer__logo footer__logo--redesign" href="/" aria-label="Kwantum Tech home">
          <img class="footer__mark footer__mark--redesign" src={markWhite} alt="" width="28" height="28" />
          <span class="footer__word"><strong>KWANTUM</strong> <span>TECH</span></span>
        </a>
      {/if}
      <p>AI Employees, AI Audits and custom software for Miami real estate teams and South Florida wellness businesses.</p>
    </div>

    <nav class="footer__nav" aria-label="Footer navigation">
      <div>
        <h3>Explore</h3>
        <a href="/">Home</a>
        <a href="/real-estate">Real Estate</a>
        <a href="/med-spa">Med Spas &amp; Wellness</a>
      </div>
      <div>
        <h3>Services</h3>
        <a href="/ai-agents">AI Employees</a>
        <a href="/audit">AI Audit</a>
        <a href="/apps">Custom Software</a>
      </div>
      <div>
        <h3>Connect</h3>
        <a href="/contact">Contact</a>
        <a href="https://calendly.com/kwantumconsulting/30min" target="_blank" rel="noopener">Book a strategy call</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </div>
    </nav>
  </div>

  <div class="footer__base">
    <span>© 2026 Kwantum Consulting LLC. All rights reserved.</span>

    <!-- Subtle, tucked-away theme switcher (persists in localStorage) -->
    <div class="footer__theme" role="radiogroup" aria-label="Color theme">
      <span class="footer__theme-label">Theme</span>
      <div class="footer__theme-group">
        {#each THEMES as item}
          <button
            type="button"
            role="radio"
            aria-checked={theme === item.id}
            class="footer__theme-btn"
            class:footer__theme-btn--active={theme === item.id}
            onclick={() => themeState.set(item.id)}
          >
            <span class="footer__theme-dot footer__theme-dot--{item.id}" aria-hidden="true"></span>
            <span>{item.label}</span>
          </button>
        {/each}
      </div>
    </div>

    <span>Miami, Florida <b aria-hidden="true">✦</b></span>
  </div>
</footer>

<style>
  .site-footer {
    position: relative;
    border-top: 1px solid var(--line);
    background: var(--tone-panel);
  }

  :global([data-theme="light"]) .site-footer {
    background: var(--light-ground-b);
    border-top-color: transparent;
  }

  :global([data-theme="light"]) .site-footer::before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 1px;
    background: var(--glass-edge);
    opacity: 0.7;
    pointer-events: none;
  }

  .site-footer__inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: var(--sp-6) var(--gutter) var(--sp-5);
    display: grid;
    grid-template-columns: 1.15fr 1.35fr;
    gap: var(--sp-5);
    align-items: start;
  }

  .footer__logo {
    display: inline-flex;
    align-items: center;
    gap: 0.62rem;
    color: var(--text);
    text-decoration: none;
    line-height: 1;
  }

  .footer__logo--original {
    font: 400 1.05rem/1 var(--font-mono);
    letter-spacing: 0.12em;
  }

  .footer__tech {
    font-style: normal;
    color: var(--green);
  }

  .footer__logo--redesign .footer__word {
    font-family: var(--font-display);
    font-size: 1.02rem;
    font-weight: 300;
    letter-spacing: 0.12em;
    color: var(--text-dim);
    white-space: nowrap;
  }

  .footer__logo--redesign .footer__word strong {
    font-weight: 600;
    color: var(--text);
  }

  .footer__mark {
    display: block;
    width: 28px;
    height: 28px;
    flex-shrink: 0;
  }

  .footer__mark--redesign {
    filter: drop-shadow(0 0 8px rgb(255 248 240 / 0.18));
    transition: filter 0.3s var(--ease-out);
  }

  :global([data-theme="light"]) .footer__mark--redesign {
    filter: brightness(0) opacity(0.86);
  }

  .footer__brand p {
    max-width: 310px;
    margin: 1.25rem 0 0;
    color: var(--text-dim);
    line-height: 1.7;
    font-size: var(--text-sm);
  }

  .footer__nav {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--sp-4);
  }

  .footer__nav h3 {
    margin: 0 0 1rem;
    color: var(--text-faint);
    text-transform: uppercase;
    letter-spacing: 0.16em;
    font: 400 var(--text-xs) var(--font-mono);
  }

  .footer__nav a {
    display: flex;
    align-items: center;
    min-width: 48px;
    width: fit-content;
    font-size: var(--text-sm);
    color: var(--text-dim);
    text-decoration: none;
    transition: color var(--dur-micro) var(--ease-out);
  }

  .footer__nav a:hover {
    color: var(--green);
  }

  .footer__base {
    max-width: 1360px;
    margin: 0 auto;
    padding: 1.25rem var(--gutter);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 1rem;
    border-top: 1px solid var(--line);
    color: var(--text-faint);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.08em;
  }

  .footer__theme {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.55rem;
  }

  .footer__theme-label {
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-faint);
    opacity: 0.78;
  }

  .footer__theme-group {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 0.18rem;
    border: 1px solid var(--line);
    border-radius: 2px;
    background: rgb(255 255 255 / 0.03);
  }

  :global([data-theme="light"]) .footer__theme-group {
    background: rgb(255 255 255 / 0.55);
    border-color: rgb(206 132 104 / 0.28);
  }

  .footer__theme-btn {
    display: inline-flex;
    min-width: 48px;
    align-items: center;
    gap: 0.34rem;
    padding: 0.24rem 0.52rem;
    border: 1px solid transparent;
    border-radius: 1px;
    background: transparent;
    color: var(--text-faint);
    font-family: var(--font-mono);
    font-size: 0.64rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.18s var(--ease-out), background 0.18s var(--ease-out), border-color 0.18s var(--ease-out);
  }

  .footer__theme-btn:hover {
    color: var(--text);
  }

  .footer__theme-btn--active {
    color: var(--text);
    background: rgb(255 255 255 / 0.08);
    border-color: var(--line-strong);
  }

  :global([data-theme="light"]) .footer__theme-btn--active {
    background: rgb(255 255 255 / 0.9);
    border-color: rgb(196 40 116 / 0.32);
    color: #161110;
  }

  .footer__theme-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .footer__theme-dot--light {
    background: linear-gradient(135deg, #f5cfa0 0%, #d47b96 100%);
  }

  .footer__theme-dot--dark {
    background: linear-gradient(135deg, #161822 0%, #7ce4dc 100%);
  }

  .footer__theme-dot--original {
    background: linear-gradient(135deg, #000000 30%, #00ff41 100%);
  }

  .footer__base b {
    color: var(--green);
  }

  @media (max-width: 820px) {
    .site-footer__inner {
      grid-template-columns: 1fr;
    }

    .footer__nav {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .footer__base {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
    }
  }
</style>
