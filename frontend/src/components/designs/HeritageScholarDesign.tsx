'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT_PLACEHOLDER_SLOTS,
  CONTACT_INFO,
  COUNSELLING_JOURNEY,
  WHY_US_PILLARS,
} from '@/data/siteData';
import { SAMPLE_PHOTOS } from '@/data/mediaData';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

const ACADEMIC_DOSSIERS = [
  {
    key: 'Medical',
    label: 'Medical & NEET',
    title: 'MBBS, BDS & Allied Health Guidance',
    duration: '4 to 5.5 Years',
    exams: ['NEET UG', 'MCC AIQ & Deemed', 'State Counselling'],
    eligibility: '10+2 with Physics, Chemistry, Biology & English + NEET UG qualification.',
    careers: ['Clinical Physician', 'MD / MS Specialist', 'Dental Surgeon', 'Public Health'],
    summary:
      'Disciplined choice-filling guidance across national, deemed, and state medical portals governed by NMC norms.',
    photo: SAMPLE_PHOTOS.medicalCampus,
  },
  {
    key: 'Engineering',
    label: 'Engineering & STEM',
    title: 'B.Tech, B.E. & Computing Disciplines',
    duration: '4 Years (8 Semesters)',
    exams: ['JEE Main', 'JEE Advanced', 'CUET', 'IPU / State CETs'],
    eligibility: '10+2 with Physics, Chemistry & Mathematics (university cutoffs apply).',
    careers: ['AI & Software Engineer', 'VLSI / Electronics', 'Core Infrastructure', 'Systems Architect'],
    summary:
      'Objective evaluation of branches, accreditation, placement structures, and central/state counselling calendars.',
    photo: SAMPLE_PHOTOS.stemAtrium,
  },
  {
    key: 'Management',
    label: 'Management & BBA',
    title: 'MBA / PGDM, BBA & BCA Pathways',
    duration: '2 Yrs (PG) • 3–4 Yrs (UG)',
    exams: ['CAT', 'XAT', 'NMAT', 'IPMAT', 'CUET UG'],
    eligibility: 'Any recognized stream after Class 12 for BBA; graduation for MBA/PGDM.',
    careers: ['Strategy Consultant', 'Corporate Finance', 'Business Analytics', 'Product & Brand Lead'],
    summary:
      'Aligning academic background, entrance exam prep timelines, and realistic ROI comparisons for business aspirants.',
    photo: SAMPLE_PHOTOS.studentsCourtyard,
  },
  {
    key: 'Law',
    label: 'Law & Education',
    title: '5-Year Integrated Law & NCTE B.Ed / ITEP',
    duration: '5 Yrs Integrated • 2–3 Yrs PG',
    exams: ['CLAT', 'AILET', 'SLAT', 'NCET', 'CUET PG'],
    eligibility: '10+2 in any stream for 5-year BA/BBA-LLB & ITEP; graduation for 3-year LLB & B.Ed.',
    careers: ['Corporate Counsel', 'Litigation & Judiciary', 'School Educator', 'Policy Advisory'],
    summary:
      'High-clarity pathways open to Humanities, Commerce, and Science students across BCI and NCTE recognized institutions.',
    photo: SAMPLE_PHOTOS.heritageLibrary,
  },
  {
    key: 'Study Abroad',
    label: 'Global Universities',
    title: 'International UG, Master’s & NMC-Aware Overseas Tracks',
    duration: '1–2 Yrs (PG) • 3–6 Yrs (UG/MD)',
    exams: ['IELTS / TOEFL', 'SAT / GRE', 'NEET UG (for MBBS abroad)'],
    eligibility: 'Academic transcripts, English proficiency, and destination regulatory rules.',
    careers: ['Global STEM Research', 'International Business', 'Cross-Border Healthcare Pathways'],
    summary:
      'Transparent budget comparison, university recognition verification, scholarship calendars, and visa preparation.',
    photo: SAMPLE_PHOTOS.globalQuad,
  },
];

