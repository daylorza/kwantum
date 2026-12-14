<script>
  let { phase, workflow, beatDuration, still } = $props();

  const levels = [4, 10, 6, 18, 12, 34, 16, 55, 28, 70, 30, 48, 14, 36, 12, 22, 8, 13, 4];

  const nodes = {
    lead:   { x: 33,  y: 32,  label: "Lead captured" },
    review: { x: 146, y: 53,  label: "Lead qualified" },
    agent:  { x: 22,  y: 131, label: "Agent notified" },
    crm:    { x: 90,  y: 160, label: "CRM updated" },
    times:  { x: 158, y: 189, label: "Times checked" },
    reply:  { x: 34,  y: 267, label: "Follow-up sent" },
    visit:  { x: 147, y: 288, label: "Visit booked" },
  };

  // A signal can travel either way along the same etched branch.
  function branch(from, a, b, to) {
    return { from, to, out: `C${a} ${b} ${to.x} ${to.y}`, back: `C${b} ${a} ${from.x} ${from.y}` };
  }

  const { lead, review, crm, agent, times, visit, reply } = nodes;
  const upper = { x: 80, y: 95 };
  const lower = { x: 100, y: 225 };
  const arms = {
    up: branch(crm, "93 130", "79 124", upper),
    lead: branch(upper, "77 68", "45 68", lead),
    review: branch(upper, "94 70", "125 84", review),
    agent: branch(crm, "63 161", "55 134", agent),
    times: branch(crm, "117 159", "125 186", times),
    down: branch(crm, "87 190", "101 196", lower),
    reply: branch(lower, "86 250", "55 236", reply),
    visit: branch(lower, "103 252", "135 252", visit),
  };

  // Forks steer the pulse without triggering a label between business events.
  function link(from, ...segments) {
    let d = `M${from.x} ${from.y}`;
    let to = from;
    for (const segment of segments) {
      const outward = segment.from === to;
      d += outward ? segment.out : segment.back;
      to = outward ? segment.to : segment.from;
    }
    return { d, to };
  }

  const assign = link(review, arms.review, arms.up, arms.agent);
  const sync = link(agent, arms.agent);
  const routes = {
    crm: [link(crm, arms.up, arms.lead), link(lead, arms.lead, arms.review), assign, sync],
    calendar: [
      link(crm, arms.times),
      link(times, arms.times, arms.down, arms.visit),
      link(visit, arms.visit, arms.down, arms.agent),
      sync,
    ],
    inbox: [
      link(crm, arms.up, arms.review),
      assign,
      link(agent, arms.agent, arms.down, arms.reply),
      link(reply, arms.reply, arms.down),
    ],
  };
  const flight = 460;
  const route = $derived(routes[workflow]);
  // Leave the final caption time to fade before the next workflow replaces it.
  const interval = $derived((beatDuration - flight) / route.length);
</script>

