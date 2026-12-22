export type HygieneCategory =
  | 'Floor Care Machines'
  | 'Manual & Microfiber Tools'
  | 'Campus & Restroom Hygiene'
  | 'Institutional Kits';

export interface HygieneSolution {
  id: string;
  category: HygieneCategory;
  title: string;
  tagline: string;
  description: string;
  idealFor: string[];
  keyHighlights: string[];
  specNote: string;
}

export const HYGIENE_CATEGORIES: ('All' | HygieneCategory)[] = [
  'All',
  'Floor Care Machines',
  'Manual & Microfiber Tools',
  'Campus & Restroom Hygiene',
  'Institutional Kits',
];

export const HYGIENE_SOLUTIONS: HygieneSolution[] = [
  {
    id: 'single-disc-scrubbers',
    category: 'Floor Care Machines',
    title: 'Single-Disc Floor Scrubbers & Polishers',
    tagline: 'Heavy-Duty Surface Restoration & Daily Scrubbing',
    description:
      'Commercial single-disc rotary scrubbers engineered for stone, marble, terrazzo, and concrete corridors across schools, colleges, hospitals, and corporate lobbies.',
    idealFor: ['Educational Campuses', 'Hospitals', 'Corporate Lobbies', 'Hotels'],
    keyHighlights: [
      'Consistent deep scrubbing, buffing & crystallization support',
      'Ergonomic handle controls for reduced operator fatigue',
      'Compatible with standard scrubbing brushes & pad holders',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm exact motor wattage, brush diameter & model list]',
  },
  {
    id: 'auto-scrubber-dryers',
    category: 'Floor Care Machines',
    title: 'Walk-Behind Auto Scrubber-Dryers & Wet/Dry Vacuums',
    tagline: 'Wash & Dry in One Pass for High-Footfall Corridors',
    description:
      'Mechanized floor maintenance machines and industrial wet-and-dry vacuum cleaners designed to keep high-traffic institutional floors clean, dry, and slip-safe.',
    idealFor: ['Universities', 'Auditoriums', 'Malls & Commercial Floors', 'Clinics'],
    keyHighlights: [
      'Simultaneous solution dispensing, scrubbing & squeegee drying',
      'Minimizes wet-floor slip risk between student periods',
      'Stainless-steel tank & HEPA-ready vacuum options',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm battery/corded models & tank capacities]',
  },
  {
    id: 'color-coded-microfiber',
    category: 'Manual & Microfiber Tools',
    title: 'Color-Coded Microfiber Mops, Cloths & Flat Systems',
    tagline: 'Cross-Contamination Control Across Facility Zones',
    description:
      'High-absorbency microfiber flat mops, dusters, and zone-separated cleaning cloths (washrooms, classrooms, dining, general surfaces) built for repeated institutional laundering.',
    idealFor: ['Classrooms & Labs', 'Healthcare Clinics', 'Cafeterias', 'Offices'],
    keyHighlights: [
      '4-color coding reduces cross-zone germ transfer',
      'Uses significantly less water & chemical than traditional cotton mops',
      'Lightweight telescopic aluminum frames & replaceable pads',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm GSM, mop widths & pack quantities]',
  },
  {
    id: 'janitorial-trolleys-tools',
    category: 'Manual & Microfiber Tools',
    title: 'Janitorial Trolleys, Wringer Buckets & Glass Care',
    tagline: 'Organized Housekeeping Carts & Precision Squeegees',
    description:
      'Multi-tier housekeeping trolleys, double-bucket wringer systems, lobby dustpans, window squeegees, and safety caution signage for disciplined daily facility rounds.',
    idealFor: ['Schools & Hostels', 'Facility Management Teams', 'Residential Societies'],
    keyHighlights: [
      'Clean-water and dirty-water separation wringer buckets',
      'Streak-free rubber blade glass & mirror squeegees',
      'Durable caster wheels built for multi-floor campus movement',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm trolley sizes & SKU catalog]',
  },
  {
    id: 'restroom-touchless-hygiene',
    category: 'Campus & Restroom Hygiene',
    title: 'Washroom Dispensers, Sanitizers & Odor Control',
    tagline: 'Hygienic Touchpoints for Students, Staff & Visitors',
    description:
      'Wall-mounted liquid soap and sanitizer dispensers, paper towel/tissue stations, urinal hygiene screens, and continuous air-care systems tailored for high-usage restrooms.',
    idealFor: ['School Washrooms', 'College Hostels', 'Clinics', 'Corporate Offices'],
    keyHighlights: [
      'Controlled dosing lowers refill waste & mess',
      'Lockable ABS & stainless-steel institutional enclosures',
      'Supports hand-hygiene awareness in student areas',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm manual/sensor dispenser range & refill packs]',
  },
  {
    id: 'waste-segregation-stations',
    category: 'Campus & Restroom Hygiene',
    title: 'Color-Coded Waste Segregation Bins & Surface Care',
    tagline: 'Clean & Educated India — Disciplined Campus Sanitation',
    description:
      'Pedal-operated and swing-lid waste segregation bins (wet, dry, sanitary/recyclable) paired with institutional surface-care solutions for responsible campus housekeeping.',
    idealFor: ['Schools & Colleges', 'Parks & Courtyards', 'Clinics', 'Public Spaces'],
    keyHighlights: [
      'Hands-free pedal lids improve washroom & classroom hygiene',
      'Clear dry / wet / recyclable color differentiation',
      'UV-stabilized bins suited for both indoor corridors and courtyards',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm bin capacities (15L–240L) & bulk pricing]',
  },
  {
    id: 'school-campus-starter-kit',
    category: 'Institutional Kits',
    title: 'Complete School & College Campus Hygiene Supply Pack',
    tagline: 'Turnkey Quarterly Supply & Equipment Planning',
    description:
      'Consolidated monthly or quarterly supply bundles combining floor care tools, microfiber consumables, restroom dispensers, and waste-segregation setups for educational campuses.',
    idealFor: ['K-12 Schools', 'Colleges & Coaching Institutes', 'Student Hostels'],
    keyHighlights: [
      'Single Delhi vendor point of contact for procurement teams',
      'Structured checklist across classrooms, labs, washrooms & cafeterias',
      'Dedicated staff orientation on color-coded tool usage',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm MOQ, GST invoicing & delivery coverage]',
  },
  {
    id: 'office-clinic-hygiene-kit',
    category: 'Institutional Kits',
    title: 'Commercial Office, Clinic & Hospitality Maintenance Kit',
    tagline: 'Tailored B2B Distribution & Periodic Replenishment',
    description:
      'Reliable wholesale distribution of mechanized equipment, spare brushes/pads, manual cleaning tools, and hygiene consumables for facility managers across Delhi NCR and India.',
    idealFor: ['Facility Management Firms', 'Clinics & Diagnostics', 'Offices & Showrooms'],
    keyHighlights: [
      'Bulk wholesale distribution & replacement accessories',
      'Equipment demonstration & practical care guidance',
      'Transparent B2B quotations with GST documentation',
    ],
    specNote: '[CLIENT PLACEHOLDER — Confirm AMC/spares policy & Pan-India dispatch terms]',
  },
];

