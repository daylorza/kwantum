<script>
  import Seo from '$lib/Seo.svelte';
  import { auditPrice } from '$lib/studio.js';

  let { data } = $props();
  const paid = $derived(data.state === 'paid');
  const pending = $derived(data.state === 'pending');
  const failed = $derived(data.state === 'failed');
</script>

<Seo title="AI Audit checkout | Kwantum Tech" description="Check your payment and schedule your AI Audit." noindex />

<main>
  <div class="handoff">
    <section>
      <p class="eyebrow">Kwantum Tech &middot; AI Audit</p>
      {#if paid}
        <h1>{data.sandbox ? 'Test checkout complete.' : 'Payment confirmed.'}</h1>
        {#if data.schedulingUrl}
          <p>Choose a time for your 45-minute session with an engineer. Calendly will confirm the appointment once you book.</p>
          {#if data.sandbox}
            <p class="note">No charge was made. The calendar can still create a real appointment.</p>
          {/if}
          <a class="btn btn--solid" href={data.schedulingUrl} rel="noreferrer">
            {data.sandbox ? 'Preview calendar' : 'Choose my time'}
          </a>
        {:else if data.sandbox}
          <p>This was a test. You weren’t charged and no appointment was booked.</p>
        {:else}
          <p>Thank you for choosing Kwantum Tech. We’ll email you at the address you used at checkout to schedule your 45-minute AI Audit.</p>
        {/if}
      {:else if failed}
        <h1>Payment didn’t go through.</h1>
        <p>No appointment was booked. You can return to the audit and try another payment method.</p>
        <a class="btn btn--solid" href="/audit#book">Return to checkout</a>
      {:else}
        <h1>{pending ? 'Payment is processing.' : 'We can’t confirm payment yet.'}</h1>
        <p>{pending ? 'Stripe is still processing your payment. We’ll email you about scheduling once it clears.' : 'If you just paid, check again in a moment before trying another payment.'}</p>
        <button class="btn btn--solid" type="button" onclick={() => location.reload()}>Check again</button>
      {/if}
      {#if !paid}
        <a class="help" href="/contact">Get payment help</a>
      {/if}
    </section>

    <aside aria-label="AI Audit details">
      <div class="vista" aria-hidden="true"></div>
      <div class="session">
        <h2>AI Audit</h2>
        <dl>
          <div><dt>Session</dt><dd>45 minutes</dd></div>
          <div><dt>{paid && !data.sandbox ? 'Paid' : 'Audit fee'}</dt><dd>{auditPrice} USD</dd></div>
        </dl>
        <p>Bring one recent inquiry. We’ll trace the work from first contact to booking and turn it into your Efficiency Scorecard.</p>
      </div>
    </aside>
  </div>
</main>

<style>
  main {
    background: var(--audit-glow);
    padding: var(--sp-section) var(--gutter);
    min-height: 78svh;
    display: grid;
    align-items: center;
  }
  .handoff {
    width: min(100%, 1060px);
    margin: auto;
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) minmax(300px, 1fr);
    align-items: center;
    gap: clamp(2rem, 7vw, 7rem);
  }
  h1 {
    font-size: clamp(2.45rem, 5.2vw, 4.7rem);
    font-weight: 550;
    line-height: 1.03;
    letter-spacing: -0.05em;
    text-wrap: balance;
    margin: var(--sp-3) 0;
  }
  section p:not(.eyebrow) { font-size: var(--text-lg); max-width: 41ch; line-height: 1.6; }
  section p.note { font-size: var(--text-sm); }
  .btn { margin: var(--sp-2) var(--sp-3) 0 0; }
  .help { display: inline-block; color: var(--text); line-height: 3; text-underline-offset: 5px; }
  aside {
    background: var(--surface-card);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    box-shadow: var(--glass-shadow);
    overflow: hidden;
  }
  .vista {
    aspect-ratio: 3.1;
    background: url('/assets/images/hero-sunset-glass-clean.avif') center 57% / cover;
  }
  :global([data-theme="original"]) aside { background: var(--tone-panel); box-shadow: none; }
  :global([data-theme="original"]) .vista { display: none; }
  .session { padding: clamp(1.2rem, 3vw, 2.2rem); }
  h2 { font-size: var(--text-2xl); margin: 0; }
  dl { margin: var(--sp-3) 0; border-bottom: 1px dashed var(--line-strong); }
  dl div { display: flex; justify-content: space-between; padding: 0.8rem 0; border-top: 1px solid var(--line); }
  dd { margin: 0; font-family: var(--font-mono); color: var(--text-hi); }
  aside p { margin: 0; line-height: 1.6; }
  @media (max-width: 780px) {
    .handoff { grid-template-columns: minmax(0, 1fr); max-width: 500px; }
    main { padding-block: var(--sp-5); }
    dl div { padding-right: 2.5rem; }
  }
</style>
