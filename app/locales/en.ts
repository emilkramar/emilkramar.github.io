export default {
  meta: {
    title: 'Emil Kramar — Fullstack Developer',
    description:
      'Fullstack NestJS developer based in Osijek. Frontend with Angular and Nuxt, backend with NestJS — CRM, SaaS, and e-commerce.',
  },
  nav: {
    work: 'Work',
    about: 'About',
    experience: 'Experience',
    contact: 'Contact',
    cta: 'Get in touch',
  },
  hero: {
    eyebrow: 'Fullstack NestJS developer · Osijek',
    role: 'Fullstack Developer',
    summary:
      'Fullstack developer focused on NestJS backends with Angular and Nuxt on the frontend — shipping CRM, SaaS, and e-commerce end to end.',
    viewWork: 'View work',
    about: 'About me',
    available: 'Open to work',
  },
  work: {
    title: 'Selected work',
    eyebrow: 'Real products, shipped',
    projects: [
      {
        title: 'Sentrall',
        eyebrow: 'Personal project · Fullstack SaaS',
        blurb:
          'SaaS I’m building myself — Angular on the frontend, NestJS on the backend. Multi-company platform with auth/2FA, RBAC, billing, and dashboards.',
        visual: 'SENTRALL',
        tone: 'from-accent-plum/50 via-charcoal to-ink',
        slug: 'sentrall',
        image: '/images/sentrall_dashboard.png',
      },
      {
        title: 'CRM system',
        eyebrow: '2022 – 2025',
        blurb:
          'Developed an enterprise CRM from 2022 to 2025 with Angular, TypeScript, RxJS, and REST APIs — reusable UI components and clearer business workflows.',
        visual: 'CRM SYSTEM',
        tone: 'from-accent-honey/80 via-accent-coral/60 to-accent-plum/70',
      },
      {
        title: 'SHIELD',
        eyebrow: 'Nuxt 4 · Real-time ops',
        blurb:
          'Vue 3 / Nuxt 4 interfaces with Tailwind, server routes, and RBAC. Mapbox GL, deck.gl, Three.js, and Mol* for geospatial ops and molecular visualization.',
        visual: 'SHIELD',
        tone: 'from-accent-marigold/70 via-accent-honey/50 to-accent-ember/40',
      },
    ],
  },
  sentrall: {
    meta: {
      title: 'Sentrall — Case study · Emil Kramar',
      description:
        'Personal fullstack SaaS built solo with Angular and NestJS — multi-tenant auth, RBAC, Stripe billing, CRM, projects, HR, and a client portal.',
    },
    hero: {
      eyebrow: 'Personal project · built solo',
      title: 'Sentrall',
      summary:
        'A multi-tenant business platform I design and build end to end — Angular on the frontend, NestJS on the backend. Auth, billing, CRM, projects, HR, dashboards, and a client portal in one product.',
      liveDemo: 'Live demo',
      back: 'Back to work',
      openCase: 'View case study',
    },
    overview: {
      title: 'Overview',
      body:
        'Sentrall is my own SaaS: companies get a workspace for clients, projects, people, and billing. I own the full stack — product decisions, UI architecture, API design, data model, and demo experience — so recruiters can see how I ship a real product, not just a tutorial.',
    },
    built: {
      title: 'What I built',
      items: [
        'Multi-tenant shell: register, email verify, company onboarding, tenant switcher with JWT and tenant isolation',
        'Fine-grained RBAC: permission catalog, scopes, custom roles, invites, and route-level guards',
        'Auth hardening: access/refresh tokens, 2FA, password reset, and email verification flows',
        'Stripe billing: free trial, plans and seats, Checkout / Customer Portal, webhooks, soft paywall',
        'CRM: clients, contacts, tags, activities, files, and merge workflows',
        'Projects: kanban and Gantt, subtasks, comments, time tracking, milestones, and project finances',
        'HR: org chart, presence, leave policies and approvals, skills, work calendars, documents',
        'Personal dashboards with a permission-aware widget catalog, plus chat, notifications, and a client-facing portal',
      ],
    },
    stack: {
      title: 'Tech stack',
      frontend: {
        title: 'Frontend',
        items: [
          'Angular 22',
          'Tailwind CSS v4',
          'Spartan / Helm UI',
          'Transloco (EN / HR / DE / FR)',
          'Gridster dashboards',
          'Socket.IO client',
        ],
      },
      backend: {
        title: 'Backend',
        items: [
          'NestJS 12',
          'PostgreSQL + Prisma',
          'JWT + Passport',
          'Stripe',
          'Socket.IO',
          'Swagger · Zod · scheduled jobs',
        ],
      },
    },
    demo: {
      title: 'Try the demo',
      body:
        'Open the live frontend and sign in with the demo account. It runs in demo mode with seeded sample data so you can click through the product without a local backend.',
      urlLabel: 'Open live demo',
      emailLabel: 'Email',
      passwordLabel: 'Password',
      email: 'ana.demo@sentrall.com',
      password: 'demo',
      url: 'https://sentrall-frontend.vercel.app/auth/login',
    },
  },
  about: {
    title: 'About me',
    lead:
      'I have 4+ years of experience. I’ve worked on a CRM system, various one-pager websites and webshops with Nuxt and WordPress, and I build SaaS as a fullstack developer — Angular on the frontend, NestJS on the backend.',
    based: 'Based in Osijek, Croatia',
    skillsTitle: 'Skills',
    skills: [
      'Frontend: Angular · Nuxt',
      'Backend: NestJS',
      'Also: WordPress · TypeScript',
    ],
    languagesTitle: 'Languages',
    languages: ['Croatian', 'English'],
  },
  experience: {
    title: 'Experience',
    items: [
      {
        company: 'Gauss',
        role: 'Software engineer',
        period: '08/2022 – Present · Osijek',
        points: [
          'Built and maintained enterprise CRM features with Angular, TypeScript, RxJS, REST APIs, Angular Material, and PrimeNG.',
          'Developed SEO-friendly websites, one-pagers, and online stores with Nuxt (including Nuxt 4), Vue.js, SCSS, and WordPress.',
          'Integrated Mapbox, MolStar, Three.js, and GSAP for maps, 3D visualization, and animation in Nuxt apps.',
          'Shipped scalable, responsive UI components and collaborated across design, backend, QA, and product in Agile.',
        ],
      },
    ],
  },
  contact: {
    title: 'Let’s build something clear and lasting.',
    email: 'emil.kramar96@gmail.com',
    phone: '095 536 6580',
    linkedin: 'linkedin.com/in/emil-kramar',
    github: 'github.com/emilkramar',
    footerNote: 'Fullstack developer · Angular · Nuxt · NestJS',
  },
  lang: {
    en: 'EN',
    hr: 'HR',
    switchTo: 'Switch language',
  },
} as const
