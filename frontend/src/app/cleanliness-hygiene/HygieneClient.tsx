'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Droplets,
  MapPin,
  MessageCircle,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  HYGIENE_CATEGORIES,
  HYGIENE_SOLUTIONS,
  HYGIENE_ZONES,
  SECTORS_SERVED,
} from '@/data/hygieneData';
import { CONTACT_INFO } from '@/data/siteData';
import { TiltCard } from '@/components/ui/MotionKit';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

export const HygieneClient: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeZone, setActiveZone] = useState(0);

  const filtered = useMemo(() => {
    return HYGIENE_SOLUTIONS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (query.trim()) {
        const hay =
          `${item.title} ${item.category} ${item.description} ${item.idealFor.join(' ')} ${item.keyHighlights.join(' ')}`.toLowerCase();
        if (!hay.includes(query.toLowerCase())) return false;
      }
      return true;
    });
  }, [activeCategory, query]);

  const waQuoteHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vision Educational Consultancy, I would like to request a product catalogue / institutional quote for Cleanliness & Hygiene solutions.',
  )}`;

  return (
    <>
      {/* 1. FILTERABLE CLEANING & HYGIENE SOLUTIONS CATALOG */}
      <section id="hygiene-catalog" className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] block mb-2">
                Cleaning &amp; Hygiene Division
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A1128]">
                Mechanized Equipment, Microfiber Tools &amp; Campus Hygiene.
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Explore our core institutional cleaning &amp; hygiene categories below. Confirm exact
              model availability, bulk pricing, and GST quotations with our Delhi desk.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-5 sm:p-7 shadow-xs mb-10 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-xl">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <label htmlFor="hygiene-search" className="sr-only">
                  Search cleaning machines, microfiber mops, dispensers, or kits
                </label>
                <input
                  id="hygiene-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search scrubbers, microfiber mops, trolleys, washroom dispensers, bins..."
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/12 text-sm text-[#0A1128] placeholder:text-slate-500 focus:border-[#0A1128]"
                />
              </div>
              <span className="px-3.5 py-2 rounded-full bg-[#0A1128] text-[#2EC4B6] text-xs font-semibold self-start md:self-auto">
                {filtered.length} {filtered.length === 1 ? 'Category' : 'Categories'}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter cleanliness and hygiene solutions"
              className="flex flex-wrap gap-2"
            >
              {HYGIENE_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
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

          {/* Solutions Cards Grid */}
          <div className="grid lg:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0.96, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                >
                  <TiltCard
                    spotlight="rgba(46, 196, 182, 0.16)"
                    className="h-full rounded-3xl bg-white border border-[#0A1128]/10 hover:border-[#2EC4B6] p-6 sm:p-8 shadow-xs flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="px-3 py-1 rounded-full bg-[#0A1128] text-[#2EC4B6] text-xs font-semibold">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-semibold text-[#B87C0E] bg-[#F4B942]/16 px-3 py-1 rounded-full">
                          B2B &amp; Institutional
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl font-bold text-[#0A1128] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#0F766E]">{item.tagline}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-slate-700">
                        {item.keyHighlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.idealFor.map((sec) => (
                          <span
                            key={sec}
                            className="px-2.5 py-1 rounded-lg bg-[#F7F5F0] border border-[#0A1128]/10 text-[11px] font-semibold text-[#0A1128]"
                          >
                            {sec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#0A1128]/10 space-y-3">
                      <p className="text-[11px] text-slate-500 border border-dashed border-[#0A1128]/18 rounded-xl px-3 py-2 bg-[#F7F5F0]/70">
                        {item.specNote}
                      </p>
                      <div className="flex items-center justify-between gap-3">
                        <a
                          href="#hygiene-quote"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#0F766E]"
                        >
                          <span>Request Spec Sheet &amp; Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={waQuoteHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp Desk</span>
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. 5-ZONE CAMPUS & FACILITY HYGIENE PROTOCOL + EQUIPMENT SAMPLE PHOTO */}
      <section className="py-20 md:py-28 bg-[#0A1128] text-[#F7F5F0] relative overflow-hidden border-y border-[#F7F5F0]/10">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 w-[520px] h-[300px] bg-[#2EC4B6]/12 blur-[140px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2EC4B6]">
                Structured 5-Zone Campus Hygiene
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight mt-2">
                Right Tool for Every <span className="text-gold-clarity">Cleanliness Zone.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#F7F5F0]/75 leading-relaxed">
                Disciplined color-coding and zone separation prevent cross-contamination across
                classrooms, washrooms, cafeterias, and high-footfall corridors.
              </p>
            </div>

            <div className="space-y-2.5">
              {HYGIENE_ZONES.map((z, idx) => {
                const active = activeZone === idx;
                return (
                  <button
                    key={z.zone}
                    type="button"
                    onClick={() => setActiveZone(idx)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? 'glass-navy border-[#2EC4B6]/55 shadow-lg'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading font-bold text-base text-[#F7F5F0]">
                        <span className="text-[#F4B942] mr-2">{z.zone}</span>
                        {z.title}
                      </span>
                      <Droplets
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[#2EC4B6]' : 'text-[#F7F5F0]/35'
                        }`}
                      />
                    </div>
                    {active && (
                      <div className="mt-2.5 space-y-1.5 text-xs text-[#F7F5F0]/80 leading-relaxed">
                        <p>{z.focus}</p>
                        <p className="text-[#5EEAD4]">
                          <strong>Typical Setup:</strong> {z.tools}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-[2rem] overflow-hidden border border-[#F7F5F0]/15 bg-[#121C3D] shadow-2xl">
              <div className="relative h-72 sm:h-80 overflow-hidden">
                <img
                  src="/images/sample-hygiene-equipment.jpg"
                  alt="Sample visual of commercial floor scrubber, color-coded microfiber cloths, ergonomic flat mop system, and institutional hygiene dispensers"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0A1128]/80 text-[11px] text-[#F7F5F0] backdrop-blur-sm">
                  Sample Visual
                </span>
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4B942]">
                  Wholesale &amp; Institutional Distribution
                </span>
                <p className="mt-1.5 text-sm text-[#F7F5F0]/80 leading-relaxed">
                  From single-disc floor scrubbers to color-coded microfiber systems, we help
                  schools, clinics, offices, and facility teams standardize everyday cleanliness.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {SECTORS_SERVED.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl bg-[#121C3D]/70 border border-white/10 p-4 space-y-1"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F4B942]">
                    <Building2 className="w-3.5 h-3.5 text-[#2EC4B6]" />
                    <span>{s.title}</span>
                  </div>
                  <p className="text-xs text-[#F7F5F0]/72 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUOTE & CATALOGUE ENQUIRY SECTION */}
      <section id="hygiene-quote" className="py-20 md:py-28 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E]">
              <Sparkles className="w-4 h-4" />
              <span>Bulk &amp; Institutional Enquiries</span>
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
              Request Product Catalogue, Demo or Institutional Quote.
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your campus or facility requirements—floor area, machine interest, or monthly
              hygiene consumables—and our Delhi supply desk will respond with transparent specs and
              pricing.
            </p>

            <div className="rounded-3xl bg-[#0A1128] text-[#F7F5F0] p-6 space-y-3.5 text-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F4B942]">
                <ShieldCheck className="w-4 h-4 text-[#2EC4B6]" />
                <span>Delhi Supply &amp; Consultancy Desk</span>
              </div>
              <div className="flex items-start gap-2.5 text-[#F7F5F0]/85 text-xs">
                <MapPin className="w-4 h-4 text-[#F4B942] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5 text-[#F7F5F0]/85 text-xs">
                <PhoneCall className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p.display} href={p.href} className="hover:text-[#F4B942] font-medium">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="text-xs text-[#F7F5F0]/70">
                Email: <strong>{CONTACT_INFO.email}</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0A1128]/10 p-6 sm:p-9 shadow-xs">
            <EnquiryForm
              source="cleanliness_hygiene"
              defaultInterest="Cleanliness & Hygiene — Institutional Supply"
              theme="light"
            />
          </div>
        </div>
      </section>
    </>
  );
};
