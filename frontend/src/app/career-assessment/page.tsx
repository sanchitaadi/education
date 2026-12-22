import type { Metadata } from 'next';
import { Sparkles } from 'lucide-react';
import { PageShell, WordReveal } from '@/components/ui/MotionKit';
import { QuizClient } from './QuizClient';

export const metadata: Metadata = {
  title: 'Career Assessment (Indicative Self-Check)',
  description:
    '18-question interactive interests and aptitude self-check for Class 10/12 students and graduates, ending in a 6-domain radar chart and 3 suggested academic streams.',
};

export default function CareerAssessmentPage() {
  return (
    <PageShell>
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-18 md:pt-40 md:pb-22 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-0 right-1/4 w-[520px] h-[300px] bg-[#2EC4B6]/12 blur-[130px] rounded-full" />

        <div className="relative max-w-5xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F4B942]/35 bg-[#121C3D]/70 text-xs font-medium text-[#F4B942] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>18-Question Indicative Self-Check</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Map Your Interests & Aptitude in 3 Minutes."
            highlightWords={['Interests', 'Aptitude']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06]"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-2xl leading-relaxed">
            Answer 18 short statements honestly to generate a 6-axis visual radar chart and 3
            suggested academic streams—then review your profile with a counsellor.
          </p>
        </div>
      </section>

      <QuizClient />
    </PageShell>
  );
}
