'use client';

import React, { useRef, useState } from 'react';
import { CheckCircle2, Loader2, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '@/data/siteData';
import { v2Api } from '@/lib/api';

interface EnquiryFormProps {
  source?: string;
  defaultInterest?: string;
  theme?: 'dark' | 'light';
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  source = 'home_enquiry',
  defaultInterest = 'Class 10 / 12 Stream Guidance',
  theme = 'dark',
}) => {
  const startedAtRef = useRef<number>(Date.now());
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    student_stage: 'Class 12 Student',
    interest_area: defaultInterest,
    message: '',
    is_under_18: false,
    parent_name: '',
    consent_confirmed: false,
    parent_consent_confirmed: false,
    company_website: '', // honeypot spam trap
  });

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const isLight = theme === 'light';

  const validate = (): string | null => {
    if (form.company_website.trim() !== '') {
      return 'Submission rejected by spam filter.';
    }
    if (Date.now() - startedAtRef.current < 1800) {
      return 'Please review your details briefly before submitting.';
    }
    if (form.full_name.trim().length < 2) {
      return 'Please enter the student or parent full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address or leave it blank.';
    }
    if (!form.consent_confirmed) {
      return 'Please confirm consent for Vision Educational Consultancy to contact you.';
    }
    if (form.is_under_18) {
      if (form.parent_name.trim().length < 2) {
        return 'Please enter the parent or legal guardian name for students under 18.';
      }
      if (!form.parent_consent_confirmed) {
        return 'Parent or legal guardian consent is required for students under 18.';
      }
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const validationErr = validate();
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setSubmitting(true);
    const res = await v2Api.submitEnquiry({
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      student_stage: form.student_stage,
      interest_area: form.interest_area,
      message: form.message.trim() || undefined,
      is_under_18: form.is_under_18,
      parent_name: form.is_under_18 ? form.parent_name.trim() : undefined,
      consent_confirmed: form.consent_confirmed,
      parent_consent_confirmed: form.is_under_18 ? form.parent_consent_confirmed : false,
      company_website: form.company_website,
      form_started_at: startedAtRef.current,
      source,
    });
    setSubmitting(false);

    if (!res.success && !res.offlineFallback) {
      setError(res.message || 'Unable to submit right now. Please call our Delhi desk directly.');
      return;
    }

    const ref =
      (res.reference_id as string | undefined) ||
      `VEC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ref);
  };

  const inputCls = isLight
    ? 'w-full rounded-xl bg-white border border-[#0A1128]/15 px-4 py-3 text-sm text-[#0A1128] placeholder:text-slate-400 focus:border-[#0A1128]'
    : 'w-full rounded-xl bg-[#0A1128]/75 border border-[#F7F5F0]/15 px-4 py-3 text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/40 focus:border-[#F4B942]';

  const labelCls = isLight
    ? 'block text-xs font-semibold text-[#0A1128]/80 mb-1.5'
    : 'block text-xs font-semibold text-[#F7F5F0]/80 mb-1.5';

  const waHref = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Vision Educational Consultancy, I would like to book a free counselling session (${form.interest_area}). Name: ${form.full_name || 'Student/Parent'}`,
  )}`;

  if (submittedRef) {
    return (
      <div
        className={`rounded-3xl p-8 text-center border ${
          isLight
            ? 'bg-white border-[#2EC4B6]/40 text-[#0A1128]'
            : 'glass-navy border-[#2EC4B6]/40 text-[#F7F5F0]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#2EC4B6]/18 border border-[#2EC4B6]/40 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7 text-[#2EC4B6]" />
        </div>
        <h3 className="font-heading text-2xl font-bold">Enquiry Received</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#F4B942]">
          Reference ID: {submittedRef}
        </p>
        <p className={`mt-3 text-sm max-w-md mx-auto leading-relaxed ${isLight ? 'text-slate-600' : 'text-[#F7F5F0]/75'}`}>
          Thank you, <strong>{form.full_name}</strong>. A counsellor from our Mayur Vihar Phase 1,
          Delhi office will reach out on <strong>{form.phone}</strong>.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2EC4B6] text-[#0A1128] text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              startedAtRef.current = Date.now();
              setSubmittedRef(null);
            }}
            className={`px-5 py-3 rounded-full border text-xs font-semibold cursor-pointer ${
              isLight ? 'border-[#0A1128]/20 text-[#0A1128]' : 'border-white/20 text-[#F7F5F0]'
            }`}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam trap (hidden from real users & screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${source}-hp`}>Leave blank</label>
        <input
          id={`${source}-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company_website}
          onChange={(e) => setForm({ ...form, company_website: e.target.value })}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-name`} className={labelCls}>
            Student / Parent Full Name *
          </label>
          <input
            id={`${source}-name`}
            type="text"
            required
            placeholder="e.g., Rohan Verma"
            value={form.full_name}
            onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${source}-phone`} className={labelCls}>
            Phone / WhatsApp Number *
          </label>
          <input
            id={`${source}-phone`}
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-email`} className={labelCls}>
            Email Address (Optional)
          </label>
          <input
            id={`${source}-email`}
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${source}-stage`} className={labelCls}>
            Current Academic Stage
          </label>
          <select
            id={`${source}-stage`}
            value={form.student_stage}
            onChange={(e) => {
              const stage = e.target.value;
              const autoUnder18 = stage.includes('Class 10') || stage.includes('Class 12');
              setForm({ ...form, student_stage: stage, is_under_18: autoUnder18 });
            }}
            className={inputCls}
          >
            <option>Class 10 Student (Stream Selection)</option>
            <option>Class 12 Student</option>
            <option>Graduate / Postgraduate Aspirant</option>
            <option>Parent / Legal Guardian</option>
            <option>Institution / Facility Procurement</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-interest`} className={labelCls}>
          Area of Counselling Interest
        </label>
        <select
          id={`${source}-interest`}
          value={form.interest_area}
          onChange={(e) => setForm({ ...form, interest_area: e.target.value })}
          className={inputCls}
        >
          <option>Class 10 / 12 Stream Guidance</option>
          <option>Medical Admissions Guidance (NEET)</option>
          <option>Engineering Admissions Guidance</option>
          <option>Management / MBA / BBA / BCA</option>
          <option>Law & Education Courses</option>
          <option>Study Abroad Advisory</option>
          <option>Review Career Assessment Results</option>
          <option>Cleanliness &amp; Hygiene — Institutional Supply</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${source}-msg`} className={labelCls}>
          Questions or Academic Goals (Optional)
        </label>
        <textarea
          id={`${source}-msg`}
          rows={3}
          placeholder="Share subjects, entrance exam plans, or questions you want to discuss..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={`${inputCls} resize-none`}
        />
      </div>

      {/* Consent & Under-18 Parent Consent Gate */}
      <div
        className={`rounded-2xl p-4 space-y-3 border text-xs ${
          isLight
            ? 'bg-[#F7F5F0] border-[#0A1128]/12 text-[#0A1128]/85'
            : 'bg-[#0A1128]/60 border-[#F7F5F0]/12 text-[#F7F5F0]/80'
        }`}
      >
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={form.is_under_18}
            onChange={(e) => setForm({ ...form, is_under_18: e.target.checked })}
            className="mt-0.5 accent-[#2EC4B6]"
          />
          <span>
            <strong>Student is under 18 years old</strong> (requires parent / legal guardian consent
            below).
          </span>
        </label>

        {form.is_under_18 && (
          <div className="pl-6 space-y-2.5 pt-1 border-l-2 border-[#2EC4B6]/50">
            <input
              type="text"
              required
              placeholder="Parent / Legal Guardian Full Name *"
              value={form.parent_name}
              onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
              className={inputCls}
            />
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.parent_consent_confirmed}
                onChange={(e) =>
                  setForm({ ...form, parent_consent_confirmed: e.target.checked })
                }
                className="mt-0.5 accent-[#F4B942]"
              />
              <span>
                I confirm that I am the parent / legal guardian (or have explicit parent consent) to
                share these academic enquiry details with Vision Educational Consultancy. *
              </span>
            </label>
          </div>
        )}

        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent_confirmed}
            onChange={(e) => setForm({ ...form, consent_confirmed: e.target.checked })}
            className="mt-0.5 accent-[#F4B942]"
          />
          <span>
            I consent to Vision Educational Consultancy contacting me by phone, WhatsApp, or email
            regarding my counselling enquiry. *
          </span>
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-500/15 border border-red-400/40 px-4 py-3 text-xs font-medium text-red-300"
        >
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 min-w-[210px] inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#F4B942] hover:bg-[#FAD06C] text-[#0A1128] text-sm font-bold shadow-[0_12px_32px_rgba(244,185,66,0.28)] transition-all cursor-pointer disabled:opacity-60"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{submitting ? 'Submitting...' : 'Request Free Counselling'}</span>
        </button>

        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full border text-xs font-bold transition-colors ${
            isLight
              ? 'border-[#0A1128]/20 text-[#0A1128] hover:border-[#2EC4B6] hover:text-[#0F766E]'
              : 'border-[#2EC4B6]/45 bg-[#2EC4B6]/10 text-[#2EC4B6] hover:bg-[#2EC4B6]/20'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      <p className={`flex items-center gap-1.5 text-[11px] ${isLight ? 'text-slate-500' : 'text-[#F7F5F0]/50'}`}>
        <ShieldCheck className="w-3.5 h-3.5 text-[#2EC4B6]" />
        <span>Protected by server-side validation & anti-spam checks. We never sell student data.</span>
      </p>
    </form>
  );
};
