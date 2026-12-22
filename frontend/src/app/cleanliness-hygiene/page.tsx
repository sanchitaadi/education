import type { Metadata } from 'next';
import { ArrowRight, Droplets, PhoneCall, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '@/data/siteData';
import { MagneticButton, PageShell, WordReveal } from '@/components/ui/MotionKit';
import { HygieneClient } from './HygieneClient';

export const metadata: Metadata = {
  title: 'Cleanliness & Hygiene Solutions',
  description:
    'With a vision of a Clean & Educated India — institutional cleaning machines, microfiber tools, campus washroom hygiene, and wholesale facility supply from Vision Educational Consultancy, Delhi.',
};

export default function CleanlinessHygienePage() {
  return (
    <PageShell>
      {/* Editorial Deep Navy & Teal Hero */}
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute -top-10 right-0 w-[560px] h-[380px] bg-[#2EC4B6]/14 blur-[140px] rounded-full" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[420px] h-[300px] bg-[#F4B942]/10 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2EC4B6]/40 bg-[#121C3D]/80 text-xs font-semibold text-[#5EEAD4] mb-6">
              <Droplets className="w-3.5 h-3.5" />
              <span>With a Vision of Clean &amp; Educated India</span>
            </span>

            <WordReveal
              as="h1"
              immediate
              text="Spotless Campuses. Practical Hygiene Solutions."
              highlightWords={['Spotless', 'Hygiene']}
              highlightClass="text-teal-clarity"
              className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06]"
            />

            <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/78 leading-relaxed max-w-xl">
              Alongside our education and career counselling desk, Vision Educational Consultancy
              supports schools, colleges, clinics, offices, and institutions with commercial floor
              care machines, color-coded microfiber tools, and structured campus hygiene systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton href="#hygiene-quote" variant="teal">
                <span>Request Quote &amp; Catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <a
                href={CONTACT_INFO.phones[1].href}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#F7F5F0]/22 bg-white/[0.04] hover:border-[#F4B942] text-sm font-semibold text-[#F7F5F0] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#F4B942]" />
                <span>{CONTACT_INFO.phones[1].display}</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap gap-6 text-xs text-[#F7F5F0]/75">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                Mechanized &amp; Manual Floor Care
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#F4B942]" />
                Wholesale &amp; Institutional Supply (Delhi NCR &amp; India)
              </span>
            </div>
          </div>

          {/* Right Framed Sample Campus Hygiene Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] overflow-hidden border border-[#F7F5F0]/16 bg-[#121C3D] shadow-2xl">
              <div className="relative h-72 sm:h-[400px] overflow-hidden">
                <img
                  src="/images/sample-hygiene-campus.jpg"
                  alt="Sample architectural visual of an immaculately clean, sunlit modern educational campus corridor with gleaming terrazzo floors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/70 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0A1128]/75 text-[11px] text-[#F7F5F0] backdrop-blur-sm">
                  Sample Editorial Visual
                </span>
                <div className="absolute bottom-4 left-5 right-5 text-[#F7F5F0]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#5EEAD4]">
                    Clean &amp; Educated India Initiative
                  </span>
                  <p className="text-sm sm:text-base font-medium mt-0.5">
                    Healthy learning and working spaces begin with disciplined daily hygiene.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HygieneClient />
    </PageShell>
  );
}
