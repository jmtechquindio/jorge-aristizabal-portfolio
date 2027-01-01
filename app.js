/* ==========================================================================
   Verified Portfolio Data & Interactive Controls (EN / ES)
   Built strictly from Jorge Aristizabal's GitHub repos & credentials.
   ========================================================================== */

const TERMINAL_VIEWS = {
  whoami: `> whoami
Jorge Alberto Aristizabal Moreno

> role
Junior Developer (QA & Test Automation)
+ Agentic AI & Full-Stack Builder

> location
Armenia, Quindío, Colombia

> education
SENA · ADSI Technologist (2020–2022)

> core_stack
[ "Python", "TypeScript", "React 19", "FastAPI",
  "Cypress", "Playwright", "Supabase", "Ollama" ]`,

  agent: `{
  "profile": "jorge-aristizabal",
  "dev_years": 4,
  "experience": "Fluvip — Junior Developer (May 2022 – Jan 2025)",
  "education": "SENA — ADSI (Oct 2020 – Dec 2022)",
  "focus": [
    "ai_agents",
    "test_automation",
    "full_stack_web",
    "workflow_automation"
  ],
  "ai_training": {
    "cognitus_agentic_course": "88.9% verified (8/9) + M10 capstone",
    "platzi_intro_ai": "12 hrs completed (Aug 2026)"
  },
  "github": "github.com/jmtechquindio",
  "whatsapp": "+57 321 225 7107",
  "contact": "jaaristizabal111@gmail.com"
}`,

  verify: `> ./verify_credentials.sh

[OK]  GitHub Profile
      github.com/jmtechquindio

[OK]  LinkedIn Profile
      linkedin.com/in/jorgearistizabal

[OK]  Platzi — Intro to AI (Aug 2026)
      ID: 6f144894-72c4-4431-a384-cd4c8aed2f03

[OK]  Fundación Cognitus (Dec 2026)
      8/9 modules verified · M10 delivered
      curso.cognitus.org/certificados/
      jorge-aristizabal.html`
};

