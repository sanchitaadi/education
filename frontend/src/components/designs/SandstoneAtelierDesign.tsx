'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  MapPin,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT_PLACEHOLDER_SLOTS,
  CONTACT_INFO,
  COUNSELLING_JOURNEY,
  HOME_SERVICES,
} from '@/data/siteData';
import { COURSES_DATA } from '@/data/coursesData';
import { SAMPLE_PHOTOS } from '@/data/mediaData';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

const STAGE_PHOTOS = [
  SAMPLE_PHOTOS.counsellingSession,
  SAMPLE_PHOTOS.nordicStudy,
  SAMPLE_PHOTOS.indianPavilion,
  SAMPLE_PHOTOS.stemAtrium,
  SAMPLE_PHOTOS.studentsCourtyard,
  SAMPLE_PHOTOS.globalQuad,
];

const DISCIPLINE_STRIP = [
  {
    category: 'Medical',
    title: 'Medical & Allied Health',
    exams: 'NEET UG • MCC & State Counselling',
    photo: SAMPLE_PHOTOS.medicalCampus,
  },
  {
    category: 'Engineering',
    title: 'Engineering & Computing',
    exams: 'JEE Main • CUET • IPU • State CETs',
    photo: SAMPLE_PHOTOS.stemAtrium,
  },
  {
    category: 'Law',
    title: 'Law & Management Tracks',
    exams: 'CLAT • AILET • IPMAT • CAT',
    photo: SAMPLE_PHOTOS.heritageLibrary,
  },
  {
    category: 'Study Abroad',
    title: 'Global Higher Education',
    exams: 'IELTS • SAT • GRE • NMC Compliance',
    photo: SAMPLE_PHOTOS.globalQuad,
  },
];

