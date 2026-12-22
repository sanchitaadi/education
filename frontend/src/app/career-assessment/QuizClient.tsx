'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  computeQuizScores,
  QUIZ_DIMENSIONS,
  QUIZ_QUESTIONS,
  RATING_CHOICES,
} from '@/data/quizData';
import { v2Api } from '@/lib/api';

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export const QuizClient: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  // Counsellor booking form attached to results
  const startedAtRef = useRef<number>(Date.now());
  const [lead, setLead] = useState({
    full_name: '',
    phone: '',
    email: '',
    student_stage: 'Class 12 Student',
    is_under_18: true,
    parent_name: '',
    consent_confirmed: false,
    parent_consent_confirmed: false,
    company_website: '',
  });
  const [leadError, setLeadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [savedCode, setSavedCode] = useState<string | null>(null);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((finished ? QUIZ_QUESTIONS.length : currentIdx + 1) / QUIZ_QUESTIONS.length) * 100);

  const { scores, topThree } = useMemo(() => computeQuizScores(answers), [answers]);

  const handleSelectRating = (value: number) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      window.setTimeout(() => setCurrentIdx((i) => i + 1), 190);
    } else {
      window.setTimeout(() => {
        startedAtRef.current = Date.now();
        setFinished(true);
      }, 220);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIdx(0);
    setFinished(false);
    setSavedCode(null);
    setLeadError(null);
  };

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);
    if (lead.company_website.trim() !== '') {
      setLeadError('Submission blocked by spam filter.');
      return;
    }
    if (lead.full_name.trim().length < 2) {
      setLeadError('Please enter your full name.');
      return;
    }
    const digits = lead.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      setLeadError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!lead.consent_confirmed) {
      setLeadError('Please confirm contact consent.');
      return;
    }
    if (lead.is_under_18 && (lead.parent_name.trim().length < 2 || !lead.parent_consent_confirmed)) {
      setLeadError('Parent or legal guardian name and consent are required for students under 18.');
      return;
    }

    setSubmitting(true);
    const res = await v2Api.submitQuizLead({
      full_name: lead.full_name.trim(),
      phone: lead.phone.trim(),
      email: lead.email.trim() || undefined,
      student_stage: lead.student_stage,
      scores,
      top_streams: topThree.map((s) => s.streamName),
      is_under_18: lead.is_under_18,
      parent_name: lead.is_under_18 ? lead.parent_name.trim() : undefined,
      consent_confirmed: lead.consent_confirmed,
      parent_consent_confirmed: lead.is_under_18 ? lead.parent_consent_confirmed : false,
      wants_counselling: true,
      company_website: lead.company_website,
      form_started_at: startedAtRef.current,
    });
    setSubmitting(false);

    if (!res.success && !res.offlineFallback) {
      setLeadError(res.message || 'Could not save right now. Please call our Delhi desk.');
      return;
    }

    setSavedCode(
      (res.report_code as string | undefined) ||
        `VEC-SC-${Math.floor(100000 + Math.random() * 900000)}`,
    );
  };

  const cx = 175;
  const cy = 175;
  const maxR = 112;
  const radarPoints = QUIZ_DIMENSIONS.map((d) => {
    const ratio = Math.max(0.16, (scores[d.key] || 0) / 100);
    const p = polar(cx, cy, maxR * ratio, d.angle);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  return (
    <section className="py-14 md:py-22 bg-[#F7F5F0] text-[#0A1128]">
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        {/* Mandatory Honest Disclaimer Banner */}
        <div
          role="note"
          className="rounded-2xl bg-[#0A1128] text-[#F7F5F0] border border-[#F4B942]/35 px-5 py-4 mb-8 flex items-start gap-3 text-xs sm:text-sm"
        >
          <AlertCircle className="w-5 h-5 text-[#F4B942] shrink-0 mt-0.5" />
          <p className="leading-relaxed text-[#F7F5F0]/88">
            <strong className="text-[#F4B942]">Indicative Self-Check Only:</strong> This 18-question
            interests and aptitude tool is an exploratory self-reflection exercise—
            <strong>not a certified psychometric test</strong>. Discuss your results with a
            qualified counsellor before finalizing stream or admission decisions.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0A1128] mb-2">
            <span>
              {finished
                ? 'Self-Check Complete (18 / 18)'
                : `Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length} • ${currentQuestion.category}`}
            </span>
            <span className="text-[#0F766E] tabular-nums">{progressPct}%</span>
          </div>
          <div
            className="w-full h-2.5 rounded-full bg-[#0A1128]/10 overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#2EC4B6] to-[#F4B942]"
            />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {!finished ? (
            <motion.div
              key={`q-${currentQuestion.id}`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.24 }}
              className="rounded-3xl bg-white border border-[#0A1128]/10 shadow-[0_20px_60px_rgba(10,17,40,0.06)] p-7 sm:p-11"
            >
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2EC4B6]/15 text-[#0F766E] mb-4">
                {currentQuestion.category} Prompt #{currentQuestion.id}
              </span>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A1128] leading-snug">
                {currentQuestion.prompt}
              </h2>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-5 gap-3">
                {RATING_CHOICES.map((choice) => {
                  const selected = answers[currentQuestion.id] === choice.value;
                  return (
                    <button
                      key={choice.value}
                      type="button"
                      onClick={() => handleSelectRating(choice.value)}
                      className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex sm:flex-col items-center justify-between sm:justify-center gap-2 ${
                        selected
                          ? 'bg-[#0A1128] text-[#F4B942] border-[#0A1128] shadow-md'
                          : 'bg-[#F7F5F0] text-[#0A1128] border-[#0A1128]/12 hover:border-[#2EC4B6] hover:bg-white'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-sm ${
                          selected ? 'bg-[#F4B942] text-[#0A1128]' : 'bg-white border border-[#0A1128]/15'
                        }`}
                      >
                        {choice.value}
                      </span>
                      <span className="text-xs font-semibold">{choice.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-[#0A1128]/10 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0A1128]/15 text-xs font-semibold text-[#0A1128] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-3">
                  {answeredCount >= 12 && (
                    <button
                      type="button"
                      onClick={() => {
                        startedAtRef.current = Date.now();
                        setFinished(true);
                      }}
                      className="text-xs font-bold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      Finish Early & View Radar →
                    </button>
                  )}
                  {answers[currentQuestion.id] !== undefined &&
                    currentIdx < QUIZ_QUESTIONS.length - 1 && (
                      <button
                        type="button"
                        onClick={() => setCurrentIdx((i) => i + 1)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1128] text-[#F4B942] text-xs font-bold cursor-pointer"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="quiz-results"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              {/* Radar + Top 3 Suggested Streams */}
              <div className="rounded-3xl bg-[#0A1128] text-[#F7F5F0] p-6 sm:p-10 border border-[#F4B942]/25 shadow-2xl grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 flex flex-col items-center">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2EC4B6] mb-3">
                    Indicative Interest & Aptitude Radar
                  </span>
                  <svg
                    viewBox="0 0 350 350"
                    className="w-full max-w-[330px] overflow-visible"
                    role="img"
                    aria-label="Radar chart displaying indicative self-check scores across six academic domains"
                  >
                    {[0.25, 0.5, 0.75, 1].map((lv) => {
                      const ring = QUIZ_DIMENSIONS.map((d) => {
                        const p = polar(cx, cy, maxR * lv, d.angle);
                        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                      }).join(' ');
                      return (
                        <polygon
                          key={lv}
                          points={ring}
                          fill="none"
                          stroke="rgba(247,245,240,0.14)"
                          strokeDasharray={lv === 1 ? undefined : '3 3'}
                        />
                      );
                    })}
                    {QUIZ_DIMENSIONS.map((d) => {
                      const end = polar(cx, cy, maxR, d.angle);
                      const lbl = polar(cx, cy, maxR + 28, d.angle);
                      return (
                        <g key={d.key}>
                          <line
                            x1={cx}
                            y1={cy}
                            x2={end.x}
                            y2={end.y}
                            stroke="rgba(247,245,240,0.12)"
                          />
                          <text
                            x={lbl.x}
                            y={lbl.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="fill-[#F7F5F0] text-[9.5px] font-semibold"
                          >
                            {d.label}
                          </text>
                        </g>
                      );
                    })}
                    <motion.polygon
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.55 }}
                      points={radarPoints}
                      fill="rgba(46, 196, 182, 0.32)"
                      stroke="#F4B942"
                      strokeWidth="2.4"
                      style={{ originX: `${cx}px`, originY: `${cy}px` }}
                    />
                  </svg>

                  <div className="w-full grid grid-cols-3 gap-2 mt-3 text-center text-xs">
                    {QUIZ_DIMENSIONS.map((d) => (
                      <div key={d.key} className="rounded-xl bg-white/[0.05] p-2">
                        <div className="font-heading font-bold text-[#F4B942]">
                          {scores[d.key]}%
                        </div>
                        <div className="text-[10px] text-[#F7F5F0]/70 truncate">{d.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4B942]">
                        Your Top 3 Suggested Streams
                      </span>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-1">
                        Explore These Pathways With a Counsellor
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs font-semibold text-[#F7F5F0]/80 hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retake</span>
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {topThree.map((stream, rank) => (
                      <div
                        key={stream.dimension}
                        className="rounded-2xl bg-[#121C3D]/85 border border-[#F7F5F0]/12 p-5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold text-[#2EC4B6] uppercase tracking-wider">
                            Suggestion #{rank + 1} • {scores[stream.dimension]}% Match Indicator
                          </span>
                          <Link
                            href={`/courses?category=${encodeURIComponent(stream.courseCategorySlug)}`}
                            className="text-xs font-semibold text-[#F4B942] hover:underline"
                          >
                            View Courses →
                          </Link>
                        </div>
                        <h3 className="font-heading text-lg font-bold text-[#F7F5F0]">
                          {stream.streamName}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#F7F5F0]/75 leading-relaxed">
                          {stream.summary}
                        </p>
                        <p className="mt-2 text-[11px] text-[#F7F5F0]/85">
                          <strong>After Class 10:</strong> {stream.after10th}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {stream.entranceExams.map((ex) => (
                            <span
                              key={ex}
                              className="px-2 py-0.5 rounded-md bg-white/[0.07] text-[10.5px] text-[#F7F5F0]"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Post-Quiz Counsellor Session Booking Form */}
              <div className="rounded-3xl bg-white border border-[#0A1128]/10 p-6 sm:p-10 shadow-xs">
                {!savedCode ? (
                  <form onSubmit={handleSaveLead} noValidate className="space-y-4">
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        value={lead.company_website}
                        onChange={(e) => setLead({ ...lead, company_website: e.target.value })}
                      />
                    </div>

                    <div className="flex items-center gap-2 text-[#0F766E] text-xs font-semibold uppercase tracking-[0.2em]">
                      <Sparkles className="w-4 h-4" />
                      <span>Next Step — Review With a Human Counsellor</span>
                    </div>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A1128]">
                      Book a Free Session to Interpret Your 3 Suggested Streams
                    </h3>
                    <p className="text-sm text-slate-600">
                      Share your details below so our Delhi counsellor receives your radar chart
                      summary ahead of your conversation.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-4 pt-2">
                      <input
                        type="text"
                        required
                        placeholder="Student / Parent Full Name *"
                        value={lead.full_name}
                        onChange={(e) => setLead({ ...lead, full_name: e.target.value })}
                        className="rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-4 py-3 text-sm"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp *"
                        value={lead.phone}
                        onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                        className="rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-4 py-3 text-sm"
                      />
                      <select
                        value={lead.student_stage}
                        onChange={(e) => {
                          const v = e.target.value;
                          setLead({
                            ...lead,
                            student_stage: v,
                            is_under_18: v.includes('Class 10') || v.includes('Class 12'),
                          });
                        }}
                        className="rounded-xl bg-[#F7F5F0] border border-[#0A1128]/15 px-4 py-3 text-sm"
                      >
                        <option>Class 10 Student</option>
                        <option>Class 12 Student</option>
                        <option>Graduate</option>
                        <option>Parent / Guardian</option>
                      </select>
                    </div>

                    <div className="rounded-2xl bg-[#F7F5F0] border border-[#0A1128]/10 p-4 space-y-3 text-xs text-[#0A1128]/85">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={lead.is_under_18}
                          onChange={(e) => setLead({ ...lead, is_under_18: e.target.checked })}
                          className="mt-0.5 accent-[#2EC4B6]"
                        />
                        <span>
                          <strong>Student is under 18 years old</strong> (parent/guardian consent
                          required).
                        </span>
                      </label>

                      {lead.is_under_18 && (
                        <div className="pl-6 space-y-2 border-l-2 border-[#2EC4B6]">
                          <input
                            type="text"
                            required
                            placeholder="Parent / Legal Guardian Full Name *"
                            value={lead.parent_name}
                            onChange={(e) => setLead({ ...lead, parent_name: e.target.value })}
                            className="w-full rounded-xl bg-white border border-[#0A1128]/15 px-4 py-2.5 text-sm"
                          />
                          <label className="flex items-start gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={lead.parent_consent_confirmed}
                              onChange={(e) =>
                                setLead({ ...lead, parent_consent_confirmed: e.target.checked })
                              }
                              className="mt-0.5 accent-[#F4B942]"
                            />
                            <span>
                              I confirm parent / legal guardian consent for this student’s
                              self-check submission and counselling session. *
                            </span>
                          </label>
                        </div>
                      )}

                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={lead.consent_confirmed}
                          onChange={(e) =>
                            setLead({ ...lead, consent_confirmed: e.target.checked })
                          }
                          className="mt-0.5 accent-[#F4B942]"
                        />
                        <span>
                          I consent to Vision Educational Consultancy contacting me regarding this
                          indicative self-check and counselling request. *
                        </span>
                      </label>
                    </div>

                    {leadError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700"
                      >
                        {leadError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#0A1128] hover:bg-[#172552] text-[#F4B942] text-sm font-bold cursor-pointer disabled:opacity-60"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>Book Free Counsellor Review</span>
                    </button>
                  </form>
                ) : (
                  <div className="py-6 text-center" role="status" aria-live="polite">
                    <CheckCircle2 className="w-10 h-10 text-[#0F766E] mx-auto mb-3" />
                    <h3 className="font-heading text-2xl font-bold text-[#0A1128]">
                      Self-Check Saved & Session Requested
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#B87C0E]">
                      Reference: {savedCode}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                      Our Delhi counsellor will review your top 3 streams and reach out on{' '}
                      <strong>{lead.phone}</strong>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
