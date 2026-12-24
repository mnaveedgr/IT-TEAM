import heroOfficeImg from '../assets/images/hero_it_team_office_1798103095956.jpg';
import manufacturingWarehouseImg from '../assets/images/manufacturing_warehouse_it_1798103093816.jpg';
import serviceDeskImg from '../assets/images/service_day_to_day_support_1798103095051.jpg';
import teamPortraitImg from '../assets/images/about_small_team_portrait_1798103095275.jpg';

export type Locale = 'en' | 'fr';

export const IMAGE_ASSETS = {
  heroOffice: heroOfficeImg,
  manufacturingWarehouse: manufacturingWarehouseImg,
  serviceDesk: serviceDeskImg,
  teamPortrait: teamPortraitImg,
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  outcome: string;
  included: string[];
  detailHeading: string;
  detailText: string;
}

export interface PlanItem {
  id: string;
  name: string;
  tagline: string;
  monthlyPerUser: number;
  annualPerUser: number;
  recommendedFor: string;
  features: string[];
  highlight?: boolean;
}

export interface CopyContent {
  metaTitle: string;
  brandName: string;
  nav: {
    services: string;
    pricing: string;
    about: string;
    contact: string;
    langSwitch: string;
    langSwitchAria: string;
    bookCall: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    caption: string;
    strip: Array<{
      label: string;
      value: string;
    }>;
  };
  services: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    toggleShow: string;
    toggleHide: string;
    imageAlt: string;
    items: ServiceItem[];
  };
  manufacturing: {
    sectionLabel: string;
    heading: string;
    intro: string;
    imageAlt: string;
    pillars: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    otherIndustriesLead: string;
    otherIndustriesList: string;
    cta: string;
  };
  pricing: {
    sectionLabel: string;
    heading: string;
    intro: string;
    billingLabel: string;
    monthly: string;
    annual: string;
    annualNote: string;
    estimatorTitle: string;
    estimatorSubtitle: string;
    employeesLabel: string;
    employeesSuffix: string;
    estimatedTotalLabel: string;
    perMonth: string;
    perUserMonth: string;
    recommendedTag: string;
    includedHeading: string;
    secondaryCta: string;
    primaryCta: string;
    finePrint: string;
    plans: PlanItem[];
  };
  processAndAbout: {
    processLabel: string;
    processHeading: string;
    processIntro: string;
    steps: Array<{
      number: string;
      title: string;
      timeframe: string;
      description: string;
    }>;
    aboutLabel: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    imageAlt: string;
    quoteText: string;
    quoteAuthor: string;
    quoteRole: string;
    quoteMeta: string;
  };
  finalCta: {
    heading: string;
    intro: string;
    primaryCta: string;
    secondaryNote: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
  };
  footer: {
    tagline: string;
    services: string;
    pricing: string;
    about: string;
    contact: string;
    privacy: string;
    langLink: string;
    copyright: string;
  };
  booking: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    teamSizeLabel: string;
    languageLabel: string;
    dayLabel: string;
    timeLabel: string;
    topicLabel: string;
    topicPlaceholder: string;
    days: string[];
    times: string[];
    submit: string;
    cancel: string;
    validationError: string;
    emailError: string;
    confirmTitle: string;
    confirmBody: string;
    confirmSummaryDay: string;
    confirmSummaryLang: string;
    confirmDone: string;
  };
  privacyModal: {
    title: string;
    updated: string;
    paragraphs: Array<{
      heading: string;
      body: string;
    }>;
    close: string;
  };
}