<!-- The rear panes sit behind the central workflow in the photo. -->
<div class="signals" data-phase={phase} class:still aria-hidden="true">
  <div class="input">
    <svg viewBox="0 0 120 130" fill="none">
      <path d="M0 65H120" stroke="currentColor" opacity=".45"/>
      {#each levels as h, i}
        <rect class="bar" x={10 + i * 5.5} y={65 - h / 2} width="2.3" height={h}
          rx="1.15" fill="currentColor" style:animation-delay={`${i * 44}ms`} />
      {/each}
      <path stroke="currentColor" opacity=".65" d="M55 10H65M60 5V15M55 120H65M60 115V125" />
    </svg>
  </div>

  <div class="output" style:--interval="{interval}ms" style:--flight="{flight}ms">
    <div class="mesh">
      <svg viewBox="0 0 180 320" preserveAspectRatio="none" fill="none" stroke-linecap="round">
        {#each Object.values(arms) as arm}
          <path class="fiber" d="M{arm.from.x} {arm.from.y}{arm.out}" vector-effect="non-scaling-stroke" />
        {/each}
        <path class="fiber tips" vector-effect="non-scaling-stroke"
          d="M60 67 Q44 61 22 76 M110 76 Q120 59 112 27 M58 147 Q39 146 34 176
             M120 253 Q136 259 158 244 M70 244 Q60 261 68 293 M122 173 Q141 174 146 144" />
        {#if !still}
          {#key workflow}
            {#each route as edge, i}
              <g style:--launch="{i * interval}ms">
                <path class="trail" d={edge.d} pathLength="100" />
                <path class="packet" d={edge.d} pathLength="100" />
              </g>
            {/each}
          {/key}
        {/if}
      </svg>
      {#each Object.values(nodes) as node}
        <span class="neuron" class:hub={node === crm}
          style:left="{node.x / 180 * 100}%" style:top="{node.y / 320 * 100}%"></span>
      {/each}
    </div>
    {#key workflow}
      {#each still ? [sync] : route as { to }, i}
        <div class="arrival" class:reverse={to.x > 90} class:hub={to === crm}
          style:--x="{to.x / 180 * 100}%" style:--y="{to.y / 320 * 100}%" style:--launch="{i * interval}ms">
          <span class="flash"></span>
          <span class="process">{to.label}</span>
        </div>
      {/each}
    {/key}
  </div>
</div>

<style>
  .signals { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
  .input, .output { position: absolute; display: grid; place-items: center; }
  .input {
    left: 51.7%; width: 6.8%; top: 53%; transform: translateY(-50%) skewY(-3deg);
    color: #ffe2b4; filter: drop-shadow(0 1px 3px #3c1927);
  }
  svg { width: 100%; display: block; overflow: visible; }
  .bar { transform-origin: center; transform: scaleY(.27); }
  [data-phase="source"] .bar { animation: listen 1.05s ease-in-out both; }
  @keyframes listen {
    0%, 100% { transform: scaleY(.27); opacity: .7; }
    25% { transform: scaleY(1); opacity: 1; }
    50% { transform: scaleY(.35); }
    69% { transform: scaleY(.74); }
  }
  .output {
    --ice: #b6fff7;
    left: 76%; width: 12.2%; top: 34%; height: 39%;
    transform: skewY(-2deg);
    color: #fff4dc;
  }
  .mesh, .arrival { position: absolute; inset: 0; }
  .mesh svg { height: 100%; filter: drop-shadow(0 1px 1px #49213588); }
  .fiber { stroke: currentColor; stroke-opacity: .56; stroke-width: 1; }
  .tips { stroke-opacity: .35; stroke-width: .8; }
  .trail, .packet {
    stroke: var(--ice);
    stroke-width: 2.2;
    stroke-dasharray: 22 125;
    animation: transmit var(--flight) cubic-bezier(.4, .04, .24, 1) var(--launch) both;
  }
  .packet {
    stroke: white; stroke-width: 5;
    stroke-dasharray: .1 125;
    filter: drop-shadow(0 0 3px var(--ice));
    animation-name: travel;
  }
  @keyframes transmit {
    from { stroke-dashoffset: 22; opacity: 0; }
    30% { opacity: .85; }
    to { stroke-dashoffset: -78; opacity: 0; }
  }
  @keyframes travel {
    from { stroke-dashoffset: 0; opacity: 0; }
    12%, 97% { opacity: 1; }
    to { stroke-dashoffset: -100; opacity: 0; }
  }
  .neuron, .flash {
    position: absolute; width: 13px; height: 13px;
    translate: -50% -50%; border-radius: 50%;
    border: 1px solid rgb(255 244 220 / .8);
    background: radial-gradient(circle, currentColor 0 2px, rgb(67 35 37 / .25) 3px);
    box-shadow: 0 1px 4px #45213544;
  }
  .hub.neuron, .hub .flash { width: 17px; height: 17px; }
  .arrival { --hit: calc(var(--launch) + var(--flight)); }
  .flash {
    top: var(--y); left: var(--x); color: white; border-color: var(--ice);
    box-shadow: 0 0 12px var(--ice), inset 0 0 5px var(--ice);
    animation: light var(--interval) ease-out var(--hit) both;
  }
  .flash::after {
    content: ""; position: absolute; inset: -1px; border: 1px solid var(--ice); border-radius: 50%;
    animation: echo .62s cubic-bezier(.2,.65,.3,1) var(--hit) both;
    animation-play-state: inherit;
  }
  .process {
    position: absolute; top: var(--y); left: calc(var(--x) + 14px); translate: 0 -50%;
    width: max-content; padding: 4px 8px; border-radius: 3px;
    font: 550 clamp(12px, .84vw, 15px)/1.1 var(--font-display);
    color: #291b21; background: rgb(255 247 233 / .9);
    box-shadow: inset 0 1px #fff, 0 2px 9px #34192326;
    animation: reveal var(--interval) cubic-bezier(.2,.65,.3,1) var(--hit) both;
  }
  .reverse .process { left: auto; right: calc(100% - var(--x) + 14px); }
  @media (min-width: 761px) {
    .hub .process { top: calc(var(--y) - 26px); left: var(--x); translate: -50% -50%; }
  }
  @keyframes light {
    0%, 100% { opacity: 0; }
    8%, 65% { opacity: 1; }
  }
  @keyframes echo {
    from { opacity: .95; transform: scale(.7); }
    to { opacity: 0; transform: scale(2.5); }
  }
  @keyframes reveal {
    from { opacity: 0; transform: translateY(4px); }
    13%, 69% { opacity: 1; transform: none; }
    to { opacity: 0; transform: translateY(-2px); }
  }
  .still .bar { transform: scaleY(.55); }
  .still *, .still .flash::after { animation: none; }
  .still .flash::after { display: none; }
  /* In the portrait artwork only slivers of the two rear panes are visible. */
  @media (max-width: 760px) {
    .input path { display: none; }
    .input { left: 18.4%; width: 6%; transform: translateY(-50%) rotate(90deg) scale(2, 1); }
    .bar { stroke: currentColor; stroke-width: 1.8; }
    .output {
      left: min(75.4%, 50% + 50cqw - 7%); width: 6.8%; height: min(28%, 240px);
      top: 50%; transform: translateY(-50%);
    }
    .neuron, .flash { width: 8px; height: 8px; }
    .hub.neuron, .hub .flash { width: 10px; height: 10px; }
    .fiber { stroke-width: .8; }
    .trail { stroke-width: 5; }
    .packet { stroke-width: 8; }
    .process { display: none; }
  }
  @container (aspect-ratio < 5/4) {
    @media (min-width: 761px) {
      .output { display: none; }
    }
  }
</style>
