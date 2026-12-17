<script>
  import { onMount } from "svelte";
  import { env as publicEnv } from "$env/dynamic/public";
  import NeuralField from "$lib/NeuralField.svelte";
  import Turnstile from "$lib/Turnstile.svelte";
  import Seo from "$lib/Seo.svelte";
  import { breadcrumbSchema, professionalServiceSchema } from "$lib/seo/schema.js";

  const calendly = "https://calendly.com/kwantumconsulting/30min";
  const turnstileSiteKey = publicEnv.PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAEDANq2D1RelwMWJ";

  let inquirySuccess = false;
  let inquiryError = "";
  let inquirySending = false;
  let inquiryStartedAt = 0;

  let turnstileEl;
  let turnstileToken = "";

  onMount(() => {
    inquiryStartedAt = Date.now();
  });

  async function handleInquirySubmit(event) {
    const form = event.target;
    const data = new FormData(form);
    data.set("contactStartedAt", String(inquiryStartedAt));
    inquirySuccess = false;
    inquiryError = "";

    if (turnstileSiteKey) {
      if (!turnstileToken) {
        inquiryError = "Please complete the verification below and try again.";
        return;
      }
      data.set("cf-turnstile-response", turnstileToken);
    }

    inquirySending = true;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: data
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || "Message failed to send.");
      }

      inquirySuccess = true;
      form.reset();
      setTimeout(() => { inquirySuccess = false; }, 8000);
    } catch (error) {
      inquiryError = error.message || "Message failed to send.";
    } finally {
      inquirySending = false;
      turnstileToken = "";
      turnstileEl?.reset();
    }
  }
</script>

<Seo
  title="Contact Kwantum Tech | Miami AI Audits & Custom Software"
  description="Book a call or send a message about an AI Audit, an AI Employee or custom software for your Miami real estate or South Florida wellness team."
  keywords={[
    "contact Kwantum Tech",
    "hire AI Employees",
    "custom software quote",
    "AI automation consultation",
    "software development inquiry",
  ]}
  schema={[professionalServiceSchema, breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ])]}
/>

