'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  GraduationCap,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CLIENT_PLACEHOLDER_SLOTS,
  CONTACT_INFO,
  HOME_FAQS,
  HOME_SERVICES,
  WHY_US_PILLARS,
} from '@/data/siteData';
import { COURSE_CATEGORIES, COURSES_DATA } from '@/data/coursesData';
import { SAMPLE_PHOTOS } from '@/data/mediaData';
import { MagneticButton, TiltCard, WordReveal } from '@/components/ui/MotionKit';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

const SERVICE_PHOTOS: Record<string, { src: string; alt: string }> = {
  'stream-clarity': {
    src: SAMPLE_PHOTOS.counsellingSession.src,
    alt: SAMPLE_PHOTOS.counsellingSession.alt,
  },
  'career-counselling': {
    src: SAMPLE_PHOTOS.studentsCourtyard.src,
    alt: SAMPLE_PHOTOS.studentsCourtyard.alt,
  },
  'india-admissions': {
    src: SAMPLE_PHOTOS.stemAtrium.src,
    alt: SAMPLE_PHOTOS.stemAtrium.alt,
  },
  'study-abroad': {
    src: SAMPLE_PHOTOS.globalQuad.src,
    alt: SAMPLE_PHOTOS.globalQuad.alt,
  },
};

export const HomeSections: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const previewCourses = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? COURSES_DATA
        : COURSES_DATA.filter((c) => c.category === selectedCategory);
    return filtered.slice(0, 6);
  }, [selectedCategory]);

  return (
    <>
      {/* 1. SERVICES — SOFT WHITE EDITORIAL CONTRAST */}
      <section className="py-20 md:py-28 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] mb-3">
                Core Services
              </span>
              <WordReveal
                as="h2"
                text="Guidance Built Around the Student—Not Generic Checklists."
                highlightWords={['Student—Not']}
                highlightClass="text-[#0F766E]"
                className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A1128]"
              />
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Whether navigating stream selection after Class 10, entrance pathways after Class 12,
              or postgraduate choices, every conversation starts with clear facts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {HOME_SERVICES.map((svc) => {
              const photo = SERVICE_PHOTOS[svc.id];
              return (
                <TiltCard
                  key={svc.id}
                  spotlight={
                    svc.accent === 'teal'
                      ? 'rgba(46, 196, 182, 0.16)'
                      : 'rgba(244, 185, 66, 0.2)'
                  }
                  className="group rounded-3xl bg-white border border-[#0A1128]/10 hover:border-[#0A1128]/25 overflow-hidden shadow-[0_14px_40px_rgba(10,17,40,0.05)] flex flex-col justify-between transition-colors"
                >
                  <div>
                    {photo && (
                      <div className="relative h-52 sm:h-56 overflow-hidden bg-[#0A1128]">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/65 via-transparent to-transparent" />
                        <span
                          className={`absolute bottom-3.5 left-5 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full backdrop-blur-md border ${
                            svc.accent === 'teal'
                              ? 'bg-[#0A1128]/80 text-[#5EEAD4] border-[#2EC4B6]/40'
                              : 'bg-[#0A1128]/80 text-[#F4B942] border-[#F4B942]/40'
                          }`}
                        >
                          {svc.eyebrow}
                        </span>
                        <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#0A1128]/65 text-[10px] text-[#F7F5F0]/80 backdrop-blur-sm">
                          Sample Visual
                        </span>
                      </div>
                    )}

                    <div className="p-7 sm:p-8 pb-0">
                      <h3 className="font-heading text-2xl font-bold text-[#0A1128]">
                        {svc.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 sm:px-8 pb-7 sm:pb-8 mt-6">
                    <div className="pt-5 border-t border-[#0A1128]/8">
                      <Link
                        href={svc.href}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1128] hover:text-[#0F766E] transition-colors"
                      >
                        <span>{svc.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. COURSE EXPLORER PREVIEW — LIGHT LUMINOUS BAND */}
      <section className="py-20 md:py-28 bg-white text-[#0A1128] border-y border-[#0A1128]/8">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] mb-3">
                Course Explorer Preview
              </span>
              <WordReveal
                as="h2"
                text="Compare Eligibility, Entrance Exams & Career Outcomes."
                highlightWords={['Eligibility,', 'Outcomes']}
                highlightClass="text-[#B87C0E]"
                className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A1128]"
              />
            </div>

            <MagneticButton href="/courses" variant="navy">
              <BookOpen className="w-4 h-4 text-[#F4B942]" />
              <span>Open Full Course Explorer</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter preview courses by stream"
            className="flex flex-wrap gap-2 mb-8"
          >
            {COURSE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#0A1128] text-[#F4B942] border-[#0A1128]'
                      : 'bg-[#F7F5F0] text-[#0A1128]/80 border-[#0A1128]/12 hover:border-[#0A1128]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewCourses.map((course) => (
              <article
                key={course.id}
                className="rounded-3xl bg-[#F7F5F0] border border-[#0A1128]/10 hover:border-[#F4B942] p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                      {course.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-600 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
                      {course.duration.split('(')[0].trim()}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#0A1128] leading-snug">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-[#0A1128]">Eligibility:</strong> {course.eligibility}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {course.entranceExams.slice(0, 3).map((ex) => (
                      <span
                        key={ex}
                        className="px-2.5 py-0.5 rounded-md bg-white border border-[#0A1128]/10 text-[11px] font-medium text-[#0A1128]"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0A1128]/10 flex items-center justify-between text-xs">
                  <span className="text-slate-600 truncate pr-2">
                    Careers: {course.careerOptions[0]}
                  </span>
                  <Link
                    href={`/courses?category=${encodeURIComponent(course.category)}`}
                    className="shrink-0 font-bold text-[#0A1128] hover:text-[#0F766E] inline-flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY US — HONEST PILLARS + CLEAR CLIENT PLACEHOLDERS */}
      <section className="py-20 md:py-28 bg-[#0A1128] text-[#F7F5F0] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#F4B942] mb-3">
                Why Vision Educational Consultancy
              </span>
              <WordReveal
                as="h2"
                text="Calm, Factual Advice Families Can Rely On."
                highlightWords={['Factual', 'Advice']}
                highlightClass="text-teal-clarity"
                className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]"
              />
              <p className="mt-5 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                Choosing a degree affects years of effort and family investment. We focus on clear
                documentation, honest eligibility checks, and realistic shortlists—never inflated
                promises.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton href="/career-assessment" variant="teal">
                  <Sparkles className="w-4 h-4" />
                  <span>Try 18-Question Career Self-Check</span>
                </MagneticButton>
                <MagneticButton href="/designs" variant="outline">
                  <span>Compare All 4 Designs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>

              <div className="mt-8 rounded-3xl overflow-hidden border border-[#F7F5F0]/14 bg-[#121C3D]/65">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={SAMPLE_PHOTOS.indianPavilion.src}
                    alt={SAMPLE_PHOTOS.indianPavilion.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#0A1128]/75 text-[10px] text-[#F7F5F0]/90">
                    Sample Visual
                  </span>
                </div>
                <div className="px-5 py-3.5 text-xs text-[#F7F5F0]/75 flex items-center justify-between gap-2">
                  <span>{SAMPLE_PHOTOS.indianPavilion.caption}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {WHY_US_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl glass-navy p-6 flex flex-col justify-between"
                >
                  <ShieldCheck className="w-6 h-6 text-[#F4B942] mb-4" />
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-[#F7F5F0]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#F7F5F0]/72 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Explicitly Marked Placeholders for Client-Verified Metrics & Stories */}
          <div className="mt-14 pt-10 border-t border-[#F7F5F0]/12">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4B942]">
                Client Verification Slots (No Invented Statistics or Testimonials)
              </span>
              <span className="text-xs text-[#F7F5F0]/55">
                Ready to populate with client-approved records before launch
              </span>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {CLIENT_PLACEHOLDER_SLOTS.map((slot) => (
                <div
                  key={slot.label}
                  className="rounded-2xl border border-dashed border-[#F4B942]/35 bg-[#121C3D]/40 p-5"
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-[#2EC4B6] block">
                    {slot.label}
                  </span>
                  <div className="mt-2 font-heading text-xl font-bold text-[#F7F5F0]">
                    {slot.placeholderValue}
                  </div>
                  <p className="mt-1.5 text-xs text-[#F7F5F0]/60">{slot.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION — SOFT WHITE ACCESSIBLE ACCORDION */}
      <section className="py-20 md:py-28 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-4xl mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] mb-3">
              Common Questions
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A1128]">
              Clear Answers Before You Book.
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              const panelId = `home-faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl bg-white border border-[#0A1128]/10 overflow-hidden shadow-xs"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-heading font-semibold text-base text-[#0A1128] cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0F766E] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                      >
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-[#0A1128]/8">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOME ENQUIRY FORM & DELHI OFFICE DESK */}
      <section
        id="enquiry"
        className="py-20 md:py-28 bg-[#0A1128] text-[#F7F5F0] relative overflow-hidden border-t border-[#F7F5F0]/10"
      >
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#2EC4B6] mb-3">
                Book Free Counselling
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]">
                Speak With Our Delhi Counselling Desk.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                Share your stage and questions—or walk into our Patparganj, Mayur Vihar Phase 1
                office by appointment. Parents are warmly welcome in every session.
              </p>
            </div>

            <div className="rounded-3xl glass-navy p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2EC4B6] block">
                    Delhi Office Address
                  </span>
                  <span className="text-[#F7F5F0]/90 mt-0.5 block">{CONTACT_INFO.fullAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <PhoneCall className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2EC4B6] block">
                    Direct Phone Lines
                  </span>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[#F7F5F0]">
                    {CONTACT_INFO.phones.map((p) => (
                      <a key={p.display} href={p.href} className="hover:text-[#F4B942] font-medium">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2EC4B6] block">
                    Official Email
                  </span>
                  <span className="text-[#F7F5F0]/80 mt-0.5 block">{CONTACT_INFO.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl glass-navy p-6 sm:p-9 border border-[#F4B942]/20">
            <EnquiryForm source="home_enquiry" theme="dark" />
          </div>
        </div>
      </section>
    </>
  );
};
