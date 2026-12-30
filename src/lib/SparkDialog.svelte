<script>
  import { getContext, onMount, tick } from 'svelte';
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import { appsTabs, links, scenarios, styles } from '$lib/studio.js';

  const studio = getContext('studio');
  const prompts = {
    '/real-estate': [['Show me a minimal room', 'Muéstrame la sala minimalista'], ['How does Cyber Stage work?', '¿Cómo funciona Cyber Stage?']],
    '/med-spa': [['Try a consult request', 'Probar una consulta'], ['Show me Unio', 'Ver Unio']],
    '/ai-agents': [['How do you handle leads?', '¿Cómo responden a los contactos?'], ['Can you work with my CRM?', '¿Pueden usar mi CRM?']],
    '/apps': [['Show the Invoices tab', 'Ver Facturas en la demo'], ['How does the 21-day build work?', '¿Cómo funciona la entrega en 21 días?']],
    '/audit': [['Explain the guarantee', 'Explica la garantía'], ['Book my audit', 'Reservar mi auditoría']],
    '/contact': [['Discuss a project', 'Hablar de un proyecto'], ['Book my audit', 'Reservar mi auditoría']]
  };
  const general = [['What products does Kwantum build?', '¿Qué productos crea Kwantum?'], ['What could I automate?', '¿Qué puedo automatizar?']];
  let { launcher, orb } = $props();
  let dialog, input, log;
  let draft = $state('');
  let turns = $state([]);
  let language = $state('en');
  let es = $derived(language === 'es');
  let path = $derived(page.url.pathname);
  let suggestions = $derived([...(prompts[path] ?? general),
    path === '/audit' ? general[0] : ['Explain the AI Audit', 'Explica la auditoría']]);
  let error = $state('');
  let mode = $derived(turns.at(-1)?.mode);

  onMount(() => {
    if (navigator.language.startsWith('es')) language = 'es';
  });
  afterNavigate(({ to }) => {
    dialog?.close();
    if (to?.url.hash === '#room' && document.activeElement === launcher) {
      document.getElementById('room')?.focus({ preventScroll: true });
    }
  });

  function destination(action) {
    if (Object.hasOwn(styles, action)) return ['/real-estate#room', 'View the room', 'Ver la sala'];
    if (scenarios.includes(action)) return ['/med-spa#after-hours', 'Try the front desk', 'Ver la recepción'];
    if (Object.hasOwn(appsTabs, action)) return ['/apps', `Open ${appsTabs[action].en}`, `Ver ${appsTabs[action].es}`];
    return links[action];
  }

  function apply(action) {
    if (Object.hasOwn(styles, action)) {
      studio.style = action;
      studio.comparing = false;
      studio.reply = null;
    }
    if (scenarios.includes(action)) studio.example = scenarios.indexOf(action);
    if (Object.hasOwn(appsTabs, action)) {
      const nextTab = appsTabs[action].tab;
      studio.appsTab = nextTab;
      studio.setAppsTab?.(nextTab);
    }
  }

  async function scrollChat() {
    await tick();
    if (dialog.open) log.scrollTop = log.scrollHeight;
  }

  export async function ask(message, inline = false) {
    if (message === undefined) {
      dialog.showModal();
      input.focus({ preventScroll: true });
      return scrollChat();
    }
    if (studio.busy || !message.trim()) return;
    const origin = path;
    error = '';
    studio.busy = true;
    if (!inline) draft = '';
    const history = turns.slice(-3).flatMap(turn => [turn.question, turn.text]);
    turns.push({ question: message });
    scrollChat();
    try {
      const response = await fetch('/api/spark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(35000),
        body: JSON.stringify({
          message,
          language,
          history,
          page: origin,
          style: origin === '/real-estate' ? studio.style : null,
          scenario: origin === '/med-spa' ? scenarios[studio.example] : null,
          appsTab: origin === '/apps' ? studio.appsTab : null
        })
      });
      if (!response.ok) {
        if (response.status === 429) error = es ? 'Espera un minuto antes de volver a intentar.' : 'Please wait a minute before asking again.';
        throw new Error();
      }
      const reply = await response.json();
      turns = [...turns.slice(-12, -1), { question: message, ...reply }];
      language = reply.language;
      if (origin === path && (inline || dialog.open)) {
        if (origin === '/real-estate' && Object.hasOwn(styles, reply.action)) apply(reply.action);
        if (origin === '/med-spa' && scenarios.includes(reply.action)) apply(reply.action);
        if (origin === '/apps' && Object.hasOwn(appsTabs, reply.action)) apply(reply.action);
        if (inline) studio.reply = reply;
      }
    } catch {
      turns.pop();
      error ||= es ? 'No se pudo conectar. Inténtalo de nuevo.' : 'Could not connect. Try again or contact our team.';
      if (inline) studio.reply = { text: error, mode: 'error' };
      if (!draft) draft = message;
    } finally {
      studio.busy = false;
      scrollChat();
    }
  }
