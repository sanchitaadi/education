export const CONTACT_INFO = {
  brandName: 'Vision Educational Consultancy',
  city: 'Delhi',
  addressLine1: 'A-227, 3rd Floor, Patparganj',
  addressLine2: 'Mayur Vihar Phase 1, Delhi 110091',
  fullAddress: 'A-227, 3rd Floor, Patparganj, Mayur Vihar Phase 1, Delhi 110091',
  phones: [
    { label: 'Landline', display: '011-22756439', href: 'tel:01122756439' },
    { label: 'Counselling Desk 1', display: '+91-9810441183', href: 'tel:+919810441183' },
    { label: 'Counselling Desk 2', display: '+91-9891607171', href: 'tel:+919891607171' },
  ],
  whatsappNumber: '919810441183',
  email: '[CONFIRM WITH CLIENT]',
  websiteUrl: 'https://www.visioneducationalconsultancy.org',
  officeHours: '[CONFIRM WITH CLIENT — e.g., Mon–Sat, 10:00 AM – 6:30 PM IST]',
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Colleges', href: '/colleges' },
  { label: 'Career Test', href: '/career-assessment' },
  { label: 'Hygiene', href: '/cleanliness-hygiene' },
  { label: 'Updates', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const;

export const HOME_SERVICES = [
  {
    id: 'stream-clarity',
    eyebrow: '01 • Class 10 & 12 Students',
    title: 'Stream & Subject Clarity',
    description:
      'Structured one-on-one discussions for students and parents deciding between Science (PCM/PCB), Commerce, and Humanities—replacing peer pressure with informed options.',
    href: '/career-assessment',
    cta: 'Try the Self-Check',
    accent: 'teal' as const,
  },
  {
    id: 'career-counselling',
    eyebrow: '02 • Graduates & Switchers',
    title: 'Individual Career Counselling',
    description:
      'Detailed reviews of academic history, aptitude indicators, entrance timelines, and realistic career trajectories across Indian and international pathways.',
    href: '/contact',
    cta: 'Book a Session',
    accent: 'gold' as const,
  },
  {
    id: 'india-admissions',
    eyebrow: '03 • Pan-India Process Guidance',
    title: 'Courses & Admission Guidance',
    description:
      'Step-by-step clarity on eligibility norms, entrance exam calendars, counselling portals, choice filling, and required documentation across major Indian disciplines.',
    href: '/courses',
    cta: 'Explore Courses',
    accent: 'gold' as const,
  },
  {
    id: 'study-abroad',
    eyebrow: '04 • Overseas Pathways',
    title: 'Study Abroad Advisory',
    description:
      'Honest evaluation of country rules, intake schedules, standardized test requirements, budget planning, and application documentation for global higher education.',
    href: '/courses?category=Study+Abroad',
    cta: 'View Global Tracks',
    accent: 'teal' as const,
  },
];

export const COUNSELLING_JOURNEY = [
  {
    step: '01',
    phase: 'Discover',
    headline: 'Understand where you stand today.',
    detail:
      'We begin by listening—to the student’s curiosity, academic record, comfort with exams, and the family’s practical goals and budget boundaries.',
    outcome: 'Initial Student & Parent Profile',
  },
  {
    step: '02',
    phase: 'Assess',
    headline: 'Surface interests and aptitude patterns.',
    detail:
      'Students complete our indicative interest-and-aptitude self-check alongside an academic review to highlight top-fit disciplines before locking choices.',
    outcome: 'Indicative Stream & Domain Radar',
  },
  {
    step: '03',
    phase: 'Counsel',
    headline: 'Align student ambition with parent clarity.',
    detail:
      'A focused counsellor conversation translates scores, eligibility criteria, and long-term career realities into transparent options—with zero sales push.',
    outcome: 'Joint Family Clarity Roadmap',
  },
  {
    step: '04',
    phase: 'Shortlist',
    headline: 'Filter realistic courses and colleges.',
    detail:
      'We build a balanced shortlist of stretch, target, and practical institutions across India or overseas based on official cutoffs, recognition, and fees.',
    outcome: 'Balanced Shortlist Matrix',
  },
  {
    step: '05',
    phase: 'Apply',
    headline: 'Execute forms and documents accurately.',
    detail:
      'Structured checklists for entrance registrations, state/central counselling portals, SOP/application reviews, and verification deadlines so nothing is missed.',
    outcome: 'Verified Application Dossier',
  },
  {
    step: '06',
    phase: 'Admission',
    headline: 'Step onto campus with confidence.',
    detail:
      'Guidance through counselling rounds, seat allotment verification, reporting formalities, and pre-departure orientation—supporting merit-based admission milestones.',
    outcome: 'Informed Enrollment Closure',
  },
];

export const WHY_US_PILLARS = [
  {
    title: 'Clarity Before Applications',
    description:
      'We encourage students to map interests, eligibility, and realistic exam pathways first—never rushing families into mismatched courses.',
  },
  {
    title: 'Transparent, Ethical Counsel',
    description:
      'Admissions depend strictly on official institution rules, eligibility, and merit/counselling criteria. We never make false "guaranteed seat" promises.',
  },
  {
    title: 'Parents & Students Together',
    description:
      'Every session is designed to bridge generational perspectives—addressing both student passion and parental concerns around stability and cost.',
  },
  {
    title: 'Accessible Delhi Office & Online Desk',
    description:
      'Meet our counsellors in person at Patparganj, Mayur Vihar Phase 1 (Delhi 110091) or join structured online sessions from anywhere.',
  },
];

export const CLIENT_PLACEHOLDER_SLOTS = [
  {
    label: '[CLIENT PLACEHOLDER — VERIFIED METRIC 01]',
    placeholderValue: '[Confirm Years Active]',
    note: 'Replace with client-verified founding year / counselling tenure.',
  },
  {
    label: '[CLIENT PLACEHOLDER — VERIFIED METRIC 02]',
    placeholderValue: '[Confirm Students Counselled]',
    note: 'Replace only with verifiable internal count approved by client.',
  },
  {
    label: '[CLIENT PLACEHOLDER — VERIFIED METRIC 03]',
    placeholderValue: '[Confirm Focus Regions]',
    note: 'Replace with verified cities/countries supported by the Delhi desk.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Who should book a session with Vision Educational Consultancy?',
    answer:
      'Our counselling sessions are designed for Class 10 students choosing academic streams, Class 12 students planning undergraduate admissions and entrance exams, graduates evaluating postgraduate or career options, and parents who want clear, structured information before making decisions.',
  },
  {
    question: 'Is the online Career Assessment a certified psychometric test?',
    answer:
      'No—we clearly label our 18-question online assessment as an indicative self-check to spark reflection on interests and aptitude. For deeper academic and career planning, we recommend reviewing your self-check results in a one-on-one session with a counsellor.',
  },
  {
    question: 'Do you guarantee admission to specific colleges or universities?',
    answer:
      'No. Admission to any recognized institution in India or abroad is governed strictly by official eligibility criteria, entrance exam performance, counselling procedures, and institutional policies. Our role is to provide accurate guidance, realistic shortlisting, and application support.',
  },
  {
    question: 'How are parents involved—especially for students under 18?',
    answer:
      'We actively welcome parents in counselling sessions. For any student under 18 submitting an enquiry or assessment request on our website, we explicitly request parent or legal guardian consent before scheduling counselling.',
  },
  {
    question: 'Can we visit your office in Delhi in person?',
    answer:
      'Yes. You can visit us by appointment at A-227, 3rd Floor, Patparganj, Mayur Vihar Phase 1, Delhi 110091, or call 011-22756439, +91-9810441183, or +91-9891607171 to schedule either an in-person or online video consultation.',
  },
];
