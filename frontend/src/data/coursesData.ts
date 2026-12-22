export type CourseCategory =
  | 'Medical'
  | 'Engineering'
  | 'Management'
  | 'BBA/BCA'
  | 'Law'
  | 'Education'
  | 'Study Abroad';

export interface CourseItem {
  id: string;
  dbId?: number;
  category: CourseCategory;
  title: string;
  degreeTag: string;
  duration: string;
  eligibility: string;
  entranceExams: string[];
  careerOptions: string[];
  summary: string;
}

export const COURSE_CATEGORIES: ('All' | CourseCategory)[] = [
  'All',
  'Medical',
  'Engineering',
  'Management',
  'BBA/BCA',
  'Law',
  'Education',
  'Study Abroad',
];

export const COURSES_DATA: CourseItem[] = [
  {
    id: 'mbbs-india',
    category: 'Medical',
    title: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)',
    degreeTag: 'Undergraduate Medical',
    duration: '5.5 Years (4.5 yrs + 1 yr internship)',
    eligibility: '10+2 with Physics, Chemistry, Biology & English (min. 50% PCB for General; category norms apply) + NEET UG qualification.',
    entranceExams: ['NEET UG'],
    careerOptions: ['Clinical Physician', 'MD / MS / DNB Specialist', 'Hospital Administration', 'Medical Research & Public Health'],
    summary:
      'Foundational medical degree regulated by the National Medical Commission (NMC), filled through MCC All-India Quota, Deemed, and State counselling portals.',
  },
  {
    id: 'bds-allied-health',
    category: 'Medical',
    title: 'BDS, BPT & Allied Health Sciences',
    degreeTag: 'Dental & Rehabilitation',
    duration: '4 to 5 Years (varies by programme)',
    eligibility: '10+2 with Physics, Chemistry & Biology; NEET UG required for BDS; institutional/state tests for BPT & Allied Health.',
    entranceExams: ['NEET UG (BDS)', 'CUET / State CETs (Allied Health)'],
    careerOptions: ['Dental Surgeon', 'Physiotherapist', 'Clinical Nutritionist', 'Healthcare Diagnostics Specialist'],
    summary:
      'Patient-facing healthcare careers offering clinical independence across dentistry, physiotherapy, optometry, and diagnostic sciences.',
  },
  {
    id: 'btech-core-cs',
    category: 'Engineering',
    title: 'B.Tech / B.E. (Computer Science, AI, ECE, Mechanical & Core)',
    degreeTag: 'Undergraduate Engineering',
    duration: '4 Years (8 Semesters)',
    eligibility: '10+2 with Physics, Chemistry & Mathematics (minimum aggregate varies by university/board).',
    entranceExams: ['JEE Main', 'JEE Advanced', 'CUET', 'State CETs (COMEDK, MHT-CET, IPU)', 'Private Univ. Tests (VITEEE, MET)'],
    careerOptions: ['Software & AI Engineer', 'Electronics & VLSI Designer', 'Core Infrastructure / Mechanical Engineer', 'Product & Systems Architect'],
    summary:
      'Technical foundation across software systems, artificial intelligence, hardware engineering, renewable energy, and industrial design.',
  },
  {
    id: 'mba-pgdm',
    category: 'Management',
    title: 'MBA / PGDM (General, Finance, Marketing, Analytics & HR)',
    degreeTag: 'Postgraduate Management',
    duration: '2 Years (Full-Time)',
    eligibility: 'Recognized Bachelor’s degree in any discipline (typically min. 50% marks; relaxation per category guidelines).',
    entranceExams: ['CAT', 'XAT', 'NMAT', 'SNAP', 'CMAT', 'MAT', 'GMAT'],
    careerOptions: ['Management Consultant', 'Corporate Finance & Banking', 'Brand & Growth Manager', 'Business Analytics Lead'],
    summary:
      'Postgraduate leadership pathway preparing graduates from engineering, commerce, or humanities backgrounds for strategic business roles.',
  },
  {
    id: 'bba-integrated',
    category: 'BBA/BCA',
    title: 'BBA / BMS (Bachelor of Business Administration)',
    degreeTag: 'Undergraduate Business',
    duration: '3 to 4 Years (per NEP Honours structure)',
    eligibility: '10+2 in any stream (Commerce, Science, or Humanities) from a recognized board.',
    entranceExams: ['CUET UG', 'IPMAT', 'IPU CET', 'SET', 'NPAT'],
    careerOptions: ['Business Analyst', 'Operations & Supply Chain Associate', 'Marketing Strategist', 'Foundation for MBA / CFA'],
    summary:
      'Early management education covering accounting, economics, organizational strategy, and digital commerce directly after Class 12.',
  },
  {
    id: 'bca-tech',
    category: 'BBA/BCA',
    title: 'BCA (Bachelor of Computer Applications)',
    degreeTag: 'Undergraduate Computing',
    duration: '3 to 4 Years (per NEP Honours structure)',
    eligibility: '10+2 from a recognized board (some universities require Mathematics or Computer Science at 10+2).',
    entranceExams: ['CUET UG', 'IPU CET', 'SET', 'University Entrance Tests'],
    careerOptions: ['Full-Stack Web / Mobile Developer', 'Cloud & DevOps Associate', 'Data Analyst', 'MCA / M.Sc. Computer Science'],
    summary:
      'Practical software development and computing pathway accessible to students from both PCM and non-PCM backgrounds depending on university rules.',
  },
  {
    id: 'integrated-law',
    category: 'Law',
    title: '5-Year Integrated BA-LLB / BBA-LLB (Hons.) & 3-Year LLB',
    degreeTag: 'Legal Studies (BCI Regulated)',
    duration: '5 Years after 12th • 3 Years after Graduation',
    eligibility: '10+2 in any stream for 5-year integrated programmes; recognized Bachelor’s degree for 3-year LLB.',
    entranceExams: ['CLAT', 'AILET', 'SLAT', 'CUET UG / PG', 'MH-CET Law'],
    careerOptions: ['Corporate & M&A Lawyer', 'Litigation Counsel', 'Judicial Services (PCS-J)', 'Policy, Compliance & Legal Advisory'],
    summary:
      'Structured legal training approved by the Bar Council of India across National Law Universities, central universities, and recognized law schools.',
  },
  {
    id: 'bed-education',
    category: 'Education',
    title: 'B.Ed / Integrated BA-B.Ed & B.Sc-B.Ed (NCTE Regulated)',
    degreeTag: 'Teacher Education',
    duration: '2 Years after Graduation • 4 Years Integrated (ITEP)',
    eligibility: 'Graduation (min. 50% typical norm) for 2-year B.Ed; 10+2 for 4-year Integrated Teacher Education Programme (ITEP).',
    entranceExams: ['NCET (for ITEP)', 'CUET PG', 'IPU CET', 'State B.Ed Entrances'],
    careerOptions: ['School Educator (TGT / PGT via CTET/TET)', 'Curriculum & EdTech Designer', 'Academic Coordinator', 'Educational Counsellor'],
    summary:
      'NCTE-regulated teacher training preparing graduates and 10+2 aspirants for school teaching, pedagogy, and institutional leadership.',
  },
  {
    id: 'study-abroad-ug-pg',
    category: 'Study Abroad',
    title: 'International Undergraduate, Master’s & Overseas Medical Guidance',
    degreeTag: 'Global Higher Education',
    duration: '1–2 Yrs (Master’s) • 3–4 Yrs (UG) • 6 Yrs (Overseas MD/MBBS)',
    eligibility: 'Academic transcripts (10+2 / Graduation), English proficiency, and country-specific regulatory criteria (e.g., NEET + NMC FMGL norms for overseas MBBS).',
    entranceExams: ['IELTS / TOEFL / PTE', 'SAT / ACT (select UG)', 'GRE / GMAT (select PG)', 'NEET UG (mandatory for Indian students pursuing MBBS abroad)'],
    careerOptions: ['Global STEM & Research Roles', 'International Business & Finance', 'Cross-Border Healthcare Pathways (subject to licensing exams)'],
    summary:
      'Objective planning across destination budgets, recognition guidelines, application essays, scholarship timelines, and visa documentation.',
  },
];