<main class="contact">
  <div class="contact__backdrop" aria-hidden="true">
    <NeuralField />
  </div>

  <section class="contact__inner">
    <header class="contact__head reveal">
      <p class="eyebrow">Kwantum Tech · Contact</p>
      <h1>Talk to <em class="contact__key">our team.</em></h1>
    </header>

    <div class="contact__grid">
      <!-- Info column -->
      <aside class="info reveal reveal--1">
        <div class="info__block">
          <h2>Prefer to talk it through?</h2>
          <p>
            Bring one example of a task that keeps pulling you away from clients.
            In 30 minutes, we'll talk through how it works and where an AI Employee could help.
          </p>
          <a class="btn btn--solid" href={calendly} target="_blank" rel="noopener">
            Book a Call
          </a>
        </div>

        <ul class="info__points">
          <li>
            <span class="info__check" aria-hidden="true"></span>
            We reply within 24 hours, every time.
          </li>
          <li>
            <span class="info__check" aria-hidden="true"></span>
            No obligation, no hard sell — just a clear plan.
          </li>
          <li>
            <span class="info__check" aria-hidden="true"></span>
            No client records or medical details needed.
          </li>
        </ul>
      </aside>

      <!-- Form column -->
      <div class="form-card reveal reveal--2">
          <form class="inquiry-form" method="POST" action="/api/contact" on:submit|preventDefault={handleInquirySubmit}>
            <div class="inquiry-form__trap" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input id="contact-website" type="text" name="website" tabindex="-1" autocomplete="off" />
            </div>

          <div class="inquiry-form__row">
            <div class="inquiry-form__field">
              <label for="contact-name">Name</label>
              <input id="contact-name" type="text" name="name" placeholder="Your name" required />
            </div>
            <div class="inquiry-form__field">
              <label for="contact-company">Business</label>
              <input id="contact-company" type="text" name="company" placeholder="Business name" />
            </div>
          </div>

          <div class="inquiry-form__field">
            <label for="contact-email">Email</label>
            <input id="contact-email" type="email" name="email" placeholder="you@business.com" required />
          </div>

            <div class="inquiry-form__field">
              <label for="contact-service">What do you need?</label>
              <select id="contact-service" name="service">
                <option value="" disabled selected>Select an option</option>
                <option value="ai-audit">AI Audit</option>
                <option value="ai-customization">AI Employee</option>
                <option value="web-mobile">Custom web & mobile app</option>
                <option value="performance">Performance overhaul</option>
                <option value="not-sure">Not sure yet</option>
              </select>
            </div>

          <div class="inquiry-form__field">
            <label for="contact-message">What would you love to automate?</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell us about your business, where your team loses time, and what a win looks like..." required></textarea>
          </div>

          <Turnstile bind:this={turnstileEl} siteKey={turnstileSiteKey} onToken={(token) => (turnstileToken = token)} />

          <button type="submit" class="btn btn--ink inquiry-form__submit" disabled={inquirySending}>
            {inquirySending ? "Sending..." : "Send Message"}
          </button>

          {#if inquirySuccess}
            <p class="inquiry-form__success">Got it — we'll be in touch within 24 hours.</p>
          {/if}
          {#if inquiryError}
            <p class="inquiry-form__error">{inquiryError}</p>
          {/if}
        </form>
      </div>
    </div>
  </section>
</main>

<style>
  .contact {
    position: relative;
    min-height: calc(100vh - 70px);
    padding: var(--sp-section) var(--gutter);
    overflow: hidden;
    background: var(--tone-void);
  }

  .contact__backdrop {
    position: absolute;
    inset: 0;
    /* 0.42, not 0.5: at 0.5 the field's brightest node under the header lead
       measured 4.42:1 worst-pixel (needs 4.5) — see README contrast table */
    opacity: 0.42;
    z-index: 0;
  }

  .contact__inner {
    position: relative;
    z-index: 1;
    max-width: 1100px;
    margin: 0 auto;
  }

  .contact__head {
    max-width: 680px;
    margin: 0 auto var(--sp-5);
    text-align: center;
  }

  .contact__head .eyebrow {
    margin-bottom: var(--sp-2);
  }

  h1 {
    font-size: clamp(2.2rem, 3vw + 1rem, 3.4rem);
    margin: 0;
  }

  /* the page's one highlighted word */
  .contact__key {
    font-style: normal;
    color: var(--green);
  }

  :global([data-theme="light"]) .contact__key {
    color: #991952;
  }

  .contact__grid {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: var(--sp-4);
    align-items: start;
  }

  /* Info column — frosted surface over the neural field */
  .info {
    display: grid;
    gap: var(--sp-4);
    padding: var(--sp-4);
    border-radius: var(--card-radius);
    border: 1px solid var(--line);
    background: var(--surface-glass);
    backdrop-filter: blur(22px) saturate(1.3);
    -webkit-backdrop-filter: blur(22px) saturate(1.3);
  }

  @supports not (backdrop-filter: blur(1px)) {
    .info {
      background: var(--tone-panel);
    }
  }

  .info h2 {
    font-size: var(--text-xl);
    font-weight: 600;
    margin: 0 0 0.7rem;
  }

  .info p {
    color: var(--text-dim);
    line-height: 1.65;
    margin: 0 0 1.3rem;
  }

  .info__points {
    list-style: none;
    padding: 1.6rem 0 0;
    margin: 0;
    display: grid;
    gap: 0.9rem;
    border-top: 1px solid var(--line);
  }

  .info__points li {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    color: var(--text);
    line-height: 1.5;
    font-size: var(--text-sm);
  }

  .info__check {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    margin-top: 0.15rem;
    border-radius: 50%;
    border: 1px solid var(--green);
    background: var(--green-tint);
    position: relative;
  }

  .info__check::after {
    content: "";
    position: absolute;
    left: 5px;
    top: 2px;
    width: 5px;
    height: 9px;
    border: solid var(--green);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }

  /* Form card — paper tone: the page's light counterweight, and Chrome's
     opaque autofill boxes stop reading as broken the way they do on dark */
  .form-card {
    padding: var(--sp-4);
    border-radius: var(--card-radius);
    background: var(--tone-paper);
    color: var(--ink);
    border: 1px solid var(--line-ink);
    box-shadow: 0 30px 80px -40px rgb(0 0 0 / 0.35);
  }

  .inquiry-form {
    display: grid;
    gap: 1.1rem;
  }

  .inquiry-form__trap {
    position: absolute;
    left: -10000px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  .inquiry-form__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.1rem;
  }

  .inquiry-form__field {
    display: grid;
    gap: 0.45rem;
  }

  .inquiry-form__field label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--ink-dim);
  }

  /* input styles scoped to the field wrapper — a tel/date added later
     inherits these instead of falling through to browser defaults */
  .inquiry-form__field input,
  .inquiry-form__field select,
  .inquiry-form__field textarea {
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--btn-radius);
    padding: 0.78rem 1rem;
    color: var(--ink);
    font-family: var(--font-body);
    font-size: 0.95rem;
    width: 100%;
    transition: border-color var(--dur-micro) var(--ease-out),
                box-shadow var(--dur-micro) var(--ease-out),
                background-color 9999s;  /* defuses Chrome's autofill repaint */
  }

  .inquiry-form__field select {
    appearance: none;
    cursor: pointer;
    background-image: linear-gradient(45deg, transparent 50%, var(--ink) 50%),
      linear-gradient(135deg, var(--ink) 50%, transparent 50%);
    background-position: calc(100% - 18px) center, calc(100% - 13px) center;
    background-size: 5px 5px, 5px 5px;
    background-repeat: no-repeat;
    padding-right: 2.4rem;
  }

  .inquiry-form__field select option {
    background: var(--tone-paper);
    color: var(--ink);
  }

  .inquiry-form__field input::placeholder,
  .inquiry-form__field textarea::placeholder {
    color: var(--ink-faint);
  }

  /* form underline: the focus ring draws in from the left */
  .inquiry-form__field input:focus-visible,
  .inquiry-form__field select:focus-visible,
  .inquiry-form__field textarea:focus-visible {
    outline: none;
    border-color: var(--ink);
    box-shadow: 0 2px 0 0 var(--ink);
  }

  .inquiry-form__field textarea {
    resize: vertical;
    min-height: 110px;
  }

  .inquiry-form__success {
    color: var(--green-on-paper);
    font-weight: 600;
    margin: 0;
  }

  .inquiry-form__error {
    color: #b3261e;
    font-weight: 600;
    margin: 0;
  }

  .inquiry-form__submit {
    width: fit-content;
    justify-self: start;
    margin-top: 0.3rem;
  }

  /* Entrance — collapses via the global reduced-motion rules */
  .reveal {
    animation: reveal-up 0.9s var(--ease-out) both;
  }

  .reveal--1 {
    animation-delay: 0.12s;
  }

  .reveal--2 {
    animation-delay: 0.22s;
  }

  @keyframes reveal-up {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 860px) {
    .contact__grid {
      grid-template-columns: 1fr;
    }

    /* phone: the form leads, the pitch follows */
    .form-card {
      order: -1;
    }
  }

  @media (max-width: 640px) {
    .inquiry-form__row {
      grid-template-columns: 1fr;
    }

    .info,
    .form-card {
      padding: var(--sp-3);
    }
  }

  /* ── Light theme: luminous sunset glass ── */
  :global([data-theme="light"]) .contact {
    background: var(--light-ground-a);
  }

  :global([data-theme="light"]) .info,
  :global([data-theme="light"]) .form-card {
    position: relative;
    background: var(--glass-bg-strong);
    backdrop-filter: blur(22px) saturate(1.45);
    -webkit-backdrop-filter: blur(22px) saturate(1.45);
    border: 0;
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .info::before,
  :global([data-theme="light"]) .form-card::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: var(--glass-edge);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  :global([data-theme="light"]) .info:hover,
  :global([data-theme="light"]) .form-card:focus-within {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .info:hover::before,
  :global([data-theme="light"]) .form-card:focus-within::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .info__check {
    border-color: var(--accent-cyan);
    background: rgb(11 158 150 / 0.12);
  }

  :global([data-theme="light"]) .info__check::after {
    border-color: var(--accent-cyan);
  }

  :global([data-theme="light"]) .inquiry-form__field input,
  :global([data-theme="light"]) .inquiry-form__field select,
  :global([data-theme="light"]) .inquiry-form__field textarea {
    background: rgb(255 255 255 / 0.84);
    border-color: rgb(186 116 94 / 0.28);
  }

  :global([data-theme="light"]) .inquiry-form__field input:focus-visible,
  :global([data-theme="light"]) .inquiry-form__field select:focus-visible,
  :global([data-theme="light"]) .inquiry-form__field textarea:focus-visible {
    border-color: var(--accent-fuchsia);
    box-shadow: 0 2px 0 0 var(--accent-cyan);
  }
</style>
