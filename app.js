/* ==========================================================================
   Verified Portfolio Data & Interactive Controls (EN / ES)
   All content comes strictly from Jorge Aristizabal's LinkedIn & certificates.
   ========================================================================== */

const TERMINAL_VIEWS = {
  whoami: `> whoami
Jorge Alberto Aristizabal Moreno

> role
Senior Recruitment Consultant — Energy & Infrastructure
+ Applied Agentic AI & Automation Builder

> location
Houston, Texas, United States

> education
BBA in Management · UT Arlington (2007–2011)

> focus
[ "AI Agents", "Automation", "Oil & Gas",
  "Power Generation", "Renewables", "Executive Search" ]`,

  agent: `{
  "profile": "jorge-aristizabal",
  "domain_years": 15,
  "sectors": [
    "oil_and_gas",
    "power_generation",
    "renewable_energy",
    "industrial_manufacturing"
  ],
  "ai_training": {
    "cognitus_agentic_course": "88.9% verified (8/9) + M10 capstone",
    "platzi_intro_ai": "12 hrs completed (Aug 2026)"
  },
  "contact": "jaaristizabal111@gmail.com"
}`,

  verify: `> ./verify_credentials.sh

[OK]  LinkedIn Profile
      linkedin.com/in/jorgearistizabal

[OK]  Platzi — Intro to AI (Aug 2026)
      ID: 6f144894-72c4-4431-a384-cd4c8aed2f03

[OK]  Fundación Cognitus (Dec 2026)
      8/9 modules verified · Module 10 delivered
      curso.cognitus.org/certificados/jorge-aristizabal.html

[OK]  Loci Lab — Lo que el río recuerda (Dec 2026)
      Armenia & Salento, Quindío`
};

