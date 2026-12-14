<script>
  import { onMount } from "svelte";
  import { env as publicEnv } from "$env/dynamic/public";
  import Turnstile from "$lib/Turnstile.svelte";
  import NeuralField from "$lib/NeuralField.svelte";
  import AgentEmblem from "$lib/AgentEmblem.svelte";
  import AgentDemo from "$lib/AgentDemo.svelte";
  import Seo from "$lib/Seo.svelte";
  import {
    aiEmployeesServiceSchema,
    breadcrumbSchema,
    faqSchema,
    organizationSchema,
  } from "$lib/seo/schema.js";

  const aiEmployeeOfferings = [
    {
      name: "Lead Response Employee",
      description:
        "Qualifies and follows up with every inbound lead, books consultations, and keeps opportunities warm 24/7.",
    },
    {
      name: "Client Support Employee",
      description:
        "Trained on your knowledge with an on-brand personality to answer questions and engage clients around the clock.",
    },
  ];

  const calendly = "https://calendly.com/kwantumconsulting/30min";

  let inquirySuccess = false;
  let inquiryError = "";
  let inquirySending = false;
  let inquiryStartedAt = 0;
  const turnstileSiteKey = publicEnv.PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAEDANq2D1RelwMWJ";
  let turnstileToken = "";
  let turnstileEl;

  onMount(() => {
    inquiryStartedAt = Date.now();
  });

  async function handleInquirySubmit(event) {
    const form = event.target;
    const data = new FormData(form);
    data.set("contactStartedAt", String(inquiryStartedAt));
    inquirySuccess = false;
    inquiryError = "";

    if (turnstileSiteKey && !turnstileToken) {
      inquiryError = "Please complete the verification below and try again.";
      return;
    }
    if (turnstileToken) data.set("cf-turnstile-response", turnstileToken);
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
      setTimeout(() => { inquirySuccess = false; }, 6000);
    } catch (error) {
      inquiryError = error.message || "Message failed to send.";
    } finally {
      inquirySending = false;
      turnstileToken = "";
      turnstileEl?.reset();
    }
  }

  const faqs = [
    {
      q: "How much does a custom AI Employee cost?",
      a: "It depends on the role, the tools it needs to work with and the volume of inquiries. We scope those together on a call before we quote a build."
    },
    {
      q: "Is this complicated to set up?",
      a: "Not for you. We handle the build, the training, and the deployment end to end. You tell us how your business works in plain language — we do the technical heavy lifting and hand you something that simply works. No engineering team required on your side."
    },
    {
      q: "Will this replace my team?",
      a: "No. An AI Employee can check a calendar or send a reminder. Your team handles negotiations, treatment questions and anything else that needs judgment."
    },
    {
      q: "What industries is this best for?",
      a: "We focus on Miami real estate teams and South Florida med spas, IV and recovery clinics and wellness studios. The best starting point is a repeatable task with a clear handoff to a person."
    },
    {
      q: "How long until it's live?",
      a: "We agree on timing after checking your tools and approvals. Before launch, we test sample conversations with you, including the questions the AI Employee must pass to a person."
    },
    {
      q: "What makes this different from a generic script or automation tool?",
      a: "Generic tools read from a rigid script. Your AI Employees are designed around your business — your offers, your voice, your process — and they take real action: booking meetings, following up, answering accurately, and handing off to a human when it matters. It's built for you, not bolted on."
    }
  ];
</script>

<Seo
  title="AI Employees for Miami & South Florida | Kwantum Tech"
  description="See how AI Employees handle lead response, booking and client support for Miami real estate teams and South Florida med spas and wellness studios."
  image="/assets/og/og-ai-employees.png"
  imageAlt="Kwantum Tech AI Employees — Lead Response, Client Support, and 24/7 Automation"
  keywords={[
    "AI Employees",
    "AI Employees for med spas",
    "AI lead response",
    "real estate AI assistant",
    "24/7 customer support automation",
    "AI for real estate teams",
    "lead qualification automation",
    "AI client support",
    "conversational AI for business",
  ]}
  schema={[
    organizationSchema,
    aiEmployeesServiceSchema(aiEmployeeOfferings),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "AI Employees", path: "/ai-agents" },
    ]),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
  ]}
/>

