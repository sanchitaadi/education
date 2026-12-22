import type { CourseCategory } from './coursesData';

export interface CollegeRecord {
  id: string;
  dbId?: number;
  name: string;
  city: string;
  state: string;
  courseCategory: CourseCategory;
  institutionType: string;
  examsAccepted: string[];
  overview: string;
  recognition: string;
}

export const COLLEGES_DATA: CollegeRecord[] = [
  {
    id: 'aiims-delhi-info',
    name: 'All India Institute of Medical Sciences (AIIMS), New Delhi',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Medical',
    institutionType: 'Institute of National Importance (Public)',
    examsAccepted: ['NEET UG', 'INI-CET'],
    recognition: 'Statutory / NMC Recognized',
    overview:
      'Public premier medical institute filled strictly through national merit counselling via MCC.',
  },
  {
    id: 'himsr-delhi-info',
    name: 'Hamdard Institute of Medical Sciences & Research (HIMSR)',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Medical',
    institutionType: 'Deemed University Medical College',
    examsAccepted: ['NEET UG', 'NEET PG'],
    recognition: 'NMC Recognized',
    overview:
      'Medical institution in South Delhi participating in MCC Deemed University counselling rounds.',
  },
  {
    id: 'kmc-manipal-info',
    name: 'Kasturba Medical College (MAHE)',
    city: 'Manipal',
    state: 'Karnataka',
    courseCategory: 'Medical',
    institutionType: 'Deemed University Medical College',
    examsAccepted: ['NEET UG', 'NEET PG'],
    recognition: 'NMC Recognized',
    overview:
      'Established multidisciplinary medical campus admitting students through centralized MCC Deemed counselling.',
  },
  {
    id: 'ggsipu-delhi-info',
    name: 'Guru Gobind Singh Indraprastha University (GGSIPU) Campuses',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Engineering',
    institutionType: 'State Public University & Affiliated Colleges',
    examsAccepted: ['JEE Main', 'IPU CET', 'CUET'],
    recognition: 'UGC & AICTE Recognized',
    overview:
      'Major Delhi NCR state university offering B.Tech, BBA, BCA, Law, and B.Ed across university schools and affiliated institutes.',
  },
  {
    id: 'rvce-bengaluru-info',
    name: 'R.V. College of Engineering',
    city: 'Bengaluru',
    state: 'Karnataka',
    courseCategory: 'Engineering',
    institutionType: 'Autonomous Private Engineering College',
    examsAccepted: ['KCET', 'COMEDK UGET'],
    recognition: 'AICTE & NBA Accredited',
    overview:
      'Well-known autonomous engineering institution in Bengaluru offering Computer Science, ECE, Aerospace, and core branches.',
  },
  {
    id: 'vit-vellore-info',
    name: 'Vellore Institute of Technology (VIT)',
    city: 'Vellore',
    state: 'Tamil Nadu',
    courseCategory: 'Engineering',
    institutionType: 'Institution of Eminence (Deemed)',
    examsAccepted: ['VITEEE'],
    recognition: 'UGC & AICTE Recognized',
    overview:
      'Large multidisciplinary engineering campus offering flexible credit curricula across technology and sciences.',
  },
  {
    id: 'fms-du-info',
    name: 'Faculty of Management Studies (University of Delhi)',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Management',
    institutionType: 'Central Public University',
    examsAccepted: ['CAT'],
    recognition: 'UGC Recognized',
    overview:
      'Public management faculty under the University of Delhi admitting MBA candidates via CAT and interview rounds.',
  },
  {
    id: 'nmims-mumbai-info',
    name: 'SVKM’s NMIMS School of Business Management',
    city: 'Mumbai',
    state: 'Maharashtra',
    courseCategory: 'Management',
    institutionType: 'Deemed-to-be University',
    examsAccepted: ['NMAT by GMAC'],
    recognition: 'UGC Recognized',
    overview:
      'Mumbai management school offering MBA Core, Finance, HR, and Analytics programmes.',
  },
  {
    id: 'christ-blr-info',
    name: 'CHRIST (Deemed to be University)',
    city: 'Bengaluru',
    state: 'Karnataka',
    courseCategory: 'BBA/BCA',
    institutionType: 'Deemed-to-be University',
    examsAccepted: ['CUET / University Entrance & Interview'],
    recognition: 'UGC Recognized',
    overview:
      'Multidisciplinary undergraduate campus offering BBA, BCA, Commerce, and Humanities Honours programmes.',
  },
  {
    id: 'nlu-delhi-info',
    name: 'National Law University, Delhi (NLUD)',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Law',
    institutionType: 'Public National Law University',
    examsAccepted: ['AILET'],
    recognition: 'BCI & UGC Recognized',
    overview:
      'Premier public law university in Dwarka, Delhi admitting 5-year BA-LLB (Hons.) candidates via AILET.',
  },
  {
    id: 'sls-pune-info',
    name: 'Symbiosis Law School (Pune & Noida)',
    city: 'Pune',
    state: 'Maharashtra',
    courseCategory: 'Law',
    institutionType: 'Deemed University Law Faculty',
    examsAccepted: ['SLAT'],
    recognition: 'BCI Approved',
    overview:
      'Offers 5-year integrated BA-LLB (Hons.) and BBA-LLB (Hons.) programmes via SLAT and personal interaction.',
  },
  {
    id: 'cie-du-bed-info',
    name: 'Central Institute of Education (Dept. of Education, DU)',
    city: 'Delhi NCR',
    state: 'Delhi',
    courseCategory: 'Education',
    institutionType: 'Central Public University',
    examsAccepted: ['CUET PG'],
    recognition: 'NCTE & UGC Recognized',
    overview:
      'Historic teacher-education department under the University of Delhi offering NCTE-recognized B.Ed and M.Ed degrees.',
  },
  {
    id: 'global-public-track',
    name: 'Public Universities Directory — UK, Germany, Canada & Australia',
    city: 'International',
    state: 'Overseas',
    courseCategory: 'Study Abroad',
    institutionType: 'Accredited Public International Campuses',
    examsAccepted: ['IELTS / TOEFL', 'SAT / GRE (varies)'],
    recognition: 'Country Ministry Accredited',
    overview:
      'Informational reference for students comparing tuition tiers, post-study work rules, and intake deadlines abroad. Confirm specific university shortlists with a counsellor.',
  },
  {
    id: 'nmc-overseas-mbbs-ref',
    name: 'NMC-Compliant Overseas Medical Track — Reference Guide',
    city: 'International',
    state: 'Overseas',
    courseCategory: 'Study Abroad',
    institutionType: 'Foreign Medical Universities (Subject to NMC FMGL Rules)',
    examsAccepted: ['NEET UG Qualified (Mandatory for Indian Nationals)'],
    recognition: 'Verify Current NMC Gazette & WDOMS Listing',
    overview:
      'We guide families on verifying NMC FMGL 2021 rules (54-month duration, 12-month internship, English medium, host-country licensing) before considering any foreign medical university.',
  },
];