export const COPY: Record<Locale, CopyContent> = {
  en: {
    metaTitle: 'Your IT Team — IT support from people who know your business',
    brandName: 'Your IT Team',
    nav: {
      services: 'Services',
      pricing: 'Pricing',
      about: 'About',
      contact: 'Contact',
      langSwitch: 'FR',
      langSwitchAria: 'Passer en français',
      bookCall: 'Book a 15-minute call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Managed IT for teams of 10 to 50',
      headline: 'IT support from people who know your business.',
      intro:
        'We help small businesses manage their computers, protect their systems, and get more out of Microsoft 365.',
      primaryCta: 'Book a 15-minute call',
      secondaryCta: 'See pricing',
      imageAlt:
        'An approachable IT specialist reviewing a laptop together with a small business operations manager at a sunlit wooden desk.',
      caption: 'Same dedicated technicians every time you call — in English or French.',
      strip: [
        {label: 'Best fit', value: '10 to 50 employees'},
        {label: 'Coverage', value: 'Remote & on-site'},
        {label: 'Languages', value: 'English & Français'},
        {label: 'Agreement', value: 'Simple monthly rate'},
      ],
    },
    services: {
      sectionLabel: 'What we take care of',
      heading: 'Three areas handled by one dependable team.',
      subheading:
        'No rotating call centres or confusing tickets. We document your setup, keep it running cleanly, and explain changes in plain language.',
      toggleShow: 'See what is included',
      toggleHide: 'Hide details',
      imageAlt:
        'A friendly IT technician handing a freshly prepared laptop to a colleague beside a clean dual-monitor desk.',
      items: [
        {
          id: 'day-to-day',
          number: '01',
          title: 'Day-to-day IT support',
          summary:
            'Fast, friendly help when a laptop slows down, a printer stops talking to the network, or a new hire starts Monday morning.',
          outcome: 'Your staff stay productive without losing half a day troubleshooting.',
          detailHeading: 'What we handle each week',
          detailText:
            'We keep a plain-English map of your computers, Wi-Fi, printers, and software licenses so issues get solved quickly the first time.',
          included: [
            'Phone, email, and remote helpdesk with real local technicians',
            'On-site visits when hands-on hardware help is needed',
            'New employee laptop setup and clean offboarding',
            'Automated updates, patching, and workstation health checks',
            'Vendor coordination for internet, phones, and copiers',
          ],
        },
        {
          id: 'cybersecurity',
          number: '02',
          title: 'Cybersecurity',
          summary:
            'Practical protection against phishing, ransomware, and lost devices — configured quietly in the background without slowing your team down.',
          outcome: 'Fewer security headaches and documented backups you can actually rely on.',
          detailHeading: 'Built for small business risk',
          detailText:
            'We focus on the controls that prevent 99% of everyday disruptions and satisfy cyber-insurance renewals without enterprise bloat.',
          included: [
            'Managed endpoint protection and suspicious-activity monitoring',
            'Multi-factor authentication (MFA) rollout and email filtering',
            'Automated encrypted backups with regular restore testing',
            'Short, practical phishing awareness tips for your staff',
          ],
        },
        {
          id: 'microsoft-365',
          number: '03',
          title: 'Microsoft 365',
          summary:
            'Clean setup and ongoing administration for Outlook, Teams, SharePoint, and OneDrive so files stay easy to find and safely shared.',
          outcome: 'Stop paying for unused licenses or hunting across scattered folders.',
          detailHeading: 'Make better use of tools you already own',
          detailText:
            'Most 10–50 person teams only use a fraction of Microsoft 365. We organize permissions, backups, and Teams workspaces around how you actually work.',
          included: [
            'License right-sizing and monthly user administration',
            'SharePoint and OneDrive folder cleanup with clear permissions',
            'Microsoft 365 cloud backup for mail, Teams, and documents',
            'Shared mailboxes, calendar setup, and mobile device access',
          ],
        },
      ],
    },
    manufacturing: {
      sectionLabel: 'Sector focus',
      heading: 'Practical IT support for manufacturing and distribution.',
      intro:
        'Keep your office, warehouse, and production teams connected and supported.',
      imageAlt:
        'An operations manager walking with a tablet through a bright, organized manufacturing and distribution warehouse with a glass office mezzanine in the background.',
      pillars: [
        {
          number: '01',
          title: 'Office & admin desks',
          description:
            'Reliable accounting workstations, ERP access, and Microsoft 365 email so quotes, invoicing, and purchasing never stall.',
        },
        {
          number: '02',
          title: 'Warehouse & shipping floors',
          description:
            'Strong Wi-Fi coverage across steel racking, barcode scanners, label printers, and rugged tablets built for daily movement.',
        },
        {
          number: '03',
          title: 'Production floor continuity',
          description:
            'Cleanly segmented networks, tested local backups, and rapid swap plans so a single PC failure does not pause a shift.',
        },
      ],
      otherIndustriesLead: 'Also supporting local small businesses:',
      otherIndustriesList:
        'Accounting & legal firms · Engineering & trades · Health clinics · Professional offices',
      cta: 'Book a 15-minute call',
    },
    pricing: {
      sectionLabel: 'Pricing',
      heading: 'Straightforward monthly IT support.',
      intro: 'See what’s included and how we build a plan around your business.',
      billingLabel: 'Billing cycle',
      monthly: 'Monthly',
      annual: 'Annual (save 10%)',
      annualNote: '10% lower rate with a 12-month agreement.',
      estimatorTitle: 'Estimate your monthly investment',
      estimatorSubtitle: 'Slide to match your team size to see typical monthly pricing in CAD.',
      employeesLabel: 'Employees',
      employeesSuffix: 'users',
      estimatedTotalLabel: 'Estimated monthly total',
      perMonth: '/ month',
      perUserMonth: '/ user / month',
      recommendedTag: 'Most common fit',
      includedHeading: 'Included in plan',
      secondaryCta: 'Ask about this plan',
      primaryCta: 'Book a 15-minute call',
      finePrint:
        'All pricing is in CAD before applicable taxes. Final quotes depend on server count, warehouse Wi-Fi needs, and on-site frequency — confirmed after a short walkthrough.',
      plans: [
        {
          id: 'core',
          name: 'Essential Support',
          tagline: 'Dependable day-to-day help and Microsoft 365 care for straightforward offices.',
          monthlyPerUser: 115,
          annualPerUser: 104,
          recommendedFor: '10–20 employees · Single office',
          features: [
            'Remote helpdesk in English & French',
            'Workstation patching & monitoring',
            'Microsoft 365 user administration',
            'Standard antivirus & email filtering',
            'Annual IT setup review',
          ],
        },
        {
          id: 'complete',
          name: 'Managed Care & Security',
          tagline: 'Complete IT support, stronger cybersecurity, and tested cloud backups.',
          monthlyPerUser: 155,
          annualPerUser: 140,
          recommendedFor: '15–40 employees · Growing teams',
          highlight: true,
          features: [
            'Everything in Essential Support',
            'Scheduled on-site support visits',
            'MFA, endpoint threat response & backups',
            'Microsoft 365 mail & file cloud backup',
            'Vendor coordination & quarterly check-ins',
          ],
        },
        {
          id: 'operations',
          name: 'Office & Warehouse Ops',
          tagline: 'Built for multi-area setups linking offices, shipping docks, and production floors.',
          monthlyPerUser: 185,
          annualPerUser: 167,
          recommendedFor: '25–50 employees · Hybrid / industrial',
          features: [
            'Everything in Managed Care & Security',
            'Warehouse Wi-Fi, scanners & label printers',
            'Segmented shop-floor network care',
            'Cyber-insurance readiness documentation',
            'Priority hardware swap coordination',
          ],
        },
      ],
    },
    processAndAbout: {
      processLabel: 'How to get started',
      processHeading: 'A calm, predictable switch to dependable IT.',
      processIntro:
        'You do not need to prepare a technical brief before reaching out. We start with a short conversation and handle the transition quietly.',
      steps: [
        {
          number: '01',
          title: 'Book a 15-minute call',
          timeframe: 'Day 1',
          description:
            'Tell us how many people you have, what slows your team down today, and whether you want us to handle everything or back up an internal contact.',
        },
        {
          number: '02',
          title: 'Quiet setup walkthrough',
          timeframe: 'Week 1–2',
          description:
            'We review your computers, Microsoft 365 tenant, Wi-Fi, and backups — then share a clear one-page plan and fixed monthly quote.',
        },
        {
          number: '03',
          title: 'Ongoing care & support',
          timeframe: 'Month 1 onward',
          description:
            'Your staff get one direct number and email for help. We monitor updates, secure accounts, and meet with you regularly in plain language.',
        },
      ],
      aboutLabel: 'Who you are working with',
      aboutHeading: 'A small team that remembers your setup.',
      aboutParagraphs: [
        'When your team has 10 to 50 people, you are usually too busy for a part-time IT helper — yet far too small to be treated like a ticket number at a national provider.',
        'We intentionally stay compact so the same technicians who onboard your computers answer your calls. We learn how your office and warehouse run, keep clean documentation, and speak plainly about what is worth spending money on and what can wait.',
      ],
      imageAlt:
        'The four members of Your IT Team talking warmly together around a bright wooden table in their office.',
      quoteText:
        'We have 28 staff split between our office and shipping bay. Before switching, every printer drop or laptop problem ate up my afternoon. Now the team knows our setup by name and quietly keeps everything running.',
      quoteAuthor: 'Martin Deschamps',
      quoteRole: 'Operations Manager, Valley Metalworks & Supply',
      quoteMeta: 'Client since 2023 · 28 employees · Manufacturing & distribution',
    },
    finalCta: {
      heading: 'Let’s talk about what your business needs from IT.',
      intro:
        'No pressure and no sales deck. Spend 15 minutes with us to see whether we are a practical fit for your team.',
      primaryCta: 'Book a 15-minute call',
      secondaryNote: 'Or reach our team directly during business hours:',
      phoneLabel: 'Phone',
      phoneValue: '(514) 555-0194',
      emailLabel: 'Email',
      emailValue: 'hello@youritteam.ca',
      hoursLabel: 'Hours',
      hoursValue: 'Mon–Fri, 8:00 AM – 5:30 PM ET',
    },
    footer: {
      tagline: 'Approachable managed IT, cybersecurity, and Microsoft 365 support for teams of 10 to 50.',
      services: 'Services',
      pricing: 'Pricing',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      langLink: 'Français',
      copyright: '© 2026 Your IT Team. Placeholder concept homepage for desktop preview.',
    },
    booking: {
      title: 'Book a 15-minute call',
      subtitle: 'Pick a time that works for you. We will confirm by email with a simple calendar invite.',
      nameLabel: 'Your name',
      namePlaceholder: 'Claire Gagnon',
      companyLabel: 'Company name',
      companyPlaceholder: 'Northstar Packaging Ltd.',
      emailLabel: 'Work email',
      emailPlaceholder: 'claire@company.ca',
      teamSizeLabel: 'Approximate team size',
      languageLabel: 'Preferred language',
      dayLabel: 'Preferred day',
      timeLabel: 'Preferred time (ET)',
      topicLabel: 'What prompted your call? (Optional)',
      topicPlaceholder: 'Example: slow Wi-Fi in the warehouse, Microsoft 365 cleanup, or switching IT providers.',
      days: ['Tomorrow', 'Thursday', 'Friday', 'Next Monday'],
      times: ['9:30 AM', '11:00 AM', '1:30 PM', '3:30 PM'],
      submit: 'Request 15-minute call',
      cancel: 'Cancel',
      validationError: 'Please fill in your name, company name, and work email.',
      emailError: 'Please enter a valid email address.',
      confirmTitle: 'Call request received',
      confirmBody:
        'Thank you — a member of our small team will follow up shortly to confirm your 15-minute introductory call.',
      confirmSummaryDay: 'Requested slot',
      confirmSummaryLang: 'Language',
      confirmDone: 'Back to homepage',
    },
    privacyModal: {
      title: 'Privacy Policy',
      updated: 'Sample placeholder policy · Updated 2026',
      paragraphs: [
        {
          heading: 'Information collected on this page',
          body: 'When you request a 15-minute call through this preview website, the details you enter are held only in your browser session to demonstrate the booking flow. No personal information is transmitted to external servers.',
        },
        {
          heading: 'How Your IT Team handles client data',
          body: 'For ongoing IT engagements, access credentials, device documentation, and Microsoft 365 administration follow least-privilege standards and bilingual confidentiality agreements tailored to Canadian privacy expectations.',
        },
        {
          heading: 'Questions or updates',
          body: 'Final legal wording, corporate address, and Quebec Law 25 / PIPEDA privacy officer contact details will be added prior to the production WordPress launch.',
        },
      ],
      close: 'Close',
    },
  },
  fr: {
    metaTitle: 'Votre Équipe TI — Du soutien TI offert par des gens qui connaissent votre entreprise',
    brandName: 'Your IT Team',
    nav: {
      services: 'Services',
      pricing: 'Tarification',
      about: 'À propos',
      contact: 'Contact',
      langSwitch: 'EN',
      langSwitchAria: 'Switch to English',
      bookCall: 'Réserver un appel de 15 min',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
    },
    hero: {
      eyebrow: 'TI gérées pour équipes de 10 à 50 personnes',
      headline: 'Du soutien TI offert par des gens qui connaissent votre entreprise.',
      intro:
        'Nous aidons les petites entreprises à gérer leurs ordinateurs, protéger leurs systèmes et tirer le maximum de Microsoft 365.',
      primaryCta: 'Réserver un appel de 15 min',
      secondaryCta: 'Voir les tarifs',
      imageAlt:
        'Une spécialiste TI accessible qui examine un ordinateur portable avec une gestionnaire des opérations dans un bureau lumineux.',
      caption: 'Les mêmes techniciens dédiés à chaque appel — en français ou en anglais.',
      strip: [
        {label: 'Idéal pour', value: '10 à 50 employés'},
        {label: 'Intervention', value: 'À distance et sur place'},
        {label: 'Langues', value: 'Français et English'},
        {label: 'Entente', value: 'Forfait mensuel simple'},
      ],
    },
    services: {
      sectionLabel: 'Ce que nous prenons en charge',
      heading: 'Trois piliers gérés par une équipe fiable.',
      subheading:
        'Fini les centres d’appels impersonnels et les billets confus. Nous documentons votre environnement, le gardons stable et expliquons nos actions en mots simples.',
      toggleShow: 'Voir ce qui est inclus',
      toggleHide: 'Masquer les détails',
      imageAlt:
        'Un technicien TI souriant qui remet un ordinateur portable configuré à une collègue près d’un bureau ordonné à deux écrans.',
      items: [
        {
          id: 'day-to-day',
          number: '01',
          title: 'Soutien TI au quotidien',
          summary:
            'Une aide rapide et humaine lorsqu’un poste ralentit, qu’une imprimante ne répond plus ou qu’un nouvel employé commence lundi matin.',
          outcome: 'Votre équipe reste concentrée sur son travail sans perdre des heures à dépanner.',
          detailHeading: 'Ce que nous gérons chaque semaine',
          detailText:
            'Nous tenons un inventaire clair de vos ordinateurs, réseaux Wi-Fi, imprimantes et licences pour régler les problèmes dès le premier contact.',
          included: [
            'Assistance téléphonique, courriel et à distance avec de vrais techniciens',
            'Visites sur place lorsqu’une intervention matérielle est nécessaire',
            'Préparation des postes pour les nouveaux employés et retraits sécurisés',
            'Mises à jour automatisées et suivi préventif des postes de travail',
            'Coordination avec vos fournisseurs Internet, téléphonie et copieurs',
          ],
        },
        {
          id: 'cybersecurity',
          number: '02',
          title: 'Cybersécurité',
          summary:
            'Une protection concrète contre l’hameçonnage, les rançongiciels et les appareils perdus — discrète au quotidien et sans ralentir vos employés.',
          outcome: 'Moins de stress lié aux menaces et des sauvegardes réellement testées.',
          detailHeading: 'Adaptée à la réalité des PME',
          detailText:
            'Nous mettons en place les mesures essentielles qui bloquent la grande majorité des incidents et répondent aux exigences des assureurs cyber.',
          included: [
            'Protection gérée des postes et surveillance des activités suspectes',
            'Déploiement de l’authentification multifacteur (AMF) et filtrage courriel',
            'Sauvegardes chiffrées automatiques avec tests de restauration réguliers',
            'Conseils pratiques et courts pour sensibiliser votre personnel',
          ],
        },
        {
          id: 'microsoft-365',
          number: '03',
          title: 'Microsoft 365',
          summary:
            'Configuration propre et gestion continue d’Outlook, Teams, SharePoint et OneDrive pour des fichiers faciles à retrouver et bien protégés.',
          outcome: 'Cessez de payer pour des licences inutilisées ou de chercher vos documents.',
          detailHeading: 'Tirez profit des outils que vous payez déjà',
          detailText:
            'La plupart des équipes de 10 à 50 personnes n’utilisent qu’une fraction de Microsoft 365. Nous organisons les accès et les dossiers selon votre façon de travailler.',
          included: [
            'Optimisation des licences et gestion mensuelle des comptes',
            'Rangement SharePoint et OneDrive avec droits d’accès clairs',
            'Sauvegarde infonuagique Microsoft 365 pour courriels, Teams et fichiers',
            'Boîtes partagées, agendas d’équipe et configuration sur mobile',
          ],
        },
      ],
    },
    manufacturing: {
      sectionLabel: 'Expertise sectorielle',
      heading: 'Un soutien TI concret pour la fabrication et la distribution.',
      intro:
        'Gardez vos équipes de bureau, d’entrepôt et de production connectées et bien soutenues.',
      imageAlt:
        'Une gestionnaire des opérations tenant une tablette dans un entrepôt manufacturier bien organisé, avec des bureaux vitrés en mezzanine.',
      pillars: [
        {
          number: '01',
          title: 'Bureaux et administration',
          description:
            'Postes de comptabilité fiables, accès ERP stable et courriels Microsoft 365 fluides pour vos soumissions, achats et factures.',
        },
        {
          number: '02',
          title: 'Entrepôt et expédition',
          description:
            'Couverture Wi-Fi solide entre les rayonnages d’acier, lecteurs de codes-barres, imprimantes d’étiquettes et tablettes robustes.',
        },
        {
          number: '03',
          title: 'Continuité de production',
          description:
            'Réseaux bien segmentés, sauvegardes locales vérifiées et plan de remplacement rapide pour éviter qu’une panne n’arrête un quart de travail.',
        },
      ],
      otherIndustriesLead: 'Nous accompagnons aussi d’autres PME locales :',
      otherIndustriesList:
        'Cabinets comptables et juridiques · Génie et construction · Cliniques · Bureaux professionnels',
      cta: 'Réserver un appel de 15 min',
    },
    pricing: {
      sectionLabel: 'Tarification',
      heading: 'Un soutien TI mensuel simple et transparent.',
      intro: 'Voyez ce qui est inclus et comment nous bâtissons un forfait adapté à votre entreprise.',
      billingLabel: 'Mode de facturation',
      monthly: 'Mensuel',
      annual: 'Annuel (-10 %)',
      annualNote: 'Tarif réduit de 10 % avec une entente de 12 mois.',
      estimatorTitle: 'Estimez votre budget mensuel',
      estimatorSubtitle: 'Ajustez le nombre d’employés pour voir un ordre de grandeur en dollars canadiens.',
      employeesLabel: 'Employés',
      employeesSuffix: 'utilisateurs',
      estimatedTotalLabel: 'Total mensuel estimé',
      perMonth: '/ mois',
      perUserMonth: '/ utilisateur / mois',
      recommendedTag: 'Choix le plus fréquent',
      includedHeading: 'Inclus dans le forfait',
      secondaryCta: 'Poser une question',
      primaryCta: 'Réserver un appel de 15 min',
      finePrint:
        'Tarifs en CAD, taxes en sus. Le prix final dépend de vos serveurs, des besoins Wi-Fi en entrepôt et de la fréquence des visites — confirmé après un court diagnostic.',
      plans: [
        {
          id: 'core',
          name: 'Soutien Essentiel',
          tagline: 'Aide quotidienne fiable et gestion Microsoft 365 pour bureaux simples.',
          monthlyPerUser: 115,
          annualPerUser: 104,
          recommendedFor: '10 à 20 employés · Un site',
          features: [
            'Soutien à distance en français et en anglais',
            'Mises à jour et suivi des postes de travail',
            'Gestion des utilisateurs Microsoft 365',
            'Antivirus standard et filtrage courriel',
            'Révision annuelle de la configuration TI',
          ],
        },
        {
          id: 'complete',
          name: 'Gestion & Cybersécurité',
          tagline: 'Soutien complet, sécurité renforcée et sauvegardes infonuagiques testées.',
          monthlyPerUser: 155,
          annualPerUser: 140,
          recommendedFor: '15 à 40 employés · Équipes en croissance',
          highlight: true,
          features: [
            'Tout ce qui est dans Soutien Essentiel',
            'Visites de soutien planifiées sur place',
            'AMF, détection active et sauvegardes',
            'Sauvegarde Microsoft 365 (courriels et fichiers)',
            'Coordination fournisseurs et bilans trimestriels',
          ],
        },
        {
          id: 'operations',
          name: 'Opérations & Entrepôt',
          tagline: 'Conçu pour relier bureaux, quais d’expédition et plancher de production.',
          monthlyPerUser: 185,
          annualPerUser: 167,
          recommendedFor: '25 à 50 employés · Hybride / industriel',
          features: [
            'Tout ce qui est dans Gestion & Cybersécurité',
            'Wi-Fi d’entrepôt, lecteurs et imprimantes d’étiquettes',
            'Gestion du réseau segmenté en usine',
            'Documentation prête pour l’assurance cyber',
            'Priorité pour le remplacement de matériel',
          ],
        },
      ],
    },
    processAndAbout: {
      processLabel: 'Comment commencer',
      processHeading: 'Une transition calme et prévisible vers des TI fiables.',
      processIntro:
        'Inutile de préparer un document technique avant de nous écrire. Nous commençons par une courte discussion et nous occupons de la transition en douceur.',
      steps: [
        {
          number: '01',
          title: 'Appel de 15 minutes',
          timeframe: 'Jour 1',
          description:
            'Parlez-nous de la taille de votre équipe, de ce qui vous ralentit aujourd’hui et du niveau de soutien souhaité.',
        },
        {
          number: '02',
          title: 'Tour d’horizon discret',
          timeframe: 'Semaines 1–2',
          description:
            'Nous évaluons vos postes, Microsoft 365, le Wi-Fi et vos sauvegardes — puis nous remettons un plan clair et un tarif mensuel fixe.',
        },
        {
          number: '03',
          title: 'Soutien continu',
          timeframe: 'Dès le mois 1',
          description:
            'Vos employés ont un seul numéro et courriel directs. Nous assurons le suivi, la sécurité et des rencontres régulières sans jargon.',
        },
      ],
      aboutLabel: 'Votre équipe dédiée',
      aboutHeading: 'Une petite équipe qui se souvient de votre réalité.',
      aboutParagraphs: [
        'Avec 10 à 50 employés, vous n’avez généralement plus le temps de tout gérer vous-même — sans pour autant vouloir devenir un simple numéro de dossier chez un grand fournisseur.',
        'Nous choisissons de rester à taille humaine afin que les mêmes techniciens qui installent vos postes répondent à vos appels. Nous apprenons le fonctionnement de vos bureaux et de votre entrepôt pour vous conseiller avec honnêteté.',
      ],
      imageAlt:
        'Les quatre membres de Your IT Team discutant chaleureusement autour d’une table en bois dans un bureau lumineux.',
      quoteText:
        'Nous sommes 28 répartis entre les bureaux et l’expédition. Avant, chaque panne d’imprimante ou de poste me grugeait un après-midi. Aujourd’hui, l’équipe connaît notre installation et règle tout tranquillement.',
      quoteAuthor: 'Martin Deschamps',
      quoteRole: 'Directeur des opérations, Valley Metalworks & Supply',
      quoteMeta: 'Client depuis 2023 · 28 employés · Fabrication et distribution',
    },
    finalCta: {
      heading: 'Parlons des besoins TI de votre entreprise.',
      intro:
        'Aucune pression ni présentation de vente. Prenez 15 minutes avec nous pour voir si notre approche convient à votre équipe.',
      primaryCta: 'Réserver un appel de 15 min',
      secondaryNote: 'Ou joignez notre équipe directement durant les heures d’ouverture :',
      phoneLabel: 'Téléphone',
      phoneValue: '(514) 555-0194',
      emailLabel: 'Courriel',
      emailValue: 'bonjour@youritteam.ca',
      hoursLabel: 'Horaire',
      hoursValue: 'Lun–Ven, 8 h 00 – 17 h 30 HE',
    },
    footer: {
      tagline: 'Soutien TI géré, cybersécurité et Microsoft 365 pour équipes de 10 à 50 personnes.',
      services: 'Services',
      pricing: 'Tarification',
      about: 'À propos',
      contact: 'Contact',
      privacy: 'Confidentialité',
      langLink: 'English',
      copyright: '© 2026 Your IT Team. Maquette conceptuelle bilingue de page d’accueil.',
    },
    booking: {
      title: 'Réserver un appel de 15 minutes',
      subtitle: 'Choisissez un moment qui vous convient. Nous confirmerons par courriel avec une invitation simple.',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Claire Gagnon',
      companyLabel: 'Nom de l’entreprise',
      companyPlaceholder: 'Emballages Étoile du Nord ltée',
      emailLabel: 'Courriel professionnel',
      emailPlaceholder: 'claire@entreprise.ca',
      teamSizeLabel: 'Taille approximative de l’équipe',
      languageLabel: 'Langue préférée',
      dayLabel: 'Journée préférée',
      timeLabel: 'Heure préférée (HE)',
      topicLabel: 'Ce que vous aimeriez aborder (facultatif)',
      topicPlaceholder: 'Exemple : Wi-Fi lent en entrepôt, ménage Microsoft 365 ou changement de fournisseur TI.',
      days: ['Demain', 'Jeudi', 'Vendredi', 'Lundi prochain'],
      times: ['9 h 30', '11 h 00', '13 h 30', '15 h 30'],
      submit: 'Demander un appel de 15 min',
      cancel: 'Annuler',
      validationError: 'Veuillez indiquer votre nom, votre entreprise et votre courriel professionnel.',
      emailError: 'Veuillez saisir une adresse courriel valide.',
      confirmTitle: 'Demande d’appel bien reçue',
      confirmBody:
        'Merci — un membre de notre petite équipe communiquera avec vous sous peu pour confirmer cet appel de 15 minutes.',
      confirmSummaryDay: 'Plage souhaitée',
      confirmSummaryLang: 'Langue',
      confirmDone: 'Retour à la page d’accueil',
    },
    privacyModal: {
      title: 'Politique de confidentialité',
      updated: 'Texte indicatif · Mise à jour 2026',
      paragraphs: [
        {
          heading: 'Renseignements saisis sur cette maquette',
          body: 'Lorsque vous testez le formulaire d’appel sur cette page d’aperçu, vos informations restent uniquement dans la session du navigateur. Aucune donnée personnelle n’est transmise à un serveur externe.',
        },
        {
          heading: 'Protection des données clients',
          body: 'Dans le cadre d’un mandat TI réel, la gestion des accès, de la documentation et de Microsoft 365 suit le principe du moindre privilège ainsi que des ententes de confidentialité bilingues.',
        },
        {
          heading: 'Questions et conformité',
          body: 'Les coordonnées officielles et les mentions liées à la Loi 25 et à la LPRPDE seront ajoutées avant la mise en ligne WordPress finale.',
        },
      ],
      close: 'Fermer',
    },
  },
};
