export type Language = 'en' | 'lt' | 'pl' | 'ru';

export const LANGUAGES: { code: Language; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'lt', short: 'LT', label: 'Lietuvių' },
  { code: 'pl', short: 'PL', label: 'Polski' },
  { code: 'ru', short: 'RU', label: 'Русский' },
];

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skip: string;
    home: string;
    services: string;
    portfolio: string;
    about: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent1: string;
    titleMid: string;
    titleAccent2: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    cardResponsive: string;
    cardDevices: string;
    cardPerformance: string;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  portfolio: {
    kicker: string;
    title: string;
    subtitle: string;
    visitLive: string;
    previewDetails: string;
    expand: string;
    note: string;
    modalConceptTag: string;
    modalHostedAt: string;
    modalClose: string;
    modalOpenLive: string;
    projects: Record<
      'lumiere' | 'blend' | 'velora' | 'flowbase',
      {
        category: string;
        scope: string;
        description: string;
        details: string;
        highlights: string[];
      }
    >;
  };
  why: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    items: {
      num: string;
      title: string;
      description: string;
    }[];
  };
  process: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    steps: {
      num: string;
      title: string;
      description: string;
    }[];
  };
  about: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    p1: string;
    p2: string;
  };
  proof: {
    items: {
      value: string;
      label: string;
      detail: string;
    }[];
    instagramLabel: string;
  };
  faq: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  contact: {
    kicker: string;
    titleStart: string;
    titleAccent: string;
    lead: string;
    quickInstagramLabel: string;
    quickInstagramSub: string;
    quickMessengerLabel: string;
    quickMessengerSub: string;
    preferredChannelLabel: string;
    preferredChannelOptions: string[];
    messengerLabel: string;
    messengerPlaceholder: string;
    errMessenger: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    typeLabel: string;
    typePlaceholder: string;
    typeOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    hint: string;
    errName: string;
    errEmailRequired: string;
    errEmailInvalid: string;
    errType: string;
    errMessageRequired: string;
    errMessageShort: string;
    errFixFields: string;
    successText: string;
    sentAutoText: string;
    fallbackText: string;
    openGmail: string;
    openMailApp: string;
    copyMessage: string;
    copied: string;
    subjectPrefix: string;
  };
  footer: {
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    copyright: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: 'WEBNORA — Modern Website Design & Digital Experiences',
      description:
        'WEBNORA creates modern websites and digital experiences with thoughtful design, responsive development, and attention to detail.',
    },
    nav: {
      skip: 'Skip to content',
      home: 'Home',
      services: 'Services',
      portfolio: 'Portfolio',
      about: 'About',
      contact: 'Contact',
      cta: "Let's Talk",
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    hero: {
      eyebrow: 'Independent Digital Studio',
      titleStart: 'Digital',
      titleAccent1: 'Experiences.',
      titleMid: 'Designed to Make an',
      titleAccent2: 'Impact.',
      lead: 'We design and build modern websites that help businesses stand out, connect with customers, and grow online.',
      ctaPrimary: 'Explore Our Work',
      ctaSecondary: 'Start a Project',
      scroll: 'SCROLL',
      cardResponsive: 'Responsive',
      cardDevices: 'Mobile · Tablet · Desktop',
      cardPerformance: 'Performance',
    },
    services: {
      kicker: 'Services',
      title: 'What We Do',
      subtitle: 'Everything your brand needs to create a powerful digital presence.',
      items: [
        {
          title: 'Website Design',
          description:
            'Modern, visually engaging website designs that communicate your brand and create a memorable first impression.',
        },
        {
          title: 'Web Development',
          description:
            'Responsive, fast, and functional websites built with attention to performance, usability, and detail.',
        },
        {
          title: 'UI/UX Design',
          description:
            'Thoughtful user experiences and intuitive interfaces that make digital products simple and enjoyable to use.',
        },
      ],
    },
    portfolio: {
      kicker: 'Portfolio',
      title: 'Selected Work',
      subtitle:
        'Real websites designed and built by WEBNORA across hospitality, grooming, beauty, and SaaS—each live and interactive.',
      visitLive: 'Visit Live Site',
      previewDetails: 'Preview Details',
      expand: 'Expand',
      note: 'All projects shown are live portfolio concepts designed and built by WEBNORA.',
      modalConceptTag: 'WEBNORA Concept',
      modalHostedAt: 'Live concept hosted at',
      modalClose: 'Close',
      modalOpenLive: 'Open Live Website',
      projects: {
        lumiere: {
          category: 'Restaurant Website Concept',
          scope: 'Fine Dining · EN / LT',
          description:
            'A contemporary fine-dining website concept featuring candlelit atmosphere, bilingual EN/LT navigation, seasonal tasting menus, and interactive table reservations.',
          details:
            'Designed as an atmospheric digital extension of a contemporary dining room, LUMIÈRE pairs high-contrast serif display typography with warm candlelight tones, curated seasonal courses, and a multi-language reservation flow.',
          highlights: [
            'Bilingual English & Lithuanian experience',
            'Interactive tasting menu & table reservation flow',
            'Editorial serif typography with dark warm palette',
          ],
        },
        blend: {
          category: 'Barbershop Studio Website',
          scope: 'Grooming · EN / LT',
          description:
            'An editorial barbershop studio website combining bold condensed typography, sharp studio photography, EN/LT language switching, and a streamlined booking flow.',
          details:
            'BLEND balances high-contrast charcoal surfaces with warm parchment sections, structured service breakdowns, gallery curation, and direct visit scheduling tailored for a modern urban barber studio.',
          highlights: [
            'Split editorial hero with dramatic studio lighting',
            'Full service menu, gallery & booking pages',
            'Responsive navigation with EN / LT switcher',
          ],
        },
        velora: {
          category: 'Beauty Atelier Website',
          scope: 'Skincare & Rituals · EN / LT',
          description:
            'A refined beauty atelier website crafted with warm neutral surfaces, delicate serif typography, curated treatment showcases, and an unhurried appointment booking experience.',
          details:
            'Built around visual calm and tactile editorial proportions, VELORA presents signature facials, skin rituals, studio spaces, and team profiles in a responsive multi-page architecture.',
          highlights: [
            'Warm ivory & espresso editorial color direction',
            'Curated treatment edit & studio gallery',
            'Appointment booking flow in English & Lithuanian',
          ],
        },
        flowbase: {
          category: 'SaaS Product Concept',
          scope: 'Team Workspace · EN / LT',
          description:
            'A modern SaaS landing page and workspace concept featuring a custom isometric system illustration, live interactive dashboard preview, structured pricing, and bilingual support.',
          details:
            'FLOWBASE translates complex project management workflows into a calm, legible SaaS experience—complete with an embedded interactive workspace demo, KPI sparklines, and multi-page product architecture.',
          highlights: [
            'Interactive workspace overview & task demo',
            'Custom isometric architecture visual',
            'Features, pricing, and contact pages',
          ],
        },
      },
    },
    why: {
      kicker: 'Why WEBNORA',
      titleStart: 'Why Choose',
      titleAccent: 'WEBNORA?',
      subtitle:
        'Good design is more than appearance. It is about creating a digital experience that works.',
      items: [
        {
          num: '01',
          title: 'Modern Design',
          description:
            'Contemporary visual identities designed to make your business stand out.',
        },
        {
          num: '02',
          title: 'Responsive Experience',
          description:
            'Websites designed to work beautifully across desktop, tablet, and mobile.',
        },
        {
          num: '03',
          title: 'User-Focused Approach',
          description:
            'Clear navigation and thoughtful layouts that make every interaction intuitive.',
        },
        {
          num: '04',
          title: 'Attention to Detail',
          description:
            'Every element is carefully considered, from typography to interactions.',
        },
      ],
    },
    process: {
      kicker: 'Our Process',
      titleStart: 'From Idea to',
      titleAccent: 'Digital Experience',
      steps: [
        {
          num: '01',
          title: 'Discovery',
          description: 'Understanding your business, goals, audience, and vision.',
        },
        {
          num: '02',
          title: 'Design',
          description: 'Creating the visual direction, layout, and user experience.',
        },
        {
          num: '03',
          title: 'Development',
          description: 'Building a responsive and functional website.',
        },
        {
          num: '04',
          title: 'Launch',
          description: 'Final checks and preparation for publishing.',
        },
      ],
    },
    about: {
      kicker: 'About',
      titleStart: 'Small Studio.',
      titleAccent: 'Big Ideas.',
      p1: 'WEBNORA is an independent digital studio focused on creating modern websites and meaningful online experiences.',
      p2: 'Our goal is to combine thoughtful design, modern technology, and attention to detail to help businesses build a stronger digital presence.',
    },
    proof: {
      items: [
        {
          value: '4',
          label: 'Live Portfolio Builds',
          detail: 'Hospitality, barbering, beauty & SaaS',
        },
        {
          value: '4',
          label: 'Languages Supported',
          detail: 'English · Lithuanian · Polish · Russian',
        },
        {
          value: '100%',
          label: 'Responsive Layouts',
          detail: 'Tested across desktop, tablet & mobile',
        },
        {
          value: '24h',
          label: 'Direct Studio Reply',
          detail: 'Fast communication via Gmail & Instagram',
        },
      ],
      instagramLabel: 'Follow studio updates on Instagram — @webnora.info',
    },
    faq: {
      kicker: 'FAQ',
      titleStart: 'Frequently Asked',
      titleAccent: 'Questions',
      subtitle: 'Clear answers about timelines, hosting, languages, and how we work together.',
      items: [
        {
          question: 'How long does it take to design and launch a website?',
          answer:
            'A focused landing page or business showcase usually takes 1–2 weeks from discovery to launch. Larger multi-page or multilingual websites typically take 2–4 weeks depending on content readiness.',
        },
        {
          question: 'Do you help with domain connection, SSL, and hosting?',
          answer:
            'Yes. We assist with connecting your custom domain (such as .info, .com, or .lt), configuring HTTPS/SSL, and deploying to fast modern hosting like Netlify with zero hassle.',
        },
        {
          question: 'Can my website support multiple languages?',
          answer:
            'Yes. We regularly build multilingual websites—including English, Lithuanian, Polish, and Russian—with clean language switching and localized metadata.',
        },
        {
          question: 'What do you need from me to get started?',
          answer:
            'Just a brief overview of your business, goals, and any brand assets or text you already have. If you do not have final copy yet, we help structure every section.',
        },
        {
          question: 'Do you provide updates and support after launch?',
          answer:
            'Yes. After launch we stay available for content updates, layout adjustments, new sections, and ongoing technical support whenever your business grows.',
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      titleStart: 'Have a Project',
      titleAccent: 'in Mind?',
      lead: "Let's turn your idea into something exceptional. Tell us a little about your project or pick a quick contact channel below.",
      quickInstagramLabel: 'Message on Instagram',
      quickInstagramSub: '@webnora.info · Opens Instagram',
      quickMessengerLabel: 'Telegram / WhatsApp',
      quickMessengerSub: 'Leave your @handle or number for a reply',
      preferredChannelLabel: 'Contact Method',
      preferredChannelOptions: ['Email / Gmail', 'Instagram DM', 'Telegram / WhatsApp'],
      messengerLabel: 'Telegram @username or WhatsApp number',
      messengerPlaceholder: '@username or +48 / +370 ...',
      errMessenger: 'Please enter your Telegram @username or WhatsApp number.',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      companyLabel: 'Business / Company',
      companyPlaceholder: 'Optional',
      typeLabel: 'Project Type',
      typePlaceholder: 'Select…',
      typeOptions: [
        'Website Design',
        'Web Development',
        'UI/UX Design',
        'Full Website (Design + Development)',
        'Something else',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Tell us about your project, goals, and timeline…',
      submit: 'Send Message',
      submitting: 'Sending to contact.webnora@gmail.com…',
      hint: 'Click "Send Message" to prepare your message for contact.webnora@gmail.com with one-click Gmail, Email app, or Copy.',
      errName: 'Please enter your name.',
      errEmailRequired: 'Please enter an email address.',
      errEmailInvalid: 'Please enter a valid email address.',
      errType: 'Please choose a project type.',
      errMessageRequired: 'Please enter a short message.',
      errMessageShort: 'Please write a short message (at least 10 characters).',
      errFixFields: 'Please fix the highlighted fields and try again.',
      successText:
        'Your message is ready to send to contact.webnora@gmail.com! Click "Open in Gmail" below to send it right away:',
      sentAutoText:
        'Thank you! Your message has been sent directly to contact.webnora@gmail.com — we will reply shortly.',
      fallbackText:
        'Your message is ready for contact.webnora@gmail.com — open it in Gmail or your email app:',
      openGmail: 'Open in Gmail',
      openMailApp: 'Open Email App',
      copyMessage: 'Copy Message',
      copied: 'Copied!',
      subjectPrefix: 'New project enquiry',
    },
    footer: {
      description:
        'An independent digital studio creating modern websites and meaningful online experiences.',
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      copyright: '© 2026 WEBNORA. All rights reserved.',
      backToTop: 'Back to top',
    },
  },

  lt: {
    meta: {
      title: 'WEBNORA — Šiuolaikinis svetainių dizainas ir skaitmeninės patirtys',
      description:
        'WEBNORA kuria šiuolaikines svetaines ir skaitmenines patirtis su apgalvotu dizainu, prisitaikančiu programavimu ir dėmesiu detalėms.',
    },
    nav: {
      skip: 'Pereiti prie turinio',
      home: 'Pradžia',
      services: 'Paslaugos',
      portfolio: 'Portfolio',
      about: 'Apie mus',
      contact: 'Kontaktai',
      cta: 'Susisiekime',
      openMenu: 'Atidaryti meniu',
      closeMenu: 'Uždaryti meniu',
      languageLabel: 'Kalba',
    },
    hero: {
      eyebrow: 'Nepriklausoma skaitmeninė studija',
      titleStart: 'Skaitmeninės',
      titleAccent1: 'patirtys.',
      titleMid: 'Sukurtos daryti',
      titleAccent2: 'įspūdį.',
      lead: 'Projektuojame ir kuriame šiuolaikines svetaines, kurios padeda verslui išsiskirti, užmegzti ryšį su klientais ir augti internete.',
      ctaPrimary: 'Peržiūrėti darbus',
      ctaSecondary: 'Pradėti projektą',
      scroll: 'SLINKTI',
      cardResponsive: 'Prisitaikantis',
      cardDevices: 'Telefonas · Planšetė · Kompiuteris',
      cardPerformance: 'Našumas',
    },
    services: {
      kicker: 'Paslaugos',
      title: 'Ką mes darome',
      subtitle: 'Viskas, ko reikia jūsų prekės ženklui stipriam įvaizdžiui internete sukurti.',
      items: [
        {
          title: 'Svetainių dizainas',
          description:
            'Šiuolaikiškas ir vizualiai įtaigus dizainas, perteikiantis jūsų prekės ženklą ir paliekantis įsimintiną pirmą įspūdį.',
        },
        {
          title: 'Tinklalapių programavimas',
          description:
            'Greitos, funkcionalios ir prie visų ekranų prisitaikančios svetainės su ypatingu dėmesiu našumui ir patogumui.',
        },
        {
          title: 'UI/UX dizainas',
          description:
            'Apgalvota vartotojo patirtis ir intuityvios sąsajos, dėl kurių skaitmeniniai produktai tampa paprasti ir malonūs naudoti.',
        },
      ],
    },
    portfolio: {
      kicker: 'Portfolio',
      title: 'Atrinkti darbai',
      subtitle:
        'Tikros WEBNORA sukurtos svetainės restoranų, grožio, kirpyklų ir SaaS srityse — kiekviena jų veikia gyvai.',
      visitLive: 'Atidaryti svetainę',
      previewDetails: 'Projekto apžvalga',
      expand: 'Išplėsti',
      note: 'Visi rodomi projektai yra gyvai veikiančios WEBNORA portfolio koncepcijos.',
      modalConceptTag: 'WEBNORA koncepcija',
      modalHostedAt: 'Veikianti svetainė adresu',
      modalClose: 'Uždaryti',
      modalOpenLive: 'Atidaryti gyvą svetainę',
      projects: {
        lumiere: {
          category: 'Restorano svetainės koncepcija',
          scope: 'Aukštoji virtuvė · EN / LT',
          description:
            'Šiuolaikinio aukštosios virtuvės restorano svetainė su žvakių šviesos atmosfera, dvikalbe EN/LT navigacija, sezoniniais degustaciniais meniu ir stalelių rezervacija.',
          details:
            'Sukurta kaip estetiškas skaitmeninis restorano salės tęsinys, LUMIÈRE derina kontrastingą serifinę tipografiją, šiltus tonus, sezoninių patiekalų pristatymą ir dvikalbę rezervacijos sistemą.',
          highlights: [
            'Dvikalbė anglų ir lietuvių versija',
            'Degustacinis meniu ir stalelių rezervacija',
            'Redakcinė tipografija ir šilta tamsi paletė',
          ],
        },
        blend: {
          category: 'Barbershop studijos svetainė',
          scope: 'Kirpykla · EN / LT',
          description:
            'Stilinga barbershop studijos svetainė, jungianti ryškią tipografiją, studijinę fotografiją, EN/LT kalbų perjungimą ir greitą vizito registraciją.',
          details:
            'BLEND derina tamsius antracito paviršius su šiltais šviesiais blokais, aiškia paslaugų struktūra, darbų galerija ir patogia vizito rezervacija.',
          highlights: [
            'Išraiškinga pagrindinė dalis su studijiniu apšvietimu',
            'Paslaugų kainoraštis, galerija ir registracija',
            'Prisitaikantis dizainas su EN / LT kalbomis',
          ],
        },
        velora: {
          category: 'Grožio studijos svetainė',
          scope: 'Odos priežiūra · EN / LT',
          description:
            'Elegantiška grožio ateljė svetainė su šiltų tonų palete, subtilia serifine tipografija, procedūrų pristatymu ir patogia vizito rezervacija.',
          details:
            'Sukurta aplink ramybės ir estetikos pojūtį, VELORA pristato veido procedūras, grožio ritualus, studijos erdves ir komandos narius kelių puslapių architektūroje.',
          highlights: [
            'Šilta dramblio kaulo ir tamsios kavos paletė',
            'Kuruojamas procedūrų sąrašas ir galerija',
            'Vizito registracija lietuvių ir anglų kalbomis',
          ],
        },
        flowbase: {
          category: 'SaaS produkto koncepcija',
          scope: 'Komandos erdvė · EN / LT',
          description:
            'Moderni SaaS produkto svetainė su izometrine sistemos iliustracija, interaktyvia darbo srities peržiūra, kainodara ir dvikalbiu palaikymu.',
          details:
            'FLOWBASE paverčia sudėtingus projektų valdymo procesus aiškia ir ramia SaaS sąsaja — su integruota interaktyvia demonstracija, KPI rodikliais ir struktūruota kainodara.',
          highlights: [
            'Interaktyvi darbo srities ir užduočių demonstracija',
            'Individuali izometrinė sistemos iliustracija',
            'Funkcijų, kainodaros ir kontaktų puslapiai',
          ],
        },
      },
    },
    why: {
      kicker: 'Kodėl WEBNORA',
      titleStart: 'Kodėl verta rinktis',
      titleAccent: 'WEBNORA?',
      subtitle:
        'Geras dizainas yra daugiau nei išvaizda. Tai skaitmeninė patirtis, kuri realiai veikia.',
      items: [
        {
          num: '01',
          title: 'Šiuolaikinis dizainas',
          description:
            'Modernus vizualinis identitetas, padedantis jūsų verslui išsiskirti iš konkurentų.',
        },
        {
          num: '02',
          title: 'Prisitaikanti patirtis',
          description:
            'Svetainės, kurios nepriekaištingai veikia kompiuteriuose, planšetėse ir telefonuose.',
        },
        {
          num: '03',
          title: 'Orientacija į vartotoją',
          description:
            'Aiški navigacija ir apgalvota struktūra, kad kiekvienas veiksmas būtų intuityvus.',
        },
        {
          num: '04',
          title: 'Dėmesys detalėms',
          description:
            'Kiekvienas elementas apgalvotas iki smulkmenų — nuo tipografijos iki mikrointerakcijų.',
        },
      ],
    },
    process: {
      kicker: 'Mūsų procesas',
      titleStart: 'Nuo idėjos iki',
      titleAccent: 'skaitmeninės patirties',
      steps: [
        {
          num: '01',
          title: 'Analizė',
          description: 'Jūsų verslo, tikslų, auditorijos ir vizijos pažinimas.',
        },
        {
          num: '02',
          title: 'Dizainas',
          description: 'Vizualinės krypties, maketo ir vartotojo patirties kūrimas.',
        },
        {
          num: '03',
          title: 'Programavimas',
          description: 'Greitos, funkcionalios ir prisitaikančios svetainės kūrimas.',
        },
        {
          num: '04',
          title: 'Paleidimas',
          description: 'Galutiniai patikrinimai ir paruošimas publikavimui.',
        },
      ],
    },
    about: {
      kicker: 'Apie mus',
      titleStart: 'Maža studija.',
      titleAccent: 'Didelės idėjos.',
      p1: 'WEBNORA yra nepriklausoma skaitmeninė studija, kurianti šiuolaikines svetaines ir prasmingas patirtis internete.',
      p2: 'Mūsų tikslas — sujungti apgalvotą dizainą, šiuolaikines technologijas ir dėmesį detalėms, kad padėtume verslams sustiprinti savo buvimą internete.',
    },
    proof: {
      items: [
        {
          value: '4',
          label: 'Gyvi portfolio projektai',
          detail: 'Restoranai, kirpyklos, grožis ir SaaS',
        },
        {
          value: '4',
          label: 'Palaikomos kalbos',
          detail: 'Anglų · Lietuvių · Lenkų · Rusų',
        },
        {
          value: '100%',
          label: 'Prisitaikantis dizainas',
          detail: 'Kompiuteris, planšetė ir telefonas',
        },
        {
          value: '24 val.',
          label: 'Greitas atsakymas',
          detail: 'Tiesioginis ryšys per Gmail ir Instagram',
        },
      ],
      instagramLabel: 'Sekite studijos naujienas Instagram — @webnora.info',
    },
    faq: {
      kicker: 'DUK',
      titleStart: 'Dažniausiai užduodami',
      titleAccent: 'klausimai',
      subtitle: 'Aiškūs atsakymai apie terminus, domeną, kalbas ir darbo eigą.',
      items: [
        {
          question: 'Kiek laiko užtrunka sukurti svetainę?',
          answer:
            'Reprezentacinė svetainė ar „landing“ puslapis dažniausiai sukuriamas per 1–2 savaites. Didesni kelių puslapių ar kelių kalbų projektai užtrunka apie 2–4 savaites.',
        },
        {
          question: 'Ar padedate su domeno, SSL ir talpinimo nustatymu?',
          answer:
            'Taip. Padedame prijungti jūsų domeną, sukonfigūruoti saugų HTTPS/SSL sertifikatą ir paleisti svetainę greitame šiuolaikiniame serveryje, pvz., Netlify.',
        },
        {
          question: 'Ar svetainė gali būti keliomis kalbomis?',
          answer:
            'Taip. Kuriame daugiakalbes svetaines (pvz., lietuvių, anglų, lenkų ir rusų kalbomis) su patogiu kalbų perjungimu ir pritaikyta SEO informacija.',
        },
        {
          question: 'Ko reikia iš manęs norint pradėti projektą?',
          answer:
            'Užtenka trumpo jūsų veiklos aprašymo, pagrindinių tikslų ir turimų nuotraukų ar logotipo. Jei tekstų dar neturite, padedame sudėlioti aiškią struktūrą.',
        },
        {
          question: 'Ar teikiate pagalbą ir atnaujinimus po svetainės paleidimo?',
          answer:
            'Taip. Po publikavimo liekame pasiekiami turinio atnaujinimams, naujų skilčių kūrimui ir techninei priežiūrai jūsų verslui augant.',
        },
      ],
    },
    contact: {
      kicker: 'Kontaktai',
      titleStart: 'Turite projekto',
      titleAccent: 'idėją?',
      lead: 'Paverskime jūsų idėją išskirtiniu rezultatu. Papasakokite apie projektą arba pasirinkite greitą susisiekimo būdą žemiau.',
      quickInstagramLabel: 'Parašyti per Instagram',
      quickInstagramSub: '@webnora.info · Atidaro Instagram',
      quickMessengerLabel: 'Telegram / WhatsApp',
      quickMessengerSub: 'Palikite @vartotoją arba telefono numerį',
      preferredChannelLabel: 'Susisiekimo būdas',
      preferredChannelOptions: ['El. paštas / Gmail', 'Instagram DM', 'Telegram / WhatsApp'],
      messengerLabel: 'Telegram @vartotojas arba WhatsApp numeris',
      messengerPlaceholder: '@vartotojas arba +370 ...',
      errMessenger: 'Įveskite savo Telegram @vartotoją arba WhatsApp numerį.',
      nameLabel: 'Vardas',
      namePlaceholder: 'Jūsų vardas',
      emailLabel: 'El. paštas',
      emailPlaceholder: 'vardas@imone.lt',
      companyLabel: 'Įmonė / veikla',
      companyPlaceholder: 'Nebūtina',
      typeLabel: 'Projekto tipas',
      typePlaceholder: 'Pasirinkite…',
      typeOptions: [
        'Svetainės dizainas',
        'Tinklalapio programavimas',
        'UI/UX dizainas',
        'Pilna svetainė (Dizainas + Programavimas)',
        'Kita',
      ],
      messageLabel: 'Žinutė',
      messagePlaceholder: 'Trumpai aprašykite projektą, tikslus ir terminus…',
      submit: 'Siųsti žinutę',
      submitting: 'Siunčiama į contact.webnora@gmail.com…',
      hint: 'Paspaudus „Siųsti žinutę“, laiškas iškart paruošiamas siuntimui į contact.webnora@gmail.com per Gmail arba pašto programą.',
      errName: 'Įveskite savo vardą.',
      errEmailRequired: 'Įveskite el. pašto adresą.',
      errEmailInvalid: 'Įveskite teisingą el. pašto adresą.',
      errType: 'Pasirinkite projekto tipą.',
      errMessageRequired: 'Įveskite trumpą žinutę.',
      errMessageShort: 'Parašykite bent 10 simbolių ilgio žinutę.',
      errFixFields: 'Patikrinkite pažymėtus laukus ir bandykite dar kartą.',
      successText:
        'Jūsų žinutė paruošta siuntimui į contact.webnora@gmail.com! Paspauskite „Atidaryti Gmail“ žemiau:',
      sentAutoText:
        'Ačiū! Jūsų žinutė sėkmingai išsiųsta į contact.webnora@gmail.com — netrukus su jumis susisieksime.',
      fallbackText:
        'Jūsų žinutė paruošta siuntimui į contact.webnora@gmail.com — pasirinkite būdą žemiau:',
      openGmail: 'Atidaryti Gmail',
      openMailApp: 'Atidaryti pašto programą',
      copyMessage: 'Kopijuoti tekstą',
      copied: 'Nukopijuota!',
      subjectPrefix: 'Nauja projekto užklausa',
    },
    footer: {
      description:
        'Nepriklausoma skaitmeninė studija, kurianti šiuolaikines svetaines ir prasmingas patirtis internete.',
      navTitle: 'Navigacija',
      servicesTitle: 'Paslaugos',
      contactTitle: 'Kontaktai',
      copyright: '© 2026 WEBNORA. Visos teisės saugomos.',
      backToTop: 'Į viršų',
    },
  },

  pl: {
    meta: {
      title: 'WEBNORA — Nowoczesne projektowanie stron i doświadczeń cyfrowych',
      description:
        'WEBNORA tworzy nowoczesne strony internetowe i doświadczenia cyfrowe z naciskiem na przemyślany design, responsywność i detale.',
    },
    nav: {
      skip: 'Przejdź do treści',
      home: 'Start',
      services: 'Usługi',
      portfolio: 'Portfolio',
      about: 'O nas',
      contact: 'Kontakt',
      cta: 'Porozmawiajmy',
      openMenu: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
      languageLabel: 'Język',
    },
    hero: {
      eyebrow: 'Niezależne studio cyfrowe',
      titleStart: 'Cyfrowe',
      titleAccent1: 'doświadczenia.',
      titleMid: 'Projektowane, by robić',
      titleAccent2: 'wrażenie.',
      lead: 'Projektujemy i tworzymy nowoczesne strony internetowe, które pomagają firmom wyróżnić się, dotrzeć do klientów i rosnąć w sieci.',
      ctaPrimary: 'Zobacz realizacje',
      ctaSecondary: 'Rozpocznij projekt',
      scroll: 'PRZEWIŃ',
      cardResponsive: 'Responsywność',
      cardDevices: 'Telefon · Tablet · Desktop',
      cardPerformance: 'Wydajność',
    },
    services: {
      kicker: 'Usługi',
      title: 'Czym się zajmujemy',
      subtitle: 'Wszystko, czego potrzebuje Twoja marka, aby zbudować silną obecność w internecie.',
      items: [
        {
          title: 'Projektowanie stron',
          description:
            'Nowoczesne, dopracowane wizualnie projekty stron, które oddają charakter marki i robią świetne pierwsze wrażenie.',
        },
        {
          title: 'Tworzenie stron WWW',
          description:
            'Szybkie, responsywne i funkcjonalne strony budowane z myślą o wydajności, użyteczności oraz jakości kodu.',
        },
        {
          title: 'Projektowanie UI/UX',
          description:
            'Przemyślane ścieżki użytkownika i intuicyjne interfejsy, dzięki którym korzystanie z produktu jest proste i przyjemne.',
        },
      ],
    },
    portfolio: {
      kicker: 'Portfolio',
      title: 'Wybrane realizacje',
      subtitle:
        'Prawdziwe strony zaprojektowane i zbudowane przez WEBNORA dla gastronomii, barberingu, branży beauty i SaaS — każda działa na żywo.',
      visitLive: 'Zobacz stronę',
      previewDetails: 'Szczegóły projektu',
      expand: 'Powiększ',
      note: 'Wszystkie prezentowane projekty to działające na żywo koncepcje z portfolio WEBNORA.',
      modalConceptTag: 'Koncepcja WEBNORA',
      modalHostedAt: 'Strona dostępna pod adresem',
      modalClose: 'Zamknij',
      modalOpenLive: 'Otwórz stronę na żywo',
      projects: {
        lumiere: {
          category: 'Strona restauracji fine-dining',
          scope: 'Gastronomia · EN / LT',
          description:
            'Koncepcja nowoczesnej restauracji fine-dining z nastrojową oprawą świetlną, dwujęzyczną nawigacją EN/LT, sezonowym menu degustacyjnym i rezerwacją stolików.',
          details:
            'Zaprojektowana jako cyfrowe przedłużenie kameralnej sali restauracyjnej, strona LUMIÈRE łączy kontrastową typografię szeryfową z ciepłą paletą barw oraz pełnym procesem rezerwacji.',
          highlights: [
            'Dwujęzyczna wersja angielska i litewska',
            'Interaktywne menu degustacyjne i rezerwacja stolika',
            'Edytorska typografia w ciemnej, ciepłej palecie',
          ],
        },
        blend: {
          category: 'Strona studia barberskiego',
          scope: 'Barbering · EN / LT',
          description:
            'Edytorska strona studia barberskiego łącząca wyrazistą typografię, fotografię studyjną, przełącznik języków EN/LT oraz przejrzystą rezerwację wizyty.',
          details:
            'BLEND zestawia głębokie grafitowe tła z jasnymi sekcjami informacyjnymi, przejrzystym cennikiem usług, galerią oraz bezpośrednim umawianiem wizyt.',
          highlights: [
            'Dwudzielny hero z wyrazistą fotografią studyjną',
            'Pełna oferta usług, galeria i rezerwacja online',
            'Responsywny układ z przełącznikiem EN / LT',
          ],
        },
        velora: {
          category: 'Strona salonu beauty',
          scope: 'Pielęgnacja i rytuały · EN / LT',
          description:
            'Elegancka strona atelier kosmetycznego stworzona w ciepłych neutralnych tonach, z subtelną typografią szeryfową, prezentacją zabiegów i rezerwacją wizyt.',
          details:
            'Zbudowana wokół poczucia spokoju i harmonii, VELORA prezentuje rytuały pielęgnacyjne, wnętrza studia oraz zespół specjalistów w przejrzystej architekturze wielostronicowej.',
          highlights: [
            'Ciepła paleta kości słoniowej i głębokiego brązu',
            'Starannie zaprezentowana oferta zabiegów i galeria',
            'Rezerwacja wizyt w języku angielskim i litewskim',
          ],
        },
        flowbase: {
          category: 'Koncepcja produktu SaaS',
          scope: 'Przestrzeń zespołu · EN / LT',
          description:
            'Nowoczesna strona produktu SaaS z autorską grafiką izometryczną, interaktywnym podglądem panelu zespołu, cennikiem i obsługą dwóch języków.',
          details:
            'FLOWBASE przekłada złożone zarządzanie zadaniami na przejrzyste i spokojne doświadczenie SaaS — z wbudowanym interaktywnym demo panelu, wskaźnikami KPI i cennikiem.',
          highlights: [
            'Interaktywne demo pulpitu i widoku zadań',
            'Autorska izometryczna ilustracja systemu',
            'Podstrony funkcji, cennika i kontaktu',
          ],
        },
      },
    },
    why: {
      kicker: 'Dlaczego WEBNORA',
      titleStart: 'Dlaczego warto wybrać',
      titleAccent: 'WEBNORA?',
      subtitle:
        'Dobry design to coś więcej niż wygląd. To cyfrowe doświadczenie, które realnie działa.',
      items: [
        {
          num: '01',
          title: 'Nowoczesny design',
          description:
            'Współczesna identyfikacja wizualna zaprojektowana tak, aby wyróżnić Twój biznes.',
        },
        {
          num: '02',
          title: 'Pełna responsywność',
          description:
            'Strony zaprojektowane z myślą o płynnym działaniu na komputerach, tabletach i smartfonach.',
        },
        {
          num: '03',
          title: 'Skupienie na użytkowniku',
          description:
            'Czytelna nawigacja i przemyślana struktura, dzięki której każda interakcja jest intuicyjna.',
        },
        {
          num: '04',
          title: 'Dbałość o detale',
          description:
            'Każdy element jest dopracowany w najmniejszym szczególe — od typografii po mikrointerakcje.',
        },
      ],
    },
    process: {
      kicker: 'Nasz proces',
      titleStart: 'Od pomysłu do',
      titleAccent: 'gotowej strony',
      steps: [
        {
          num: '01',
          title: 'Rozpoznanie',
          description: 'Poznanie Twojego biznesu, celów, grupy docelowej i wizji.',
        },
        {
          num: '02',
          title: 'Projekt',
          description: 'Opracowanie kierunku wizualnego, układu oraz doświadczenia użytkownika.',
        },
        {
          num: '03',
          title: 'Wdrożenie',
          description: 'Zbudowanie szybkiej, responsywnej i w pełni funkcjonalnej strony.',
        },
        {
          num: '04',
          title: 'Publikacja',
          description: 'Końcowe testy jakości i przygotowanie do uruchomienia online.',
        },
      ],
    },
    about: {
      kicker: 'O nas',
      titleStart: 'Małe studio.',
      titleAccent: 'Wielkie pomysły.',
      p1: 'WEBNORA to niezależne studio cyfrowe skupione na tworzeniu nowoczesnych stron internetowych i dopracowanych doświadczeń online.',
      p2: 'Naszym celem jest łączenie przemyślanego designu, nowoczesnych technologii i dbałości o szczegóły, aby pomagać firmom budować silny wizerunek w sieci.',
    },
    proof: {
      items: [
        {
          value: '4',
          label: 'Działające realizacje',
          detail: 'Gastronomia, barbering, beauty i SaaS',
        },
        {
          value: '4',
          label: 'Obsługiwane języki',
          detail: 'Polski · Angielski · Litewski · Rosyjski',
        },
        {
          value: '100%',
          label: 'Pełna responsywność',
          detail: 'Dopracowane na desktop, tablet i telefon',
        },
        {
          value: '24h',
          label: 'Szybka odpowiedź',
          detail: 'Bezpośredni kontakt przez Gmail i Instagram',
        },
      ],
      instagramLabel: 'Zobacz nowości studia na Instagramie — @webnora.info',
    },
    faq: {
      kicker: 'FAQ',
      titleStart: 'Najczęstsze',
      titleAccent: 'pytania',
      subtitle: 'Konkretne odpowiedzi na temat terminów, domeny, języków i współpracy.',
      items: [
        {
          question: 'Ile czasu zajmuje stworzenie strony internetowej?',
          answer:
            'Prosta strona firmowa lub landing page powstaje zazwyczaj w 1–2 tygodnie. Bardziej rozbudowane serwisy wielostronicowe lub wielojęzyczne trwają średnio 2–4 tygodnie.',
        },
        {
          question: 'Czy pomagacie z domeną, certyfikatem SSL i hostingiem?',
          answer:
            'Tak. Pomagamy podpiąć własną domenę (np. .pl, .info, .com), uruchomić szyfrowanie HTTPS/SSL i wdrożyć stronę na szybkim hostingu takim jak Netlify.',
        },
        {
          question: 'Czy strona może działać w kilku językach?',
          answer:
            'Oczywiście. Tworzymy strony wielojęzyczne — w tym po polsku, angielsku, litewsku i rosyjsku — z płynnym przełącznikiem języków oraz osobnym opisem SEO.',
        },
        {
          question: 'Czego potrzebujecie na start współpracy?',
          answer:
            'Wystarczy krótki opis Twojej działalności, cel strony oraz ewentualne logo czy zdjęcia. Jeśli nie masz jeszcze gotowych tekstów, pomagamy ułożyć całą strukturę.',
        },
        {
          question: 'Czy mogę liczyć na wsparcie i poprawki po publikacji?',
          answer:
            'Tak. Po uruchomieniu strony zapewniamy wsparcie przy aktualizacjach treści, dodawaniu nowych podstron oraz bieżących usprawnieniach.',
        },
      ],
    },
    contact: {
      kicker: 'Kontakt',
      titleStart: 'Masz pomysł na',
      titleAccent: 'projekt?',
      lead: 'Zamieńmy Twój pomysł w coś wyjątkowego. Opisz swój projekt lub wybierz szybki kanał kontaktu poniżej.',
      quickInstagramLabel: 'Napisz na Instagramie',
      quickInstagramSub: '@webnora.info · Przejdź na Instagram',
      quickMessengerLabel: 'Telegram / WhatsApp',
      quickMessengerSub: 'Zostaw swój @nick lub numer telefonu',
      preferredChannelLabel: 'Sposób kontaktu',
      preferredChannelOptions: ['E-mail / Gmail', 'Instagram DM', 'Telegram / WhatsApp'],
      messengerLabel: 'Telegram @nick lub numer WhatsApp',
      messengerPlaceholder: '@nick lub +48 ...',
      errMessenger: 'Podaj swój nick na Telegramie lub numer WhatsApp.',
      nameLabel: 'Imię i nazwisko',
      namePlaceholder: 'Jan Kowalski',
      emailLabel: 'E-mail',
      emailPlaceholder: 'jan@firma.pl',
      companyLabel: 'Firma / marka',
      companyPlaceholder: 'Opcjonalnie',
      typeLabel: 'Rodzaj projektu',
      typePlaceholder: 'Wybierz…',
      typeOptions: [
        'Projekt strony (UI/Design)',
        'Tworzenie strony WWW',
        'Projekt UI/UX',
        'Kompleksowa strona (Projekt + Wdrożenie)',
        'Inny temat',
      ],
      messageLabel: 'Wiadomość',
      messagePlaceholder: 'Opisz krótko swój projekt, cele i planowany termin…',
      submit: 'Wyślij wiadomość',
      submitting: 'Wysyłanie na contact.webnora@gmail.com…',
      hint: 'Po kliknięciu „Wyślij wiadomość” od razu przygotujemy gotową wiadomość na contact.webnora@gmail.com w Gmailu lub poczcie.',
      errName: 'Podaj swoje imię.',
      errEmailRequired: 'Podaj adres e-mail.',
      errEmailInvalid: 'Podaj poprawny adres e-mail.',
      errType: 'Wybierz rodzaj projektu.',
      errMessageRequired: 'Wpisz krótką wiadomość.',
      errMessageShort: 'Napisz przynajmniej 10 znaków.',
      errFixFields: 'Popraw zaznaczone pola i spróbuj ponownie.',
      successText:
        'Wiadomość na contact.webnora@gmail.com jest gotowa! Kliknij „Wyślij przez Gmail” poniżej, aby ją wysłać:',
      sentAutoText:
        'Dziękujemy! Twoja wiadomość została wysłana automatycznie na contact.webnora@gmail.com — odezwiemy się wkrótce.',
      fallbackText:
        'Wiadomość jest gotowa do wysłania na contact.webnora@gmail.com — wybierz sposób poniżej:',
      openGmail: 'Wyślij przez Gmail',
      openMailApp: 'Otwórz program pocztowy',
      copyMessage: 'Kopiuj treść',
      copied: 'Skopiowano!',
      subjectPrefix: 'Nowe zapytanie o projekt',
    },
    footer: {
      description:
        'Niezależne studio cyfrowe tworzące nowoczesne strony internetowe i dopracowane doświadczenia online.',
      navTitle: 'Nawigacja',
      servicesTitle: 'Usługi',
      contactTitle: 'Kontakt',
      copyright: '© 2026 WEBNORA. Wszelkie prawa zastrzeżone.',
      backToTop: 'Wróć na górę',
    },
  },

  ru: {
    meta: {
      title: 'WEBNORA — Современный веб-дизайн и цифровые решения',
      description:
        'WEBNORA создаёт современные сайты и цифровые продукты с продуманным дизайном, адаптивной разработкой и вниманием к деталям.',
    },
    nav: {
      skip: 'Перейти к содержанию',
      home: 'Главная',
      services: 'Услуги',
      portfolio: 'Портфолио',
      about: 'О нас',
      contact: 'Контакты',
      cta: 'Обсудить',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      languageLabel: 'Язык',
    },
    hero: {
      eyebrow: 'Независимая цифровая студия',
      titleStart: 'Цифровой',
      titleAccent1: 'опыт.',
      titleMid: 'Создан, чтобы производить',
      titleAccent2: 'впечатление.',
      lead: 'Мы проектируем и разрабатываем современные сайты, которые помогают бизнесу выделяться, находить клиентов и расти онлайн.',
      ctaPrimary: 'Смотреть работы',
      ctaSecondary: 'Начать проект',
      scroll: 'ЛИСТАЙТЕ',
      cardResponsive: 'Адаптивность',
      cardDevices: 'Смартфон · Планшет · ПК',
      cardPerformance: 'Скорость',
    },
    services: {
      kicker: 'Услуги',
      title: 'Что мы делаем',
      subtitle: 'Всё, что нужно вашему бренду для уверенного присутствия в цифровой среде.',
      items: [
        {
          title: 'Веб-дизайн',
          description:
            'Современный и выразительный дизайн сайтов, который передаёт характер бренда и формирует сильное первое впечатление.',
        },
        {
          title: 'Веб-разработка',
          description:
            'Быстрые, функциональные и адаптивные сайты, созданные с вниманием к производительности и удобству.',
        },
        {
          title: 'UI/UX дизайн',
          description:
            'Продуманный пользовательский опыт и интуитивные интерфейсы, которые делают цифровые продукты понятными и приятными.',
        },
      ],
    },
    portfolio: {
      kicker: 'Портфолио',
      title: 'Избранные работы',
      subtitle:
        'Реальные сайты, разработанные WEBNORA для ресторанов, барбершопов, бьюти-студий и SaaS — каждый проект доступен онлайн.',
      visitLive: 'Открыть сайт',
      previewDetails: 'Подробнее',
      expand: 'Увеличить',
      note: 'Все представленные проекты — живые концепты из портфолио студии WEBNORA.',
      modalConceptTag: 'Концепт WEBNORA',
      modalHostedAt: 'Живая версия по адресу',
      modalClose: 'Закрыть',
      modalOpenLive: 'Открыть живой сайт',
      projects: {
        lumiere: {
          category: 'Сайт ресторана высокой кухни',
          scope: 'Ресторан · EN / LT',
          description:
            'Концепт сайта современного ресторана с атмосферой свечей, двуязычной навигацией EN/LT, сезонным дегустационным меню и бронированием столиков.',
          details:
            'Созданный как цифровое продолжение уютного зала, LUMIÈRE сочетает контрастную антиквенную типографику, тёплую тёмную палитру и удобный сценарий бронирования.',
          highlights: [
            'Двуязычный интерфейс (EN / LT)',
            'Дегустационное меню и онлайн-бронирование',
            'Выразительная типографика в тёплой палитре',
          ],
        },
        blend: {
          category: 'Сайт барбершопа',
          scope: 'Барберинг · EN / LT',
          description:
            'Эдиториал-сайт барбершопа с акцентной типографикой, студийной фотографией, переключением языков EN/LT и удобной записью на визит.',
          details:
            'BLEND сочетает тёмные графитовые поверхности со светлыми информационными блоками, понятным списком услуг, галереей и быстрой записью к мастеру.',
          highlights: [
            'Контрастный первый экран со студийной съёмкой',
            'Разделы услуг, галерея и онлайн-запись',
            'Адаптивная вёрстка с переключением EN / LT',
          ],
        },
        velora: {
          category: 'Сайт бьюти-студии',
          scope: 'Уход и ритуалы · EN / LT',
          description:
            'Элегантный сайт студии красоты в тёплых нейтральных тонах с утончённой типографикой, витриной процедур и спокойной записью на приём.',
          details:
            'Построенный вокруг ощущения гармонии и уюта, VELORA представляет авторские уходы, пространства студии и команду специалистов в многостраничном формате.',
          highlights: [
            'Тёплая палитра оттенков слоновой кости',
            'Подробный каталог процедур и галерея студии',
            'Запись на визит на английском и литовском языках',
          ],
        },
        flowbase: {
          category: 'Концепт SaaS-продукта',
          scope: 'Командное пространство · EN / LT',
          description:
            'Современный лендинг и концепт SaaS-сервиса с изометрической иллюстрацией, интерактивным превью дашборда, тарифами и поддержкой двух языков.',
          details:
            'FLOWBASE превращает сложные рабочие процессы в спокойный и понятный SaaS-интерфейс со встроенным интерактивным демо, метриками KPI и структурированными тарифами.',
          highlights: [
            'Интерактивное демо рабочего пространства',
            'Авторская изометрическая иллюстрация системы',
            'Страницы возможностей, тарифов и контактов',
          ],
        },
      },
    },
    why: {
      kicker: 'Почему WEBNORA',
      titleStart: 'Почему выбирают',
      titleAccent: 'WEBNORA?',
      subtitle:
        'Хороший дизайн — это больше, чем внешний вид. Это цифровой опыт, который приносит результат.',
      items: [
        {
          num: '01',
          title: 'Современный дизайн',
          description:
            'Актуальная визуальная эстетика, которая помогает вашему бизнесу выделяться.',
        },
        {
          num: '02',
          title: 'Адаптивность',
          description:
            'Сайты, которые одинаково удобно работают на компьютерах, планшетах и смартфонах.',
        },
        {
          num: '03',
          title: 'Фокус на пользователе',
          description:
            'Понятная навигация и логичная структура делают каждое взаимодействие простым.',
        },
        {
          num: '04',
          title: 'Внимание к деталям',
          description:
            'Каждый элемент тщательно проработан — от типографики до плавных переходов.',
        },
      ],
    },
    process: {
      kicker: 'Наш процесс',
      titleStart: 'От идеи до',
      titleAccent: 'готового сайта',
      steps: [
        {
          num: '01',
          title: 'Исследование',
          description: 'Изучение вашего бизнеса, целей, аудитории и задач проекта.',
        },
        {
          num: '02',
          title: 'Дизайн',
          description: 'Создание визуальной концепции, структуры и пользовательского опыта.',
        },
        {
          num: '03',
          title: 'Разработка',
          description: 'Программирование быстрого, адаптивного и функционального сайта.',
        },
        {
          num: '04',
          title: 'Запуск',
          description: 'Финальное тестирование и подготовка проекта к публикации.',
        },
      ],
    },
    about: {
      kicker: 'О нас',
      titleStart: 'Небольшая студия.',
      titleAccent: 'Большие идеи.',
      p1: 'WEBNORA — независимая цифровая студия, специализирующаяся на создании современных сайтов и выразительных онлайн-решений.',
      p2: 'Наша цель — объединить продуманный дизайн, современные технологии и внимание к деталям, чтобы помочь бизнесу укрепить позиции в интернете.',
    },
    proof: {
      items: [
        {
          value: '4',
          label: 'Живых проекта',
          detail: 'Ресторан, барбершоп, бьюти и SaaS',
        },
        {
          value: '4',
          label: 'Языка на сайте',
          detail: 'Английский · Литовский · Польский · Русский',
        },
        {
          value: '100%',
          label: 'Адаптивная вёрстка',
          detail: 'Удобно на ПК, планшетах и смартфонах',
        },
        {
          value: '24ч',
          label: 'Быстрый ответ',
          detail: 'Прямая связь через Gmail и Instagram',
        },
      ],
      instagramLabel: 'Следите за студией в Instagram — @webnora.info',
    },
    faq: {
      kicker: 'FAQ',
      titleStart: 'Частые',
      titleAccent: 'вопросы',
      subtitle: 'Короткие и понятные ответы о сроках, домене, языках и процессе работы.',
      items: [
        {
          question: 'Сколько времени занимает создание сайта?',
          answer:
            'Лендинг или сайт-визитка обычно создаётся за 1–2 недели. Многостраничные или мультиязычные проекты занимают в среднем 2–4 недели в зависимости от объёма контента.',
        },
        {
          question: 'Вы помогаете с подключением домена, SSL и хостинга?',
          answer:
            'Да. Мы помогаем подключить ваш домен, настроить HTTPS/SSL-сертификат и разместить сайт на быстром современном хостинге, например Netlify.',
        },
        {
          question: 'Можно ли сделать сайт сразу на нескольких языках?',
          answer:
            'Да. Мы создаём мультиязычные сайты — на английском, литовском, польском и русском языках — с удобным переключением и локализованными мета-тегами.',
        },
        {
          question: 'Что нужно от меня для старта работы?',
          answer:
            'Достаточно краткого описания вашего бизнеса, целей сайта и имеющихся материалов (логотип, фото). Если текстов ещё нет, мы поможем выстроить структуру.',
        },
        {
          question: 'Оказываете ли вы поддержку после запуска сайта?',
          answer:
            'Да. После запуска мы помогаем с обновлением контента, добавлением новых разделов и технической поддержкой по мере роста проекта.',
        },
      ],
    },
    contact: {
      kicker: 'Контакты',
      titleStart: 'Есть идея',
      titleAccent: 'проекта?',
      lead: 'Давайте превратим вашу идею в сильный цифровой продукт. Расскажите о задаче или выберите удобный способ связи ниже.',
      quickInstagramLabel: 'Написать в Instagram',
      quickInstagramSub: '@webnora.info · Перейти в Instagram',
      quickMessengerLabel: 'Telegram / WhatsApp',
      quickMessengerSub: 'Оставьте свой @ник или номер телефона',
      preferredChannelLabel: 'Способ связи',
      preferredChannelOptions: ['Email / Gmail', 'Instagram DM', 'Telegram / WhatsApp'],
      messengerLabel: 'Ник в Telegram или номер WhatsApp',
      messengerPlaceholder: '@username или +370 / +48 ...',
      errMessenger: 'Укажите ваш ник в Telegram или номер WhatsApp.',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      companyLabel: 'Компания / проект',
      companyPlaceholder: 'Необязательно',
      typeLabel: 'Тип проекта',
      typePlaceholder: 'Выберите…',
      typeOptions: [
        'Веб-дизайн',
        'Веб-разработка',
        'UI/UX дизайн',
        'Сайт под ключ (Дизайн + Разработка)',
        'Другое',
      ],
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Кратко расскажите о проекте, целях и сроках…',
      submit: 'Отправить сообщение',
      submitting: 'Отправка на contact.webnora@gmail.com…',
      hint: 'После нажатия «Отправить сообщение» письмо сразу готово к отправке на contact.webnora@gmail.com через Gmail или почту.',
      errName: 'Пожалуйста, введите ваше имя.',
      errEmailRequired: 'Пожалуйста, введите email.',
      errEmailInvalid: 'Пожалуйста, введите корректный email.',
      errType: 'Пожалуйста, выберите тип проекта.',
      errMessageRequired: 'Пожалуйста, введите сообщение.',
      errMessageShort: 'Напишите хотя бы 10 символов.',
      errFixFields: 'Пожалуйста, исправьте выделенные поля и попробуйте снова.',
      successText:
        'Письмо для contact.webnora@gmail.com готово! Нажмите «Открыть в Gmail» ниже, чтобы отправить:',
      sentAutoText:
        'Спасибо! Ваше сообщение автоматически отправлено на contact.webnora@gmail.com — мы скоро ответим.',
      fallbackText:
        'Письмо для contact.webnora@gmail.com готово — выберите способ отправки ниже:',
      openGmail: 'Открыть в Gmail',
      openMailApp: 'Открыть почтовую программу',
      copyMessage: 'Копировать текст',
      copied: 'Скопировано!',
      subjectPrefix: 'Новая заявка на проект',
    },
    footer: {
      description:
        'Независимая цифровая студия, создающая современные сайты и продуманный цифровой опыт.',
      navTitle: 'Навигация',
      servicesTitle: 'Услуги',
      contactTitle: 'Контакты',
      copyright: '© 2026 WEBNORA. Все права защищены.',
      backToTop: 'Наверх',
    },
  },
};
