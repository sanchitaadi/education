import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { DESIGN_CONCEPTS, SAMPLE_PHOTOS } from '@/data/mediaData';
import { PageShell, TiltCard, WordReveal } from '@/components/ui/MotionKit';

export const metadata: Metadata = {
  title: '4 Website Design Concepts',
  description:
    'Compare four distinct animated editorial design concepts for Vision Educational Consultancy (Delhi), complete with sample photography.',
};

export default function DesignsGalleryPage() {
  return (
    <PageShell>
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute -top-10 right-1/4 w-[520px] h-[340px] bg-[#F4B942]/12 blur-[140px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F4B942]/40 bg-[#121C3D]/75 text-xs font-semibold text-[#F4B942] mb-6">
            <Layers className="w-3.5 h-3.5" />
            <span>Client Design Showcase • 4 Distinct Directions</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Four Distinct Designs. One Clear Vision."
            highlightWords={['Four', 'Distinct', 'Vision']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-3xl leading-relaxed">
            Compare four completely different visual identities, typography pairings, motion styles,
            and interactive layouts crafted for <strong>Vision Educational Consultancy (Delhi)</strong>—each
            populated with custom editorial sample photography and wired to the same courses,
            colleges, 18-question career test, and PHP + MySQL backend.
          </p>
        </div>
      </section>

      {/* 4-DESIGN GRID */}
      <section className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid lg:grid-cols-2 gap-8">
            {DESIGN_CONCEPTS.map((design) => (
              <TiltCard
                key={design.id}
                spotlight="rgba(46, 196, 182, 0.14)"
                className="group rounded-[2rem] bg-white border border-[#0A1128]/10 hover:border-[#0A1128]/30 overflow-hidden shadow-[0_18px_45px_rgba(10,17,40,0.06)] flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-[#0A1128]">
                    <img
                      src={design.heroImage}
                      alt={`${design.name} sample hero visual`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128]/80 via-[#0A1128]/20 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3.5 py-1 rounded-full bg-[#0A1128]/85 backdrop-blur-md text-[#F4B942] text-xs font-bold border border-[#F4B942]/35">
                        Design {design.number}
                      </span>
                      <div className="flex items-center gap-1.5 bg-[#0A1128]/75 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15">
                        {design.palette.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="w-3.5 h-3.5 rounded-full border border-white/40"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5 text-[#F7F5F0]">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#5EEAD4] font-semibold">
                        {design.subtitle}
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-0.5">
                        {design.name}
                      </h2>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600">{design.vibe}</span>
                      <span className="px-3 py-1 rounded-full bg-[#F7F5F0] border border-[#0A1128]/10 font-semibold text-[#0A1128]">
                        Fonts: {design.fonts}
                      </span>
                    </div>

                    <ul className="space-y-2 text-sm text-slate-700">
                      {design.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-7 pt-2">
                  <Link
                    href={design.href}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#0A1128] hover:bg-[#172552] text-[#F4B942] text-sm font-bold transition-colors"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Open Full-Screen Preview — Design {design.number}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Sample Photography Library Strip */}
          <div className="mt-16 rounded-[2rem] bg-[#0A1128] text-[#F7F5F0] p-7 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2EC4B6]">
                  Included Editorial Sample Photography
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-1">
                  8 Curated Sample Visuals Ready to Swap With Client Photos Anytime
                </h2>
              </div>
              <span className="text-xs text-[#F7F5F0]/60">
                Optimized 1440px JPEGs • Zero stock watermarks
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              {Object.values(SAMPLE_PHOTOS).map((photo) => (
                <div
                  key={photo.src}
                  className="rounded-2xl overflow-hidden bg-[#121C3D] border border-white/10"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2.5">
                    <div className="text-[11px] font-bold text-[#F4B942]">{photo.tag}</div>
                    <div className="text-[10.5px] text-[#F7F5F0]/65 line-clamp-1 mt-0.5">
                      {photo.caption}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
