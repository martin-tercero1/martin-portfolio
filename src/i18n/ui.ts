/**
 * Central i18n dictionary. English is the source of truth and the fallback;
 * Spanish mirrors it key-for-key. UI strings live here; long-form project
 * prose lives in the content collection as `*_es` frontmatter fields.
 */

export const languages = { en: "English", es: "Español" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "en";

export const ui = {
  en: {
    "meta.title": "Martin Tercero — Full Stack Developer",
    "meta.description":
      "Full-stack developer in Nicaragua, four years in. I build across the stack — React UI, REST APIs, and the database in between — and ship features a team can trust and hand off. Currently contributing to production systems at Top Floor Marketing.",

    "skip": "Skip to content",

    "nav.work": "work",
    "nav.archive": "archive",
    "nav.stack": "stack",
    "nav.contact": "contact",

    "hero.eyebrow": "Nicaragua · Remote",
    "hero.h1.pre": "I build full-stack features and ",
    "hero.h1.mark": "stay accountable for every one",
    "hero.h1.post": ".",
    "hero.lede":
      "Full-stack developer, four years in — comfortable from the React UI down to the database, and the API in between. I like getting close to the problem: gathering requirements, picking up whatever tech the job needs, and finding a cleaner way through. AI is part of that workflow now — with Claude Code I run a spec → code → test → review pipeline that keeps me accountable for what ships, so the people I work with can focus elsewhere while I handle my piece. Currently contributing to production systems at Top Floor Marketing.",
    "hero.cta.work": "See the work",
    "hero.cta.contact": "Get in touch",
    "hero.cta.resume": "Résumé ↓",
    // Hero JSON values (keys stay English — they're an API artifact).
    "hero.json.role": '"Full Stack Developer"',
    "hero.json.ships": '["frontend", "REST APIs", "databases"]',
    "hero.json.enjoys": '["requirements", "new problems", "new tech"]',
    "hero.json.ai": '"daily — a disciplined tool, not a shortcut"',
    "hero.json.stack": '["Next.js", "NestJS", "Supabase"]',
    "hero.json.based": '"San Marcos, NI"',

    "now.eyebrow": "Currently",
    "now.period": "Feb 2025 — present",
    "now.role": "Backend Developer — Top Floor Marketing",
    "now.award.tag": "MVP 2025",
    "now.award.text": "Awarded most valuable player of the software team.",
    "now.blurb":
      'I work on <span class="text-ink">All-in-Agents</span>, a travel-agency platform (NestJS API + React/Vite client) that launched to production in December 2025. On the backend I\'ve built authentication and agency-based access control, a headless CMS with third-party integrations, a rewards point-redemption system, and transactional email on Prisma over PostgreSQL. On the frontend I\'ve shipped multi-step forms with cross-step validation, the account flow, and shared UI components — plus full English/Spanish internationalization and Sentry monitoring across the live app. Backend to browser, I take features from requirement to production and stand behind what I ship.',
    "now.metric1.value": "Dec 2025",
    "now.metric1.label": "All-in-Agents shipped to production and in daily use",
    "now.metric2.value": "4+",
    "now.metric2.label": "years shipping production software",
    "now.metric3.value": "5+",
    "now.metric3.label": "client sites delivered for US & LATAM businesses",

    "work.eyebrow": "Selected work",
    "work.count": "endpoints",
    "work.tablist": "Selected projects",
    "work.row.problem": "The problem",
    "work.row.built": "What I built",
    "work.row.hard": "What was hard",
    "work.stack": "Stack",
    "work.visit": "Visit site ↗",
    "work.source": "Source ↗",

    "archive.eyebrow": "Archive",
    "archive.count": "earlier builds",
    "archive.intro":
      "Earlier client sites, personal projects, and coursework — kept for range, not weight.",
    "archive.site": "site ↗",
    "archive.code": "code ↗",

    "stack.eyebrow": "Stack",
    "stack.group.backend": "Backend",
    "stack.group.frontend": "Frontend",
    "stack.group.devops": "DevOps & tools",
    "stack.group.languages": "Languages",
    "stack.item.rest": "REST API design",
    "stack.item.auth": "Auth & authorization",
    "stack.item.spanish": "Spanish (native)",
    "stack.item.english": "English (C1)",
    "stack.edu": "Education & certifications",
    "stack.cred1.label": "M.S. Information Systems — Data Analytics",
    "stack.cred1.detail": "Harding University · GPA 3.4",
    "stack.cred2.label": "B.A. Computer Science",
    "stack.cred2.detail": "Harding University · GPA 3.6 · Walton Scholar",
    "stack.cred3.label": "Tableau Desktop Specialist",
    "stack.cred3.detail": "Verify on Credly",
    "stack.cred4.label": "TypeScript · Full Stack JavaScript · Supabase",
    "stack.cred4.detail": "Platzi certifications",

    "contact.eyebrow": "Contact",
    "contact.heading": "Need a full-stack developer you can hand a problem to?",
    "contact.blurb":
      "I'm open to full-time roles and client work — full-stack, remote from Nicaragua 🇳🇮, and comfortable across US time zones in English or Spanish.",
    "contact.resume.label": "Résumé",
    "contact.resume.value": "Download PDF ↓",
    "contact.credit": "Full Stack Developer",
  },
  es: {
    "meta.title": "Martin Tercero — Desarrollador Full Stack",
    "meta.description":
      "Desarrollador full-stack en Nicaragua, cuatro años de experiencia. Construyo en todo el stack — interfaz en React, APIs REST y la base de datos en medio — y entrego funcionalidades en las que un equipo puede confiar y delegar. Actualmente contribuyo a sistemas en producción en Top Floor Marketing.",

    "skip": "Saltar al contenido",

    "nav.work": "trabajo",
    "nav.archive": "archivo",
    "nav.stack": "stack",
    "nav.contact": "contacto",

    "hero.eyebrow": "Nicaragua · Remoto",
    "hero.h1.pre": "Construyo funcionalidades full-stack y ",
    "hero.h1.mark": "respondo por cada una",
    "hero.h1.post": ".",
    "hero.lede":
      "Desarrollador full-stack, cuatro años de experiencia — cómodo desde la interfaz en React hasta la base de datos, y la API que va en medio. Me gusta acercarme al problema: levantar requisitos, aprender la tecnología que el trabajo pida y encontrar un camino más limpio. La IA hoy es parte de ese flujo — con Claude Code sigo un pipeline de spec → código → pruebas → revisión que me mantiene responsable de lo que sale a producción, para que las personas con las que trabajo puedan enfocarse en otra cosa mientras yo me encargo de mi parte. Actualmente contribuyo a sistemas en producción en Top Floor Marketing.",
    "hero.cta.work": "Ver el trabajo",
    "hero.cta.contact": "Conversemos",
    "hero.cta.resume": "CV ↓",
    "hero.json.role": '"Desarrollador Full Stack"',
    "hero.json.ships": '["frontend", "APIs REST", "bases de datos"]',
    "hero.json.enjoys": '["requisitos", "problemas nuevos", "tecnología nueva"]',
    "hero.json.ai": '"a diario — una herramienta con criterio, no un atajo"',
    "hero.json.stack": '["Next.js", "NestJS", "Supabase"]',
    "hero.json.based": '"San Marcos, NI"',

    "now.eyebrow": "Actualmente",
    "now.period": "feb 2025 — presente",
    "now.role": "Desarrollador Backend — Top Floor Marketing",
    "now.award.tag": "MVP 2025",
    "now.award.text": "Reconocido como el jugador más valioso del equipo de software.",
    "now.blurb":
      'Trabajo en <span class="text-ink">All-in-Agents</span>, una plataforma para agencias de viajes (API en NestJS + cliente en React/Vite) que salió a producción en diciembre de 2025. En el backend he construido la autenticación y el control de acceso por agencia, un CMS headless con integraciones de terceros, un sistema de canje de puntos de recompensa y correo transaccional sobre Prisma y PostgreSQL. En el frontend he entregado formularios de varios pasos con validación entre pasos, el flujo de cuenta y componentes de UI compartidos — además de la internacionalización completa en inglés/español y el monitoreo con Sentry en toda la app en vivo. Del backend al navegador, llevo las funcionalidades del requisito a producción y respondo por lo que entrego.',
    "now.metric1.value": "Dic 2025",
    "now.metric1.label": "All-in-Agents en producción y en uso diario",
    "now.metric2.value": "4+",
    "now.metric2.label": "años entregando software en producción",
    "now.metric3.value": "5+",
    "now.metric3.label": "sitios de clientes entregados para empresas de EE. UU. y LATAM",

    "work.eyebrow": "Trabajo seleccionado",
    "work.count": "endpoints",
    "work.tablist": "Proyectos seleccionados",
    "work.row.problem": "El problema",
    "work.row.built": "Lo que construí",
    "work.row.hard": "Lo difícil",
    "work.stack": "Stack",
    "work.visit": "Visitar sitio ↗",
    "work.source": "Código ↗",

    "archive.eyebrow": "Archivo",
    "archive.count": "proyectos anteriores",
    "archive.intro":
      "Sitios de clientes, proyectos personales y trabajos de universidad anteriores — aquí por rango, no por peso.",
    "archive.site": "sitio ↗",
    "archive.code": "código ↗",

    "stack.eyebrow": "Stack",
    "stack.group.backend": "Backend",
    "stack.group.frontend": "Frontend",
    "stack.group.devops": "DevOps y herramientas",
    "stack.group.languages": "Idiomas",
    "stack.item.rest": "Diseño de APIs REST",
    "stack.item.auth": "Autenticación y autorización",
    "stack.item.spanish": "Español (nativo)",
    "stack.item.english": "Inglés (C1)",
    "stack.edu": "Educación y certificaciones",
    "stack.cred1.label": "M.S. en Sistemas de Información — Analítica de Datos",
    "stack.cred1.detail": "Harding University · GPA 3.4",
    "stack.cred2.label": "Lic. en Ciencias de la Computación",
    "stack.cred2.detail": "Harding University · GPA 3.6 · Becario Walton",
    "stack.cred3.label": "Tableau Desktop Specialist",
    "stack.cred3.detail": "Verificar en Credly",
    "stack.cred4.label": "TypeScript · Full Stack JavaScript · Supabase",
    "stack.cred4.detail": "Certificaciones de Platzi",

    "contact.eyebrow": "Contacto",
    "contact.heading": "¿Buscas un desarrollador full-stack a quien encargarle un problema?",
    "contact.blurb":
      "Estoy abierto a puestos de tiempo completo y a trabajo con clientes — full-stack, remoto desde Nicaragua 🇳🇮 y cómodo en los husos horarios de EE. UU., en inglés o español.",
    "contact.resume.label": "CV",
    "contact.resume.value": "Descargar PDF ↓",
    "contact.credit": "Desarrollador Full Stack",
  },
} as const;

export type UIKey = keyof (typeof ui)["en"];

/** Returns a translator bound to `lang`, falling back to English per key. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Pick a localized content field, falling back to the English value. */
export function pick(lang: Lang, en: string, es?: string): string {
  return lang === "es" && es ? es : en;
}

/** Home path for a locale (English is unprefixed). */
export function localeHome(lang: Lang): string {
  return lang === "es" ? "/es/" : "/";
}
