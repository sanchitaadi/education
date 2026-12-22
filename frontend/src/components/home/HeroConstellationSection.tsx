'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { MagneticButton, WordReveal } from '@/components/ui/MotionKit';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js / React Three Fiber so initial mobile HTML & LCP stay fast
const CareerConstellation3D = dynamic(() => import('./CareerConstellation3D'), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full h-full bg-[radial-gradient(ellipse_at_68%_42%,rgba(46,196,182,0.16),transparent_55%),radial-gradient(ellipse_at_30%_65%,rgba(244,185,66,0.14),transparent_55%)]"
    />
  ),
});

export const HeroConstellationSection: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const convergenceRef = useRef<number>(0);
  const [mount3D, setMount3D] = useState(false);
  const [clarityPct, setClarityPct] = useState(0);

  // Mount 3D after idle/first paint to keep Lighthouse mobile score high
  useEffect(() => {
    const id = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      convergenceRef.current = 0.7;
      setClarityPct(70);
      return;
    }

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        convergenceRef.current = Math.min(1, self.progress * 1.45);
        setClarityPct(Math.round(convergenceRef.current * 100));
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[min(100svh,940px)] flex flex-col justify-between bg-[#0A1128] text-[#F7F5F0] overflow-hidden pt-28 pb-12"
    >
      {/* Ambient Radial Illumination + Editorial Grain */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(46,196,182,0.15)_0%,transparent_52%),radial-gradient(circle_at_24%_70%,rgba(244,185,66,0.11)_0%,transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 editorial-grain" />

      {/* Lazy-Loaded Interactive 3D Career Path Constellation */}
      <div className="absolute inset-0 z-0 opacity-95" aria-hidden="true">
        {mount3D && <CareerConstellation3D convergenceRef={convergenceRef} />}
      </div>

      {/* Subtle Left Vignette for Razor-Sharp Typography Readability */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0A1128]/90 via-[#0A1128]/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-[1] bg-gradient-to-t from-[#0A1128] to-transparent" />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 my-auto py-8 lg:py-12">
        <div className="max-w-3xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2EC4B6]/35 bg-[#121C3D]/70 backdrop-blur-md text-[11px] sm:text-xs font-medium text-[#F7F5F0]/90 mb-7 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#2EC4B6] shrink-0" />
            <span>Vision Educational Consultancy • Mayur Vihar Phase 1, Delhi</span>
          </div>

          <WordReveal
            as="h1"
            immediate
            text="From Confusion to Clear Vision."
            highlightWords={['Clear', 'Vision']}
            highlightClass="text-gold-clarity"
            className="font-heading text-[2.25rem] sm:text-6xl lg:text-[4.65rem] font-bold tracking-[-0.03em] leading-[1.05] text-[#F7F5F0]"
          />

          <p className="mt-6 text-base sm:text-lg md:text-xl text-[#F7F5F0]/78 leading-relaxed max-w-2xl font-normal">
            Thoughtful, transparent education and career counselling for students after{' '}
            <strong className="text-[#F7F5F0] font-semibold">Class 10 and Class 12</strong>,{' '}
            <strong className="text-[#F7F5F0] font-semibold">graduates</strong>, and{' '}
            <strong className="text-[#F7F5F0] font-semibold">parents</strong>—turning scattered
            choices into one well-reasoned academic roadmap.
          </p>

          {/* Two Primary Magnetic CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton href="/career-assessment" variant="gold">
              <Sparkles className="w-4 h-4" />
              <span>Take the Career Test</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton href="#enquiry" variant="outline">
              <Compass className="w-4 h-4 text-[#2EC4B6]" />
              <span>Book Free Counselling</span>
            </MagneticButton>
          </div>

          {/* Grounded Context Strip (No Invented Metrics) */}
          <div className="mt-12 pt-7 border-t border-[#F7F5F0]/12 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl text-xs">
            <div>
              <span className="text-[#2EC4B6] font-semibold uppercase tracking-[0.16em] block">
                Who We Guide
              </span>
              <span className="text-[#F7F5F0]/80 mt-1 block">
                Class 10/12 students, graduates & parents
              </span>
            </div>
            <div>
              <span className="text-[#F4B942] font-semibold uppercase tracking-[0.16em] block">
                Streams & Pathways
              </span>
              <span className="text-[#F7F5F0]/80 mt-1 block">
                Medical, Engg, Mgmt, Law, Education & Abroad
              </span>
            </div>
            <div>
              <span className="text-[#2EC4B6] font-semibold uppercase tracking-[0.16em] block">
                Ethical Standard
              </span>
              <span className="text-[#F7F5F0]/80 mt-1 block">
                Merit-first advice • Zero false guarantees
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-Driven Convergence Readout */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 flex items-center justify-between gap-4 text-xs text-[#F7F5F0]/60">
        <div className="flex items-center gap-3">
          <span className="uppercase tracking-[0.2em] text-[10.5px] font-semibold text-[#F4B942]">
            Path Convergence
          </span>
          <div className="w-28 sm:w-40 h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2EC4B6] to-[#F4B942] transition-all duration-150"
              style={{ width: `${Math.max(8, clarityPct)}%` }}
            />
          </div>
          <span className="tabular-nums text-[11px]">{clarityPct}%</span>
        </div>
        <span className="hidden sm:inline text-[11px] tracking-wide">
          Move cursor to explore paths • Scroll to converge
        </span>
      </div>
    </section>
  );
};
