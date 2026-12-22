export interface BlogPostItem {
  id: string;
  dbId?: number;
  category: 'Stream Guidance' | 'Medical & NEET' | 'Engineering & CUET' | 'Law & Mgmt' | 'Study Abroad';
  title: string;
  readTime: string;
  updatedLabel: string;
  excerpt: string;
  content: string[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Stream Guidance',
  'Medical & NEET',
  'Engineering & CUET',
  'Law & Mgmt',
  'Study Abroad',
] as const;

export const BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'choosing-stream-after-class-10',
    category: 'Stream Guidance',
    title: 'How Students & Parents Should Compare PCM, PCB, Commerce, and Humanities After Class 10',
    readTime: '5 min read',
    updatedLabel: 'Admission Guide',
    excerpt:
      'A calm, practical framework to evaluate subject combinations based on aptitude, career eligibility rules, and long-term flexibility—without peer pressure.',
    content: [
      'Selecting subjects after Class 10 shapes which entrance examinations remain open two years later. For instance, Mathematics at 10+2 is essential for B.Tech, Architecture (B.Arch), and several quantitative economics degrees, while Biology is mandatory for NEET UG.',
      'However, many modern high-growth degrees—including 5-year Integrated Law (CLAT/AILET), BBA/BMS, Mass Communication, Design (UCEED/NID), and Psychology—accept students from any Class 12 stream.',
      'Before locking a stream, review three factors together: (1) comfort with daily subject workload rather than one exam score, (2) an indicative interest and aptitude self-check, and (3) a realistic discussion between student and parents on career timelines and budgets.',
    ],
  },
  {
    id: 'understanding-neet-ug-counselling',
    category: 'Medical & NEET',
    title: 'Understanding NEET UG Counselling: MCC All-India Quota, Deemed Universities & State Portals',
    readTime: '6 min read',
    updatedLabel: 'Exam & Process Update',
    excerpt:
      'A clear breakdown of how medical counselling rounds work, key domicile/category documents to verify early, and why choice-locking order matters.',
    content: [
      'Qualifying NEET UG is only step one—medical admissions across India are executed through distinct official counselling authorities: MCC (Medical Counselling Committee) for 15% All-India Quota, Central Institutions (AIIMS/JIPMER/BHU/AMU), and Deemed Universities, alongside individual State Counselling Authorities for 85% state seats and private medical colleges.',
      'Families should verify category certificates (EWS, Central OBC-NCL vs. State OBC), domicile eligibility, and security deposit/forfeiture rules well before Round 1 registrations open.',
      'Always rely strictly on official MCC (mcc.nic.in) and respective State Directorate portals for current seat matrices, fee circulars, and round dates.',
    ],
  },
  {
    id: 'cuet-ug-and-delhi-admissions',
    category: 'Engineering & CUET',
    title: 'CUET UG & JEE Main Planning for Delhi NCR Students: Mapping Domain Subjects Correctly',
    readTime: '4 min read',
    updatedLabel: 'Delhi NCR Guide',
    excerpt:
      'Avoid common domain-subject mapping mistakes when applying to central universities, GGSIPU, and engineering colleges from Delhi NCR.',
    content: [
      'Under CUET UG rules, central universities such as the University of Delhi generally require candidates to appear in CUET domain tests corresponding strictly to subjects studied and passed in Class 12.',
      'Students targeting both Engineering (JEE Main) and Delhi NCR undergraduate options (such as JAC Delhi, GGSIPU, or CUET-based B.Sc./BBA/Economics programmes) benefit from maintaining one unified registration and counselling calendar starting in Class 12 Term 1.',
    ],
  },
  {
    id: 'nmc-checklist-mbbs-abroad',
    category: 'Study Abroad',
    title: 'Before Considering MBBS Abroad: Checking Official NMC FMGL 2021 Compliance Norms',
    readTime: '5 min read',
    updatedLabel: 'Regulatory Checklist',
    excerpt:
      'Essential questions every Indian parent should verify regarding course duration, English medium, clinical internship, and licensing eligibility before paying any overseas fee.',
    content: [
      'Indian students planning to pursue an undergraduate medical qualification outside India must qualify NEET UG in the relevant admission window and verify that the foreign programme satisfies the National Medical Commission (NMC) Foreign Medical Graduate Licentiate (FMGL) Regulations.',
      'Key points to verify directly against official circulars include: a minimum 54-month course duration, an additional 12-month supervised internship at the same institution, complete English-medium instruction, and eligibility to obtain a licence to practice medicine in the host country.',
      'Never rely solely on verbal assurances—request written official university fee schedules and verify current regulatory status directly.',
    ],
  },
  {
    id: 'clat-and-management-after-12th',
    category: 'Law & Mgmt',
    title: '5-Year Integrated Law (CLAT / AILET) vs. BBA / IPMAT: High-Clarity Paths Open to All Streams',
    readTime: '4 min read',
    updatedLabel: 'Career Explainer',
    excerpt:
      'How students from Humanities, Commerce, or Science can prepare for aptitude-based law and management entrances alongside Class 12 board exams.',
    content: [
      'Unlike syllabus-heavy engineering and medical entrances, tests such as CLAT, AILET, SLAT, and IPMAT focus strongly on reading comprehension, legal/logical reasoning, current affairs, and quantitative aptitude.',
      'Because CLAT and AILET typically occur in December—ahead of Class 12 board examinations—early awareness in Class 11 gives students a calm, structured advantage.',
    ],
  },
];
