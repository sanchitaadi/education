'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Search,
} from 'lucide-react';
import { COURSE_CATEGORIES, COURSES_DATA, type CourseItem } from '@/data/coursesData';
import { v2Api } from '@/lib/api';
import { MagneticButton, TiltCard } from '@/components/ui/MotionKit';

export const CoursesExplorerClient: React.FC = () => {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [courses, setCourses] = useState<CourseItem[]>(COURSES_DATA);
  const [activeCategory, setActiveCategory] = useState<string>(
    COURSE_CATEGORIES.includes(initialCategory as never) ? initialCategory : 'All',
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    v2Api.getCourses().then((res) => {
      if (res.success && Array.isArray(res.courses) && res.courses.length > 0) {
        setCourses(res.courses as CourseItem[]);
      }
    });
  }, []);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (activeCategory !== 'All' && c.category !== activeCategory) return false;
      if (query.trim()) {
        const hay =
          `${c.title} ${c.category} ${c.eligibility} ${c.entranceExams.join(' ')} ${c.careerOptions.join(' ')}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [courses, activeCategory, query]);

  return (
    <section className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Controls Bar */}
        <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-5 sm:p-7 shadow-xs mb-10 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <label htmlFor="course-search" className="sr-only">
                Search courses or entrance exams
              </label>
              <input
                id="course-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search MBBS, B.Tech, CAT, CLAT, CUET, B.Ed, IELTS..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/12 text-sm text-[#0A1128] placeholder:text-slate-500 focus:border-[#0A1128]"
              />
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="px-3.5 py-2 rounded-full bg-[#0A1128] text-[#F4B942] font-semibold">
                {filtered.length} {filtered.length === 1 ? 'Programme' : 'Programmes'}
              </span>
              {(activeCategory !== 'All' || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setQuery('');
                  }}
                  className="font-semibold text-[#0F766E] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter courses by category"
            className="flex flex-wrap gap-2"
          >
            {COURSE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#0A1128] text-[#F4B942] border-[#0A1128] shadow-sm'
                      : 'bg-[#F7F5F0] text-[#0A1128]/80 border-[#0A1128]/12 hover:border-[#0A1128]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((course) => (
              <motion.div
                layout
                key={course.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <TiltCard
                  spotlight="rgba(46, 196, 182, 0.14)"
                  className="h-full rounded-3xl bg-white border border-[#0A1128]/10 hover:border-[#0A1128]/25 p-6 sm:p-8 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-semibold">
                        {course.category}
                      </span>
                      <span className="text-xs font-medium text-[#0F766E] bg-[#2EC4B6]/12 px-3 py-1 rounded-full">
                        {course.degreeTag}
                      </span>
                    </div>

                    <h2 className="font-heading text-2xl font-bold text-[#0A1128] leading-snug">
                      {course.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {course.summary}
                    </p>

                    {/* Structured 4-Fact Matrix: Duration, Eligibility, Entrance Exams, Career Options */}
                    <div className="mt-6 space-y-4 text-sm">
                      <div className="rounded-2xl bg-[#F7F5F0] p-4 flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                            Duration
                          </span>
                          <span className="font-semibold text-[#0A1128]">{course.duration}</span>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#F7F5F0] p-4 flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block">
                            Eligibility
                          </span>
                          <span className="text-slate-700 leading-relaxed">
                            {course.eligibility}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#F7F5F0] p-4 flex items-start gap-3">
                        <FileText className="w-4 h-4 text-[#B87C0E] shrink-0 mt-0.5" />
                        <div className="w-full">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                            Key Entrance Exams
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {course.entranceExams.map((ex) => (
                              <span
                                key={ex}
                                className="px-2.5 py-1 rounded-lg bg-white border border-[#0A1128]/12 text-xs font-semibold text-[#0A1128]"
                              >
                                {ex}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#F7F5F0] p-4 flex items-start gap-3">
                        <Briefcase className="w-4 h-4 text-[#0A1128] shrink-0 mt-0.5" />
                        <div className="w-full">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
                            Career Options
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {course.careerOptions.map((cr) => (
                              <span
                                key={cr}
                                className="px-2.5 py-1 rounded-lg bg-[#2EC4B6]/12 text-xs font-medium text-[#0F766E]"
                              >
                                {cr}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#0A1128]/10 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/colleges?course=${encodeURIComponent(course.category)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
                    >
                      <GraduationCap className="w-4 h-4" />
                      <span>Explore {course.category} Colleges</span>
                    </Link>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold hover:bg-[#16234B] transition-colors"
                    >
                      <span>Discuss Eligibility</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-12 text-center">
            <BookOpen className="w-8 h-8 text-[#F4B942] mx-auto mb-3" />
            <h3 className="font-heading text-2xl font-bold text-[#0A1128]">
              No matching programmes found
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try another keyword or book a free counselling call to explore specialized programmes.
            </p>
            <div className="mt-5">
              <MagneticButton href="/contact" variant="navy">
                <span>Ask a Counsellor</span>
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