<main class="agents">
  <!-- ── 1. HERO ── -->
  <section class="ahero">
    <div class="ahero__glow" aria-hidden="true"></div>
    <div class="ahero__backdrop" aria-hidden="true">
      <NeuralField />
    </div>
    <div class="ahero__inner">
      <div class="ahero__copy">
        <p class="eyebrow">Kwantum Tech · AI Employees</p>
        <h1>AI Employees for the <em class="key">hours in between.</em></h1>
        <p class="lead">
          An AI Employee is software with a specific job. It can answer a buyer while
          you're at a showing or book a consult after your front desk closes.
          You decide what it can do and when it calls you in.
        </p>
      </div>
      <div class="ahero__demo">
        <AgentDemo />
      </div>
      <div class="ahero__actions">
        <div class="ahero__cta">
          <a class="btn btn--solid" href="/audit#book">Book My AI Audit</a>
          <a class="btn btn--ghost" href="#how-it-works">See How It Works</a>
        </div>
        <p class="ahero__note">No tech knowledge required · Built and managed for you</p>
      </div>
    </div>
  </section>

  <!-- ── 1b. "WHILE YOU SLEPT" TIMELINE STRIP (§5b item 1) ── -->
  <section class="timeline section" aria-label="What your employee handled overnight">
    <p class="timeline__head">While you slept &middot; Illustrative</p>
    <ol class="timeline__track">
      <li class="timeline__step">
        <span class="timeline__time">11:47 PM</span>
        <span class="timeline__label">new lead, Zillow</span>
      </li>
      <li class="timeline__step">
        <span class="timeline__time">11:49 PM</span>
        <span class="timeline__label">answered</span>
      </li>
      <li class="timeline__step">
        <span class="timeline__time">11:52 PM</span>
        <span class="timeline__label">pre-approval confirmed</span>
      </li>
      <li class="timeline__step">
        <span class="timeline__time">7:02 AM</span>
        <span class="timeline__label">your morning brief</span>
      </li>
    </ol>

    <p class="timeline__stat">
      The morning brief tells you <strong>who to call first</strong> and why.
    </p>
  </section>

  <!-- ── 2. PROBLEM / AGITATION ── -->
  <section class="problem band band--paper">
    <div class="band__inner">
    <header class="band__head">
      <p class="eyebrow">The Reality of Running Lean</p>
      <h2>Growth shouldn't depend on you being everywhere at once.</h2>
    </header>
    <div class="problem__grid">
      <article class="pain">
        <span class="pain__num">01</span>
        <h3>You can't be everywhere at once</h3>
        <p>
          Leads come in at midnight, on weekends, and right in the middle of your
          busiest hour. Every message that sits unanswered is a customer quietly
          moving on to a competitor who replied first.
        </p>
      </article>
      <article class="pain">
        <span class="pain__num">02</span>
        <h3>Scaling used to mean hiring</h3>
        <p>
          More volume meant more salaries, more onboarding, more overhead. For a
          lean team, the math doesn't always work — and good people are hard to
          find and harder to keep.
        </p>
      </article>
      <article class="pain">
        <span class="pain__num">03</span>
        <h3>Your best people are buried in low-leverage work</h3>
        <p>
          Follow-ups, reminders, data entry, the same questions answered a hundred
          times. Talented people stuck doing tasks a machine should handle — while
          the high-value work waits.
        </p>
      </article>
    </div>
    </div>
  </section>

  <!-- ── 3. SOLUTION INTRODUCTION ── -->
  <section id="agents" class="showcase band band--panel">
    <div class="band__inner">
    <div class="solution__inner">
      <p class="eyebrow">A Better Way to Scale</p>
      <h2>Meet your new AI Employees.</h2>
      <p class="solution__lead">
        Kwantum Tech builds custom <strong>AI Employees</strong> — not generic
        scripts or off-the-shelf software, but AI Employees trained on your business,
        your voice, and your goals. They work every hour of every day, never call
        in sick, and get sharper the longer they're with you.
      </p>
      <p class="solution__lead">
        One build. A lifetime of work. It's the leverage growing businesses have
        been waiting for — and the businesses adopting it now are the ones pulling
        ahead.
      </p>
    </div>

    <!-- Client acquisition -->
    <article class="agent agent--acquisition">
      <div class="agent__visual">
        <AgentEmblem variant="acquisition" />
        <span class="agent__badge">AI Employee</span>
      </div>
      <div class="agent__body">
        <h3 class="agent__name">Lead Response Employee</h3>
        <p class="agent__tagline">
          An AI Employee for lead response, qualification, follow-up, and
          consultation booking.
        </p>
        <ul class="agent__benefits">
          <li>
            <strong>Never sleeps.</strong> Follows up with every lead, books
            meetings, and keeps conversations moving — at 2pm or 2am.
          </li>
          <li>
            <strong>Handles the repetitive ops.</strong> Outreach, reminders,
            scheduling, data entry, and handoffs, done automatically and on time.
          </li>
          <li>
            <strong>Scales without hiring.</strong> Take on more clients and more
            volume without adding headcount or overhead.
          </li>
        </ul>
        <div class="agent__tags">
          <span>Real Estate</span>
          <span>Brokerages</span>
          <span>Sales Teams</span>
        </div>
        <a class="btn btn--accent" href="#book">
          Build my AI Employee
        </a>
      </div>
    </article>

    <!-- Client operations -->
    <article class="agent agent--operations">
      <div class="agent__visual">
        <AgentEmblem variant="operations" />
        <span class="agent__badge">AI Employee</span>
      </div>
      <div class="agent__body">
        <h3 class="agent__name">Client Support Employee</h3>
        <p class="agent__tagline">
          A custom AI Employee for your front desk, ready to answer questions, route requests,
          and keep every client conversation moving.
        </p>
        <ul class="agent__benefits">
          <li>
            <strong>Trained on your knowledge.</strong> Answers questions about
            your services and policies using answers your team approves.
          </li>
          <li>
            <strong>On-brand personality.</strong> Speaks in your voice, looks
            like your brand, and feels like a natural part of your business.
          </li>
          <li>
            <strong>24/7 customer engagement.</strong> Greets, guides, and
            converts visitors on your site or app — day, night, and weekends.
          </li>
        </ul>
        <div class="agent__tags">
          <span>Wellness</span>
          <span>Client Care</span>
          <span>Operations</span>
        </div>
        <a class="btn btn--accent" href="#book">
          Build my AI Employee
        </a>
      </div>
    </article>
    </div>
  </section>

  <!-- ── 5. INDUSTRIES WE POWER ── -->
  <section class="industries band band--paper">
    <div class="band__inner">
    <header class="band__head">
      <p class="eyebrow">Built for Your World</p>
      <h2>Two different calendars.</h2>
      <p class="section__sub">
        See how the same role changes between a brokerage and a front desk.
      </p>
    </header>
    <div class="industries__grid">
      <article class="industry">
        <h3><a href="/real-estate">Miami real estate &rarr;</a></h3>
        <p>Connect a portal inquiry to a showing request. See what lands in the broker's inbox the next morning.</p>
      </article>
      <article class="industry">
        <h3><a href="/med-spa">South Florida wellness &rarr;</a></h3>
        <p>Give clients a way to book or reschedule a consult after hours while keeping clinical questions with your staff.</p>
      </article>
    </div>
    </div>
  </section>

  <!-- ── 6. HOW IT WORKS ── -->
  <section id="how-it-works" class="how band">
    <div class="band__inner">
    <header class="band__head">
      <p class="eyebrow">Simple From Day One</p>
      <h2>How it works.</h2>
      <p class="section__sub">Three steps from first call to a working AI Employee.</p>
    </header>
    <div class="how__grid">
      <article class="step">
        <span class="step__num">1</span>
        <h3>Consult</h3>
        <p>
          We start with a strategy call to learn your business — your
          workflows, your bottlenecks, and where an AI Employee delivers the
          biggest win.
        </p>
      </article>
      <article class="step">
        <span class="step__num">2</span>
        <h3>Build</h3>
        <p>
          We design, train, and customize your AI Employee on your data, your voice,
          and your brand. You review, we refine — until it feels like one of your
          own.
        </p>
      </article>
      <article class="step">
        <span class="step__num">3</span>
        <h3>Deploy &amp; Grow</h3>
        <p>
          We launch your AI Employee and keep it sharp. It starts working on day
          one, learns as it goes, and only gets better from there.
        </p>
      </article>
    </div>
    </div>
  </section>

  <!-- ── 7. SCENARIOS (illustrative — no invented clients) ── -->
  <section class="proof band band--paper">
    <div class="band__inner">
    <header class="band__head">
      <p class="eyebrow">What It Looks Like</p>
      <h2>A week with an AI Employee.</h2>
      <p class="band__sub">
        Illustrative scenarios — the shape of the role in production, not client
        quotes. Your numbers come from your own report.
      </p>
    </header>
    <div class="proof__grid">
      <article class="quote">
        <span class="quote__agent quote__agent--acquisition">Lead Response Employee</span>
        <p>
          The weekend leads stop dying in the inbox. Every inquiry gets an
          instant, intelligent response — Saturday night included — and
          consultations land on the calendar without anyone touching a phone.
        </p>
        <span class="quote__tag">Illustrative scenario</span>
      </article>
      <article class="quote">
        <span class="quote__agent quote__agent--acquisition">Lead Response Employee</span>
        <p>
          A client needs to move a consult. The AI Employee offers available
          times and updates the booking. A question about treatment goes straight to the clinic.
        </p>
        <span class="quote__tag">Illustrative scenario</span>
      </article>
      <article class="quote">
        <span class="quote__agent quote__agent--operations">Client Support Employee</span>
        <p>
          The 2am property questions get answered at 2am — availability, next
          steps, documents, handoffs. Conversations that used to be lost
          overnight are waiting, warm, in the morning brief.
        </p>
        <span class="quote__tag">Illustrative scenario</span>
      </article>
    </div>
    </div>
  </section>

  <!-- ── 8. FAQ ── -->
  <section class="faq band">
    <div class="band__inner">
    <header class="band__head">
      <p class="eyebrow">Questions, Answered</p>
      <h2>Frequently asked.</h2>
    </header>
    <div class="faq__list">
      {#each faqs as faq}
        <details class="faq__item">
          <summary>
            <span>{faq.q}</span>
            <span class="faq__plus" aria-hidden="true"></span>
          </summary>
          <p>{faq.a}</p>
        </details>
      {/each}
    </div>
    </div>
  </section>

  <!-- ── 8b. BOUNDARIES: "WHAT IT NEVER DOES" (§5b item 3) ── -->
  <section class="boundaries band band--paper" aria-label="What your AI Employee never does">
    <div class="band__inner">
    <h2 class="boundaries__head">What it never does</h2>
    <ul class="boundaries__list">
      <li>It never sends anything as you without your OK.</li>
      <li>It never touches a negotiation — those come to you.</li>
      <li>Every action is logged, so you can read the receipts any time.</li>
    </ul>
    </div>
  </section>

  <!-- ── 9. FINAL CTA ── -->
  <section id="book" class="final">
    <div class="final__glow" aria-hidden="true"></div>
    <div class="final__inner">
      <p class="eyebrow">Talk to an engineer</p>
      <h2>What would you hand off first?</h2>
      <p class="final__lead">
        Walk us through the last inquiry your team handled. We'll map out what an
        AI Employee could take on and where your team should step in.
      </p>
      <a class="btn btn--solid" href={calendly} target="_blank" rel="noopener">Book a Call</a>

      <div class="final__divider"><span>or send us the details</span></div>

      <form class="lead-form" on:submit|preventDefault={handleInquirySubmit}>
        <div class="lead-form__trap" aria-hidden="true">
          <label for="lead-website">Website</label>
          <input id="lead-website" type="text" name="website" tabindex="-1" autocomplete="off" />
        </div>
        <input type="hidden" name="service" value="ai-customization" />
        <div class="lead-form__row">
          <div class="lead-form__field">
            <label for="lead-name">Name</label>
            <input id="lead-name" type="text" name="name" placeholder="Your name" required />
          </div>
          <div class="lead-form__field">
            <label for="lead-company">Business</label>
            <input id="lead-company" type="text" name="company" placeholder="Business name" />
          </div>
        </div>
        <div class="lead-form__field">
          <label for="lead-email">Email</label>
          <input id="lead-email" type="email" name="email" placeholder="you@business.com" required />
        </div>
        <div class="lead-form__field">
          <label for="lead-message">What would you love to automate?</label>
          <textarea id="lead-message" name="message" rows="3" placeholder="Tell us where your team loses the most time..." required></textarea>
        </div>
        <Turnstile bind:this={turnstileEl} siteKey={turnstileSiteKey} onToken={(token) => (turnstileToken = token)} />
        <button type="submit" class="btn btn--solid lead-form__submit" disabled={inquirySending}>
          {inquirySending ? "Sending..." : "Request My Strategy Call"}
        </button>
        {#if inquirySuccess}
          <p class="lead-form__success">Got it — we'll be in touch within 24 hours.</p>
        {/if}
        {#if inquiryError}
          <p class="lead-form__error">{inquiryError}</p>
        {/if}
      </form>
    </div>
  </section>
</main>

<style>
  .agents {
    /* two-employee accent pair */
    --acquisition: var(--green);
    --operations: var(--accent-cyan);
    padding-bottom: 0;
    overflow: hidden;
  }

  :global([data-theme="original"]) .agents {
    --operations: var(--mint);
  }

  h1 {
    font-size: clamp(2.6rem, 4vw + 1rem, 4.4rem);
    font-weight: 600;
    margin: 0 0 1.4rem;
  }

  /* the page's one highlighted phrase — and its one glow */
  .key {
    font-style: normal;
    color: var(--green);
    text-shadow: var(--glow);
  }

  h3 {
    font-size: var(--text-xl);
    font-weight: 600;
    margin: 0 0 0.6rem;
  }

  .btn--accent {
    background: transparent;
    color: var(--accent-color, var(--green));
    border-color: var(--accent-color, var(--green));
    font-size: 0.88rem;
  }

  .btn--accent:hover {
    background: var(--accent-color, var(--green));
    color: var(--black);
  }

  /* ── 1. Hero — tone: void ── */
  .ahero {
    position: relative;
    padding: var(--sp-section) var(--gutter) var(--sp-6);
    border-bottom: 1px solid var(--line);
    overflow: hidden;
  }

  .ahero__glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 50% 0%, var(--green-tint), transparent 55%);
    z-index: 0;
  }

  .ahero__backdrop {
    position: absolute;
    inset: 0;
    opacity: 0.5;
    z-index: 0;
  }

  .ahero__inner {
    position: relative;
    z-index: 1;
    max-width: 1180px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    grid-template-areas:
      "copy demo"
      "actions demo";
    align-items: center;
    column-gap: clamp(2rem, 5vw, 4.5rem);
    row-gap: 0;
    text-align: left;
  }

  .ahero__copy { grid-area: copy; }
  .ahero__copy .eyebrow { margin-bottom: var(--sp-2); }
  .ahero__actions { grid-area: actions; align-self: start; }
  .ahero__demo { grid-area: demo; justify-self: center; margin-top: -20px; }

  .lead {
    font-size: var(--text-lg);
    line-height: 1.6;
    color: var(--text);
    max-width: 56ch;
    margin: 0 0 2.4rem;
  }

  .ahero__cta {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: flex-start;
  }

  .ahero__note {
    margin: 1.6rem 0 0;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  /* ── 1b. "While you slept" strip — hero chrome ── */
  .timeline {
    text-align: center;
    padding: 3.5rem var(--gutter);
    border-bottom: 1px solid var(--line);
  }

  .timeline__head {
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.22em;
    font-size: var(--text-xs);
    color: var(--green);
    margin: 0 0 2rem;
  }

  .timeline__track {
    list-style: none;
    margin: 0 auto;
    padding: 0;
    max-width: 960px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    position: relative;
  }

  .timeline__track::before {
    content: "";
    position: absolute;
    top: 7px;
    left: 12.5%;
    right: 12.5%;
    height: 1px;
    background: linear-gradient(90deg, var(--green-tint), var(--green-soft), var(--green-tint));
  }

  .timeline__step {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    padding-top: 1.4rem;
  }

  .timeline__step::before {
    content: "";
    position: absolute;
    top: 0;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--green);
  }

  .timeline__time {
    font-family: var(--font-mono);
    font-size: var(--text-sm);
    color: var(--text-hi);
  }

  .timeline__label {
    font-size: var(--text-sm);
    color: var(--text-dim);
    line-height: 1.3;
    max-width: 14ch;
  }

  .timeline__stat {
    margin: 2.6rem auto 0;
    max-width: 620px;
    font-size: 1.05rem;
    line-height: 1.6;
    color: var(--text);
  }

  .timeline__stat strong {
    color: var(--text-hi);
  }

  /* ── 2. Problem — tone: paper ── */
  .problem__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--sp-3);
  }

  .pain {
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    padding: 2rem 1.8rem;
  }

  .pain__num {
    display: block;
    font-family: var(--font-mono);
    color: var(--ink-faint);
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
    font-size: var(--text-sm);
  }

  .pain p {
    color: var(--ink-dim);
    line-height: 1.7;
    margin: 0;
  }

  /* ── 3+4. Solution intro + showcase — tone: dark panel ── */
  .solution__inner {
    max-width: 760px;
    margin: 0 auto var(--sp-5);
    text-align: center;
  }

  .solution__inner h2 {
    font-size: var(--text-3xl);
    font-weight: 600;
    margin: var(--sp-2) 0 0;
  }

  .solution__lead {
    font-size: var(--text-lg);
    line-height: 1.7;
    color: var(--text);
    margin: 1.6rem 0 0;
  }

  .solution__lead strong {
    color: var(--text-hi);
  }

  .agent {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: var(--sp-4);
    align-items: center;
    padding: var(--sp-4);
    border-radius: var(--card-radius);
    border: 1px solid var(--line);
    background: var(--surface-glass);
    margin-bottom: var(--sp-4);
  }

  .agent--acquisition {
    --accent-color: var(--acquisition);
    --accent-soft: var(--green-tint);
  }

  .agent--operations {
    --accent-color: var(--operations);
    --accent-soft: var(--green-tint);
  }

  .agent__visual {
    display: grid;
    place-items: center;
    gap: 1.2rem;
    padding: 2rem;
    border-radius: 18px;
    background: radial-gradient(circle, var(--accent-soft), transparent 70%);
  }

  .agent__badge {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--accent-color);
  }

  .agent__name {
    font-size: clamp(1.8rem, 1.4vw + 1rem, 2.4rem);
    margin: 0 0 0.5rem;
  }

  .agent__tagline {
    font-size: var(--text-lg);
    color: var(--text);
    line-height: 1.55;
    margin: 0 0 1.5rem;
  }

  .agent__benefits {
    list-style: none;
    padding: 0;
    margin: 0 0 1.6rem;
    display: grid;
    gap: 0.9rem;
  }

  .agent__benefits li {
    position: relative;
    padding-left: 1.6rem;
    color: var(--text-dim);
    line-height: 1.6;
  }

  .agent__benefits li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.55em;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent-color);
  }

  .agent__benefits strong {
    color: var(--text-hi);
  }

  .agent__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-bottom: 1.8rem;
  }

  .agent__tags span {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.4rem 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--line-strong);
    color: var(--text-dim);
  }

  /* ── 5. Industries — tone: paper ── */
  .industries__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--sp-3);
  }

  .industry a { color: var(--ink); text-underline-offset: 5px; }
  .industry a::after { content: ""; position: absolute; inset: 0; }
  .industry {
    position: relative;
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    padding: 1.8rem;
    overflow: hidden;
    transition: transform var(--dur-micro) var(--ease-out),
                box-shadow var(--dur-micro) var(--ease-out);
  }

  /* row-hover rule drawn over the static hairline */
  .industry::after {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    height: 2px;
    width: 100%;
    background: var(--ink);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s var(--ease-out);
  }

  .industry:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 40px -28px rgb(11 19 13 / 0.5);
  }

  .industry:hover::after {
    transform: scaleX(1);
  }

  .industry p {
    color: var(--ink-dim);
    line-height: 1.65;
    margin: 0;
    font-size: var(--text-sm);
  }

  /* ── 6. How it works — tone: void ── */
  .how__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--sp-3);
  }

  .step {
    position: relative;
    background: var(--surface-card);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    padding: 2.4rem 1.8rem 2rem;
  }

  :global([data-theme="original"]) .step {
    background: rgb(0 0 0 / 0.5);
    border-radius: 20px;
  }

  .step__num {
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--green);
    color: var(--black);
    font-family: var(--font-mono);
    font-size: 1.2rem;
    margin-bottom: 1.2rem;
  }

  .step p {
    color: var(--text-dim);
    line-height: 1.7;
    margin: 0;
  }

  /* ── 7. Scenarios — tone: paper, explicitly illustrative ── */
  .proof__grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--sp-3);
  }

  .quote {
    margin: 0;
    background: var(--surface-card);
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    padding: 2rem 1.8rem;
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
  }

  .quote__agent {
    align-self: flex-start;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 0.35rem 0.8rem;
    border-radius: 999px;
  }

  /* employee chips: green metric language on black, per the brand kit */
  .quote__agent--acquisition,
  .quote__agent--operations {
    background: var(--black);
    color: var(--green);
  }

  .quote__agent--operations {
    color: var(--mint);
  }

  .quote p {
    margin: 0;
    color: var(--ink-dim);
    line-height: 1.7;
    font-size: 1.02rem;
  }

  .quote__tag {
    margin-top: auto;
    font-family: var(--font-mono);
    font-size: 0.62rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--ink-faint);
  }

  /* ── 8. FAQ — tone: void ── */
  .faq__list {
    max-width: 820px;
    margin: 0 auto;
    display: grid;
    gap: 1rem;
  }

  .faq__item {
    background: var(--surface-card);
    border: 1px solid var(--line);
    border-radius: var(--card-radius);
    padding: 0 1.5rem;
    transition: border-color var(--dur-micro) var(--ease-out);
  }

  :global([data-theme="original"]) .faq__item {
    background: rgb(0 0 0 / 0.5);
    border-radius: 14px;
  }

  .faq__item[open] {
    border-color: var(--line-green);
  }

  .faq__item summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.3rem 0;
    cursor: pointer;
    list-style: none;
    color: var(--text-hi);
    font-weight: 600;
    font-size: 1.05rem;
  }

  .faq__item summary::-webkit-details-marker {
    display: none;
  }

  .faq__plus {
    position: relative;
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }

  .faq__plus::before,
  .faq__plus::after {
    content: "";
    position: absolute;
    background: var(--green);
    border-radius: 2px;
    transition: transform var(--dur-micro) var(--ease-out),
                opacity var(--dur-micro) var(--ease-out);
  }

  .faq__plus::before {
    top: 8px;
    left: 0;
    width: 18px;
    height: 2px;
  }

  .faq__plus::after {
    top: 0;
    left: 8px;
    width: 2px;
    height: 18px;
  }

  .faq__item[open] .faq__plus::after {
    opacity: 0;
    transform: rotate(90deg);
  }

  .faq__item p {
    margin: 0;
    padding: 0 0 1.4rem;
    color: var(--text-dim);
    line-height: 1.75;
  }

  /* ── 8b. Boundaries — tone: paper ── */
  .boundaries {
    text-align: center;
  }

  .boundaries__head {
    font-size: var(--text-3xl);
    font-weight: 600;
    margin: 0 0 2rem;
  }

  .boundaries__list {
    list-style: none;
    margin: 0 auto;
    padding: 0;
    max-width: 900px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.4rem;
  }

  .boundaries__list li {
    padding: 1.6rem 1.4rem;
    border: 1px solid var(--line-ink);
    border-radius: var(--card-radius);
    background: var(--surface-card);
    font-size: 1rem;
    line-height: 1.5;
    color: var(--ink-dim);
  }

  /* ── 9. Final CTA — tone: void ── */
  .final {
    position: relative;
    padding: var(--sp-section) var(--gutter) var(--sp-6);
    text-align: center;
    border-top: 1px solid var(--line);
    overflow: hidden;
  }

  .final__glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at bottom, var(--green-tint), transparent 60%);
    z-index: 0;
  }

  .final__inner {
    position: relative;
    z-index: 1;
    max-width: 680px;
    margin: 0 auto;
  }

  .final__inner h2 {
    font-size: var(--text-3xl);
    font-weight: 600;
    margin: var(--sp-2) 0 0;
  }

  .final__lead {
    font-size: var(--text-lg);
    line-height: 1.65;
    color: var(--text);
    margin: 1.2rem auto 2.2rem;
    max-width: 560px;
  }

  .final__divider {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 3rem 0 2rem;
    color: var(--text-faint);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  .final__divider::before,
  .final__divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--line);
  }

  /* ── Lead form (dark ground) ── */
  .lead-form {
    display: grid;
    gap: 1rem;
    text-align: left;
    max-width: 560px;
    margin: 0 auto;
  }

  .lead-form__trap {
    position: absolute;
    left: -10000px;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  .lead-form__row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .lead-form__field {
    display: grid;
    gap: 0.45rem;
  }

  .lead-form__field label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--text-dim);
  }

  .lead-form__field input,
  .lead-form__field textarea {
    background: rgb(224 255 224 / 0.05);
    border: 1px solid var(--line-strong);
    border-radius: 10px;
    padding: 0.75rem 1rem;
    color: var(--text);
    font-family: var(--font-body);
    font-size: 0.95rem;
    width: 100%;
    transition: border-color var(--dur-micro) var(--ease-out),
                box-shadow var(--dur-micro) var(--ease-out),
                background-color 9999s;  /* defuses Chrome's opaque autofill paint */
  }

  .lead-form__field input::placeholder,
  .lead-form__field textarea::placeholder {
    color: var(--text-faint);
  }

  .lead-form__field input:focus-visible,
  .lead-form__field textarea:focus-visible {
    outline: none;
    border-color: var(--green);
    box-shadow: 0 2px 0 0 var(--green);
  }

  .lead-form__field textarea {
    resize: vertical;
    min-height: 90px;
  }

  .lead-form__submit {
    justify-self: start;
    margin-top: 0.4rem;
  }

  .lead-form__success {
    color: var(--green);
    font-weight: 600;
    margin: 0.2rem 0 0;
  }

  .lead-form__error {
    color: #ff7a7a;
    font-weight: 600;
    margin: 0.2rem 0 0;
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .timeline__track {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.6rem 1rem;
    }
    .timeline__track::before { display: none; }

    .boundaries__list {
      grid-template-columns: 1fr;
      max-width: 460px;
    }

    .ahero__inner {
      grid-template-columns: 1fr;
      grid-template-areas:
        "copy"
        "demo"
        "actions";
      row-gap: 2rem;
      justify-items: center;
      text-align: center;
    }

    .lead { margin-inline: auto; }

    .ahero__cta { justify-content: center; }

    .problem__grid,
    .industries__grid,
    .how__grid,
    .proof__grid {
      grid-template-columns: 1fr;
    }

    .agent {
      grid-template-columns: 1fr;
      gap: 1.8rem;
      padding: 2rem 1.6rem;
    }

    .agent__visual {
      padding: 1.5rem;
    }
  }

  @media (max-width: 640px) {
    .ahero {
      padding: var(--sp-5) var(--gutter) var(--sp-4);
    }

    h1 {
      font-size: 2.15rem;
    }

    .ahero__cta .btn {
      width: 100%;
    }

    .lead-form__row {
      grid-template-columns: 1fr;
    }
  }

  /* ── Light theme: luminous sunset glass across EVERY section & card ── */
  :global([data-theme="light"]) .ahero {
    background: var(--light-ground-a);
    border-bottom-color: rgb(224 148 114 / 0.28);
  }

  :global([data-theme="light"]) .ahero__glow {
    background: radial-gradient(ellipse 62% 54% at 72% 32%, rgb(255 184 106 / 0.28), rgb(224 72 148 / 0.1) 48%, transparent 72%);
  }

  :global([data-theme="light"]) .ahero__backdrop {
    opacity: 0.36;
  }

  :global([data-theme="light"]) .timeline {
    background: var(--light-ground-b);
    border-bottom-color: rgb(224 148 114 / 0.28);
  }

  :global([data-theme="light"]) .timeline__track::before {
    background: linear-gradient(90deg, rgb(232 155 60 / 0.45), rgb(196 40 116 / 0.65), rgb(11 158 150 / 0.55));
  }

  :global([data-theme="light"]) .timeline__step::before {
    background: linear-gradient(135deg, #c42874 0%, #0b9e96 100%);
    box-shadow: 0 0 12px rgb(196 40 116 / 0.36);
  }

  :global([data-theme="light"]) .btn--accent:hover {
    color: #fffaf6;
  }

  /* Frosted sunset glass panels with prismatic lit edges (zero dark/black boxes!) */
  :global([data-theme="light"]) .agent,
  :global([data-theme="light"]) .pain,
  :global([data-theme="light"]) .industry,
  :global([data-theme="light"]) .step,
  :global([data-theme="light"]) .quote,
  :global([data-theme="light"]) .faq__item,
  :global([data-theme="light"]) .boundaries__list li {
    position: relative;
    background: var(--glass-bg);
    backdrop-filter: blur(22px) saturate(1.45);
    -webkit-backdrop-filter: blur(22px) saturate(1.45);
    border: 0;
    border-radius: 3px;
    box-shadow: var(--glass-shadow);
    transition: box-shadow 0.35s var(--ease-out);
  }

  :global([data-theme="light"]) .agent::before,
  :global([data-theme="light"]) .pain::before,
  :global([data-theme="light"]) .industry::before,
  :global([data-theme="light"]) .step::before,
  :global([data-theme="light"]) .quote::before,
  :global([data-theme="light"]) .faq__item::before,
  :global([data-theme="light"]) .boundaries__list li::before {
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

  :global([data-theme="light"]) .agent:hover,
  :global([data-theme="light"]) .agent:focus-within,
  :global([data-theme="light"]) .pain:hover,
  :global([data-theme="light"]) .industry:hover,
  :global([data-theme="light"]) .step:hover,
  :global([data-theme="light"]) .quote:hover,
  :global([data-theme="light"]) .faq__item[open],
  :global([data-theme="light"]) .faq__item:hover {
    box-shadow: var(--glass-shadow-hover);
  }

  :global([data-theme="light"]) .agent:hover::before,
  :global([data-theme="light"]) .agent:focus-within::before,
  :global([data-theme="light"]) .pain:hover::before,
  :global([data-theme="light"]) .industry:hover::before,
  :global([data-theme="light"]) .step:hover::before,
  :global([data-theme="light"]) .quote:hover::before,
  :global([data-theme="light"]) .faq__item[open]::before,
  :global([data-theme="light"]) .faq__item:hover::before {
    background: var(--glass-edge-hover);
  }

  :global([data-theme="light"]) .agent__visual {
    background: radial-gradient(circle, rgb(255 186 116 / 0.24) 0%, rgb(224 72 148 / 0.1) 46%, transparent 72%);
    border-radius: 3px;
  }

  :global([data-theme="light"]) .agent--operations .agent__visual {
    background: radial-gradient(circle, rgb(34 206 196 / 0.22) 0%, rgb(255 186 116 / 0.1) 46%, transparent 72%);
  }

  :global([data-theme="light"]) .agent__tags span {
    border-radius: 2px;
    background: rgb(255 255 255 / 0.68);
    border-color: rgb(196 40 116 / 0.26);
    color: var(--ink);
  }

  :global([data-theme="light"]) .agent--operations .agent__tags span {
    border-color: rgb(11 158 150 / 0.3);
  }

  :global([data-theme="light"]) .pain__num {
    color: var(--accent-fuchsia);
  }

  :global([data-theme="light"]) .industry::after {
    background: linear-gradient(90deg, #e89b3c 0%, #c42874 52%, #0b9e96 100%);
  }

  :global([data-theme="light"]) .step__num {
    border-radius: 2px;
    background: linear-gradient(135deg, rgb(196 40 116 / 0.12) 0%, rgb(255 186 116 / 0.2) 100%);
    border: 1px solid rgb(196 40 116 / 0.38);
    color: #a61d60;
  }

  :global([data-theme="light"]) .quote__agent {
    border-radius: 2px;
  }

  :global([data-theme="light"]) .quote__agent--acquisition {
    background: linear-gradient(135deg, rgb(196 40 116 / 0.11) 0%, rgb(255 186 116 / 0.18) 100%);
    border: 1px solid rgb(196 40 116 / 0.34);
    color: #a31b5e;
  }

  :global([data-theme="light"]) .quote__agent--operations {
    background: linear-gradient(135deg, rgb(14 176 168 / 0.13) 0%, rgb(56 232 222 / 0.22) 100%);
    border: 1px solid rgb(11 158 150 / 0.38);
    color: #056f69;
  }

  :global([data-theme="light"]) .final {
    background: var(--light-ground-c);
    border-top-color: rgb(224 148 114 / 0.28);
  }

  :global([data-theme="light"]) .final__glow {
    background: radial-gradient(circle at bottom, rgb(30 206 196 / 0.18), rgb(224 72 148 / 0.1) 45%, transparent 70%);
  }

  :global([data-theme="light"]) .lead-form__field input,
  :global([data-theme="light"]) .lead-form__field textarea {
    background: rgb(255 255 255 / 0.86);
    border-color: rgb(186 116 94 / 0.3);
    border-radius: 2px;
    color: var(--ink);
  }

  :global([data-theme="light"]) .lead-form__field input:focus-visible,
  :global([data-theme="light"]) .lead-form__field textarea:focus-visible {
    border-color: var(--accent-fuchsia);
    box-shadow: 0 2px 0 0 var(--accent-cyan);
  }
</style>
