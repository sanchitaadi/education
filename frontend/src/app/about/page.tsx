import type { Metadata } from 'next';
import {
  ArrowRight,
  Compass,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { CONTACT_INFO, WHY_US_PILLARS } from '@/data/siteData';
import { SAMPLE_PHOTOS } from '@/data/mediaData';
import { MagneticButton, PageShell, TiltCard, WordReveal } from '@/components/ui/MotionKit';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Vision Educational Consultancy in Mayur Vihar Phase 1, Delhi—our ethical counselling charter, family-centred approach, and guidance methodology for Class 10/12 students and graduates.',
};

const ETHICAL_CHARTER = [
  {
    code: '01',
    title: 'Student-Fit Over Popularity',
    detail:
      'Streams and degrees are discussed around aptitude, curiosity, academic eligibility, and long-term employability—not passing trends.',
  },
  {
    code: '02',
    title: 'Zero False Admission Promises',
    detail:
      'Every admission depends strictly on official regulatory criteria, entrance scores, and institutional counselling rounds. We never claim "guaranteed seats."',
  },
  {
    code: '03',
    title: 'Transparent Cost & Eligibility Facts',
    detail:
      'Students and parents receive clear documentation on official exam requirements, timelines, recognition bodies (NMC, AICTE, BCI, NCTE, UGC), and typical budgets.',
  },
  {
    code: '04',
    title: 'Joint Student & Parent Clarity',
    detail:
      'We involve parents constructively—especially for students under 18—so major academic decisions carry both enthusiasm and family peace of mind.',
  },
];

