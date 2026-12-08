export default {
  meta: {
    title: 'Emil Kramar — Fullstack developer',
    description:
      'Fullstack developer koji radi s Angularom, Nuxtom i NestJS-om — CRM, SaaS i produkti od kraja do kraja, uz AI agente u tijeku rada.',
  },
  nav: {
    work: 'Radovi',
    about: 'O meni',
    experience: 'Iskustvo',
    contact: 'Kontakt',
    cta: 'Javi se',
  },
  hero: {
    eyebrow: 'Fullstack · Angular · Nuxt · NestJS',
    role: 'Fullstack developer',
    summary:
      'Razvijam cjelovite web aplikacije u Angularu, Nuxtu i NestJS-u. Alate umjetne inteligencije koristim kao sastavni dio radnog procesa za brže istraživanje, postavljanje početne strukture projekta i isporuku gotovih rješenja.',
    viewWork: 'Pogledaj radove',
    about: 'O meni',
    available: 'Tražim posao',
  },
  work: {
    title: 'Odabrani radovi',
    openCase: 'Pogledaj case study',
    visitSite: 'Posjeti stranicu',
    projects: [
      {
        title: 'Sentrall',
        eyebrow: 'Osobni projekt · Fullstack SaaS',
        blurb:
          'SaaS koji samostalno gradim — Angular na frontendu, NestJS na backendu. Multi-company platforma s authom/2FA, RBAC-om, billingom i dashboardima.',
        visual: 'SENTRALL',
        tone: 'from-accent-plum/50 via-charcoal to-ink',
        slug: 'sentrall',
        image: '/images/sentrall_dashboard.png',
      },
      {
        title: 'F.A.S.T. RPM',
        eyebrow: 'Electron · Dizajn → CFD → FEA → Print',
        blurb:
          'Desktop aplikacija za cijeli tok od dizajna do printa — Cascade Studio CAD, OpenFOAM aero, CalculiX/Gmsh FEA i Python print sidecar (Moonraker / Bambu), na Electronu, Reactu 19 i Tailwindu.',
        visual: 'F.A.S.T. RPM',
        tone: 'from-accent-ember/50 via-charcoal to-accent-plum/60',
        slug: 'rpm',
        image: '/images/rpm/rpm-dashboard.jpeg',
      },
      {
        title: 'CRM sustav',
        eyebrow: '2022 – 2025',
        blurb:
          'Razvijao sam enterprise CRM od 2022. do 2025. s Angularom, TypeScriptom, RxJS-om i REST API-jima — ponovno iskoristive UI komponente i jasnije poslovne tijekove rada.',
        visual: 'CRM SYSTEM',
        tone: 'from-accent-honey/80 via-accent-coral/60 to-accent-plum/70',
      },
      {
        title: 'SHIELD',
        eyebrow: 'Nuxt 4 · Real-time ops',
        blurb:
          'Vue 3 / Nuxt 4 sučelja s Tailwindom, serverskim rutama i RBAC-om. Mapbox GL, deck.gl, Three.js i Mol* za geoprostorne operacije i molekularnu vizualizaciju.',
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
        'Sentrall je moj SaaS proizvod koji tvrtkama pruža središnje mjesto za upravljanje klijentima, projektima, timom i naplatom. Vodio sam cjelokupan razvoj — od produktnih odluka i arhitekture korisničkog sučelja do API-ja, modela podataka i probne verzije — kako bi poslodavci i regruteri odmah vidjeli kako gradim i isporučujem stvaran proizvod, a ne tek pokaznu vježbu.',
    },
    built: {
      title: 'Što sam napravio',
      items: [
        'Multi-tenant shell: registracija, verifikacija e-pošte, onboarding tvrtke, tenant switcher s JWT-om i izolacijom',
        'Detaljan RBAC: katalog dozvola, opsezi, prilagođene uloge, pozivnice i route guardi',
        'Auth: access/refresh tokeni, 2FA, reset lozinke i verifikacija e-pošte',
        'Stripe billing: besplatno probno razdoblje, planovi i sjedala, Checkout / Customer Portal, webhookovi, soft paywall',
        'CRM: klijenti, kontakti, oznake, aktivnosti, datoteke i spajanje zapisa',
        'Projekti: kanban i Gantt, podzadaci, komentari, praćenje vremena, prekretnice i financije projekta',
        'HR: organigram, prisutnost, odsustva i odobrenja, vještine, radni kalendari, dokumenti',
        'Osobni dashboardi s katalogom widgeta, chat, obavijesti i klijentski portal',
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
        'Otvori live frontend i prijavi se demo računom. Radi u demo načinu s unaprijed pripremljenim podacima, tako da možeš proći kroz produkt bez lokalnog backenda.',
      urlLabel: 'Otvori live demo',
      emailLabel: 'Email',
      passwordLabel: 'Lozinka',
      email: 'ana.demo@sentrall.com',
      password: 'demo',
      url: 'https://sentrall-frontend.vercel.app/auth/login',
    },
  },
  rpm: {
    meta: {
      title: 'F.A.S.T. RPM — Case study · Emil Kramar',
      description:
        'Electron desktop aplikacija za dizajn → CFD → FEA → print — Cascade Studio CAD, OpenFOAM aero, CalculiX/Gmsh FEA i Python print sidecar.',
    },
    hero: {
      eyebrow: 'Desktop produkt · od dizajna do printa',
      title: 'F.A.S.T. RPM',
      summary:
        'Rapid Prototyping and Manufacturing — desktop aplikacija koja vodi geometriju zrakoplova od unosa zahtjeva i CAD-a kroz aero simulaciju, strukturalnu analizu i print, kao jedan pipeline.',
      back: 'Natrag na radove',
    },
    gallery: {
      title: 'Ekrani produkta',
      items: [
        {
          src: '/images/rpm/rpm-dashboard.jpeg',
          alt: 'F.A.S.T. RPM dashboard sa statistikama projekata i Interceptor II pregledom',
          caption: 'Dashboard — središte projekata, broj simulacija i zadnji rad na airframeu.',
        },
        {
          src: '/images/rpm/rpm-cad.jpeg',
          alt: 'F.A.S.T. RPM Studio CAD prikaz multi-rotor airframea',
          caption: 'Studio — uređivanje airframea u 3D-u u Design koraku pipelinea.',
        },
        {
          src: '/images/rpm/rpm-streamlines.jpeg',
          alt: 'F.A.S.T. RPM CFD vizualizacija strujanja s aero očitavanjem',
          caption: 'Simulacija — strujanje zraka oko dizajna s očitavanjem otpora i uzgona u kontekstu.',
        },
      ],
    },
    overview: {
      title: 'Pregled',
      body:
        'RPM je Electron desktop produkt za F.A.S.T. Manufacturing. Pokriva cijeli tok: unos zahtjeva, generiranje i uređivanje geometrije, vanjski aero CFD i strukturalni FEA, zatim slice i slanje print jobova. Solveri se skinu pri prvom postavljanju; projekti i artefakti žive na disku u Electron userData. Radio sam na desktop shellu, Studio UI-ju, IPC ugovorima i načinu na koji se CAD, simulacija i print spajaju u jedan tijek rada.',
    },
    pipeline: {
      title: 'Kako je spojeno',
      items: [
        {
          step: 'Intake',
          body: 'Otvaraš projekt i opišeš što zrakoplov treba raditi. Aplikacija pomaže pretvoriti te ciljeve u prvi 3D oblik spreman za dizajn i simulaciju.',
        },
        {
          step: 'Design / Studio',
          body: 'Taj oblik otvaraš u ugrađenom 3D editoru, podešavaš dijelove i raspored, a sve ostaje u jednom dijeljenom projektu da kasniji koraci uvijek koriste istu geometriju.',
        },
        {
          step: 'CFD',
          body: 'Pokreće se simulacija strujanja zraka oko dizajna — vidiš kako zrak teče te jednostavne vrijednosti za otpor i uzgon, bez izlaska iz aplikacije.',
        },
        {
          step: 'FEA',
          body: 'Zatim strukturalne provjere pokažu kako konstrukcija drži opterećenje. Isti projekt, sljedeći korak u nizu — ne zaseban alat.',
        },
        {
          step: 'Print',
          body: 'Kad je dizajn spreman, aplikacija ga pripremi za 3D print i može poslati job na podržane printere iz istog projekta.',
        },
        {
          step: 'Remote',
          body: 'Po želji, mobilna aplikacija može pokretati isti tok preko sigurne cloud veze — korisno kad nisi za računalom.',
        },
      ],
    },
    built: {
      title: 'Što sam napravio',
      items: [
        'Desktop app shell za više platformi — instalacije za Linux, Windows i macOS',
        'Glavni ekrani produkta: dashboard, unos projekta, 3D studio, postavljanje simulacije i postavke',
        'Sigurna veza između UI-ja i desktop servisa, uz projekte spremljene lokalno na računalu',
        'Ugrađeni 3D editor i viewport za pregled i podešavanje geometrije airframea',
        'Simulacije strujanja i strukture u istom studio toku, s rezultatima prikazanim u kontekstu',
        'Put do printa koji priprema model i šalje job na podržane 3D printere iz projekta',
        'Opcionalni phone remote da se isti tijek rada može pokretati i izvan desktopa',
        'Automatske provjere i testovi da packaging i ključni tokovi ostanu pouzdani kako aplikacija raste',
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
        title: '3D & simulacija',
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
    title: 'O meni',
    lead:
      'Imam više od četiri godine iskustva u razvoju CRM sustava, SaaS platformi i web aplikacija, a svakodnevno radim u Angularu, Nuxtu i NestJS-u. AI agente koristim kao redovan dio posla za brže istraživanje, pripremu temelja projekta i isporuku, dok konačnu odgovornost za arhitekturu, kvalitetu koda i sve što ide u produkciju preuzimam osobno.',
    based: 'Živim i radim u Osijeku, Hrvatska',
    skillsTitle: 'Vještine',
    skills: [
      'Frontend: Angular · Nuxt',
      'Backend: NestJS',
      'Workflow: AI agenti · TypeScript',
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
          'Izrada skalabilnih, responzivnih UI komponenti i suradnja s dizajnom, backendom, QA-om i productom u Agile okruženju.',
        ],
      },
    ],
  },
  contact: {
    title: 'Hajdemo napraviti nešto jasno i dugovječno.',
    email: 'emil.kramar96@gmail.com',
    phone: '095 536 6580',
    linkedin: 'linkedin.com/in/emil-kramar',
    github: 'github.com/emilkramar',
    footerNote: 'Fullstack · Angular · Nuxt · NestJS · AI agenti',
  },
  lang: {
    en: 'EN',
    hr: 'HR',
    switchTo: 'Promijeni jezik',
  },
} as const
