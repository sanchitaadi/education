import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Building2 } from 'lucide-react';
import { PageShell, WordReveal } from '@/components/ui/MotionKit';
import { CollegesClient } from './CollegesClient';

export const metadata: Metadata = {
  title: 'Colleges Directory',
  description:
    'Searchable reference directory of recognized colleges across India and international pathways, filterable by course category and city.',
};

export default function CollegesPage() {
  return (
    <PageShell>
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-18 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-0 left-1/3 w-[500px] h-[300px] bg-[#2EC4B6]/10 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2EC4B6]/35 bg-[#121C3D]/70 text-xs font-medium text-[#2EC4B6] mb-6">
            <Building2 className="w-3.5 h-3.5" />
            <span>Searchable College Explorer</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Research Institutions by Course & City."
            highlightWords={['Course', 'City']}
            highlightClass="text-teal-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-2xl leading-relaxed">
            Explore recognized universities and colleges by discipline, entrance exam, and city—then
            work with a counsellor to shortlist institutions aligned with your eligibility and
            budget.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-24 bg-[#F7F5F0] text-center text-sm text-slate-600">
            Loading college directory…
          </div>
        }
      >
        <CollegesClient />
      </Suspense>
    </PageShell>
  );
}
