'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2 } from 'lucide-react';
import { COUNSELLING_JOURNEY } from '@/data/siteData';
import { WordReveal } from '@/components/ui/MotionKit';

gsap.registerPlugin(ScrollTrigger);

export const PinnedJourneySection: React.FC = () => {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 450}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              COUNSELLING_JOURNEY.length - 1,
              Math.floor(self.progress * COUNSELLING_JOURNEY.length),
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      aria-labelledby="journey-heading"
      className="relative bg-[#0A1128] text-[#F7F5F0] overflow-hidden border-y border-[#F7F5F0]/10"
    >
      <div className="pointer-events-none absolute inset-0 editorial-grain" />
      <div className="pointer-events-none absolute top-0 left-1/3 w-[560px] h-[300px] bg-[#2EC4B6]/10 blur-[130px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 pt-20 lg:pt-24 pb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#2EC4B6] mb-3">
              The Counselling Journey
            </span>
            <WordReveal
              as="h2"
              text="Six Measured Steps From Doubt to Direction."
              highlightWords={['Doubt', 'Direction']}
              highlightClass="text-gold-clarity"
              className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]"
            />
          </div>

          {/* Desktop Horizontal Step Tracker */}
          <div className="hidden lg:flex flex-col items-end gap-2.5 min-w-[320px]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#F7F5F0]/75">
              {COUNSELLING_JOURNEY.map((st, idx) => (
                <span
                  key={st.step}
                  className={`px-2 py-0.5 rounded-md transition-colors ${
                    idx <= activeIndex
                      ? 'text-[#0A1128] bg-[#F4B942] font-bold'
                      : 'text-[#F7F5F0]/45 bg-white/[0.04]'
                  }`}
                >
                  {st.phase}
                </span>
              ))}
            </div>
            <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#2EC4B6] via-[#F4B942] to-[#FFE29F]"
                style={{ width: `${Math.max(12, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Scrubbed Track on Desktop; Clean Responsive Grid Stack on Mobile */}
      <div className="relative z-10 pb-20 lg:pb-24 px-5 md:px-10 lg:px-0">
        <div
          ref={trackRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-5 lg:gap-7 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-24 pt-6"
        >
          {COUNSELLING_JOURNEY.map((stage, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={stage.step}
                className={`lg:w-[440px] lg:shrink-0 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-300 border ${
                  isHighlighted
                    ? 'glass-navy border-[#F4B942]/45 shadow-[0_24px_70px_rgba(0,0,0,0.45)]'
                    : 'bg-[#121C3D]/55 border-[#F7F5F0]/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="font-heading text-4xl font-bold text-gold-clarity leading-none">
                      {stage.step}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.18em] bg-[#2EC4B6]/15 text-[#2EC4B6] border border-[#2EC4B6]/35">
                      {stage.phase}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-semibold text-[#F7F5F0] leading-snug">
                    {stage.headline}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#F7F5F0]/10 flex items-center gap-2 text-xs font-medium text-[#F4B942]">
                  <CheckCircle2 className="w-4 h-4 text-[#2EC4B6] shrink-0" />
                  <span>Milestone: {stage.outcome}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