const TEAM_PLACEHOLDERS = [
  {
    role: 'Founder / Lead Career Counsellor',
    name: '[CLIENT PLACEHOLDER — Counsellor Name]',
    credentials: '[Confirm Qualifications & Experience with Client]',
    bio: 'Leads student-parent stream clarity sessions, course mapping, and Indian admission planning at the Patparganj, Mayur Vihar Phase 1 desk.',
  },
  {
    role: 'Admissions & Documentation Advisor',
    name: '[CLIENT PLACEHOLDER — Advisor Name]',
    credentials: '[Confirm Specialization with Client]',
    bio: 'Guides families through entrance exam calendars, counselling portal registrations, eligibility verification, and application checklists.',
  },
  {
    role: 'Study Abroad & Overseas Pathways Advisor',
    name: '[CLIENT PLACEHOLDER — Overseas Advisor Name]',
    credentials: '[Confirm Country Specializations with Client]',
    bio: 'Supports international university research, English test timelines, regulatory compliance reviews, and pre-departure readiness.',
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      {/* Editorial Dark Navy Header */}
      <section className="relative bg-[#0A1128] text-[#F7F5F0] pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="pointer-events-none absolute top-10 right-0 w-[520px] h-[360px] bg-[#2EC4B6]/12 blur-[130px] rounded-full" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#2EC4B6]/35 bg-[#121C3D]/70 text-xs font-medium text-[#2EC4B6] mb-6">
            <Compass className="w-3.5 h-3.5" />
            <span>About Vision Educational Consultancy</span>
          </span>

          <WordReveal
            as="h1"
            immediate
            text="Turning Academic Uncertainty Into Confident Decisions."
            highlightWords={['Confident', 'Decisions']}
            highlightClass="text-gold-clarity"
            className="font-heading text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] max-w-4xl"
          />

          <p className="mt-6 text-base sm:text-xl text-[#F7F5F0]/76 max-w-3xl leading-relaxed">
            Based in Patparganj, Mayur Vihar Phase 1, Delhi, Vision Educational Consultancy exists
            to give students after Class 10 and Class 12, graduates, and parents a calm, honest,
            structured space to evaluate academic streams, courses, entrance exams, and higher
            education pathways.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <MagneticButton href="/career-assessment" variant="gold">
              <Sparkles className="w-4 h-4" />
              <span>Take the Career Test</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton href="/contact" variant="outline">
              <span>Book Free Counselling</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* Our Story & Purpose — Soft White */}
      <section className="py-20 md:py-28 bg-[#F7F5F0] text-[#0A1128]">
        <div className="max-w-7xl mx-auto px-5 md:px-10 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] block mb-3">
              Why We Exist
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A1128]">
              Too Many Options. Too Little Unbiased Clarity.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every academic season, families face dozens of entrance tests, shifting counselling
              rules, conflicting online forums, and aggressive sales pitches. Vision Educational
              Consultancy was built to slow that noise down—offering transparent information and
              patient, step-by-step guidance.
            </p>

            <div className="mt-6 rounded-3xl overflow-hidden border border-[#0A1128]/12 shadow-sm bg-white">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={SAMPLE_PHOTOS.counsellingSession.src}
                  alt={SAMPLE_PHOTOS.counsellingSession.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#0A1128]/75 text-[10px] text-[#F7F5F0]">
                  Sample Visual
                </span>
              </div>
              <p className="px-4 py-3 text-xs text-slate-600">
                {SAMPLE_PHOTOS.counsellingSession.caption}
              </p>
            </div>

            <div className="mt-5 rounded-2xl border border-dashed border-[#0A1128]/25 bg-white p-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B87C0E] block">
                [CLIENT PLACEHOLDER — FOUNDING STORY]
              </span>
              <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                Add client-approved founding year, leadership quote, and institutional milestones
                here prior to production launch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {ETHICAL_CHARTER.map((item) => (
              <TiltCard
                key={item.code}
                spotlight="rgba(46, 196, 182, 0.14)"
                className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 shadow-xs"
              >
                <span className="font-heading text-3xl font-bold text-[#F4B942]">{item.code}</span>
                <h3 className="mt-3 font-heading text-lg font-bold text-[#0A1128]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-20 bg-white text-[#0A1128] border-y border-[#0A1128]/8">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F766E] block mb-3">
              Who We Support
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
              Tailored Conversations for Every Academic Turning Point.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                stage: 'After Class 10',
                title: 'Stream & Subject Combination Selection',
                body: 'Structured review of PCM, PCB, Commerce, and Humanities pathways aligned with realistic aptitude indicators and future degree eligibility.',
              },
              {
                icon: UserCheck,
                stage: 'After Class 12',
                title: 'Undergraduate Courses & Entrance Planning',
                body: 'Clarity across NEET, JEE, CUET, CLAT, IPMAT, and university-level portals so students compare options calmly before applying.',
              },
              {
                icon: ShieldCheck,
                stage: 'Graduates & Parents',
                title: 'Postgraduate, Career Pivot & Study Abroad',
                body: 'Objective analysis of MBA/PGDM, 3-Year LLB, B.Ed, and overseas Master’s programmes balanced against family budgets and timelines.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.stage}
                  className="rounded-3xl bg-[#F7F5F0] border border-[#0A1128]/10 p-7"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0A1128] text-[#F4B942] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    {card.stage}
                  </span>
                  <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0A1128]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{card.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Placeholders & Delhi Office */}
      <section className="py-20 md:py-28 bg-[#0A1128] text-[#F7F5F0] relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 editorial-grain" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F4B942] block mb-2">
                Counselling Team (Client Placeholders)
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold">
                People Dedicated to Your Clarity.
              </h2>
            </div>
            <span className="text-xs text-[#F7F5F0]/60">
              Replace with verified team names, portraits & credentials from client
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {TEAM_PLACEHOLDERS.map((member) => (
              <div
                key={member.role}
                className="rounded-3xl glass-navy border border-dashed border-[#F4B942]/30 p-6 space-y-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2EC4B6] block">
                  {member.role}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#F7F5F0]">{member.name}</h3>
                <p className="text-xs font-medium text-[#F4B942]">{member.credentials}</p>
                <p className="text-sm text-[#F7F5F0]/72 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Why Us Pillars + Delhi Office Strip */}
          <div className="rounded-3xl glass-navy p-7 sm:p-10 border border-[#F7F5F0]/12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2EC4B6]">
                Visit Our Delhi Office
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold">
                In-Person & Online Sessions Available by Appointment.
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 pt-2 text-sm text-[#F7F5F0]/80">
                {WHY_US_PILLARS.slice(0, 2).map((w) => (
                  <div key={w.title} className="rounded-2xl bg-white/[0.04] p-4 border border-white/8">
                    <div className="font-semibold text-[#F4B942] text-xs">{w.title}</div>
                    <p className="mt-1 text-xs text-[#F7F5F0]/72">{w.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-[#0A1128]/75 border border-white/10 p-6 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4B942] shrink-0 mt-1" />
                <span>{CONTACT_INFO.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#2EC4B6] shrink-0 mt-1" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {CONTACT_INFO.phones.map((p) => (
                    <a key={p.display} href={p.href} className="hover:text-[#F4B942]">
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="pt-2">
                <MagneticButton href="/contact" variant="gold" className="w-full">
                  <span>Schedule a Session</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
