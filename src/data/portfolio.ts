export interface PortfolioProject {
  id: 'lumiere' | 'blend' | 'velora' | 'flowbase';
  title: string;
  category: string;
  scope: string;
  domain: string;
  url: string;
  image: string;
  imageAlt: string;
  description: string;
  details: string;
  highlights: string[];
  backdropClass: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'lumiere',
    title: 'LUMIÈRE',
    category: 'Restaurant Website Concept',
    scope: 'Fine Dining · EN / LT',
    domain: 'lumiereweeb.netlify.app',
    url: 'https://lumiereweeb.netlify.app/',
    image: '/assets/portfolio/lumiere.jpg',
    imageAlt:
      'Live screenshot of the LUMIÈRE fine-dining website featuring candlelit atmosphere, serif typography, and reservation controls',
    description:
      'A contemporary fine-dining website concept featuring candlelit atmosphere, bilingual EN/LT navigation, seasonal tasting menus, and interactive table reservations.',
    details:
      'Designed as an atmospheric digital extension of a contemporary dining room, LUMIÈRE pairs high-contrast serif display typography with warm candlelight tones, curated seasonal courses, and a multi-language reservation flow.',
    highlights: [
      'Bilingual English & Lithuanian experience',
      'Interactive tasting menu & table reservation flow',
      'Editorial serif typography with dark warm palette',
    ],
    backdropClass: 'from-[#3a2e22] via-[#1b1612] to-[#11152B]',
  },
  {
    id: 'blend',
    title: 'BLEND',
    category: 'Barbershop Studio Website',
    scope: 'Grooming · EN / LT',
    domain: 'blendweb.netlify.app',
    url: 'https://blendweb.netlify.app/',
    image: '/assets/portfolio/blend.jpg',
    imageAlt:
      'Live screenshot of the BLEND barber studio website showing bold typography, studio portrait, and booking navigation',
    description:
      'An editorial barbershop studio website combining bold condensed typography, sharp studio photography, EN/LT language switching, and a streamlined booking flow.',
    details:
      'BLEND balances high-contrast charcoal surfaces with warm parchment sections, structured service breakdowns, gallery curation, and direct visit scheduling tailored for a modern urban barber studio.',
    highlights: [
      'Split editorial hero with dramatic studio lighting',
      'Full service menu, gallery & booking pages',
      'Responsive navigation with EN / LT switcher',
    ],
    backdropClass: 'from-[#2a2a33] via-[#16161b] to-[#0d0d10]',
  },
  {
    id: 'velora',
    title: 'VELORA',
    category: 'Beauty Atelier Website',
    scope: 'Skincare & Rituals · EN / LT',
    domain: 'veloraweeb.netlify.app',
    url: 'https://veloraweeb.netlify.app/',
    image: '/assets/portfolio/velora.jpg',
    imageAlt:
      'Live screenshot of the VELORA beauty studio website with warm neutral palette, italic serif headline, and portrait photography',
    description:
      'A refined beauty atelier website crafted with warm neutral surfaces, delicate serif typography, curated treatment showcases, and an unhurried appointment booking experience.',
    details:
      'Built around visual calm and tactile editorial proportions, VELORA presents signature facials, skin rituals, studio spaces, and team profiles in a responsive multi-page architecture.',
    highlights: [
      'Warm ivory & espresso editorial color direction',
      'Curated treatment edit & studio gallery',
      'Appointment booking flow in English & Lithuanian',
    ],
    backdropClass: 'from-[#5c4842] via-[#2d2322] to-[#1a1518]',
  },
  {
    id: 'flowbase',
    title: 'FLOWBASE',
    category: 'SaaS Product Concept',
    scope: 'Team Workspace · EN / LT',
    domain: 'flowbaseweb.netlify.app',
    url: 'https://flowbaseweb.netlify.app/',
    image: '/assets/portfolio/flowbase.jpg',
    imageAlt:
      'Live screenshot of the FLOWBASE SaaS website displaying an isometric workspace illustration and interactive product dashboard preview',
    description:
      'A modern SaaS landing page and workspace concept featuring a custom isometric system illustration, live interactive dashboard preview, structured pricing, and bilingual support.',
    details:
      'FLOWBASE translates complex project management workflows into a calm, legible SaaS experience—complete with an embedded interactive workspace demo, KPI sparklines, and multi-page product architecture.',
    highlights: [
      'Interactive workspace overview & task demo',
      'Custom isometric architecture visual',
      'Features, pricing, and contact pages',
    ],
    backdropClass: 'from-[#243a78] via-[#15224c] to-[#0e1530]',
  },
];
