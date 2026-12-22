export type QuizDimension =
  | 'analytical'
  | 'medical'
  | 'business'
  | 'legal'
  | 'creative'
  | 'education';

export interface QuizQuestionItem {
  id: number;
  category: 'Interest' | 'Aptitude';
  prompt: string;
  dimension: QuizDimension;
  secondaryDimension?: QuizDimension;
}

export interface StreamSuggestion {
  dimension: QuizDimension;
  streamName: string;
  shortLabel: string;
  after10th: string;
  exampleCourses: string[];
  entranceExams: string[];
  courseCategorySlug: string;
  summary: string;
}

export const RATING_CHOICES = [
  { value: 1, label: 'Not Like Me' },
  { value: 2, label: 'Slightly' },
  { value: 3, label: 'Moderately' },
  { value: 4, label: 'Quite a Bit' },
  { value: 5, label: 'Strongly Like Me' },
] as const;

export const QUIZ_DIMENSIONS: { key: QuizDimension; label: string; angle: number }[] = [
  { key: 'analytical', label: 'Analytical & Tech', angle: -90 },
  { key: 'medical', label: 'Medical & Bio', angle: -30 },
  { key: 'business', label: 'Business & Finance', angle: 30 },
  { key: 'legal', label: 'Law & Policy', angle: 90 },
  { key: 'creative', label: 'Creative & Design', angle: 150 },
  { key: 'education', label: 'People & Teaching', angle: 210 },
];

// 18 balanced Interest & Aptitude questions (3 primary prompts per dimension)
export const QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: 1,
    category: 'Aptitude',
    prompt: 'I enjoy breaking multi-step mathematical or logical puzzles into clear formulas or rules.',
    dimension: 'analytical',
    secondaryDimension: 'business',
  },
  {
    id: 2,
    category: 'Interest',
    prompt: 'Understanding how the human body, diseases, and medical treatments work genuinely fascinates me.',
    dimension: 'medical',
  },
  {
    id: 3,
    category: 'Interest',
    prompt: 'I pay attention to how brands grow, how companies make profits, or how financial markets move.',
    dimension: 'business',
  },
  {
    id: 4,
    category: 'Aptitude',
    prompt: 'I can read long passages, spot contradictions in arguments, and defend a viewpoint clearly.',
    dimension: 'legal',
    secondaryDimension: 'education',
  },
  {
    id: 5,
    category: 'Interest',
    prompt: 'I naturally notice visual layout, architecture, storytelling, or how spaces and digital products feel.',
    dimension: 'creative',
  },
  {
    id: 6,
    category: 'Interest',
    prompt: 'Explaining difficult concepts patiently to classmates or younger students gives me real satisfaction.',
    dimension: 'education',
    secondaryDimension: 'medical',
  },
  {
    id: 7,
    category: 'Interest',
    prompt: 'Building software, experimenting with electronics, or understanding how machines operate excites me.',
    dimension: 'analytical',
  },
  {
    id: 8,
    category: 'Aptitude',
    prompt: 'I stay calm under pressure and can memorize detailed biological diagrams, processes, or terminology accurately.',
    dimension: 'medical',
  },
  {
    id: 9,
    category: 'Aptitude',
    prompt: 'I am comfortable interpreting percentages, budgets, profit-loss scenarios, and structured tables.',
    dimension: 'business',
    secondaryDimension: 'analytical',
  },
  {
    id: 10,
    category: 'Interest',
    prompt: 'Constitutional rights, public policy, current affairs, and courtroom debates draw my attention.',
    dimension: 'legal',
  },
  {
    id: 11,
    category: 'Aptitude',
    prompt: 'Given an open-ended project without fixed templates, I quickly sketch or imagine original concepts.',
    dimension: 'creative',
  },
  {
    id: 12,
    category: 'Aptitude',
    prompt: 'People often come to me for advice because I listen carefully and understand different perspectives.',
    dimension: 'education',
    secondaryDimension: 'legal',
  },
  {
    id: 13,
    category: 'Aptitude',
    prompt: 'When a digital tool or system stops working, I prefer diagnosing the root cause step by step.',
    dimension: 'analytical',
  },
  {
    id: 14,
    category: 'Interest',
    prompt: 'I can picture myself working in hospitals, laboratories, rehabilitation clinics, or life-sciences research.',
    dimension: 'medical',
  },
  {
    id: 15,
    category: 'Interest',
    prompt: 'I enjoy coordinating teams, organizing school/college events, or negotiating practical plans.',
    dimension: 'business',
    secondaryDimension: 'legal',
  },
  {
    id: 16,
    category: 'Aptitude',
    prompt: 'I enjoy writing structured essays, comparing evidence, and researching historical or civic topics.',
    dimension: 'legal',
  },
  {
    id: 17,
    category: 'Interest',
    prompt: 'I would enjoy a career involving visual design, UX, media production, writing, or architecture.',
    dimension: 'creative',
  },
  {
    id: 18,
    category: 'Interest',
    prompt: 'Contributing to schools, mentoring learners, or studying human behaviour and psychology appeals to me.',
    dimension: 'education',
  },
];

