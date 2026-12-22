import React from 'react';
import Link from 'next/link';
import { Lock, Mail, MapPin, PhoneCall } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '@/data/siteData';
import { BrandMark } from './SiteHeader';

export const SiteFooter: React.FC = () => {
  return (
    <footer className="bg-[#070C1E] text-[#F7F5F0] border-t border-[#F7F5F0]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <BrandMark />
          <p className="text-sm text-[#F7F5F0]/72 leading-relaxed max-w-sm">
            Structured, transparent education and career counselling in Delhi for students after
            Class 10 and Class 12, graduates, and parents—helping families move from confusion to
            clear vision.
          </p>
          <p className="text-xs text-[#F7F5F0]/55 leading-relaxed max-w-md">
            Advisory Disclaimer: All admissions depend strictly on official institutional rules,
            eligibility criteria, and merit/counselling outcomes. We do not promise guaranteed
            admissions.
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F4B942] mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#F4B942] transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/designs" className="text-[#2EC4B6] hover:text-[#F4B942] transition-colors font-medium">
                4 Design Concepts
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3.5 text-sm">
          <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#F4B942] mb-4">
            Delhi Counselling Office
          </h3>
          <div className="flex items-start gap-2.5 text-[#F7F5F0]/82">
            <MapPin className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-1" />
            <span>{CONTACT_INFO.fullAddress}</span>
          </div>
          <div className="flex items-start gap-2.5 text-[#F7F5F0]/82">
            <PhoneCall className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-1" />
            <div className="flex flex-wrap gap-x-3 gap-y-1">
              {CONTACT_INFO.phones.map((p) => (
                <a key={p.display} href={p.href} className="hover:text-[#F4B942] transition-colors">
                  {p.display}
                </a>
              ))}
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-[#F7F5F0]/75">
            <Mail className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-1" />
            <span>Email: {CONTACT_INFO.email}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[#F7F5F0]/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F7F5F0]/55">
          <span>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
          </span>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 hover:text-[#2EC4B6] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Staff Admin Panel</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
