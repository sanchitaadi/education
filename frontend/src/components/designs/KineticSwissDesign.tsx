'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT_PLACEHOLDER_SLOTS,
  CONTACT_INFO,
  COUNSELLING_JOURNEY,
} from '@/data/siteData';
import { COURSES_DATA, type CourseCategory } from '@/data/coursesData';
import { SAMPLE_PHOTOS } from '@/data/mediaData';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

const EXAM_TICKER = [
  'NEET UG',
  'JEE MAIN',
  'CUET UG / PG',
  'CLAT & AILET',
  'CAT & XAT',
  'IPMAT & SET',
  'NCET (ITEP)',
  'IELTS & TOEFL',
  'IPU CET',
  'COMEDK & VITEEE',
];

const FINDER_GOALS: {
  id: string;
  label: string;
  categories: CourseCategory[];
  photo: { src: string; alt: string; caption: string };
}[] = [
  {
    id: 'healthcare',
    label: 'Medicine & Healthcare',
    categories: ['Medical'],
    photo: SAMPLE_PHOTOS.medicalCampus,
  },
  {
    id: 'tech',
    label: 'Engineering & Computing',
    categories: ['Engineering', 'BBA/BCA'],
    photo: SAMPLE_PHOTOS.stemAtrium,
  },
  {
    id: 'business',
    label: 'Business & Management',
    categories: ['Management', 'BBA/BCA'],
    photo: SAMPLE_PHOTOS.studentsCourtyard,
  },
  {
    id: 'law-edu',
    label: 'Law & Teacher Education',
    categories: ['Law', 'Education'],
    photo: SAMPLE_PHOTOS.heritageLibrary,
  },
  {
    id: 'global',
    label: 'Study Abroad Pathways',
    categories: ['Study Abroad'],
    photo: SAMPLE_PHOTOS.globalQuad,
  },
];

const STEP_IMAGES = [
  SAMPLE_PHOTOS.counsellingSession,
  SAMPLE_PHOTOS.nordicStudy,
  SAMPLE_PHOTOS.studentsCourtyard,
  SAMPLE_PHOTOS.stemAtrium,
  SAMPLE_PHOTOS.indianPavilion,
  SAMPLE_PHOTOS.globalQuad,
];

