import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { PageShell, WordReveal } from '@/components/ui/MotionKit';
import { CoursesExplorerClient } from './CoursesExplorerClient';

export const metadata: Metadata = {
  title: 'Courses & Admissions',
  description:
    'Filterable course explorer across Medical, Engineering, Management, BBA/BCA, Law, Education, and Study Abroad—with eligibility, entrance exams, duration, and career options.',
};

export default function CoursesPage() {
  return (
    <PageShell>
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-18 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-0 right-1/4 w-[480px] h-[300px] bg-[#F4B942]/10 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F4B942]/35 bg-[#121C3D]/70 text-xs font-medium text-[#F4B942] mb-6">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Courses & Admissions Explorer</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Understand Every Pathway Before You Apply."
            highlightWords={['Every', 'Pathway']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-2xl leading-relaxed">
            Compare factual eligibility norms, national and state entrance exams, course durations,
            and long-term career options across seven core academic disciplines.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-24 bg-[#F7F5F0] text-center text-sm text-slate-600">
            Loading course explorer…
          </div>
        }
      >
        <CoursesExplorerClient />
      </Suspense>
    </PageShell>
  );
}
