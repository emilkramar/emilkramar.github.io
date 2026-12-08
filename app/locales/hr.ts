export default {
  meta: {
    title: 'Emil Kramar — Fullstack developer',
    description:
      'Fullstack NestJS developer iz Osijeka. Frontend: Angular i Nuxt, backend: NestJS — CRM, SaaS i e-commerce.',
  },
  nav: {
    work: 'Radovi',
    about: 'O meni',
    experience: 'Iskustvo',
    contact: 'Kontakt',
    cta: 'Javi se',
  },
  hero: {
    eyebrow: 'Fullstack NestJS developer · Osijek',
    role: 'Fullstack developer',
    summary:
      'Fullstack developer fokusiran na NestJS backend, uz Angular i Nuxt na frontendu — CRM, SaaS i e-commerce od kraja do kraja.',
    viewWork: 'Pogledaj radove',
    about: 'O meni',
    available: 'Tražim posao',
  },
  work: {
    title: 'Odabrani radovi',
    eyebrow: 'Stvarni proizvodi, isporučeno',
    projects: [
      {
        title: 'Sentrall',
        eyebrow: 'Osobni projekt · Fullstack SaaS',
        blurb:
          'SaaS koji samostalno kreiram — Angular na frontendu, NestJS na backendu. Multi-company platforma s auth/2FA, RBAC-om, billingom i dashboardima.',
        visual: 'SENTRALL',
        tone: 'from-accent-plum/50 via-charcoal to-ink',
        slug: 'sentrall',
        image: '/images/sentrall_dashboard.png',
      },
      {
        title: 'CRM sustav',
        eyebrow: '2022 – 2025',
        blurb:
          'Razvijao sam enterprise CRM od 2022. do 2025. s Angularom, TypeScriptom, RxJS-om i REST API-jima — ponovno iskoristive UI komponente i jasniji poslovni workflowi.',
        visual: 'CRM SYSTEM',
        tone: 'from-accent-honey/80 via-accent-coral/60 to-accent-plum/70',
      },
      {
        title: 'SHIELD',
        eyebrow: 'Nuxt 4 · Real-time ops',
        blurb:
          'Vue 3 / Nuxt 4 sučelja s Tailwindom, server rutama i RBAC-om. Mapbox GL, deck.gl, Three.js i Mol* za geospatial operacije i molekularnu vizualizaciju.',
        visual: 'SHIELD',
        tone: 'from-accent-marigold/70 via-accent-honey/50 to-accent-ember/40',
      },
    ],
  },
  sentrall: {
    meta: {
      title: 'Sentrall — Case study · Emil Kramar',
      description:
        'Osobni fullstack SaaS koji samostalno gradim u Angularu i NestJS-u — multi-tenant auth, RBAC, Stripe billing, CRM, projekti, HR i klijentski portal.',
    },
    hero: {
      eyebrow: 'Osobni projekt · gradim sam',
      title: 'Sentrall',
      summary:
        'Multi-tenant poslovna platforma koju dizajniram i gradim od kraja do kraja — Angular na frontendu, NestJS na backendu. Auth, billing, CRM, projekti, HR, dashboardi i klijentski portal u jednom produktu.',
      liveDemo: 'Live demo',
      back: 'Natrag na radove',
      openCase: 'Pogledaj case study',
    },
    overview: {
      title: 'Pregled',
      body:
        'Sentrall je moj SaaS: tvrtke dobivaju workspace za klijente, projekte, ljude i naplatu. Vodim cijeli stack — produktne odluke, UI arhitekturu, API, model podataka i demo iskustvo — da recruiteri vide kako isporučujem stvaran produkt, ne samo tutorial.',
    },
    built: {
      title: 'Što sam napravio',
      items: [
        'Multi-tenant shell: registracija, verifikacija emaila, onboarding tvrtke, tenant switcher s JWT-om i izolacijom',
        'Detaljan RBAC: katalog permisija, scopeovi, custom role, invitei i route guardi',
        'Auth: access/refresh tokeni, 2FA, reset lozinke i verifikacija emaila',
        'Stripe billing: free trial, planovi i sjedala, Checkout / Customer Portal, webhookovi, soft paywall',
        'CRM: klijenti, kontakti, tagovi, aktivnosti, datoteke i merge',
        'Projekti: kanban i Gantt, podzadaci, komentari, time tracking, milestonei i financije projekta',
        'HR: organigram, prisutnost, odsustva i odobrenja, skillovi, radni kalendari, dokumenti',
        'Osobni dashboardi s katalogom widgeta, chat, notifikacije i klijentski portal',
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
          'Gridster dashboardi',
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
      title: 'Isprobaj demo',
      body:
        'Otvori live frontend i prijavi se demo računom. Radi u demo načinu sa seed podacima, tako da možeš proći kroz produkt bez lokalnog backenda.',
      urlLabel: 'Otvori live demo',
      emailLabel: 'Email',
      passwordLabel: 'Lozinka',
      email: 'ana.demo@sentrall.com',
      password: 'demo',
      url: 'https://sentrall-frontend.vercel.app/auth/login',
    },
  },
  about: {
    title: 'O meni',
    lead:
      'Imam 4+ godine iskustva. Radio sam na CRM sustavu, raznim one-pager web stranicama i webshopovima s Nuxtom i WordPressom, te kreiram SaaS kao fullstack developer — frontend u Angularu, backend u NestJS-u.',
    based: 'Živim i radim u Osijeku, Hrvatska',
    skillsTitle: 'Vještine',
    skills: [
      'Frontend: Angular · Nuxt',
      'Backend: NestJS',
      'Također: WordPress · TypeScript',
    ],
    languagesTitle: 'Jezici',
    languages: ['Hrvatski', 'Engleski'],
  },
  experience: {
    title: 'Iskustvo',
    items: [
      {
        company: 'Gauss',
        role: 'Software engineer',
        period: '08/2022 – danas · Osijek',
        points: [
          'Razvoj i održavanje enterprise CRM značajki s Angularom, TypeScriptom, RxJS-om, REST API-jima, Angular Materialom i PrimeNG-om.',
          'Izrada SEO-prijateljskih web stranica, one-pagera i online trgovina s Nuxtom (uključujući Nuxt 4), Vue.js-om, SCSS-om i WordPressom.',
          'Integracija Mapboxa, MolStara, Three.js-a i GSAP-a za karte, 3D vizualizaciju i animacije u Nuxt aplikacijama.',
          'Skalabilne, responzivne UI komponente i suradnja s dizajnom, backendom, QA-om i productom u Agile okruženju.',
        ],
      },
    ],
  },
  contact: {
    title: 'Hajde da napravimo nešto jasno i dugovječno.',
    email: 'emil.kramar96@gmail.com',
    phone: '095 536 6580',
    linkedin: 'linkedin.com/in/emil-kramar',
    github: 'github.com/emilkramar',
    footerNote: 'Fullstack developer · Angular · Nuxt · NestJS',
  },
  lang: {
    en: 'EN',
    hr: 'HR',
    switchTo: 'Promijeni jezik',
  },
} as const
