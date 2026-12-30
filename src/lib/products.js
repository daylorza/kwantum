import { auditPrice } from './studio.js';

/**
 * Canonical Kwantum Tech product and selected-work catalog.
 * Shared by SPARK's tool-calling LLM guide, guided fallback, and UI evidence drawer.
 * Every claim here is grounded in Kwantum's public pages.
 */
export const products = {
  cyberstage: {
    id: 'cyberstage',
    evidenceId: 'product:cyberstage',
    name: 'Cyber Stage',
    nameEs: 'Cyber Stage',
    category: 'Real estate / Product demo',
    categoryEs: 'Bienes raíces / Demo de producto',
    industries: ['real-estate'],
    action: 'cyberstage',
    summary:
      'Interactive staging software demo built by Kwantum. Turns a phone walkthrough and listing facts into furnishing options and draft copy, with a broker review step before publishing.',
    summaryEs:
      'Demo interactiva de decoración virtual creada por Kwantum. Convierte un recorrido en teléfono y los datos del inmueble en opciones de mobiliario y borrador del anuncio, con revisión del agente antes de publicar.',
    capabilities: [
      'Capture a phone walkthrough and listing facts the camera cannot see',
      'Computer vision identifies rooms, furniture and architectural features',
      'Generates furnishing options (Modern, Coastal, Minimal, plus Cyberpunk 2142 concept) and draft copy',
      'Separate discrepancy check before broker review and publishing',
      'Interactive before/after comparison slider against the original room photo'
    ],
    boundaries: [
      'The on-site room viewer is a Miami demo listing, not a live MLS listing.',
      'Cyberpunk 2142 is an AI-imagined concept, not a verified depiction of the property.'
    ],
    pricing: 'Scoped on a call based on inventory, integrations and workflow.'
  },
  'ai-employees': {
    id: 'ai-employees',
    evidenceId: 'product:ai-employees',
    name: 'AI Employees',
    nameEs: 'Empleados de IA',
    category: '24/7 digital roles',
    categoryEs: 'Roles digitales 24/7',
    industries: ['real-estate', 'wellness'],
    action: 'employees',
    summary:
      'Custom 24/7 software roles trained on your business rules, voice and existing tools. Includes the Lead Response Employee for real estate and sales teams and the Client Support Employee for wellness front desks.',
    summaryEs:
      'Roles de software 24/7 diseñados con tus reglas, tu voz y tus herramientas actuales. Incluye el Empleado de Respuesta a Contactos para equipos inmobiliarios y el Empleado de Atención al Cliente para bienestar.',
    roles: [
      {
        name: 'Lead Response Employee',
        focus: 'Real estate, brokerages and sales teams',
        does: 'Answers inbound portal leads 24/7, qualifies inquiries, holds showing requests for approval, logs CRM notes and prepares a 7 AM morning brief.'
      },
      {
        name: 'Client Support Employee',
        focus: 'Med spas, IV and recovery clinics, wellness studios',
        does: 'Answers approved after-hours questions, shares booking or reschedule links, sends reminders and hands clinical questions directly to staff.'
      }
    ],
    boundaries: [
      'Never sends anything in your name without your OK.',
      'Never negotiates deals or offers medical advice.',
      'Every action is logged so your team can review receipts anytime.'
    ],
    pricing: 'Scoped on a call based on the role, connected tools and inquiry volume.'
  },
  haven: {
    id: 'haven',
    evidenceId: 'product:haven',
    name: 'Haven',
    nameEs: 'Haven',
    category: 'Real estate / AI Employee preview',
    categoryEs: 'Bienes raíces / Vista previa de Empleado de IA',
    industries: ['real-estate'],
    action: 'haven',
    summary:
      'Product preview of Haven, an AI Employee for Miami real estate teams that handles evening buyer inquiries, routine questions, calendar checks, reminders and CRM notes, then delivers a 7:02 AM morning brief with next decisions ready for your approval.',
    summaryEs:
      'Vista previa de Haven, un Empleado de IA para equipos inmobiliarios en Miami que atiende consultas nocturnas, preguntas frecuentes, calendario, recordatorios y notas de CRM, y entrega un resumen a las 7:02 AM listo para tu aprobación.',
    capabilities: [
      'Handles evening buyer inquiries and routine questions',
      'Runs calendar checks, reminders and CRM notes',
      'Delivers a 7:02 AM morning brief with the next decision clear',
      'Two-step approval: holds showing changes and outgoing messages for your OK'
    ],
    boundaries: [
      'You approve changes to a showing and anything sent in your name.',
      'Inspection advice, offers and every negotiation always stay yours.'
    ],
    pricing: 'Scoped on a call based on lead sources, CRM access and approval rules.'
  },
  'ai-audit': {
    id: 'ai-audit',
    evidenceId: 'product:ai-audit',
    name: 'Founding AI Audit',
    nameEs: 'Auditoría de IA',
    category: 'Workflow assessment',
    categoryEs: 'Evaluación de procesos',
    industries: ['real-estate', 'wellness'],
    action: 'book',
    summary: `A ${auditPrice}, 45-minute working session with an engineer resulting in a one-page Efficiency Scorecard showing where your team loses time and what to fix first.`,
    summaryEs: `Una sesión de 45 minutos con un ingeniero por ${auditPrice} que entrega un informe de eficiencia de una página con las horas recuperables y el orden recomendado.`,
    deliverables: [
      '45 minutes with an engineer (separate from the 30-minute intro call)',
      'One-page Efficiency Scorecard with time math and prioritized fixes',
      'Guarantee: if we do not identify 5+ hours a week you could save, you do not pay (full refund on Stripe checkout)',
      'No obligation to hire Kwantum for a build — you keep the written plan'
    ],
    boundaries: [
      'No client records, personal data or account passwords needed for the audit.',
      'SPARK can link you to the audit page, but cannot book or take payment in chat.'
    ],
    pricing: `${auditPrice} flat with a 5+ hours/week savings guarantee.`
  },
  'custom-software': {
    id: 'custom-software',
    evidenceId: 'product:custom-software',
    name: 'Custom Software & Apps',
    nameEs: 'Software y Apps a Medida',
    category: 'Web, mobile & automations',
    categoryEs: 'Web, móvil y automatizaciones',
    industries: ['real-estate', 'wellness'],
    action: 'software',
    summary:
      'Custom web apps, mobile apps, client portals and workflow automations engineered from a written scope and shipped as a working Release 1 in 21 days with 100% code ownership.',
    summaryEs:
      'Aplicaciones web y móviles, portales para clientes y automatizaciones construidas desde un alcance escrito, con Primera Versión en 21 días y 100% propiedad del código.',
    buildTypes: [
      'Web Apps — dashboards, client portals, booking systems and internal tools',
      'Mobile Apps — iOS and Android from one codebase for field crews and clients',
      'Custom Software — replaces spreadsheets and disconnected tools',
      'Automations & Automation Sprint — end-to-end follow-ups, invoicing, scheduling and handoffs (smaller entry point that credits forward)'
    ],
    timeline: [
      'Day 0: 30-minute scoping call',
      'Day 1: Written scope and fixed price signed, build starts (40%)',
      'Day ~10: Mid-build working demo (30%)',
      'Day 21: Release 1 ships with repo, docs and credentials (30% on scope-match guarantee)'
    ],
    boundaries: [
      'Fixed price comes from a written scope agreed after the scoping call.',
      'You own 100% of the repository, documentation and credentials at Release 1.'
    ],
    pricing: 'Fixed-priced from a written scope after a scoping call; an Automation Sprint is a smaller entry point.'
  },
  'unio-miami': {
    id: 'unio-miami',
    evidenceId: 'product:unio-miami',
    name: 'Unio Miami',
    nameEs: 'Unio Miami',
    category: 'Wellness / Website',
    categoryEs: 'Bienestar / Sitio web',
    industries: ['wellness'],
    action: 'unio',
    summary:
      'Full event website built by Kwantum for Unio Miami’s The Science of Reset at Sacred Space Miami in Wynwood — featuring a waterfront film, speaker program, venue exploration and registration path.',
    summaryEs:
      'Sitio web completo creado por Kwantum para The Science of Reset de Unio Miami en Sacred Space Miami (Wynwood), con película frente al mar, programa de ponentes, sede y registro.',
    boundaries: [
      'Unio Miami is a website project; do not claim Unio uses Kwantum’s AI front-desk simulation.'
    ],
    pricing: 'Custom websites are scoped on a call.'
  },
  'real-estate': {
    id: 'real-estate',
    evidenceId: 'product:real-estate',
    name: 'Miami Real Estate Solutions',
    nameEs: 'Soluciones Inmobiliarias en Miami',
    category: 'Industry suite',
    categoryEs: 'Solución sectorial',
    industries: ['real-estate'],
    action: 'real-estate',
    summary:
      'Interactive listing experiences (Cyber Stage), overnight AI Employees for portal leads and showing requests, and custom brokerage portals across Miami-Dade, Broward and Palm Beach.',
    summaryEs:
      'Experiencias interactivas de propiedades (Cyber Stage), empleados de IA para consultas nocturnas y visitas, y portales a medida para agencias en Miami-Dade, Broward y Palm Beach.',
    integrations: [
      'Follow Up Boss (CRM)',
      'BoldTrail / kvCORE (Brokerage OS)',
      'Lofty (CRM & IDX)',
      'Dotloop (Transactions)',
      'SkySlope (Compliance)',
      'Lone Wolf (Back Office)',
      'MLS/IDX feeds, ShowingTime, Calendly and custom webhooks (confirmed with your brokerage first)'
    ],
    boundaries: [
      'Starts with your current CRM; permissions and routing rules are verified with your brokerage first.',
      'Never confirms a showing or negotiates without brokerage approval.'
    ],
    pricing: 'Scoped on a call based on lead sources, software and approval rules.'
  },
  'med-spa': {
    id: 'med-spa',
    evidenceId: 'product:med-spa',
    name: 'Med Spas & Wellness Solutions',
    nameEs: 'Soluciones para Med Spas y Bienestar',
    category: 'Industry suite',
    categoryEs: 'Solución sectorial',
    industries: ['wellness'],
    action: 'med-spa',
    summary:
      'Custom wellness websites and after-hours AI Front Desk Employees for Miami med spas, IV and recovery clinics, and wellness studios — handling consult requests, rescheduling and reminders.',
    summaryEs:
      'Sitios web de bienestar y recepción con IA fuera de horario para med spas, clínicas de recuperación y estudios en Miami: consultas, reprogramaciones y recordatorios.',
    integrations: [
      'Boulevard and Mangomint (checked for direct scheduling support)',
      'Approved booking and appointment links when direct scheduling is unavailable'
    ],
    boundaries: [
      'Never recommends treatments, assesses symptoms or decides eligibility.',
      'Directs all clinical questions directly to clinicians using approved handoff rules.'
    ],
    pricing: 'Scoped on a call based on booking tools and clinic handoff rules.'
  }
};

export const evidenceLabels = new Set([
  'product:cyberstage',
  'product:ai-employees',
  'product:haven',
  'product:ai-audit',
  'product:custom-software',
  'product:unio-miami',
  'product:real-estate',
  'product:med-spa',
  'demo:cyberstage-style',
  'demo:front-desk',
  'demo:apps-dashboard',
  'policy:pricing',
  'policy:privacy',
  'policy:clinical'
]);