const PROJECTS = [
  {
    id: 'mi-ia-libre',
    category: 'ai',
    stage: { en: 'LOCAL SYSTEM', es: 'SISTEMA LOCAL', cls: 'stage-active' },
    index: 'BUILD_01',
    name: 'Mi IA Libre',
    url: 'https://github.com/jmtechquindio/mi-ia-libre',
    desc: {
      en: 'Modular autonomous local AI agency running 100% on-device with Ollama or free APIs via LiteLLM. Orchestrates Researcher -> Builder -> QA Reviewer agents with local RAG memory (.txt/.md/.pdf), safe workspace file tools, and progressive SKILL.md loading.',
      es: 'Agencia autónoma local de IA que corre 100% en equipo con Ollama o APIs gratuitas vía LiteLLM. Orquesta 3 roles (Investigador -> Constructor -> Revisor QA) con memoria RAG local (.txt/.md/.pdf), herramientas seguras y carga progresiva de SKILL.md.'
    },
    stack: ['Python', 'Ollama', 'LiteLLM', 'Multi-Agent', 'RAG', 'DuckDuckGo']
  },
  {
    id: 'web-design-bot',
    category: 'ai',
    stage: { en: 'FULL-STACK AI', es: 'IA FULL-STACK', cls: 'stage-active' },
    index: 'BUILD_02',
    name: 'Web Design Bot',
    url: 'https://github.com/jmtechquindio/web-design-bot',
    desc: {
      en: 'Intelligent full-stack builder that designs, codes, tests, exports, and publishes websites from PDF, guided wizard, voice/audio, or image references—via web studio or Telegram bot. Includes WCAG AA contrast checks, sandbox preview, A/B/C comparison, and automated tsc + Vite QA builds.',
      es: 'Herramienta full-stack inteligente para diseñar, programar, probar, exportar y publicar sitios web desde PDF, asistente guiado, voz/audio o imagen (estudio web o bot de Telegram). Incluye contraste WCAG AA, vista previa en sandbox, comparador A/B/C y QA automatizado.'
    },
    stack: ['React', 'TypeScript', 'Vite', 'Telegram Bot', 'Multimodal AI', 'WCAG AA']
  },
  {
    id: 'eventpass-qr',
    category: 'fullstack',
    stage: { en: 'SAAS + TESTS', es: 'SAAS + PRUEBAS', cls: 'stage-active' },
    index: 'BUILD_03',
    name: 'EventPass QR',
    url: 'https://github.com/jmtechquindio/eventpass-qr',
    desc: {
      en: 'Multi-tenant event registration and real-time access control SaaS with cryptographically signed QR badges, custom branding, mobile-ready PWA scanner, PDF/Excel exports, Supabase RLS/RPC backend, and Vitest + Playwright test coverage.',
      es: 'Plataforma SaaS multievento de registro y control de acceso en tiempo real con QR criptográficamente seguros, branding personalizable, PWA móvil para escaneo, exportación PDF/Excel, Supabase (RLS/RPC) y pruebas con Vitest y Playwright.'
    },
    stack: ['React 19', 'TypeScript', 'Supabase', 'Tailwind v4', 'PWA', 'Playwright']
  },
  {
    id: 'justice-ia',
    category: 'ai',
    stage: { en: 'PHASE 2 PILOT', es: 'PILOTO FASE 2', cls: 'stage-pilot' },
    index: 'BUILD_04',
    name: 'JUSTICE-IA',
    url: 'https://github.com/jmtechquindio/justice-ia',
    desc: {
      en: 'Free public legal guidance and research platform for Colombia (constitutional, labor, consumer, and transit wave 1). Evidence-first rule: prefers stating insufficient evidence over hallucinating legal answers. Built with FastAPI, PostgreSQL 16 + pgvector, and decoupled hybrid AI routing.',
      es: 'Plataforma pública gratuita de orientación e investigación jurídica para Colombia (constitucional, laboral, consumidor y tránsito). Prioriza evidencia antes que alucinaciones. Arquitectura con FastAPI, PostgreSQL 16 + pgvector y motor IA híbrido.'
    },
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector', 'Groq/Gemini']
  },
  {
    id: 'geoarqcol-colombia-fosil',
    category: 'territory',
    stage: { en: 'ECOSYSTEM', es: 'ECOSISTEMA', cls: 'stage-active' },
    index: 'BUILD_05',
    name: 'GEOARQCOL & Colombia Fósil',
    url: 'https://github.com/jmtechquindio/geoarqcol',
    desc: {
      en: 'Zero-build ES Modules geoarchaeology platform (oklch CSS tokens, ICANH/SGC protocols) paired with the Colombia Fósil web & Telegram bot ecosystem powered by React, Express, TypeScript, and Gemini for scientific outreach and heritage documentation.',
      es: 'Plataforma de geoarqueología sin compilación (ES Modules, tokens oklch, protocolos ICANH/SGC) junto al ecosistema web y bot de Telegram Colombia Fósil con React, Express, TypeScript y Gemini para divulgación científica y patrimonio.'
    },
    stack: ['ES Modules', 'React', 'Express', 'Telegram Bot', 'Gemini API', 'CSS oklch']
  },
  {
    id: 'los-secretos-de-la-montana',
    category: 'territory',
    stage: { en: 'PHASE 0 ARCH', es: 'ARQ. FASE 0', cls: 'stage-arch' },
    index: 'BUILD_06',
    name: 'Los Secretos de la Montaña',
    url: 'https://github.com/jmtechquindio/los-secretos-de-la-montana',
    desc: {
      en: '2D narrative exploration game architecture inspired by Colombia’s UNESCO Coffee Cultural Landscape (ID 1121). Modular Godot 4.x structure with decoupled GDScript systems and structured JSON territorial knowledge bases.',
      es: 'Arquitectura de videojuego narrativo 2D inspirado en el Paisaje Cultural Cafetero (UNESCO ID 1121). Estructura modular en Godot 4.x con sistemas GDScript desacoplados y base de conocimiento territorial en JSON.'
    },
    stack: ['Godot 4.x', 'GDScript', 'JSON Data', 'Game Design', 'Heritage']
  }
];

const MODULES = [
  { num: '01', status: 'delivered', title: 'Fundamentos del copiloto para pymes', focus: { en: 'AI Copilot Foundations', es: 'Fundamentos del copiloto' } },
  { num: '02', status: 'delivered', title: 'Datos limpios como base', focus: { en: 'Clean Data Architecture', es: 'Base de datos limpios' } },
  { num: '03', status: 'delivered', title: 'Inventario inteligente', focus: { en: 'Smart Inventory Workflow', es: 'Flujo de inventario inteligente' } },
  { num: '04', status: 'delivered', title: 'Automatización usando el computador con IA', focus: { en: 'AI Computer-Use Automation', es: 'Automatización con IA en PC' } },
  { num: '05', status: 'delivered', title: 'Orquestación y mensajería', focus: { en: 'Orchestration & Messaging', es: 'Orquestación y mensajería' } },
  { num: '06', status: 'delivered', title: 'Agente personal conectado con herramientas', focus: { en: 'Tool-Connected Personal Agent', es: 'Agente conectado a herramientas' } },
  { num: '07', status: 'delivered', title: 'Conocimiento y memoria para un agente', focus: { en: 'Agent Knowledge & Memory', es: 'Conocimiento y memoria' } },
  { num: '08', status: 'delivered', title: 'Del comprobante al sistema', focus: { en: 'Document-to-System Pipeline', es: 'Pipeline documental a sistema' } },
  { num: '09', status: 'pending', title: 'Integración multisistema y operación confiable', focus: { en: 'Multi-System Integration', es: 'Integración multisistema' } },
  { num: '10', status: 'delivered', title: 'De lo aprendido a una solución en producción', focus: { en: 'Final Project · Production Solution', es: 'Proyecto final · Producción' } }
];