export const HeritageScholarDesign: React.FC = () => {
  const [activeDossier, setActiveDossier] = useState(0);
  const current = ACADEMIC_DOSSIERS[activeDossier];

  return (
    <div className="bg-[#0D261F] text-[#F4EFE4] selection:bg-[#D4A44C]/30 selection:text-[#F4EFE4]">
      {/* DESIGN 3 HERO — FULL-BLEED CHIAROSCURO HERITAGE LIBRARY */}
      <section className="relative min-h-[min(100svh,920px)] flex items-center pt-32 pb-20 overflow-hidden">
        <motion.div
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src={SAMPLE_PHOTOS.heritageLibrary.src}
            alt={SAMPLE_PHOTOS.heritageLibrary.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D261F]/88 via-[#0D261F]/72 to-[#0D261F]" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 md:px-10">
          <div className="rounded-[2rem] border border-[#D4A44C]/35 bg-[#0D261F]/60 backdrop-blur-md p-8 sm:p-14 text-center shadow-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4A44C]/45 bg-[#14352B]/80 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4A44C]">
              Design 03 • Emerald &amp; Brass Academic Advisory
            </span>

            <h1 className="mt-6 font-editorial text-4xl sm:text-6xl lg:text-[4.6rem] font-semibold leading-[1.03] text-[#F4EFE4]">
              Counsel Without Compromise.
              <span className="block italic text-[#D4A44C] mt-1">
                Direction Built on Merit.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#F4EFE4]/80 max-w-2xl mx-auto leading-relaxed">
              Vision Educational Consultancy (Delhi) pairs dignified one-on-one counselling with
              factual course research—guiding Class 10 &amp; 12 students, graduates, and parents
              toward recognized Indian and international degrees.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/career-assessment"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#D4A44C] hover:bg-[#E2B967] text-[#0D261F] text-sm font-bold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Take the Career Test</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#heritage-desk"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#D4A44C]/55 bg-[#0D261F]/65 hover:bg-[#14352B] text-[#F4EFE4] text-sm font-semibold transition-colors"
              >
                <Compass className="w-4 h-4 text-[#D4A44C]" />
                <span>Book Free Counselling</span>
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D4A44C]/25 grid sm:grid-cols-3 gap-4 text-xs text-[#F4EFE4]/80">
              <div>Mayur Vihar Phase 1, Delhi 110091</div>
              <div>Merit-Driven • No False Seat Promises</div>
              <div>Indicative Self-Check + Human Counsel</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE ACADEMIC DOSSIER EXPLORER */}
      <section className="py-20 lg:py-28 bg-[#F4EFE4] text-[#182220]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0D261F]">
                Academic Dossier Explorer
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold mt-1">
                Inspect Disciplines Before Selecting an Exam.
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D261F] hover:text-[#9A6F22]"
            >
              <BookOpen className="w-4 h-4 text-[#9A6F22]" />
              <span>Open Full Course Catalog →</span>
            </Link>
          </div>

          {/* Dossier Selector Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {ACADEMIC_DOSSIERS.map((d, idx) => {
              const active = idx === activeDossier;
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setActiveDossier(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                    active
                      ? 'bg-[#0D261F] text-[#D4A44C] border-[#0D261F]'
                      : 'bg-white text-[#182220] border-[#0D261F]/15 hover:border-[#D4A44C]'
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-[2rem] overflow-hidden bg-white border border-[#0D261F]/12 shadow-lg grid lg:grid-cols-12"
            >
              <div className="lg:col-span-5 relative min-h-[280px]">
                <img
                  src={current.photo.src}
                  alt={current.photo.alt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#0D261F]/80 text-[#D4A44C] text-[11px] font-semibold backdrop-blur-sm">
                  {current.photo.tag} • Sample Visual
                </span>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A6F22]">
                      {current.key} Track
                    </span>
                    <span className="text-xs font-semibold text-[#0D261F] bg-[#F4EFE4] px-3 py-1 rounded-full">
                      Duration: {current.duration}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold mt-2 text-[#0D261F]">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#182220]/75 leading-relaxed">{current.summary}</p>

                  <div className="mt-5 grid sm:grid-cols-2 gap-4 text-xs">
                    <div className="rounded-2xl bg-[#F4EFE4] p-4">
                      <span className="font-bold uppercase tracking-wider text-[#9A6F22] block mb-1">
                        Eligibility Norms
                      </span>
                      <p className="text-[#182220]/80 leading-relaxed">{current.eligibility}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F4EFE4] p-4">
                      <span className="font-bold uppercase tracking-wider text-[#0D261F] block mb-1.5">
                        Entrance Exams
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {current.exams.map((ex) => (
                          <span
                            key={ex}
                            className="px-2.5 py-1 rounded-md bg-white border border-[#0D261F]/10 font-semibold"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0D261F]/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {current.careers.map((cr) => (
                      <span
                        key={cr}
                        className="px-2.5 py-1 rounded-full bg-[#0D261F]/8 text-[#0D261F] font-medium"
                      >
                        {cr}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/colleges?course=${encodeURIComponent(current.key)}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0D261F] text-[#D4A44C] text-xs font-bold"
                  >
                    <span>View {current.key} Colleges</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CLASSICAL 6-PILLAR BRASS LEDGER */}
      <section className="py-20 lg:py-28 bg-[#0D261F] border-y border-[#D4A44C]/20">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4A44C]">
              The Six-Stage Protocol
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold mt-2">
              Structured Guidance From Discovery to Enrollment.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COUNSELLING_JOURNEY.map((st) => (
              <div
                key={st.step}
                className="rounded-3xl bg-[#14352B]/75 border border-[#D4A44C]/22 hover:border-[#D4A44C]/60 p-7 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#D4A44C]/20 pb-3 mb-4">
                    <span className="font-editorial text-3xl italic font-bold text-[#D4A44C]">
                      {st.step}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#F4EFE4]/75 font-semibold">
                      {st.phase}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold">{st.headline}</h3>
                  <p className="mt-2.5 text-sm text-[#F4EFE4]/75 leading-relaxed">{st.detail}</p>
                </div>
                <div className="mt-6 pt-3 border-t border-white/10 text-xs text-[#D4A44C] font-medium">
                  Milestone: {st.outcome}
                </div>
              </div>
            ))}
          </div>

          {/* Client Verification Placeholders */}
          <div className="mt-14 grid md:grid-cols-3 gap-4">
            {CLIENT_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.label}
                className="rounded-2xl border border-dashed border-[#D4A44C]/35 bg-[#14352B]/40 p-5"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#D4A44C] font-semibold">
                  {slot.label}
                </span>
                <div className="font-editorial text-2xl font-semibold mt-1">
                  {slot.placeholderValue}
                </div>
                <p className="text-xs text-[#F4EFE4]/65 mt-1">{slot.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMAL FAMILY CONSULTATION DESK */}
      <section id="heritage-desk" className="py-20 lg:py-28 bg-[#F4EFE4] text-[#182220]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl overflow-hidden border border-[#0D261F]/15 shadow-md">
              <img
                src={SAMPLE_PHOTOS.counsellingSession.src}
                alt={SAMPLE_PHOTOS.counsellingSession.alt}
                loading="lazy"
                className="w-full h-56 object-cover"
              />
              <div className="p-5 bg-[#0D261F] text-[#F4EFE4] space-y-3 text-xs">
                <div className="flex items-center gap-2 text-[#D4A44C] font-semibold uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Mayur Vihar Phase 1 Desk • Sample Photo</span>
                </div>
                <div className="flex items-start gap-2 text-[#F4EFE4]/85">
                  <MapPin className="w-4 h-4 text-[#D4A44C] shrink-0 mt-0.5" />
                  <span>{CONTACT_INFO.fullAddress}</span>
                </div>
                <div className="flex items-start gap-2 text-[#F4EFE4]/85">
                  <PhoneCall className="w-4 h-4 text-[#D4A44C] shrink-0 mt-0.5" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {CONTACT_INFO.phones.map((p) => (
                      <a key={p.display} href={p.href} className="hover:text-[#D4A44C]">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="text-[#F4EFE4]/70">Email: {CONTACT_INFO.email}</div>
              </div>
            </div>

            <div className="space-y-2.5">
              {WHY_US_PILLARS.slice(0, 2).map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl bg-white border border-[#0D261F]/10 p-4 text-xs"
                >
                  <div className="font-bold text-[#0D261F]">{p.title}</div>
                  <p className="text-[#182220]/70 mt-1 leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0D261F]/12 p-6 sm:p-9 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A6F22]">
              Private Appointment Request
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0D261F] mt-1 mb-5">
              Reserve Your Counselling Consultation
            </h2>
            <EnquiryForm source="design_heritage" theme="light" />
          </div>
        </div>
      </section>
    </div>
  );
};