export const HYGIENE_ZONES = [
  {
    zone: 'Zone 01',
    title: 'Corridors, Lobbies & Reception',
    focus: 'Daily dust control, mechanized floor scrubbing, and rapid-dry slip prevention.',
    tools: 'Single-disc scrubbers, auto scrubber-dryers, dry lobby dust mops, caution cones.',
  },
  {
    zone: 'Zone 02',
    title: 'Classrooms, Libraries & Computer Labs',
    focus: 'Low-dust desk sanitization, screen-safe dry microfiber, and quiet daytime upkeep.',
    tools: 'Blue/green color-coded microfiber cloths, anti-static dusters, quiet dry vacuums.',
  },
  {
    zone: 'Zone 03',
    title: 'Washrooms & Drinking-Water Stations',
    focus: 'Strict odor control, touch-hygiene dispensers, and isolated red-coded tools.',
    tools: 'Red-coded microfiber systems, lockable soap/tissue dispensers, pedal bins.',
  },
  {
    zone: 'Zone 04',
    title: 'Cafeterias, Pantries & Dining Areas',
    focus: 'Grease-free floors, food-safe surface wiping, and separated wet-waste handling.',
    tools: 'Yellow-coded kitchen cloths, double-bucket wringers, covered wet-waste bins.',
  },
  {
    zone: 'Zone 05',
    title: 'Courtyards, Entrances & Waste Points',
    focus: 'Dust-trapping entry mats, pressure washing, and disciplined waste segregation.',
    tools: 'High-pressure washers, heavy-duty brooms, wheeled 120L/240L segregation bins.',
  },
];

export const SECTORS_SERVED = [
  {
    title: 'Schools, Colleges & Hostels',
    detail: 'Safe, student-friendly campus hygiene aligned with our Clean & Educated India motto.',
  },
  {
    title: 'Hospitals & Diagnostic Clinics',
    detail: 'Color-coded microfiber workflows and low-noise floor care for clinical hygiene.',
  },
  {
    title: 'Corporate Offices & Institutions',
    detail: 'Organized housekeeping carts, glass care, and reliable bulk hygiene replenishment.',
  },
  {
    title: 'Hospitality & Facility Managers',
    detail: 'Mechanized floor scrubbers, wet/dry vacuums, and wholesale tool distribution.',
  },
];