const EXPERIENCE = [
  {
    dates: 'Nov 2025 – Present',
    company: 'Self Employed',
    location: 'Houston, TX, USA',
    title: {
      en: 'Senior Recruitment Consultant – Energy & Infrastructure',
      es: 'Senior Recruitment Consultant – Energía e Infraestructura'
    },
    bullets: {
      en: [
        'Focus on executive search, talent sourcing, and strategic relationship development across energy and infrastructure.',
        'Identify and engage senior executives, engineering leaders, and experienced industry professionals.',
        'Develop targeted talent sourcing strategies across oil & gas, power generation, renewables, and infrastructure.',
        'Conduct industry research and evaluate professional backgrounds with discretion and a consultative approach.'
      ],
      es: [
        'Búsqueda ejecutiva, talent sourcing y desarrollo de relaciones estratégicas en energía e infraestructura.',
        'Identificación y acercamiento con ejecutivos senior, líderes de ingeniería y especialistas de la industria.',
        'Estrategias de sourcing enfocadas en oil & gas, generación eléctrica, energías renovables e infraestructura.',
        'Investigación de industria y evaluación de perfiles con discreción y enfoque consultivo.'
      ]
    }
  },
  {
    dates: 'Apr 2021 – Oct 2025',
    company: 'Self Employed',
    location: 'Houston, TX, USA',
    title: {
      en: 'Energy Recruitment Consultant',
      es: 'Consultor de Reclutamiento Energético'
    },
    bullets: {
      en: [
        'Delivered talent sourcing, recruitment consulting, and relationship development across energy and infrastructure.',
        'Identified experienced professionals across oil & gas, power generation, renewable energy, and engineering.',
        'Conducted talent research and targeted candidate sourcing for technical and senior industry roles.'
      ],
      es: [
        'Consultoría de reclutamiento, sourcing de talento y relaciones profesionales en energía e infraestructura.',
        'Identificación de profesionales en oil & gas, generación de energía, renovables e ingeniería.',
        'Investigación de talento y sourcing dirigido para perfiles técnicos y senior.'
      ]
    }
  },
  {
    dates: 'Aug 2016 – Mar 2021',
    company: 'TYPEFACTORY (Self Employment)',
    location: 'Houston, TX, USA',
    title: {
      en: 'Recruitment Consultant',
      es: 'Consultor de Reclutamiento'
    },
    bullets: {
      en: [
        'Supported recruitment and talent sourcing across technical, engineering, and business operations.',
        'Identified and screened candidates, partnered with hiring managers, and coordinated interviews.',
        'Developed client and candidate relationships while maintaining active talent pipelines.'
      ],
      es: [
        'Reclutamiento y sourcing en operaciones técnicas, ingeniería y negocios.',
        'Identificación y filtro de candidatos, coordinación con hiring managers y entrevistas.',
        'Construcción de relaciones con clientes y mantenimiento de pipelines activos.'
      ]
    }
  },
  {
    dates: 'Jul 2011 – Jul 2016',
    company: 'Recruitment Specialists South Africa Pty Ltd',
    location: 'Houston, TX, USA',
    title: {
      en: 'Recruitment Specialist – Industrial Manufacturing',
      es: 'Especialista de Reclutamiento – Manufactura Industrial'
    },
    bullets: {
      en: [
        'Supported recruitment across industrial manufacturing, engineering, and business operations.',
        'Screened manufacturing and technical candidates while maintaining accurate candidate records.',
        'Collaborated with hiring teams across the industrial sector.'
      ],
      es: [
        'Soporte de reclutamiento en manufactura industrial, ingeniería y operaciones.',
        'Evaluación de perfiles técnicos y de manufactura, y gestión de registros de candidatos.',
        'Colaboración con equipos de contratación en el sector industrial.'
      ]
    }
  }
];

