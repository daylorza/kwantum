<script>
  let { faqs, heading = "Questions we hear" } = $props();
</script>

<section aria-label={heading}>
  <div class="inner">
    <h2>{heading}</h2>
    <div>
      {#each faqs as { question, answer }}
        <details>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<style>
  section { background: var(--tone-void); }
  .inner {
    display: grid;
    grid-template-columns: 1fr 1.65fr;
    max-width: 1360px;
    margin: auto;
    padding: var(--sp-section) var(--gutter);
    gap: var(--sp-5);
  }
  h2 { font-weight: 500; font-size: var(--text-3xl); max-width: 14ch; text-wrap: balance; }
  details { border-bottom: 1px solid var(--line-strong); }
  details:first-child { border-top: 1px solid var(--line-strong); }
  summary {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 0;
    gap: 1rem;
    color: var(--text-hi);
    font: 500 var(--text-lg)/1.4 var(--font-display);
  }
  summary::-webkit-details-marker { display: none; }
  summary::after { content: "+"; color: var(--green); font: 1.6rem/1 var(--font-mono); }
  details[open] summary::after { content: "\2212"; }
  p { color: var(--text); max-width: 60ch; margin: 0 1.6rem 1.5rem 0; line-height: 1.75; }
  @media (max-width: 780px) {
    .inner { grid-template-columns: 1fr; gap: var(--sp-4); }
  }
</style>
