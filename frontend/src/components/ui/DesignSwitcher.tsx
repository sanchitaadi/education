'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layers, X } from 'lucide-react';
import { DESIGN_CONCEPTS } from '@/data/mediaData';

export const DesignSwitcher: React.FC = () => {
  const pathname = usePathname() || '/';
  const [dismissed, setDismissed] = useState(false);

  const cleanPath = pathname.replace(/\/$/, '') || '/';
  // Hide on Admin panel so staff workspace stays distraction-free
  if (dismissed || cleanPath.startsWith('/admin')) {
    return null;
  }

  return (
    <aside
      aria-label="Design Concept Switcher"
      className="fixed bottom-4 right-4 z-[60] max-w-[calc(100vw-2rem)]"
    >
      <div className="flex items-center gap-1.5 rounded-full bg-[#0A1128]/92 backdrop-blur-xl border border-[#F4B942]/35 px-3 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.45)] text-xs text-[#F7F5F0]">
        <Link
          href="/designs"
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold transition-colors ${
            cleanPath === '/designs'
              ? 'bg-[#2EC4B6] text-[#0A1128]'
              : 'text-[#2EC4B6] hover:bg-white/10'
          }`}
          title="Compare all 4 website designs"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Designs</span>
        </Link>

        <div className="h-4 w-px bg-white/15" />

        {DESIGN_CONCEPTS.map((d) => {
          const target = d.href === '/' ? '/' : d.href;
          const active = cleanPath === target;
          return (
            <Link
              key={d.id}
              href={d.href}
              title={`${d.number} — ${d.name}`}
              className={`px-2.5 py-1 rounded-full font-bold transition-colors ${
                active
                  ? 'bg-[#F4B942] text-[#0A1128]'
                  : 'text-[#F7F5F0]/80 hover:text-[#F4B942] hover:bg-white/10'
              }`}
            >
              {d.number}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide design switcher"
          className="ml-0.5 p-1 rounded-full text-[#F7F5F0]/55 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