const I18N = {
  en: {
    'nav.projects': 'Projects',
    'nav.lab': 'Agentic Lab',
    'nav.exp': 'Trajectory',
    'nav.cred': 'Credentials',
    'nav.stack': 'Capabilities',
    'nav.contact': 'Connect',
    'hero.status': 'HOUSTON, TX · OPEN TO AI AUTOMATION & ENERGY ROLES',
    'hero.lead': '15+ years leading executive search across oil & gas, power generation, and renewables—now building practical AI agents, automation workflows, and reliable software systems for real-world operations.',
    'hero.ctaPrimary': 'View Featured Builds',
    'hero.ctaSecondary': 'LinkedIn Profile',
    'metrics.expLabel': 'Sector Experience',
    'metrics.buildsLabel': 'Featured Builds',
    'metrics.modulesLabel': 'Verified Deliverables',
    'metrics.certsLabel': 'Verified Credentials',
    'terminal.hint': 'Select a command tab above to inspect verified profile data',
    'projects.eyebrow': '01 / SELECTED BUILDS & REPOSITORIES',
    'projects.title': 'Applied AI, Full-Stack & Automation Systems',
    'projects.desc': 'Curated repositories built under GitHub (@jmtechquindio), spanning autonomous local AI agents, multimodal web generation, multi-tenant SaaS access control, legal-tech RAG, and territorial platforms.',
    'projects.filterAll': 'All Builds (6)',
    'projects.filterAi': 'AI & Agents',
    'projects.filterFull': 'Full-Stack & SaaS',
    'projects.filterTerr': 'Science & Territory',
    'projects.viewRepo': 'GitHub Repo ↗',
    'lab.eyebrow': '02 / APPLIED AGENTIC DEVELOPMENT',
    'lab.title': '10-Module Agentic Architecture Lab',
    'lab.desc': 'Structured progression completed through Fundación Cognitus (Curso de Desarrollo Agéntico para Pymes, Dec 2026): 8 of 9 verified deliverables (88.9%) plus the final Module 10 production project delivered.',
    'lab.filterAll': 'All Modules (10)',
    'lab.filterDelivered': 'Delivered (9)',
    'lab.filterPending': 'Unverified (1)',
    'lab.note': 'Data reflects the official Fundación Cognitus certificate issued December 19, 2026. Fundación Cognitus is not an academic institution, and this certificate is a record of attendance rather than an academic degree.',
    'lab.verifyLink': 'Verify certificate status',
    'exp.eyebrow': '03 / DOMAIN TRAJECTORY',
    'exp.title': '15+ Years Connecting Technical Talent & Energy Infrastructure',
    'exp.desc': 'A consultative foundation across industrial manufacturing, engineering, oil & gas, power generation, and renewable energy—bringing real business domain understanding into AI and automation.',
    'cred.eyebrow': '04 / EDUCATION & CREDENTIALS',
    'cred.title': 'Verified Learning & Academic Foundation',
    'cred.utaDesc': 'Focused on management, human resources, organizational behavior, and business communication. Developed core foundations in talent acquisition, leadership development, and relationship management.',
    'cred.cognitusDesc': '8 of 9 modules verified (Modules 1–9) plus final project delivered (Module 10). Focused on AI agents, orchestration, memory, tool integration, and automation.',
    'cred.lociDesc': 'Participated in circulation sessions for the Convocatoria Departamental de Estímulos 2026 winning project: community landscape workshop (Salento) and stakeholder panel (Museo del Oro Quimbaya).',
    'cred.show': 'Show credential',
    'skills.eyebrow': '05 / CAPABILITY MATRIX',
    'skills.title': 'Where Technology Meets Sector Strategy',
    'skills.aiTitle': 'AI & Automation',
    'skills.talentTitle': 'Talent & Business',
    'skills.energyTitle': 'Energy & Industry',
    'contact.eyebrow': '06 / GET IN TOUCH',
    'contact.title': 'Let’s build practical systems & high-impact teams.',
    'contact.desc': 'Open to connecting with engineering leaders, business executives, founders, and teams exploring AI agents, workflow automation, or senior energy talent strategy.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied!',
    'contact.sendEmail': 'Send Email ↗',
    'footer.note': 'Built strictly from verified LinkedIn & credential records'
  },
  es: {
    'nav.projects': 'Proyectos',
    'nav.lab': 'Lab Agéntico',
    'nav.exp': 'Trayectoria',
    'nav.cred': 'Credenciales',
    'nav.stack': 'Capacidades',
    'nav.contact': 'Contacto',
    'hero.status': 'HOUSTON, TX · ABIERTO A PROYECTOS DE IA, AUTOMATIZACIÓN Y ENERGÍA',
    'hero.lead': 'Más de 15 años en búsqueda ejecutiva para petróleo y gas, generación eléctrica y energías renovables — ahora construyendo agentes de IA, flujos de automatización y soluciones prácticas para operaciones reales.',
    'hero.ctaPrimary': 'Ver Proyectos Destacados',
    'hero.ctaSecondary': 'Perfil de LinkedIn',
    'metrics.expLabel': 'Experiencia Sectorial',
    'metrics.buildsLabel': 'Proyectos Destacados',
    'metrics.modulesLabel': 'Entregables Verificados',
    'metrics.certsLabel': 'Credenciales Verificadas',
    'terminal.hint': 'Selecciona una pestaña para inspeccionar los datos verificados',
    'projects.eyebrow': '01 / PROYECTOS Y REPOSITORIOS SELECCIONADOS',
    'projects.title': 'Sistemas de IA Aplicada, Full-Stack y Automatización',
    'projects.desc': 'Repositorios seleccionados en GitHub (@jmtechquindio): agentes autónomos locales, generación web multimodal, SaaS multievento de control de acceso, RAG jurídico y plataformas territoriales.',
    'projects.filterAll': 'Todos (6)',
    'projects.filterAi': 'IA y Agentes',
    'projects.filterFull': 'Full-Stack y SaaS',
    'projects.filterTerr': 'Ciencia y Territorio',
    'projects.viewRepo': 'Repositorio GitHub ↗',
    'lab.eyebrow': '02 / DESARROLLO AGÉNTICO APLICADO',
    'lab.title': 'Laboratorio de Arquitectura Agéntica (10 Módulos)',
    'lab.desc': 'Progresión estructurada en Fundación Cognitus (Curso de Desarrollo Agéntico para Pymes, dic 2026): 8 de 9 entregables verificados (88,9 %) y proyecto final del Módulo 10 entregado.',
    'lab.filterAll': 'Todos (10)',
    'lab.filterDelivered': 'Entregados (9)',
    'lab.filterPending': 'Sin verificar (1)',
    'lab.note': 'Datos tomados del certificado oficial de Fundación Cognitus (19 de diciembre de 2026). Fundación Cognitus no es una entidad académica y este certificado no equivale a un título académico.',
    'lab.verifyLink': 'Verificar estado del certificado',
    'exp.eyebrow': '03 / TRAYECTORIA SECTORIAL',
    'exp.title': 'Más de 15 Años Conectando Talento Técnico e Infraestructura Energética',
    'exp.desc': 'Base consultiva en manufactura industrial, ingeniería, oil & gas, generación eléctrica y energías renovables — llevando conocimiento real de negocio a la IA y la automatización.',
    'cred.eyebrow': '04 / EDUCACIÓN Y CREDENCIALES',
    'cred.title': 'Formación Verificada y Base Académica',
    'cred.utaDesc': 'Enfoque en administración, recursos humanos, comportamiento organizacional y comunicación empresarial. Base en adquisición de talento, liderazgo y gestión de relaciones.',
    'cred.cognitusDesc': '8 de 9 módulos verificados (Módulos 1–9) más proyecto final entregado (Módulo 10). Enfoque en agentes de IA, orquestación, memoria, herramientas y automatización.',
    'cred.lociDesc': 'Participación en jornadas de circulación del proyecto ganador de la Convocatoria Departamental de Estímulos 2026: taller comunitario en Salento y conversatorio en el Museo del Oro Quimbaya.',
    'cred.show': 'Ver credencial',
    'skills.eyebrow': '05 / MATRIZ DE CAPACIDADES',
    'skills.title': 'Donde la Tecnología Encuentra la Estrategia Sectorial',
    'skills.aiTitle': 'IA y Automatización',
    'skills.talentTitle': 'Talento y Negocio',
    'skills.energyTitle': 'Energía e Industria',
    'contact.eyebrow': '06 / CONTACTO',
    'contact.title': 'Construyamos sistemas prácticos y equipos de alto impacto.',
    'contact.desc': 'Abierto a conectar con líderes de ingeniería, ejecutivos, fundadores y equipos interesados en agentes de IA, automatización o talento estratégico para energía.',
    'contact.copy': 'Copiar',
    'contact.copied': '¡Copiado!',
    'contact.sendEmail': 'Enviar Correo ↗',
    'footer.note': 'Creado estrictamente a partir de LinkedIn y certificados verificados'
  }
};

