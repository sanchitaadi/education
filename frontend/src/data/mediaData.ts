export interface SamplePhoto {
  src: string;
  alt: string;
  caption: string;
  tag: string;
}

export const SAMPLE_PHOTOS = {
  counsellingSession: {
    src: '/images/sample-counselling-session.jpg',
    alt: 'Sample editorial illustration of a career counsellor sitting with a student and parents reviewing academic roadmaps',
    caption: 'Joint student & parent clarity sessions — Delhi desk (Sample visual)',
    tag: 'Family Counselling',
  },
  studentsCourtyard: {
    src: '/images/sample-students-courtyard.jpg',
    alt: 'Sample editorial photograph of Indian university students discussing notebooks across a sunlit sandstone campus courtyard',
    caption: 'Undergraduate & postgraduate Indian university pathways (Sample visual)',
    tag: 'Campus Life',
  },
  stemAtrium: {
    src: '/images/sample-stem-atrium.jpg',
    alt: 'Sample architectural photograph of a modern university STEM library and collaborative study atrium',
    caption: 'Engineering, Computing & Management learning environments (Sample visual)',
    tag: 'STEM & Management',
  },
  globalQuad: {
    src: '/images/sample-global-quad.jpg',
    alt: 'Sample editorial photograph of an international university stone quadrangle and glass research pavilion in autumn light',
    caption: 'Study Abroad & global university application planning (Sample visual)',
    tag: 'Global Pathways',
  },
  heritageLibrary: {
    src: '/images/sample-heritage-library.jpg',
    alt: 'Sample architectural photograph of a classical academic library hall bathed in warm chiaroscuro light',
    caption: 'Law, Humanities & classic academic scholarship tracks (Sample visual)',
    tag: 'Academic Heritage',
  },
  indianPavilion: {
    src: '/images/sample-indian-pavilion.jpg',
    alt: 'Sample architectural photograph of a sunlit Indian modernist sandstone campus pavilion and courtyard',
    caption: 'Contemporary Indian higher education architecture (Sample visual)',
    tag: 'Indian Campuses',
  },
  medicalCampus: {
    src: '/images/sample-medical-campus.jpg',
    alt: 'Sample architectural photograph of a modern medical sciences and healthcare university campus',
    caption: 'Medical, NEET UG & Allied Health Sciences guidance (Sample visual)',
    tag: 'Medical & Health',
  },
  nordicStudy: {
    src: '/images/sample-nordic-study.jpg',
    alt: 'Sample architectural photograph of a bright minimalist glass-and-timber study pavilion',
    caption: 'Structured assessment & quiet decision-making (Sample visual)',
    tag: 'Career Clarity',
  },
} as const satisfies Record<string, SamplePhoto>;

export interface DesignConcept {
  id: 'constellation' | 'sandstone' | 'heritage' | 'kinetic';
  number: string;
  name: string;
  subtitle: string;
  href: string;
  palette: string[];
  fonts: string;
  heroImage: string;
  vibe: string;
  highlights: string[];
}

export const DESIGN_CONCEPTS: DesignConcept[] = [
  {
    id: 'constellation',
    number: '01',
    name: 'Meridian Constellation',
    subtitle: 'Flagship Dark Navy • 3D R3F & Pinned Scroll',
    href: '/',
    palette: ['#0A1128', '#F4B942', '#2EC4B6', '#F7F5F0'],
    fonts: 'Sora + Inter',
    heroImage: SAMPLE_PHOTOS.counsellingSession.src,
    vibe: 'Cinematic nocturnal luxury with interactive 3D career-path convergence.',
    highlights: [
      'Interactive React Three Fiber 3D constellation converging on scroll',
      'GSAP ScrollTrigger pinned horizontal 6-stage counselling journey',
      'Glassmorphic cards with editorial sample photography',
    ],
  },
  {
    id: 'sandstone',
    number: '02',
    name: 'Sandstone Editorial Atelier',
    subtitle: 'Sunlit Ivory • Magazine Serif & Visual Story',
    href: '/designs/sandstone',
    palette: ['#FAF6EE', '#EFE7D8', '#16241F', '#B85D3B'],
    fonts: 'Cormorant Garamond + Inter',
    heroImage: SAMPLE_PHOTOS.indianPavilion.src,
    vibe: 'Warm Kinfolk / Architectural Digest daylight luxury built for parent trust.',
    highlights: [
      'Asymmetric editorial split hero with rotating clarity seal & parallax framing',
      'Interactive photo-sync 6-stage counselling chapter walkthrough',
      'Warm terracotta & forest ink palette with high-readability editorial cards',
    ],
  },
  {
    id: 'heritage',
    number: '03',
    name: 'Emerald & Brass Scholar',
    subtitle: 'Oxbridge Advisory • Classical Dossier Layout',
    href: '/designs/heritage',
    palette: ['#0D261F', '#D4A44C', '#F4EFE4', '#182220'],
    fonts: 'Cormorant Garamond + Sora',
    heroImage: SAMPLE_PHOTOS.heritageLibrary.src,
    vibe: 'Prestigious private academic consultancy inspired by classic university libraries.',
    highlights: [
      'Full-bleed chiaroscuro campus hero with animated brass framing',
      'Interactive Academic Dossier showcase switching photography per discipline',
      'Formal parent-student consultation desk with classical crest layout',
    ],
  },
  {
    id: 'kinetic',
    number: '04',
    name: 'Kinetic Swiss Daylight',
    subtitle: 'Modern Neo-Editorial • Bento Grid & Live Finder',
    href: '/designs/kinetic',
    palette: ['#F9FAFB', '#0E1116', '#2563EB', '#F59E0B'],
    fonts: 'Space Grotesk + Inter',
    heroImage: SAMPLE_PHOTOS.stemAtrium.src,
    vibe: 'Ultra-crisp modern Swiss grid with energetic interactive student tools.',
    highlights: [
      'Architectural bento-grid hero with live entrance-exam marquee ticker',
      'Interactive Instant Stream & Pathway Finder widget right on the homepage',
      'Hover-reveal photography index across the 6 counselling steps',
    ],
  },
];