export const SandstoneAtelierDesign: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  const [activeStage, setActiveStage] = useState(0);
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const visibleCourses =
    selectedCat === 'All'
      ? COURSES_DATA.slice(0, 6)
      : COURSES_DATA.filter((c) => c.category === selectedCat);

  const activePhoto = STAGE_PHOTOS[activeStage] || SAMPLE_PHOTOS.counsellingSession;

  return (
    <div className="bg-[#FAF6EE] text-[#16241F] selection:bg-[#B85D3B]/20 selection:text-[#16241F]">
      {/* DESIGN 2 HERO — WARM DAYLIGHT EDITORIAL SPLIT */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden border-b border-[#16241F]/10"
      >
        <div className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-[#B85D3B]/8 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[440px] h-[440px] rounded-full bg-[#3C6B5C]/10 blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0.96, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#EFE7D8] border border-[#16241F]/12 text-xs font-semibold tracking-[0.14em] uppercase text-[#B85D3B]"
            >
              <span className="w-2 h-2 rounded-full bg-[#B85D3B]" />
              <span>Design 02 • Sandstone Editorial Atelier</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0.98, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.02em] leading-[1.02] text-[#16241F]"
            >
              Quiet Clarity for <span className="italic text-[#B85D3B]">Life’s Most Defining</span>{' '}
              Academic Choices.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.96, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-lg text-[#16241F]/76 leading-relaxed max-w-xl"
            >
              Vision Educational Consultancy (Mayur Vihar Phase 1, Delhi) offers calm, unhurried
              counselling for students after <strong>Class 10 and Class 12</strong>,{' '}
              <strong>graduates</strong>, and <strong>parents</strong>—built around verified
              eligibility, aptitude reflection, and honest shortlisting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0.96, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Link
                href="/career-assessment"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#16241F] hover:bg-[#233830] text-[#FAF6EE] text-sm font-semibold transition-all shadow-[0_14px_30px_rgba(22,36,31,0.18)]"
              >
                <Sparkles className="w-4 h-4 text-[#E3A66F]" />
                <span>Take the Career Test</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#sandstone-enquiry"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#EFE7D8] hover:bg-[#E6DAC6] border border-[#16241F]/15 text-[#16241F] text-sm font-semibold transition-colors"
              >
                <Compass className="w-4 h-4 text-[#B85D3B]" />
                <span>Book Free Counselling</span>
              </a>
            </motion.div>

            <div className="pt-6 border-t border-[#16241F]/12 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#B85D3B] block">
                  Location
                </span>
                <span className="text-[#16241F]/80 mt-0.5 block">Patparganj, Delhi 110091</span>
              </div>
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#3C6B5C] block">
                  Scope
                </span>
                <span className="text-[#16241F]/80 mt-0.5 block">India & Study Abroad</span>
              </div>
              <div>
                <span className="font-semibold uppercase tracking-wider text-[#B85D3B] block">
                  Promise
                </span>
                <span className="text-[#16241F]/80 mt-0.5 block">Zero False Guarantees</span>
              </div>
            </div>
          </div>

          {/* Right Layered Editorial Photography */}
          <div className="lg:col-span-6 relative">
            <motion.div
              style={{ y: imgY }}
              className="relative rounded-[2rem] overflow-hidden border border-[#16241F]/12 shadow-[0_32px_70px_rgba(22,36,31,0.14)] bg-[#EFE7D8]"
            >
              <img
                src={SAMPLE_PHOTOS.counsellingSession.src}
                alt={SAMPLE_PHOTOS.counsellingSession.alt}
                className="w-full h-[380px] sm:h-[470px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16241F]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 sm:pl-48 flex items-end justify-between gap-4 text-[#FAF6EE]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#F5D6B5] font-semibold">
                    Student &amp; Parent Dialogue • Sample Photo
                  </span>
                  <p className="font-editorial text-lg sm:text-xl italic mt-0.5 leading-snug">
                    Every roadmap begins by listening to both student curiosity and family priorities.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Floating Inset Architectural Photo */}
            <motion.div
              style={{ y: badgeY }}
              className="hidden sm:block absolute -bottom-8 -left-6 w-48 rounded-2xl overflow-hidden border-4 border-[#FAF6EE] shadow-xl bg-white"
            >
              <img
                src={SAMPLE_PHOTOS.indianPavilion.src}
                alt={SAMPLE_PHOTOS.indianPavilion.alt}
                className="w-full h-32 object-cover"
              />
              <div className="px-3 py-2 text-[11px] font-medium text-[#16241F]/80 bg-[#FAF6EE]">
                Indian & Global Campus Planning
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL PHOTO STRIP — DISCIPLINES */}
      <section className="py-20 bg-[#EFE7D8]/70 border-b border-[#16241F]/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                Academic Pathways
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold mt-1">
                Explore Disciplines With Editorial Precision.
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16241F] hover:text-[#B85D3B]"
            >
              <span>Browse All 7 Categories</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DISCIPLINE_STRIP.map((d) => (
              <Link
                key={d.category}
                href={`/courses?category=${encodeURIComponent(d.category)}`}
                className="group rounded-3xl overflow-hidden bg-[#FAF6EE] border border-[#16241F]/10 hover:border-[#B85D3B] transition-all shadow-xs flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={d.photo.src}
                    alt={d.photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#FAF6EE]/92 text-[11px] font-semibold text-[#16241F]">
                    {d.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#16241F] group-hover:text-[#B85D3B] transition-colors">
                      {d.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#16241F]/65">{d.exams}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#3C6B5C]">
                    View Eligibility & Careers <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PHOTO-SYNC 6-STAGE JOURNEY */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3C6B5C]">
              Six-Chapter Counselling Method
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold mt-2 leading-tight">
              From First Conversation to <span className="italic text-[#B85D3B]">Confident Campus Entry.</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-2.5">
              {COUNSELLING_JOURNEY.map((stage, idx) => {
                const active = activeStage === idx;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#16241F] text-[#FAF6EE] border-[#16241F] shadow-lg'
                        : 'bg-white/75 text-[#16241F] border-[#16241F]/10 hover:border-[#B85D3B]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-editorial text-2xl font-bold ${
                            active ? 'text-[#E3A66F]' : 'text-[#B85D3B]'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="font-editorial text-2xl font-semibold">{stage.phase}</span>
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-[#FAF6EE]/12 text-[#E3A66F]'
                            : 'bg-[#EFE7D8] text-[#16241F]/70'
                        }`}
                      >
                        {stage.outcome}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        active ? 'text-[#FAF6EE]/80' : 'text-[#16241F]/70'
                      }`}
                    >
                      {stage.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="rounded-[2rem] overflow-hidden bg-[#16241F] text-[#FAF6EE] border border-[#16241F]/15 shadow-2xl">
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePhoto.src}
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      initial={{ opacity: 0.25, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.45 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#16241F]/75 backdrop-blur-md text-[11px] text-[#FAF6EE]">
                    Sample Visual
                  </span>
                </div>
                <div className="p-7 sm:p-8">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E3A66F]">
                    Stage {COUNSELLING_JOURNEY[activeStage].step} •{' '}
                    {COUNSELLING_JOURNEY[activeStage].phase}
                  </span>
                  <h3 className="font-editorial text-3xl font-semibold mt-1">
                    {COUNSELLING_JOURNEY[activeStage].headline}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#FAF6EE]/75 leading-relaxed">
                    {COUNSELLING_JOURNEY[activeStage].detail}
                  </p>
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-[#A3D9C9]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Deliverable: {COUNSELLING_JOURNEY[activeStage].outcome}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FILTERABLE COURSES + SERVICES SUMMARY */}
      <section className="py-20 bg-white border-y border-[#16241F]/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                Factual Course Ledger
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl font-semibold mt-1">
                Compare Streams & Official Entrance Paths.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['All', 'Medical', 'Engineering', 'Management', 'Law', 'Study Abroad'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                    selectedCat === cat
                      ? 'bg-[#16241F] text-[#FAF6EE] border-[#16241F]'
                      : 'bg-[#FAF6EE] text-[#16241F]/80 border-[#16241F]/15 hover:border-[#B85D3B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCourses.map((c) => (
              <div
                key={c.id}
                className="rounded-3xl bg-[#FAF6EE] border border-[#16241F]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#16241F] text-[#FAF6EE] font-semibold">
                      {c.category}
                    </span>
                    <span className="text-[#3C6B5C] font-semibold">
                      {c.duration.split('(')[0].trim()}
                    </span>
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold leading-snug">{c.title}</h3>
                  <p className="mt-2 text-xs text-[#16241F]/70 leading-relaxed">{c.eligibility}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#16241F]/10 flex items-center justify-between text-xs">
                  <span className="text-[#B85D3B] font-semibold">
                    {c.entranceExams.slice(0, 2).join(' • ')}
                  </span>
                  <Link href="/courses" className="font-bold hover:text-[#B85D3B]">
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Transparent Client Verification Placeholders */}
          <div className="mt-12 grid md:grid-cols-3 gap-4">
            {CLIENT_PLACEHOLDER_SLOTS.map((slot) => (
              <div
                key={slot.label}
                className="rounded-2xl border border-dashed border-[#B85D3B]/45 bg-[#FAF6EE] p-5"
              >
                <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#B85D3B] block">
                  {slot.label}
                </span>
                <div className="font-editorial text-2xl font-semibold mt-1">
                  {slot.placeholderValue}
                </div>
                <p className="text-xs text-[#16241F]/65 mt-1">{slot.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUNLIT DELHI DESK + ENQUIRY FORM */}
      <section id="sandstone-enquiry" className="py-20 lg:py-28 bg-[#EFE7D8]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3C6B5C]">
              Delhi Counselling Office
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold leading-tight">
              Begin a Calm Conversation With Our Counsellors.
            </h2>
            <p className="text-sm text-[#16241F]/75 leading-relaxed">
              Book an in-person appointment in Patparganj, Mayur Vihar Phase 1 or an online video
              session. {HOME_SERVICES[0].description}
            </p>
            <div className="rounded-3xl bg-[#FAF6EE] border border-[#16241F]/10 p-6 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B85D3B] shrink-0 mt-1" />
                <span>{CONTACT_INFO.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#3C6B5C] shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 font-medium">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p.display} href={p.href} className="hover:text-[#B85D3B]">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="text-xs text-[#16241F]/70 pt-1">
                Email: <strong>{CONTACT_INFO.email}</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#FAF6EE] border border-[#16241F]/12 p-6 sm:p-9 shadow-sm">
            <EnquiryForm source="design_sandstone" theme="light" />
          </div>
        </div>
      </section>
    </div>
  );
};