let currentLang = 'en';
let currentFilter = 'all';
let currentProjectFilter = 'all';

const terminalOutput = document.getElementById('terminal-output');
const projectsGrid = document.getElementById('projects-grid');
const modulesGrid = document.getElementById('modules-grid');
const timelineEl = document.getElementById('timeline');
const yearEl = document.getElementById('year');

yearEl.textContent = new Date().getFullYear();

function renderTerminal(tab) {
  terminalOutput.textContent = TERMINAL_VIEWS[tab] || TERMINAL_VIEWS.whoami;
}

function renderProjects() {
  const filtered = PROJECTS.filter((p) => currentProjectFilter === 'all' || p.category === currentProjectFilter);
  const viewRepo = I18N[currentLang]['projects.viewRepo'];
  projectsGrid.innerHTML = filtered
    .map(
      (p) => `
        <article class="project-card">
          <div>
            <div class="project-head">
              <span class="module-num">${p.index}</span>
              <span class="project-stage ${p.stage.cls}">${p.stage[currentLang]}</span>
            </div>
            <h3 class="project-title">${p.name}</h3>
            <p class="project-desc">${p.desc[currentLang]}</p>
          </div>
          <div>
            <ul class="project-stack">
              ${p.stack.map((s) => `<li>${s}</li>`).join('')}
            </ul>
            <div class="project-footer" style="margin-top: 1rem;">
              <span class="mono muted" style="font-size: 0.72rem;">@jmtechquindio</span>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link">${viewRepo}</a>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderModules() {
  const filtered = MODULES.filter((m) => currentFilter === 'all' || m.status === currentFilter);
  modulesGrid.innerHTML = filtered
    .map((m) => {
      const isDelivered = m.status === 'delivered';
      const statusLabel = isDelivered
        ? currentLang === 'en' ? (m.num === '10' ? 'PROJECT DELIVERED' : 'DELIVERED') : (m.num === '10' ? 'PROYECTO ENTREGADO' : 'ENTREGADO')
        : currentLang === 'en' ? 'UNVERIFIED' : 'SIN VERIFICAR';

      return `
        <article class="module-card">
          <div class="module-top">
            <span class="module-num">MOD_${m.num}</span>
            <span class="status-badge ${isDelivered ? 'status-delivered' : 'status-pending'}">${statusLabel}</span>
          </div>
          <h3 class="module-title">${m.title}</h3>
          <p class="module-meta">${m.focus[currentLang]}</p>
        </article>
      `;
    })
    .join('');
}

function renderTimeline() {
  timelineEl.innerHTML = EXPERIENCE.map(
    (role) => `
      <article class="role-card reveal visible">
        <div>
          <div class="role-dates">${role.dates}</div>
          <div class="role-company">${role.company}</div>
          <div class="role-location">${role.location}</div>
        </div>
        <div>
          <h3 class="role-title">${role.title[currentLang]}</h3>
          <ul class="role-bullets">
            ${role.bullets[currentLang].map((b) => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </article>
    `
  ).join('');
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  renderProjects();
  renderModules();
  renderTimeline();
}

// Terminal tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderTerminal(btn.dataset.tab);
  });
});

// Project filters
document.querySelectorAll('.proj-filter').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.proj-filter').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentProjectFilter = chip.dataset.projFilter;
    renderProjects();
  });
});

// Module filters
document.querySelectorAll('.filter-chip:not(.proj-filter)').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip:not(.proj-filter)').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    currentFilter = chip.dataset.filter;
    renderModules();
  });
});

// Language switch
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Copy email button
const copyBtn = document.getElementById('copy-email-btn');
const copyFeedback = document.getElementById('copy-feedback');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('jaaristizabal111@gmail.com');
    copyFeedback.textContent = I18N[currentLang]['contact.copied'];
    setTimeout(() => {
      copyFeedback.textContent = I18N[currentLang]['contact.copy'];
    }, 1800);
  } catch {
    copyFeedback.textContent = 'jaaristizabal111@gmail.com';
  }
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Initial render
renderTerminal('whoami');
applyLanguage('en');
