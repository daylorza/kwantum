<script>
  import { getContext } from "svelte";
  import Seo from "$lib/Seo.svelte";
  import MobileActionBar from "$lib/MobileActionBar.svelte";
  import NightDesk from "$lib/NightDesk.svelte";
  import PortfolioImage from "$lib/PortfolioImage.svelte";
  import IndustryClose from "$lib/IndustryClose.svelte";
  import { industrySchema } from "$lib/seo/schema.js";
  import { reveal } from "$lib/motion.js";

  const description = "Custom websites and AI Employees for Miami med spas, recovery clinics and wellness studios. Explore Unio Miami and try an after-hours front desk.";
  const faqs = [
    { question: "Can we keep our booking software?", answer: "Yes. We check what your current setup allows, including Boulevard or Mangomint. If direct scheduling isn't available, the AI Employee can share your booking link or pass a request to the desk." },
    { question: "What happens when someone asks for medical advice?", answer: "The AI Employee doesn't recommend treatments, assess symptoms or decide who qualifies. It directs clinical questions to your staff using the instructions you approve." },
    { question: "What client data do you need for the audit?", answer: "We can walk through a typical inquiry without personal records. We'll ask what client data is involved and how your current tools handle it before we scope any integration." },
    { question: "Can it help with missed appointments?", answer: "It can send reminders, offer a way to reschedule and follow up with clients who have opted in. Your team decides when to reach out and when to stop." }
  ];

  const examples = [
    { label: "New consult", message: "Could I come in after work on Thursday?", reply: "Our last consultation starts at 5:30. Would you like the booking link?", result: "Share availability and the booking link. Leave the slot open until the client confirms." },
    { label: "Reschedule", message: "I can't make tomorrow morning. Can I move it?", reply: "Yes. You can choose a new time through your appointment link. Would you like me to resend it?", result: "Keep the original appointment until the change is confirmed. Update the reminder, too." },
    { label: "Ask a clinician", message: "Is this treatment right for my skin?", reply: "That's a question for our clinician. Would you like the team to call you when the desk opens?", result: "Flag a callback for staff. No treatment recommendation and no medical history requested in chat." }
  ];
  const studio = getContext('studio');
  let current = $derived(examples[studio.example]);
</script>

<Seo title="Miami Wellness Websites & Med Spa AI Employees | Kwantum Tech"
  {description} image="/assets/og/og-med-spa.png" imageAlt="A waterfront clinic reception desk at dusk"
  schema={industrySchema("/med-spa", "Med Spas & Wellness", description, faqs)} />

<svelte:head>
  <link rel="preload" as="image" href="/assets/images/med-spa-mobile.avif" media="(max-width: 580px)" type="image/avif" fetchpriority="high" />
  <link rel="preload" as="image" href="/assets/images/med-spa.avif" media="(width > 580px)" type="image/avif" fetchpriority="high" />
</svelte:head>

