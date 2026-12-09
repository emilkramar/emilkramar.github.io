export default {
  meta: {
    title: 'Emil Kramar — Fullstack Developer',
    description:
      'Fullstack developer shipping with Angular, Nuxt, and NestJS — CRM, SaaS, and product work end to end, with AI agents in the workflow.',
  },
  nav: {
    work: 'Work',
    about: 'About',
    experience: 'Experience',
    contact: 'Contact',
    cta: 'Get in touch',
  },
  hero: {
    eyebrow: 'Fullstack · Angular · Nuxt · NestJS',
    role: 'Fullstack Developer',
    summary:
      'I build products end to end across Angular, Nuxt, and NestJS — and I use AI agents as part of how I design, ship, and iterate faster.',
    viewWork: 'View work',
    about: 'About me',
    available: 'Open to work',
  },
  work: {
    title: 'Selected work',
    openCase: 'View case study',
    visitSite: 'Visit site',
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
        title: 'F.A.S.T. RPM',
        eyebrow: 'Electron · Design → CFD → FEA → Print',
        blurb:
          'Desktop app for the full design-to-print loop — Cascade Studio CAD, OpenFOAM aero, CalculiX/Gmsh FEA, and a Python print sidecar (Moonraker / Bambu), built with Electron, React 19, and Tailwind.',
        visual: 'F.A.S.T. RPM',
        tone: 'from-accent-ember/50 via-charcoal to-accent-plum/60',
        slug: 'rpm',
        image: '/images/rpm/rpm-dashboard.jpeg',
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
        tone: 'from-accent-ember/85 via-charcoal to-ink',
        href: 'https://prepaireshield.com/',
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
  rpm: {
    meta: {
      title: 'F.A.S.T. RPM — Case study · Emil Kramar',
      description:
        'Electron desktop app for design → CFD → FEA → print — Cascade Studio CAD, OpenFOAM aero, CalculiX/Gmsh FEA, and a Python print sidecar.',
    },
    hero: {
      eyebrow: 'Desktop product · design to print',
      title: 'F.A.S.T. RPM',
      summary:
        'Rapid Prototyping and Manufacturing — a desktop app that takes aircraft geometry from intake and CAD through aero simulation, structural analysis, and print, wired as one pipeline.',
      back: 'Back to work',
    },
    gallery: {
      title: 'Product screens',
      items: [
        {
          src: '/images/rpm/rpm-dashboard.jpeg',
          alt: 'F.A.S.T. RPM dashboard with project stats and Interceptor II preview',
          caption: 'Dashboard — project hub, simulation counts, and recent airframe work.',
        },
        {
          src: '/images/rpm/rpm-cad.jpeg',
          alt: 'F.A.S.T. RPM Studio CAD view of a multi-rotor airframe',
          caption: 'Studio — edit the airframe in 3D on the Design step of the pipeline.',
        },
        {
          src: '/images/rpm/rpm-streamlines.jpeg',
          alt: 'F.A.S.T. RPM CFD streamlines visualization with aero readout',
          caption: 'Simulation — airflow around the design with drag and lift readouts in context.',
        },
      ],
    },
    overview: {
      title: 'Overview',
      body:
        'RPM is an Electron desktop product for F.A.S.T. Manufacturing. It owns the full loop: capture requirements, generate and edit geometry, run external-aero CFD and structural FEA, then slice and send print jobs. Solvers download on first setup; projects and artifacts live on disk under Electron userData. I worked on the desktop shell, Studio UI, IPC contracts, and how CAD, simulation, and print plug into one workflow.',
    },
    pipeline: {
      title: 'How it connects',
      items: [
        {
          step: 'Intake',
          body: 'You start a project and describe what the aircraft needs to do. The app helps turn those goals into a first 3D shape ready for design and simulation.',
        },
        {
          step: 'Design / Studio',
          body: 'You open that shape in the built-in 3D editor, adjust parts and layout, and keep one shared project file set so later steps always use the same geometry.',
        },
        {
          step: 'CFD',
          body: 'Airflow simulation runs on the design so you can see how air moves around it, plus simple readouts for drag and lift — without leaving the app.',
        },
        {
          step: 'FEA',
          body: 'Next, structural checks show how the airframe holds up under load. Same project, next step in the line — not a separate tool.',
        },
        {
          step: 'Print',
          body: 'When the design is ready, the app prepares it for 3D printing and can send the job to supported printers from that same project.',
        },
        {
          step: 'Remote',
          body: 'Optionally, a phone app can drive the same workflow over a secure cloud link — useful when you are away from the desktop.',
        },
      ],
    },
    built: {
      title: 'What I built',
      items: [
        'Cross-platform desktop app shell — installable builds for Linux, Windows, and macOS',
        'Main product screens: dashboard, project intake, 3D studio, simulation setup, and settings',
        'Secure bridge between the UI and desktop services, with projects saved locally on the machine',
        'In-app 3D editor and viewport so engineers can inspect and adjust airframe geometry',
        'Airflow and structural simulation wired into the same studio flow, with results shown in context',
        'Print path that prepares the model and sends jobs to supported 3D printers from the project',
        'Optional phone remote so the same workflow can be driven away from the desktop',
        'Automated checks and tests so packaging and core flows stay reliable as the app grows',
      ],
    },
    stack: {
      title: 'Tech stack',
      desktop: {
        title: 'Desktop & UI',
        items: [
          'Electron 35',
          'electron-vite · electron-builder',
          'React 19',
          'React Router (hash)',
          'Tailwind CSS v4',
          'shadcn/ui',
          'Zustand · TanStack Query',
          'React Hook Form + Zod',
        ],
      },
      simulation: {
        title: '3D & simulation',
        items: [
          'Three.js · React Three Fiber',
          'Cascade Studio (cascade-core)',
          '@xyflow/react',
          'OpenFOAM v2506',
          'CalculiX + Gmsh',
          'Ollama (intake agent)',
        ],
      },
      print: {
        title: 'Print & remote',
        items: [
          'Python · FastAPI sidecar',
          'fastrapid-print',
          'Moonraker / Bambu',
          'Outbound Spark agent',
          'Cloud pairing · Flutter remote',
        ],
      },
    },
  },
  about: {
    title: 'About me',
    lead:
      'I have more than four years of experience developing CRM systems, SaaS platforms, and web applications, and I work daily with Angular, Nuxt, and NestJS. I use AI agents as a regular part of my work for faster research, project scaffolding, and delivery, while I personally retain final responsibility for architecture, code quality, and everything that ships to production.',
    based: 'Based in Osijek, Croatia',
    skillsTitle: 'Skills',
    skills: [
      'Frontend: Angular · Nuxt',
      'Backend: NestJS',
      'Workflow: AI agents · TypeScript',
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
    footerNote: 'Fullstack · Angular · Nuxt · NestJS · AI agents',
  },
  lang: {
    en: 'EN',
    hr: 'HR',
    switchTo: 'Switch language',
  },
} as const