export const KineticSwissDesign: React.FC = () => {
  const [stage, setStage] = useState<'Class 10' | 'Class 12' | 'Graduate'>('Class 12');
  const [goalId, setGoalId] = useState<string>('tech');
  const [hoveredStep, setHoveredStep] = useState<number>(0);

  const selectedGoal = FINDER_GOALS.find((g) => g.id === goalId) || FINDER_GOALS[1];
  const matchedCourses = useMemo(
    () => COURSES_DATA.filter((c) => selectedGoal.categories.includes(c.category)),
    [selectedGoal],
  );

  return (
    <div className="bg-[#F9FAFB] text-[#0E1116] selection:bg-[#2563EB]/20 selection:text-[#0E1116]">
      {/* DESIGN 4 HERO — SWISS ARCHITECTURAL BENTO GRID */}
      <section className="pt-28 pb-14 lg:pt-36 lg:pb-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-12 gap-4">
            {/* Primary Display Tile */}
            <motion.div
              initial={{ opacity: 0.98, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 rounded-[2rem] bg-white border border-[#0E1116]/10 p-7 sm:p-11 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 text-[#2563EB] text-xs font-bold tracking-wide">
                    DESIGN 04 • KINETIC SWISS DAYLIGHT
                  </span>
                  <span className="text-xs font-mono text-slate-500">DELHI • 110091</span>
                </div>

                <h1 className="font-swiss text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.01] text-[#0E1116]">
                  Turn Career Noise Into a{' '}
                  <span className="text-[#2563EB]">Clear Action Plan.</span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Structured education and career counselling for Class 10 &amp; 12 students,
                  graduates, and parents—combining an 18-question aptitude self-check with factual
                  Indian &amp; Study Abroad admission planning.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/career-assessment"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#0E1116] hover:bg-[#2563EB] text-white text-sm font-bold transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                  <span>Take the Career Test</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#swiss-enquiry"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#F9FAFB] hover:bg-slate-100 border border-[#0E1116]/15 text-[#0E1116] text-sm font-bold transition-colors"
                >
                  <Compass className="w-4 h-4 text-[#2563EB]" />
                  <span>Book Free Counselling</span>
                </a>
              </div>
            </motion.div>

            {/* Right Bento Stack of Editorial Photos + Direct Helpline */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0.98, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="col-span-2 relative rounded-[2rem] overflow-hidden border border-[#0E1116]/10 h-60 sm:h-64 bg-[#0E1116]"
              >
                <img
                  src={SAMPLE_PHOTOS.stemAtrium.src}
                  alt={SAMPLE_PHOTOS.stemAtrium.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <span className="font-swiss text-sm font-bold">
                    Modern University &amp; STEM Planning
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm text-[10px]">
                    Sample Photo
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0.98, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="relative rounded-[1.75rem] overflow-hidden border border-[#0E1116]/10 h-44 bg-[#0E1116]"
              >
                <img
                  src={SAMPLE_PHOTOS.studentsCourtyard.src}
                  alt={SAMPLE_PHOTOS.studentsCourtyard.alt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0E1116]/75 text-[10px] text-white font-semibold">
                  Campus Shortlists
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0.98, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14 }}
                className="rounded-[1.75rem] bg-[#0E1116] text-white p-5 flex flex-col justify-between h-44"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                  Delhi Helpline
                </span>
                <div>
                  <a
                    href={CONTACT_INFO.phones[1].href}
                    className="font-swiss text-base font-bold hover:text-[#F59E0B] block"
                  >
                    +91-9810441183
                  </a>
                  <span className="text-[11px] text-white/60 block mt-0.5">
                    011-22756439 • Patparganj
                  </span>
                </div>
                <Link
                  href="/colleges"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981]"
                >
                  College Directory <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC ENTRANCE-EXAM MARQUEE */}
      <div className="bg-[#0E1116] text-white py-4 overflow-hidden border-y border-white/10">
        <div className="flex w-max animate-marquee-slow">
          {[...EXAM_TICKER, ...EXAM_TICKER].map((exam, idx) => (
            <div key={`${exam}-${idx}`} className="flex items-center gap-6 px-6">
              <span className="font-swiss text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-white/90">
                {exam}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
            </div>
          ))}
        </div>
      </div>

      {/* INTERACTIVE INSTANT STREAM & PATHWAY FINDER */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="rounded-[2rem] bg-white border border-[#0E1116]/10 p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#0E1116]/10">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#2563EB]">
                  Interactive Tool • Quick Stream Filter
                </span>
                <h2 className="font-swiss text-3xl sm:text-4xl font-bold tracking-tight mt-1">
                  Instant Pathway Explorer
                </h2>
              </div>
              <Link
                href="/career-assessment"
                className="text-xs font-bold text-[#2563EB] hover:underline"
              >
                Want full 6-axis radar chart? Take 18-question Self-Check →
              </Link>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 pt-7 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                    1. Your Current Academic Stage
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Class 10', 'Class 12', 'Graduate'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStage(s)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border cursor-pointer transition-all ${
                          stage === s
                            ? 'bg-[#0E1116] text-white border-[#0E1116]'
                            : 'bg-[#F9FAFB] text-[#0E1116] border-[#0E1116]/12 hover:border-[#2563EB]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2.5">
                    2. Primary Domain Interest
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {FINDER_GOALS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGoalId(g.id)}
                        className={`px-4 py-2.5 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                          goalId === g.id
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-[#F9FAFB] text-[#0E1116] border-[#0E1116]/12 hover:border-[#2563EB]'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-[#0E1116]/10">
                  <img
                    src={selectedGoal.photo.src}
                    alt={selectedGoal.photo.alt}
                    className="w-full h-44 object-cover"
                  />
                  <div className="px-4 py-2.5 bg-[#F9FAFB] text-[11px] text-slate-600">
                    {selectedGoal.photo.caption}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="rounded-2xl bg-[#2563EB]/6 border border-[#2563EB]/20 px-4 py-3 text-xs text-[#0E1116]">
                  Showing factual pathways for <strong>{stage}</strong> exploring{' '}
                  <strong className="text-[#2563EB]">{selectedGoal.label}</strong>:
                </div>

                {matchedCourses.map((course) => (
                  <div
                    key={course.id}
                    className="rounded-2xl bg-[#F9FAFB] border border-[#0E1116]/10 p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#0E1116] text-[#F59E0B] text-[11px] font-bold">
                        {course.category}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{course.duration}</span>
                    </div>
                    <h3 className="font-swiss text-lg font-bold">{course.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{course.eligibility}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {course.entranceExams.slice(0, 4).map((ex) => (
                        <span
                          key={ex}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#0E1116]/10 text-[11px] font-semibold"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SWISS HOVER-PREVIEW 6-STEP INDEX */}
      <section className="py-20 bg-white border-y border-[#0E1116]/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#10B981]">
              Counselling System • 01 → 06
            </span>
            <h2 className="font-swiss text-3xl sm:text-5xl font-bold tracking-tight mt-1 mb-8">
              Six Clear Milestones. Zero Guesswork.
            </h2>

            <div className="divide-y divide-[#0E1116]/10 border-y border-[#0E1116]/10">
              {COUNSELLING_JOURNEY.map((st, idx) => {
                const active = hoveredStep === idx;
                return (
                  <button
                    key={st.step}
                    type="button"
                    onMouseEnter={() => setHoveredStep(idx)}
                    onClick={() => setHoveredStep(idx)}
                    className={`w-full py-4 px-3 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      active ? 'bg-[#F9FAFB]' : 'hover:bg-[#F9FAFB]/60'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-sm font-bold ${
                          active ? 'text-[#2563EB]' : 'text-slate-400'
                        }`}
                      >
                        {st.step}
                      </span>
                      <div>
                        <div className="font-swiss text-lg font-bold">{st.phase}</div>
                        <div className="text-xs text-slate-600">{st.headline}</div>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-[#0E1116]/5 text-[#0E1116]">
                      {st.outcome}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] overflow-hidden bg-[#0E1116] text-white border border-[#0E1116]/15 shadow-xl">
              <img
                src={STEP_IMAGES[hoveredStep].src}
                alt={STEP_IMAGES[hoveredStep].alt}
                className="w-full h-64 object-cover"
              />
              <div className="p-6 space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#F59E0B]">
                  Step {COUNSELLING_JOURNEY[hoveredStep].step} •{' '}
                  {COUNSELLING_JOURNEY[hoveredStep].phase}
                </span>
                <h3 className="font-swiss text-xl font-bold">
                  {COUNSELLING_JOURNEY[hoveredStep].headline}
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  {COUNSELLING_JOURNEY[hoveredStep].detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLACEHOLDERS + HIGH-CONTRAST OBSIDIAN ENQUIRY */}
      <section id="swiss-enquiry" className="py-20 lg:py-24 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 space-y-10">
          <div className="grid md:grid-cols-3 gap-4">
            {CLIENT_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.label}
                className="rounded-2xl bg-white border border-dashed border-[#0E1116]/25 p-5"
              >
                <span className="text-[10.5px] font-mono font-bold text-[#2563EB] uppercase block">
                  {slot.label}
                </span>
                <div className="font-swiss text-xl font-bold mt-1">{slot.placeholderValue}</div>
                <p className="text-xs text-slate-500 mt-1">{slot.note}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[2.25rem] bg-[#0E1116] text-white p-7 sm:p-11 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#10B981]">
                Book Free Counselling
              </span>
              <h2 className="font-swiss text-3xl sm:text-4xl font-bold leading-tight">
                Meet Our Counsellors in Delhi or Online.
              </h2>
              <p className="text-sm text-white/70 leading-relaxed">
                Honest eligibility checks, parent-inclusive sessions, and zero guaranteed-admission
                gimmicks.
              </p>
              <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.fullAddress}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {CONTACT_INFO.phones.map((p) => (
                      <a key={p.display} href={p.href} className="hover:text-[#F59E0B]">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="text-white/65">Email: {CONTACT_INFO.email}</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm source="design_kinetic" theme="dark" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