<main>
  <section class="spa">
    <picture>
      <source media="(max-width: 580px)" srcset="/assets/images/med-spa-mobile.avif" type="image/avif" />
      <source media="(max-width: 580px)" srcset="/assets/images/med-spa-mobile.webp" type="image/webp" />
      <source media="(max-width: 580px)" srcset="/assets/images/med-spa-mobile.jpg" type="image/jpeg" />
      <source srcset="/assets/images/med-spa.avif" type="image/avif" />
      <source srcset="/assets/images/med-spa.webp" type="image/webp" />
      <img src="/assets/images/med-spa.jpg" width="1920" height="1200" fetchpriority="high"
        alt="Glass pendants above a curved stone reception desk overlooking the bay at dusk" />
    </picture>
    <div class="intro">
      <p class="eyebrow">Med spas &amp; wellness &middot; South Florida</p>
      <h1>Your front desk,<br />after hours.</h1>
      <p class="lead">An AI Employee for Miami med spas, IV and recovery clinics and wellness studios.
        Answer inquiries, book consultations and help clients rebook while your team is away.</p>
      <a href="/audit#book">Book My AI Audit</a>
      <p class="note">5+ hours found or you don't pay.</p>
    </div>
    <NightDesk />
    <a class="after" href="#after-hours">Try the front desk &darr;</a>
  </section>

  <section class="desk" id="after-hours">
    <div class="desk-inner">
      <header use:reveal>
        <p class="eyebrow">In short</p>
        <h2>The next morning starts the night before.</h2>
        <p>When the desk opens, staff are often returning late messages, chasing confirmations
          and answering the same questions between check-ins.</p>
        <p>An AI Employee works alongside your booking system. It can share your hours,
          send reminders and follow up on a missed visit. Staff take over when a request needs judgment.</p>
      </header>
      <div class="example" use:reveal={{ delay: 100 }}>
        <p class="stamp">After hours &middot; Illustrative</p>
        <div class="choices" role="group" aria-label="Choose a front desk example">
          {#each examples as example, index}
            <button aria-pressed={current === example} onclick={() => studio.example = index}>{example.label}</button>
          {/each}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {#key current}
            <div class="exchange">
              <div><small>Client &middot; 8:42 PM</small><p>{current.message}</p></div>
              <div class="reply"><small>AI Employee</small><p>{current.reply}</p></div>
              <div class="outcome"><small>Desk notes</small><p>{current.result}</p></div>
            </div>
          {/key}
        </div>
      </div>
    </div>
  </section>
  <section id="unio" aria-labelledby="unio-title">
    <div class="desk-inner">
      <header>
        <p class="eyebrow">Selected work &middot; Wellness website</p>
        <h2 id="unio-title">Unio Miami</h2>
        <p>How do you give someone a feel for a day at Sacred Space Miami before they walk in?</p>
        <p>We built the full website for Unio's <em>The Science of Reset</em>. A waterfront film sets the pace. Visitors can explore the Wynwood venue, get to know each speaker and choose whether to reserve a place.</p>
        <a href="https://uniomiami.com/preview" target="_blank" rel="noopener noreferrer">View the Unio website &nearr;</a>
        <a href="/contact">Discuss your website &rarr;</a>
      </header>
      <PortfolioImage src="/assets/images/unio.webp" alt="Unio Miami website with the event date and a waterfront meditation film" width="1440" height="900" />
    </div>
  </section>
  <IndustryClose {faqs} heading="Care stays with your clinicians."
    note="We'll ask what client data is involved and how your current tools handle it. Together we'll draw the line between a routine scheduling question and a conversation for your staff."
    rows={[
      ["Consults", "Requests still open the next morning"],
      ["Reminders", "Time spent confirming appointments"],
      ["Rebooking", "Visits that need a follow-up"],
      ["Desk calls", "Repeat questions about hours and policies"]
    ]} />
</main>
<MobileActionBar href="/audit#book" label="Book My AI Audit" />

<style>
  .spa {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: center;
    min-height: clamp(670px, 92svh, 980px);
    color: #fffbf6;
    background: #211417;
    overflow: hidden;
  }
  picture, .spa::after { position: absolute; inset: 0; z-index: -1; }
  img { width: 100%; height: 100%; object-fit: cover; object-position: 55% 48%; }
  .spa::after {
    content: "";
    background: linear-gradient(90deg, rgb(26 14 14 / .74), rgb(31 17 15 / .68) var(--shade-end, 40%), transparent 63%),
                linear-gradient(0deg, rgb(24 13 12 / .86), rgb(24 13 12 / .63) 12%, transparent 24%, transparent 80%, rgb(24 13 12 / .36));
  }
  @media (min-width: 1600px) {
    .spa { --shade-end: 52%; }
  }
  :global([data-theme="dark"]) picture { filter: saturate(.78) brightness(.76); }
  :global([data-theme="original"]) picture { filter: grayscale(1) brightness(.65); }
  .intro { width: 100%; max-width: 1440px; margin: auto; padding: 8rem var(--gutter); }
  .intro .eyebrow { color: #ffdabd; letter-spacing: .19em; }
  h1 { font-size: clamp(3.4rem, 5.3vw, 6rem); font-weight: 300; color: inherit; margin: 1.5rem 0; line-height: 1.02; }
  .lead { max-width: min(40ch, 37vw); font-size: clamp(1rem, 1.25vw, 1.22rem); margin: 0 0 2rem; }
  .spa a { color: inherit; text-decoration: none; min-height: 48px; }
  .intro a {
    display: inline-flex; align-items: center; padding: 1rem 2.25rem; border: 1px solid rgb(255 255 255 / .48);
    background: linear-gradient(118deg, rgb(255 255 255 / .19), rgb(255 208 198 / .06));
    box-shadow: inset 1px 1px 3px rgb(255 255 255 / .24);
    font-family: var(--font-display); font-weight: 500;
  }
  .intro a:hover { background: rgb(255 255 255 / .24); }
  .note { font-size: .9rem; margin: .85rem 0 0; }
  .after {
    position: absolute; right: var(--gutter); bottom: 4rem; display: flex; gap: 1rem; align-items: center;
    font: 400 .98rem var(--font-display); border-bottom: 1px solid rgb(255 255 255 / .45);
  }
  small, .stamp { font: .78rem/1.5 var(--font-mono); text-transform: uppercase; letter-spacing: .12em; }
  .after:hover { border-color: currentColor; }
  @media (max-height: 780px) {
    .after { right: max(var(--gutter), 11rem); }
  }
  #unio { background: var(--tone-panel); }
  #unio :global(img) { display: block; width: 100%; height: auto; box-shadow: var(--glass-shadow); }
  #unio a { display: inline-flex; align-items: center; margin-right: 1.2rem; color: var(--text-hi); font: 500 1rem var(--font-display); text-underline-offset: .35em; }
  #unio a:hover { color: var(--green); }
  .desk { scroll-margin-top: 4rem; background: var(--tone-void); }
  :global([data-theme="light"]) .desk { background: var(--light-ground-a); }
  .desk-inner {
    max-width: 1360px; padding: var(--sp-section) var(--gutter); margin: auto; display: grid;
    grid-template-columns: 1fr 1.15fr; align-items: center; gap: clamp(2rem, 7vw, 7rem);
  }
  h2 { font-weight: 500; font-size: var(--text-3xl); margin: 1rem 0 1.5rem; text-wrap: balance; }
  header p:not(.eyebrow) { font-size: var(--text-lg); }
  .example {
    background: var(--surface-glass); border-radius: var(--card-radius); border: 1px solid var(--line-strong);
    box-shadow: var(--glass-shadow); padding: clamp(1.2rem, 3vw, 2.5rem);
  }
  .stamp { color: var(--text-dim); margin: 0 0 1rem; }
  .choices { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 2rem; }
  button { font: 500 .95rem var(--font-display); cursor: pointer; padding: .7rem .9rem; min-height: 48px; color: var(--text); border: 1px solid var(--line-strong); background: transparent; }
  button:hover { border-color: var(--green); }
  button[aria-pressed="true"] { color: var(--btn-solid-color); background: var(--btn-solid-bg); }
  .exchange { display: grid; gap: 1.25rem; }
  .exchange p { margin: .25rem 0 0; }
  small { color: var(--text-dim); }
  .reply { padding: 1rem 1.25rem; background: var(--chip-bg); margin-left: 10%; border-left: 2px solid var(--chip-accent); }
  .reply small { color: var(--chip-accent); }
  .outcome { border-top: 1px solid var(--line-strong); padding-top: 1rem; font-size: .94rem; }
  @media (prefers-reduced-motion: no-preference) {
    .exchange { animation: appear .4s var(--ease-out); }
    @keyframes appear { from { opacity: .35; transform: translateY(8px); } }
  }
  @media (max-width: 900px) {
    .desk-inner { grid-template-columns: 1fr; }
    .spa { min-height: max(780px, 96svh); align-items: end; }
    picture { inset: 0 0 44%; }
    picture img { object-position: 62% 54%; }
    .spa::after { background: linear-gradient(180deg, rgb(20 11 13 / .5), transparent 18%, transparent 38%, #211417 55%); }
    .intro { padding: 23rem var(--gutter) 3rem; margin: 0 auto; }
    .intro .eyebrow { font-size: .72rem; text-shadow: 0 1px 5px black; }
    h1 { margin: .75rem 0 1rem; font-size: clamp(2.15rem, 10.6vw, 4rem); }
    .lead { max-width: 44ch; margin-bottom: 1.5rem; }
    .after { display: none; }
  }
  @media (max-width: 360px) {
    picture { bottom: 48%; }
    .spa::after { background: linear-gradient(180deg, rgb(20 11 13 / .5), transparent 18%, transparent 34%, #211417 51%); }
    .intro .eyebrow { letter-spacing: .1em; }
  }
</style>
