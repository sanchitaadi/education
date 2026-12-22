import type { Metadata } from 'next';
import { Newspaper } from 'lucide-react';
import { PageShell, WordReveal } from '@/components/ui/MotionKit';
import { BlogClient } from './BlogClient';

export const metadata: Metadata = {
  title: 'Blog & Exam Updates',
  description:
    'Clear, practical exam updates, counselling checklists, and Class 10/12 decision guides from Vision Educational Consultancy, Delhi.',
};

export default function BlogPage() {
  return (
    <PageShell>
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-18 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[300px] bg-[#F4B942]/10 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2EC4B6]/35 bg-[#121C3D]/70 text-xs font-medium text-[#2EC4B6] mb-6">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Blog & Exam Updates</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Exam Guides & Counselling Briefings."
            highlightWords={['Exam', 'Briefings']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-2xl leading-relaxed">
            Factual explainers on stream selection, NEET/JEE/CUET/CLAT counselling mechanics, and
            regulatory checks—written clearly for both students and parents.
          </p>
        </div>
      </section>

      <BlogClient />
    </PageShell>
  );
}
