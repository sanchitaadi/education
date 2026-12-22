'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, Info, MapPin, Search } from 'lucide-react';
import { COLLEGES_DATA, type CollegeRecord } from '@/data/collegesData';
import { COURSE_CATEGORIES } from '@/data/coursesData';
import { v2Api } from '@/lib/api';

export const CollegesClient: React.FC = () => {
  const searchParams = useSearchParams();
  const initialCourse = searchParams.get('course') || 'All';

  const [colleges, setColleges] = useState<CollegeRecord[]>(COLLEGES_DATA);
  const [courseFilter, setCourseFilter] = useState<string>(
    COURSE_CATEGORIES.includes(initialCourse as never) ? initialCourse : 'All',
  );
  const [cityFilter, setCityFilter] = useState<string>('All Cities');
  const [query, setQuery] = useState('');

  useEffect(() => {
    v2Api.getColleges().then((res) => {
      if (res.success && Array.isArray(res.colleges) && res.colleges.length > 0) {
        setColleges(res.colleges as CollegeRecord[]);
      }
    });
  }, []);

  const cities = useMemo(() => {
    const uniq = Array.from(new Set(colleges.map((c) => c.city))).sort();
    return ['All Cities', ...uniq];
  }, [colleges]);

  const filtered = useMemo(() => {
    return colleges.filter((c) => {
      if (courseFilter !== 'All' && c.courseCategory !== courseFilter) return false;
      if (cityFilter !== 'All Cities' && c.city !== cityFilter) return false;
      if (query.trim()) {
        const hay =
          `${c.name} ${c.city} ${c.state} ${c.courseCategory} ${c.examsAccepted.join(' ')} ${c.institutionType}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [colleges, courseFilter, cityFilter, query]);

  return (
    <section className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Transparent Informational Disclaimer */}
        <div className="rounded-2xl bg-[#0A1128] text-[#F7F5F0] px-5 py-4 mb-8 flex items-start gap-3 border border-[#F4B942]/30 text-xs sm:text-sm">
          <Info className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[#F7F5F0]/85">
            <strong className="text-[#F4B942]">Informational Directory Notice:</strong> This college
            explorer is an objective reference guide to help students and parents research
            recognized institutions by course and city. Listing an institution does{' '}
            <strong>not</strong> imply an official affiliation or guaranteed admission.
          </p>
        </div>

        {/* Search + Course + City Controls */}
        <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-5 sm:p-7 shadow-xs mb-10 space-y-5">
          <div className="grid md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <label htmlFor="college-search" className="sr-only">
                Search colleges by name, exam, or city
              </label>
              <input
                id="college-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search college name, NEET, JEE, CAT, AILET, city..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/12 text-sm text-[#0A1128] placeholder:text-slate-500 focus:border-[#0A1128]"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="city-select" className="sr-only">
                Filter by city
              </label>
              <select
                id="city-select"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/12 text-sm font-medium text-[#0A1128] cursor-pointer"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs">
              <span className="px-3.5 py-2 rounded-full bg-[#0A1128] text-[#F4B942] font-semibold">
                {filtered.length} Shown
              </span>
              {(courseFilter !== 'All' || cityFilter !== 'All Cities' || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setCourseFilter('All');
                    setCityFilter('All Cities');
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
            aria-label="Filter colleges by course category"
            className="flex flex-wrap gap-2"
          >
            {COURSE_CATEGORIES.map((cat) => {
              const active = courseFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCourseFilter(cat)}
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
        </div>

        {/* College Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((college) => (
              <motion.article
                layout
                key={college.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.24 }}
                className="rounded-3xl bg-white border border-[#0A1128]/10 hover:border-[#2EC4B6] p-6 shadow-xs flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#0A1128] text-[#F4B942] text-[11px] font-semibold">
                      {college.courseCategory}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E]">
                      <MapPin className="w-3.5 h-3.5" />
                      {college.city}
                    </span>
                  </div>

                  <h2 className="font-heading text-lg font-bold text-[#0A1128] leading-snug">
                    {college.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {college.institutionType} • {college.recognition}
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{college.overview}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {college.examsAccepted.map((ex) => (
                      <span
                        key={ex}
                        className="px-2.5 py-1 rounded-lg bg-[#F7F5F0] border border-[#0A1128]/10 text-[11px] font-semibold text-[#0A1128]"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0A1128]/8 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{college.state}</span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-bold text-[#0A1128] hover:text-[#0F766E]"
                  >
                    <span>Discuss Shortlist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-12 text-center">
            <Building2 className="w-8 h-8 text-[#2EC4B6] mx-auto mb-3" />
            <h3 className="font-heading text-2xl font-bold text-[#0A1128]">
              No institutions match those filters
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Clear your filters or contact our Delhi desk for a personalized college shortlist.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