</script>

<dialog bind:this={dialog} aria-labelledby="spark-title" lang={language}>
  <header>
    {@render orb()}
    <div>
      <strong id="spark-title">SPARK</strong>
      <small>{mode === 'guided' ? (es ? 'Modo guiado' : 'Guided mode') : (es ? 'Guía de Kwantum' : 'Kwantum studio guide')}</small>
    </div>
    <button class="language" disabled={studio.busy} onclick={() => language = es ? 'en' : 'es'}>{es ? 'English' : 'Español'}</button>
    <button class="close" aria-label={es ? 'Cerrar' : 'Close SPARK'} onclick={() => dialog.close()}>&times;</button>
  </header>
  <div class="log" role="log" aria-live="polite" bind:this={log}>
    <h2>{es ? '¿Qué te gustaría explorar?' : 'What would you like to explore?'}</h2>
    {#if !turns.length}
      <div class="prompts">
        {#each suggestions as pair}
          <button onclick={() => ask(pair[+es])}>{pair[+es]} <span>&rarr;</span></button>
        {/each}
      </div>
    {/if}
    {#each turns as turn}
      <p class="question">{turn.question}</p>
      {#if turn.text}
        {@const link = destination(turn.action)}
        <div class="answer" lang={turn.language}>
          <p>{turn.text}</p>
          {#if link}
            <!-- Kit's hash focus reset otherwise scrolls the room behind the sticky header. -->
            <a href={link[0]} data-sveltekit-keepfocus={link[0].endsWith('#room') ? '' : undefined}
              onclick={() => { apply(turn.action); dialog.close(); }}>
              {#if Object.hasOwn(styles, turn.action)}
                <picture>
                  <source type="image/avif" srcset="/assets/images/stage-{turn.action}-small.avif" />
                  <img src="/assets/images/stage-{turn.action}.webp" alt={styles[turn.action]} width="1600" height="1000" />
                </picture>
              {/if}
              {link[es ? 2 : 1]} &rarr;
            </a>
          {/if}
        </div>
      {:else}
        <div class="thinking" role="status" aria-label={es ? 'SPARK está escribiendo' : 'SPARK is thinking'}>
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="sr-only">{es ? 'Un momento…' : 'One moment…'}</span>
        </div>
      {/if}
    {/each}
    {#if error}<p role="alert">{error} <a href="/contact">{es ? 'Contacto' : 'Contact'}</a></p>{/if}
  </div>
  <form onsubmit={(event) => { event.preventDefault(); ask(draft.trim()); }}>
    <div class="input">
      <input bind:this={input} bind:value={draft} maxlength="500" autocomplete="off"
        aria-label={es ? 'Pregunta a SPARK' : 'Ask SPARK'} placeholder={es ? 'Pregunta a SPARK…' : 'Ask SPARK…'} />
      <button aria-label={es ? 'Enviar' : 'Send'} disabled={studio.busy || !draft.trim()}>&uarr;</button>
    </div>
    <div class="fine">
      <small>{es ? 'Sin datos privados.' : 'No private details.'} <a href="/privacy#spark">{es ? 'Privacidad' : 'Privacy'}</a></small>
      {#if turns.length}
        <button disabled={studio.busy} onclick={() => { turns = []; draft = ''; error = ''; studio.reply = null; input.focus(); }} type="button">{es ? 'Borrar' : 'Clear'}</button>
      {/if}
    </div>
  </form>
</dialog>

<style>
  button, input { font: inherit; color: inherit; border: 0; background: none; min-height: 44px; }
  button { cursor: pointer; }
  button:disabled { cursor: default; opacity: .58; }
  :global(body:has(dialog[open])) { overflow: hidden; }
  dialog {
    position: fixed; inset: auto 1.4rem 1.4rem auto; width: min(410px, 100vw - 2.8rem); height: min(635px, 100dvh - 3rem);
    max-height: none; max-width: none; margin: 0; padding: 0; border: 1px solid var(--line-strong); border-radius: 1.25rem;
    color: var(--text-hi); background: var(--tone-void); box-shadow: 0 20px 80px #160b1740;
    font: 400 1rem/1.52 var(--font-display);
  }
  dialog[open] { display: flex; flex-direction: column; }
  dialog::backdrop { background: rgb(10 10 22 / .25); }
  header, .input, .fine { display: flex; align-items: center; }
  header { padding: 1rem .6rem 1rem 1.25rem; gap: .65rem; border-bottom: 1px solid var(--line); background: var(--tone-panel); }
  header strong { font-size: .92rem; letter-spacing: .14em; }
  small { display: block; font-size: .77rem; color: var(--text-dim); }
  .language { font-size: .83rem; margin-left: auto; }
  .close { font-size: 1.65rem; min-width: 44px; }
  .log { padding: 1.4rem; overflow-y: auto; overscroll-behavior: contain; flex: 1; overflow-wrap: anywhere; }
  h2 { font-size: 1.9rem; font-weight: 400; margin: 1rem 0 1.6rem; max-width: 16ch; }
  .prompts { display: grid; gap: .65rem; }
  .prompts button { padding: .8rem; border: 1px solid var(--line-strong); border-radius: .6rem; display: flex; justify-content: space-between; text-align: left; }
  .prompts button:hover { background: var(--chip-bg); }
  .question { width: fit-content; margin: 1.4rem 0 1rem auto; padding: .7rem 1rem; max-width: 90%; border-radius: 1rem 1rem 0 1rem; background: var(--chip-bg); transform-origin: bottom right; }
  .answer { transform-origin: bottom left; }
  .answer p { margin: 0; }
  .thinking { width: fit-content; margin: .25rem 0 0; padding: .75rem 1rem; border-radius: 1rem 1rem 1rem 0; background: var(--tone-panel); border: 1px solid var(--line); transform-origin: bottom left; }
  .dots { display: inline-flex; align-items: center; gap: 5px; height: 1rem; }
  .dots i { display: block; width: 6px; height: 6px; border-radius: 50%; background: var(--text-dim); opacity: .55; }
  .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
  a { color: inherit; text-underline-offset: .24em; }
  .answer a { display: block; color: var(--green); min-height: 44px; padding-top: .6rem; }
  .answer img { display: block; width: 100%; height: auto; margin-bottom: .8rem; border-radius: .6rem; }
  form { padding: .9rem 1.2rem .45rem; border-top: 1px solid var(--line); }
  .input { border: 1px solid var(--line-strong); padding: .3rem .3rem .3rem .8rem; border-radius: .9rem; transition: border-color var(--dur-micro) var(--ease-out); }
  .input:focus-within { border-color: var(--text-hi); }
  input { min-width: 0; flex: 1; }
  input:focus, input:focus-visible { outline: none; }
  input::placeholder { color: var(--text-dim); }
  .input button { width: 44px; background: var(--btn-solid-bg); color: var(--btn-solid-color); border-radius: .68rem; font-size: 1.3rem; }
  .fine { min-height: 44px; justify-content: space-between; gap: .6rem; font-size: .82rem; }
  @media (max-width: 640px) {
    dialog { inset: auto .5rem calc(.5rem + env(safe-area-inset-bottom)) .5rem; width: auto; height: min(660px, 100dvh - 2rem - env(safe-area-inset-bottom)); }
    header { gap: .3rem; padding: .65rem .4rem .65rem .75rem; }
    header :global(.orb) { width: 30px; height: 30px; }
    .log { padding: 1rem; }
  }
  @media (prefers-reduced-motion: no-preference) {
    dialog[open] { animation: open .28s var(--ease-out); }
    .question, .answer, .thinking { animation: bubble-in .26s var(--ease-out) both; }
    .dots i { animation: typing-dot 1.15s infinite ease-in-out; }
    .dots i:nth-child(2) { animation-delay: .18s; }
    .dots i:nth-child(3) { animation-delay: .36s; }
    @keyframes open { from { opacity: 0; transform: translateY(12px); } }
    @keyframes bubble-in { from { opacity: 0; transform: translateY(8px) scale(.96); } }
    @keyframes typing-dot {
      0%, 60%, 100% { opacity: .32; transform: translateY(0) scale(.9); }
      30% { opacity: .95; transform: translateY(-3px) scale(1.08); }
    }
  }
</style>
