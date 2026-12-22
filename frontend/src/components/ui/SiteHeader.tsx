'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, PhoneCall, X } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '@/data/siteData';

export const BrandMark: React.FC<{ compact?: boolean; darkText?: boolean }> = ({
  compact = false,
  darkText = false,
}) => (
  <div className="flex items-center gap-3 select-none">
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="vecGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE29F" />
          <stop offset="100%" stopColor="#F4B942" />
        </linearGradient>
        <linearGradient id="vecTeal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5EEAD4" />
          <stop offset="100%" stopColor="#2EC4B6" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="12"
        fill={darkText ? '#0A1128' : '#121C3D'}
        stroke="url(#vecGold)"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Converging trajectory lines into clear golden beacon */}
      <path
        d="M9 31 L22 14 L35 31"
        fill="none"
        stroke="url(#vecTeal)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M14 31 L22 19 L30 31"
        fill="none"
        stroke="url(#vecGold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="13.5" r="3.2" fill="url(#vecGold)" />
    </svg>

    {!compact && (
      <div className="leading-tight">
        <span
          className={`font-heading text-base sm:text-lg font-bold tracking-tight block whitespace-nowrap ${
            darkText ? 'text-[#0A1128]' : 'text-[#F7F5F0]'
          }`}
        >
          Vision Educational
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] block whitespace-nowrap ${
            darkText ? 'text-[#0A1128]/65' : 'text-[#F4B942]'
          }`}
        >
          Consultancy • Delhi
        </span>
      </div>
    )}
  </div>
);

export const SiteHeader: React.FC = () => {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const cleanPath = pathname.replace(/\/$/, '') || '/';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5 px-4 md:px-8' : 'py-4 px-4 md:px-10'
      }`}
    >
      <div
        className={`max-w-7xl mx-auto rounded-2xl px-4 md:px-6 py-2.5 flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A1128]/90 backdrop-blur-xl border border-[#F7F5F0]/14 shadow-[0_18px_45px_rgba(4,8,20,0.45)]'
            : 'bg-[#0A1128]/55 backdrop-blur-md border border-[#F7F5F0]/10'
        }`}
      >
        <Link href="/" aria-label="Vision Educational Consultancy Home">
          <BrandMark />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 shrink-0">
          {NAV_LINKS.map((item) => {
            const active = cleanPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'text-[#F4B942] bg-[#F4B942]/12'
                    : 'text-[#F7F5F0]/85 hover:text-[#F4B942] hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href={CONTACT_INFO.phones[1].href}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#F7F5F0]/14 bg-white/[0.03] text-xs font-medium text-[#F7F5F0]/85 hover:text-[#2EC4B6] hover:border-[#2EC4B6]/45 transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#2EC4B6]" />
            <span>{CONTACT_INFO.phones[1].display}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F4B942] hover:bg-[#FAD06C] text-[#0A1128] text-xs font-bold tracking-tight transition-colors whitespace-nowrap shadow-[0_8px_24px_rgba(244,185,66,0.28)]"
          >
            <span>Book Free Counselling</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 rounded-xl border border-[#F7F5F0]/15 bg-white/[0.05] text-[#F7F5F0] cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mt-2.5 max-w-7xl mx-auto rounded-2xl bg-[#0A1128]/96 backdrop-blur-2xl border border-[#F7F5F0]/15 p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = cleanPath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#F4B942]/15 text-[#F4B942]'
                        : 'text-[#F7F5F0]/90 hover:bg-white/[0.05]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="h-px bg-white/10 my-2" />
              <div className="flex flex-wrap gap-3 px-4 py-1 text-xs text-[#2EC4B6]">
                {CONTACT_INFO.phones.map((p) => (
                  <a key={p.display} href={p.href} className="inline-flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{p.display}</span>
                  </a>
                ))}
              </div>
              <Link
                href="/career-assessment"
                className="mt-2 w-full py-3 rounded-full text-center text-sm font-bold bg-[#F4B942] text-[#0A1128]"
              >
                Take the Career Test
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