export const STREAM_SUGGESTIONS: Record<QuizDimension, StreamSuggestion> = {
  analytical: {
    dimension: 'analytical',
    streamName: 'Science (PCM) — Engineering, Computing & Data',
    shortLabel: 'Engineering & Tech',
    after10th: 'Science with Physics, Chemistry & Mathematics (PCM)',
    exampleCourses: ['B.Tech / B.E.', 'BCA / B.Sc. Computer Science', 'Data Science & AI', 'STEM Study Abroad'],
    entranceExams: ['JEE Main', 'CUET', 'State CETs', 'IPU CET'],
    courseCategorySlug: 'Engineering',
    summary:
      'Strong analytical and systematic problem-solving signals align well with engineering, computing, quantitative research, and technical product roles.',
  },
  medical: {
    dimension: 'medical',
    streamName: 'Science (PCB) — Medicine, Dental & Life Sciences',
    shortLabel: 'Medical & Healthcare',
    after10th: 'Science with Physics, Chemistry & Biology (PCB)',
    exampleCourses: ['MBBS', 'BDS (Dental)', 'BPT / Allied Health', 'Biotechnology & Pharmacy'],
    entranceExams: ['NEET UG', 'CUET', 'State Allied Health Tests'],
    courseCategorySlug: 'Medical',
    summary:
      'High biological curiosity combined with detail orientation points toward clinical healthcare, dentistry, rehabilitation, or biomedical sciences.',
  },
  business: {
    dimension: 'business',
    streamName: 'Commerce / Management — Business, Finance & Analytics',
    shortLabel: 'Management & Commerce',
    after10th: 'Commerce (with Applied / Core Mathematics recommended)',
    exampleCourses: ['BBA / BMS', 'B.Com (Hons.)', 'MBA / PGDM (after graduation)', 'Economics & Finance'],
    entranceExams: ['CUET UG', 'IPMAT', 'CAT / NMAT / CMAT (PG)'],
    courseCategorySlug: 'Management',
    summary:
      'Commercial awareness, numerical comfort, and organizational drive fit well with business administration, finance, consulting, and economics.',
  },
  legal: {
    dimension: 'legal',
    streamName: 'Humanities / Any Stream — Law, Policy & Governance',
    shortLabel: 'Law & Public Policy',
    after10th: 'Humanities / Commerce / Science (all streams eligible for 5-Yr Law)',
    exampleCourses: ['5-Yr BA-LLB / BBA-LLB (Hons.)', '3-Yr LLB (after graduation)', 'Public Policy & International Relations'],
    entranceExams: ['CLAT', 'AILET', 'SLAT', 'CUET'],
    courseCategorySlug: 'Law',
    summary:
      'Verbal reasoning, structured argumentation, and civic curiosity align strongly with corporate law, litigation, judicial services, and policy.',
  },
  creative: {
    dimension: 'creative',
    streamName: 'Interdisciplinary / Humanities / PCM — Design, UX & Media',
    shortLabel: 'Design & Creative',
    after10th: 'Humanities, Commerce, or PCM (PCM required specifically for B.Arch)',
    exampleCourses: ['B.Des (UX / Product / Communication)', 'Mass Communication', 'B.Arch (with PCM)', 'Global Creative Degrees'],
    entranceExams: ['UCEED / NID / NIFT', 'NATA (Architecture)', 'CUET'],
    courseCategorySlug: 'Study Abroad',
    summary:
      'Original visual thinking and open-ended synthesis suit modern product design, UX research, architecture, media storytelling, and brand design.',
  },
  education: {
    dimension: 'education',
    streamName: 'Humanities / Sciences — Education, Psychology & Mentoring',
    shortLabel: 'Education & People',
    after10th: 'Humanities / Science / Commerce aligned with teaching subject of interest',
    exampleCourses: ['Integrated BA-B.Ed / B.Sc-B.Ed (ITEP)', 'B.Ed (after graduation)', 'BA/B.Sc. Psychology', 'Educational Leadership'],
    entranceExams: ['NCET (ITEP)', 'CUET UG / PG', 'IPU CET'],
    courseCategorySlug: 'Education',
    summary:
      'Empathy, clarity of explanation, and mentoring motivation point toward school education, counselling psychology, and curriculum design.',
  },
};

export function computeQuizScores(answers: Record<number, number>): {
  scores: Record<QuizDimension, number>;
  topThree: StreamSuggestion[];
} {
  const raw: Record<QuizDimension, number> = {
    analytical: 0,
    medical: 0,
    business: 0,
    legal: 0,
    creative: 0,
    education: 0,
  };
  const maxPossible: Record<QuizDimension, number> = {
    analytical: 0,
    medical: 0,
    business: 0,
    legal: 0,
    creative: 0,
    education: 0,
  };

  QUIZ_QUESTIONS.forEach((q) => {
    const val = answers[q.id] ?? 0;
    raw[q.dimension] += val;
    maxPossible[q.dimension] += 5;
    if (q.secondaryDimension) {
      raw[q.secondaryDimension] += val * 0.35;
      maxPossible[q.secondaryDimension] += 5 * 0.35;
    }
  });

  const normalized = {} as Record<QuizDimension, number>;
  (Object.keys(raw) as QuizDimension[]).forEach((k) => {
    normalized[k] = maxPossible[k] > 0 ? Math.round((raw[k] / maxPossible[k]) * 100) : 0;
  });

  const sortedKeys = (Object.keys(normalized) as QuizDimension[]).sort(
    (a, b) => normalized[b] - normalized[a],
  );

  return {
    scores: normalized,
    topThree: sortedKeys.slice(0, 3).map((k) => STREAM_SUGGESTIONS[k]),
  };
}
