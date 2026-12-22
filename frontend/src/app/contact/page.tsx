import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { CONTACT_INFO } from '@/data/siteData';
import { PageShell, WordReveal } from '@/components/ui/MotionKit';
import { EnquiryForm } from '@/components/ui/EnquiryForm';

export const metadata: Metadata = {
  title: 'Contact & Book Free Counselling',
  description:
    'Visit Vision Educational Consultancy at A-227, 3rd Floor, Patparganj, Mayur Vihar Phase 1, Delhi 110091 or call +91-9810441183, +91-9891607171, or 011-22756439.',
};

export default function ContactPage() {
  const waHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Vision Educational Consultancy, I would like to book a free counselling session.',
  )}`;

  return (
    <PageShell>
      {/* Header */}
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-18 md:pt-40 md:pb-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[300px] bg-[#2EC4B6]/12 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#F4B942]/35 bg-[#121C3D]/70 text-xs font-medium text-[#F4B942] mb-6">
            <MapPin className="w-3.5 h-3.5" />
            <span>Patparganj, Mayur Vihar Phase 1 • Delhi 110091</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Start a Calm, Clear Conversation."
            highlightWords={['Clear', 'Conversation']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-5 text-base sm:text-lg text-[#F7F5F0]/76 max-w-2xl leading-relaxed">
            Book a free initial counselling call, message us on WhatsApp, or visit our Delhi office
            by appointment with your parent or guardian.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 md:py-24 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Click-to-Call, WhatsApp, Address & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 sm:p-7 shadow-xs space-y-5">
              <h2 className="font-heading text-2xl font-bold text-[#0A1128]">Direct Channels</h2>

              {/* Click-to-Call Buttons */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] block">
                  Click-to-Call Delhi Lines
                </span>
                {CONTACT_INFO.phones.map((p) => (
                  <a
                    key={p.display}
                    href={p.href}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F7F5F0] hover:bg-[#0A1128] hover:text-[#F7F5F0] border border-[#0A1128]/10 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <PhoneCall className="w-4 h-4 text-[#0F766E] group-hover:text-[#F4B942]" />
                      <div>
                        <div className="font-heading font-bold text-sm">{p.display}</div>
                        <div className="text-[11px] opacity-65">{p.label}</div>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#0F766E] group-hover:text-[#F4B942]">
                      Call Now
                    </span>
                  </a>
                ))}
              </div>

              {/* WhatsApp Direct Button */}
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="w-full py-4 px-5 rounded-2xl bg-[#2EC4B6] hover:bg-[#23B0A3] text-[#0A1128] font-bold text-sm flex items-center justify-center gap-2.5 transition-colors shadow-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp (+91-9810441183)</span>
              </a>

              {/* Address, Email & Hours */}
              <div className="pt-3 border-t border-[#0A1128]/10 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B87C0E] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                      Office Address
                    </span>
                    <span className="font-medium text-[#0A1128]">{CONTACT_INFO.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B87C0E] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                      Email
                    </span>
                    <span className="font-medium text-[#0A1128]">{CONTACT_INFO.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B87C0E] shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                      Counselling Hours
                    </span>
                    <span className="text-slate-600 text-xs">{CONTACT_INFO.officeHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Delhi Map */}
            <div className="rounded-3xl overflow-hidden border border-[#0A1128]/12 bg-white shadow-xs">
              <iframe
                title="Vision Educational Consultancy — Mayur Vihar Phase 1, Delhi Map"
                src="https://www.google.com/maps?q=A-227,+Patparganj,+Mayur+Vihar+Phase+1,+Delhi+110091&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-72 border-0"
              />
            </div>
          </div>

          {/* Right: Full Validated Enquiry Form */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#0A1128]/10 p-7 sm:p-10 shadow-xs">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A1128] mb-2">
              Book Free Counselling
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Fill out the enquiry form below. For students under 18, parent or legal guardian
              consent is required.
            </p>
            <EnquiryForm source="contact_page" theme="light" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