const PROJECTS = [
  {
    id: 'mi-ia-libre',
    category: 'ai',
    stage: { en: 'LOCAL SYSTEM', es: 'SISTEMA LOCAL', cls: 'stage-active' },
    index: 'BUILD_01',
    name: 'Mi IA Libre',
    url: 'https://github.com/jmtechquindio/mi-ia-libre',
    demo: 'https://jmtechquindio.github.io/mi-ia-libre/',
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
    url: '',
    isPrivate: true,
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
    demo: 'https://jmtechquindio.github.io/eventpass-qr/',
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
    demo: 'https://jmtechquindio.github.io/justice-ia/',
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
    demo: 'https://geoarqcol.lat/',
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
    demo: 'https://jmtechquindio.github.io/los-secretos-de-la-montana/',
    desc: {
      en: '2D narrative exploration game architecture inspired by Colombia’s UNESCO Coffee Cultural Landscape (ID 1121). Modular Godot 4.x structure with decoupled GDScript systems and structured JSON territorial knowledge bases.',
      es: 'Arquitectura de videojuego narrativo 2D inspirado en el Paisaje Cultural Cafetero (UNESCO ID 1121). Estructura modular en Godot 4.x con sistemas GDScript desacoplados y base de conocimiento territorial en JSON.'
    },
    stack: ['Godot 4.x', 'GDScript', 'JSON Data', 'Game Design', 'Heritage']
  },
  {
    id: 'road-to-guainia',
    category: 'territory',
    stage: { en: 'PLAYABLE WEB GAME', es: 'JUEGO WEB', cls: 'stage-active' },
    index: 'BUILD_07',
    name: 'Road to Guainía: Aventura Amazónica',
    url: 'https://github.com/jmtechquindio/roadtoguaina',
    demo: 'https://jmtechquindio.github.io/roadtoguaina/',
    image: './assets/road-to-guainia-cover.jpg',
    imageAlt: {
      en: 'Road to Guainía: Aventura Amazónica game cover artwork',
      es: 'Portada del juego Road to Guainía: Aventura Amazónica'
    },
    desc: {
      en: '10-level river adventure and skill web game set in Colombia’s Guainía jungle, navigating rocks, whirlpools, and wildlife. Features a custom TypeScript physics & rendering engine, dynamic audio manager, lore & level-select modals, and mobile touch controls.',
      es: 'Juego web de aventura y habilidad fluvial de 10 niveles en la selva del Guainía (Colombia), sorteando rocas, remolinos y fieras. Incluye motor propio de físicas y renderizado en TypeScript, audio dinámico, modales de historia/niveles y controles táctiles.'
    },
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'Custom Engine', 'Audio API']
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
    dates: 'May 2022 – Jan 2025',
    company: 'Fluvip',
    location: 'QA & AI Automation',
    title: {
      en: 'Junior Developer — QA, Test Automation & AI Models',
      es: 'Junior Developer — QA, Automatización e IA'
    },
    bullets: {
      en: [
        'Automated end-to-end (E2E) tests with Cypress, reducing manual testing efforts by 40%.',
        'Identified and documented 150+ bugs, contributing to a 25% decrease in production issues.',
        'Collaborated with developers to improve Brand Detector and Fluyebot models, boosting model accuracy by 15%.',
        'Enhanced QA processes by defining acceptance criteria and creating test cases, achieving a 20% faster bug resolution rate.',
        'Supported AI and data analysis projects for social media and influencer marketing platforms, increasing customer satisfaction scores by 12%.'
      ],
      es: [
        'Automatización de pruebas end-to-end (E2E) con Cypress, reduciendo el esfuerzo de pruebas manuales en un 40%.',
        'Identificación y documentación de 150+ bugs, contribuyendo a una reducción del 25% en incidencias en producción.',
        'Colaboración con desarrolladores para mejorar los modelos Brand Detector y Fluyebot, aumentando su precisión en un 15%.',
        'Mejora de procesos de QA definiendo criterios de aceptación y casos de prueba, logrando un 20% más de rapidez en la resolución de bugs.',
        'Apoyo en proyectos de IA y análisis de datos para plataformas de social media e influencer marketing, aumentando la satisfacción del cliente en un 12%.'
      ]
    }
  },
  {
    dates: 'TRACK_01',
    company: 'Multi-Agent & RAG',
    location: 'Python · Ollama · LiteLLM',
    title: {
      en: 'Autonomous Local AI Systems',
      es: 'Sistemas de IA Autónomos Locales'
    },
    bullets: {
      en: [
        'Orchestrate multi-role agent pipelines (Researcher -> Builder -> QA Reviewer) running locally with Ollama or free APIs via LiteLLM.',
        'Build lightweight RAG memory indexing .txt, .md, and .pdf files with safe workspace file tools and progressive SKILL.md loading.',
        'Enforce evidence-first legal and technical responses using PostgreSQL + pgvector and hybrid model routing (Groq / Gemini).'
      ],
      es: [
        'Orquestación de pipelines multi-agente (Investigador -> Constructor -> Revisor QA) en local con Ollama o APIs gratuitas vía LiteLLM.',
        'Memoria RAG ligera sobre archivos .txt, .md y .pdf con herramientas seguras y carga progresiva de SKILL.md.',
        'Respuestas basadas en evidencia con PostgreSQL + pgvector y enrutamiento híbrido (Groq / Gemini).'
      ]
    }
  },
  {
    dates: 'TRACK_02',
    company: 'SaaS & Web Builders',
    location: 'React 19 · TypeScript · Supabase',
    title: {
      en: 'Full-Stack Applications & Multimodal Tools',
      es: 'Aplicaciones Full-Stack y Herramientas Multimodales'
    },
    bullets: {
      en: [
        'Build multi-tenant event platforms with signed QR validation, Row-Level Security (RLS), transactional RPCs, and mobile PWA scanners.',
        'Create multimodal website builders ingesting PDFs, voice notes, images, or guided wizards with live sandbox previews.',
        'Apply WCAG AA contrast validation, clean modular TypeScript, and automated tsc + Vite build checks.'
      ],
      es: [
        'Plataformas multievento con QR firmado, seguridad RLS, RPC transaccionales y escáner PWA móvil.',
        'Constructores web multimodales desde PDF, voz, imágenes o asistente guiado con vista previa en sandbox.',
        'Validación de contraste WCAG AA, TypeScript modular y compilaciones automáticas con tsc + Vite.'
      ]
    }
  },
  {
    dates: 'TRACK_03',
    company: 'Bots & Automation',
    location: 'Telegram · FastAPI · Express',
    title: {
      en: 'Workflow Orchestration & Automated QA',
      es: 'Orquestación de Flujos y QA Automatizado'
    },
    bullets: {
      en: [
        'Connect Telegram bots to backend workflows for voice-to-site generation, automated publishing, and outreach pipelines.',
        'Automate verification using Vitest, React Testing Library, Playwright end-to-end tests, and GitHub Actions.',
        'Deploy static web apps with zero-build overhead on GitHub Pages with clean documentation and rollback safety.'
      ],
      es: [
        'Integración de bots de Telegram con flujos backend para generación desde voz, publicación y automatización.',
        'Pruebas automatizadas con Vitest, React Testing Library, Playwright y GitHub Actions.',
        'Despliegues estáticos rápidos en GitHub Pages con documentación clara y rollback seguro.'
      ]
    }
  },
  {
    dates: 'TRACK_04',
    company: 'Architecture & Data',
    location: 'ES Modules · Godot 4.x · JSON',
    title: {
      en: 'Zero-Build Web & Structured Knowledge Systems',
      es: 'Web Sin Compilación y Sistemas de Conocimiento Estructurado'
    },
    bullets: {
      en: [
        'Design fast zero-build SPAs using native HTML5, CSS3 oklch design tokens, and ES Modules.',
        'Structure decoupled JSON territorial and heritage datasets for web platforms and Godot 4.x GDScript architectures.'
      ],
      es: [
        'Diseño de SPAs rápidas sin compilación con HTML5 nativo, tokens CSS oklch y ES Modules.',
        'Modelado de bases de conocimiento JSON desacopladas para web y arquitectura Godot 4.x / GDScript.'
      ]
    }
  }
];

const I18N = {
  en: {
    'a11y.skip': 'Skip to main content',
    'nav.projects': 'Projects',
    'nav.lab': 'Agentic Lab',
    'nav.exp': 'Architecture',
    'nav.cred': 'Credentials',
    'nav.stack': 'Stack',
    'nav.contact': 'Connect',
    'hero.status': 'ARMENIA, QUINDÍO, CO · SOFTWARE DEVELOPMENT, AI AGENTS & AUTOMATION',
    'hero.lead': '4 years building software applications, autonomous local AI agents, multimodal web tools, and automated workflows using Python, TypeScript, React, FastAPI, Supabase, and PostgreSQL.',
    'hero.target': 'Targeting: QA Automation (Cypress / Playwright) · Junior Full-Stack · AI Automation · Remote (UTC-5) · EN / ES',
    'hero.ctaPrimary': 'View Featured Builds',
    'hero.ctaResume': 'Resume (PDF)',
    'hero.ctaSecondary': 'LinkedIn',
    'metrics.expLabel': 'Dev Experience',
    'metrics.buildsLabel': 'Featured Builds',
    'metrics.modulesLabel': 'Verified Deliverables',
    'terminal.hint': 'Select a command tab above to inspect verified profile data',
    'projects.eyebrow': '01 / SELECTED BUILDS & REPOSITORIES',
    'projects.title': 'Applied AI, Full-Stack & Automation Systems',
    'projects.desc': 'Curated repositories built under GitHub (@jmtechquindio), spanning autonomous local AI agents, multimodal web generation, multi-tenant SaaS access control, legal-tech RAG, and territorial platforms.',
    'projects.filterAll': 'All Builds (7)',
    'projects.filterAi': 'AI & Agents',
    'projects.filterFull': 'Full-Stack & SaaS',
    'projects.filterTerr': 'Science & Territory',
    'projects.viewRepo': 'GitHub ↗',
    'projects.viewDemo': 'Live Demo ↗',
    'projects.privateRepo': 'Private Repo',
    'lab.eyebrow': '02 / APPLIED AGENTIC DEVELOPMENT',
    'lab.title': '10-Module Agentic Architecture Lab',
    'lab.desc': 'Structured progression completed through Fundación Cognitus (Curso de Desarrollo Agéntico para Pymes, Dec 2026): 8 of 9 verified deliverables (88.9%) plus the final Module 10 production project delivered.',
    'lab.filterAll': 'All Modules (10)',
    'lab.filterDelivered': 'Delivered (9)',
    'lab.filterPending': 'Unverified (1)',
    'lab.note': 'Data reflects the official Fundación Cognitus certificate issued December 19, 2026. Fundación Cognitus is not an academic institution, and this certificate is a record of attendance rather than an academic degree.',
    'lab.verifyLink': 'Verify certificate status',
    'exp.eyebrow': '03 / EXPERIENCE & ENGINEERING',
    'exp.title': 'Professional QA & Software Engineering Experience',
    'exp.desc': 'Hands-on delivery automating end-to-end tests, improving AI model accuracy, and building modular full-stack and agentic systems.',
    'cred.eyebrow': '04 / EDUCATION & CERTIFICATIONS',
    'cred.title': 'Technical Education & AI Credentials',
    'cred.senaDesc': 'Associate / Technologist degree in Information Systems Analysis and Development covering software engineering, databases, system design, testing, and application deployment.',
    'cred.cognitusDesc': '8 of 9 modules verified (Modules 1–9) plus final project delivered (Module 10). Focused on AI agents, orchestration, memory, tool integration, and automation.',
    'cred.show': 'Show credential',
    'skills.eyebrow': '05 / TECHNICAL STACK',
    'skills.title': 'Core Stack & Engineering Tools',
    'skills.aiTitle': 'AI & Automation',
    'skills.talentTitle': 'Frontend & Mobile Web',
    'skills.energyTitle': 'Backend, Data & QA',
    'contact.eyebrow': '06 / GET IN TOUCH',
    'contact.title': 'Let’s build practical systems & high-impact software.',
    'contact.desc': 'Open to connecting with engineering leaders, founders, and teams building AI agents, workflow automation, and practical full-stack web products.',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied!',
    'contact.sendEmail': 'Send Email ↗',
    'contact.resume': 'Download Resume (PDF) ↓',
    'footer.note': 'Built strictly from verified GitHub repositories & credential records'
  },
  es: {
    'a11y.skip': 'Saltar al contenido principal',
    'nav.projects': 'Proyectos',
    'nav.lab': 'Lab Agéntico',
    'nav.exp': 'Arquitectura',
    'nav.cred': 'Credenciales',
    'nav.stack': 'Stack',
    'nav.contact': 'Contacto',
    'hero.status': 'ARMENIA, QUINDÍO, CO · DESARROLLO DE SOFTWARE, AGENTES DE IA Y AUTOMATIZACIÓN',
    'hero.lead': '4 años construyendo aplicaciones web, agentes autónomos locales de IA, herramientas multimodales y flujos automatizados con Python, TypeScript, React, FastAPI, Supabase y PostgreSQL.',
    'hero.target': 'Buscando: QA Automation (Cypress / Playwright) · Junior Full-Stack · Automatización con IA · Remoto (UTC-5) · ES / EN',
    'hero.ctaPrimary': 'Ver Proyectos Destacados',
    'hero.ctaResume': 'CV ATS (PDF)',
    'hero.ctaSecondary': 'LinkedIn',
    'metrics.expLabel': 'Exp. Desarrollo',
    'metrics.buildsLabel': 'Proyectos Destacados',
    'metrics.modulesLabel': 'Entregables Verificados',
    'terminal.hint': 'Selecciona una pestaña para inspeccionar los datos verificados',
    'projects.eyebrow': '01 / PROYECTOS Y REPOSITORIOS SELECCIONADOS',
    'projects.title': 'Sistemas de IA Aplicada, Full-Stack y Automatización',
    'projects.desc': 'Repositorios seleccionados en GitHub (@jmtechquindio): agentes autónomos locales, generación web multimodal, SaaS multievento de control de acceso, RAG jurídico y plataformas territoriales.',
    'projects.filterAll': 'Todos (7)',
    'projects.filterAi': 'IA y Agentes',
    'projects.filterFull': 'Full-Stack y SaaS',
    'projects.filterTerr': 'Ciencia y Territorio',
    'projects.viewRepo': 'GitHub ↗',
    'projects.viewDemo': 'Demo en vivo ↗',
    'projects.privateRepo': 'Repo privado',
    'lab.eyebrow': '02 / DESARROLLO AGÉNTICO APLICADO',
    'lab.title': 'Laboratorio de Arquitectura Agéntica (10 Módulos)',
    'lab.desc': 'Progresión estructurada en Fundación Cognitus (Curso de Desarrollo Agéntico para Pymes, dic 2026): 8 de 9 entregables verificados (88,9 %) y proyecto final del Módulo 10 entregado.',
    'lab.filterAll': 'Todos (10)',
    'lab.filterDelivered': 'Entregados (9)',
    'lab.filterPending': 'Sin verificar (1)',
    'lab.note': 'Datos tomados del certificado oficial de Fundación Cognitus (19 de diciembre de 2026). Fundación Cognitus no es una entidad académica y este certificado no equivale a un título académico.',
    'lab.verifyLink': 'Verificar estado del certificado',
    'exp.eyebrow': '03 / EXPERIENCIA E INGENIERÍA',
    'exp.title': 'Experiencia Profesional en QA e Ingeniería de Software',
    'exp.desc': 'Entrega práctica automatizando pruebas end-to-end, mejorando precisión de modelos de IA y construyendo sistemas full-stack y agénticos.',
    'cred.eyebrow': '04 / EDUCACIÓN Y CERTIFICACIONES',
    'cred.title': 'Formación Técnica y Credenciales de IA',
    'cred.senaDesc': 'Tecnólogo en Análisis y Desarrollo de Sistemas de la Información (ADSI): ingeniería de software, bases de datos, diseño de sistemas, pruebas y despliegue de aplicaciones.',
    'cred.cognitusDesc': '8 de 9 módulos verificados (Módulos 1–9) más proyecto final entregado (Módulo 10). Enfoque en agentes de IA, orquestación, memoria, herramientas y automatización.',
    'cred.show': 'Ver credencial',
    'skills.eyebrow': '05 / STACK TÉCNICO',
    'skills.title': 'Stack Principal y Herramientas de Ingeniería',
    'skills.aiTitle': 'IA y Automatización',
    'skills.talentTitle': 'Frontend y Web Móvil',
    'skills.energyTitle': 'Backend, Datos y QA',
    'contact.eyebrow': '06 / CONTACTO',
    'contact.title': 'Construyamos sistemas prácticos y software de alto impacto.',
    'contact.desc': 'Abierto a conectar con líderes de ingeniería, fundadores y equipos interesados en agentes de IA, automatización y productos web full-stack.',
    'contact.copy': 'Copiar',
    'contact.copied': '¡Copiado!',
    'contact.sendEmail': 'Enviar Correo ↗',
    'contact.resume': 'Descargar CV (PDF) ↓',
    'footer.note': 'Creado a partir de repositorios de GitHub y credenciales verificadas'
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
  const viewDemo = I18N[currentLang]['projects.viewDemo'];
  const privateRepo = I18N[currentLang]['projects.privateRepo'];
  projectsGrid.innerHTML = filtered
    .map(
      (p) => {
        const contentHtml = `
          <div class="project-body">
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
              <div class="project-footer">
                <span class="mono muted project-handle">@jmtechquindio</span>
                <div class="project-links">
                  ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener noreferrer" class="project-link project-link-live">${viewDemo}</a>` : ''}
                  ${p.isPrivate || !p.url ? `<span class="project-link-muted">${privateRepo}</span>` : `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link">${viewRepo}</a>`}
                </div>
              </div>
            </div>
          </div>
        `;
        if (p.image) {
          return `
            <article class="project-card project-card-featured">
              <div class="project-media">
                <img src="${p.image}" alt="${p.imageAlt[currentLang]}" loading="lazy" />
              </div>
              ${contentHtml}
            </article>
          `;
        }
        return `<article class="project-card">${contentHtml}</article>`;
      }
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
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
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

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const primaryNav = document.getElementById('primary-nav');
if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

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
