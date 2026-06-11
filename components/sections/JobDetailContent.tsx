'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, MapPin, Users, Briefcase, Paperclip, ArrowRight } from 'lucide-react';
import type { Job } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  job: Job;
}

const INPUT_CLASS =
  'w-full bg-transparent px-0 py-3 font-sans text-base text-[var(--color-luxe-ink)] placeholder:text-[var(--color-luxe-quiet)] focus:outline-none transition-colors duration-500';
const INPUT_WRAP_STYLE: React.CSSProperties = {
  borderBottom: '1px solid var(--color-luxe-hairline)',
};
const LABEL_CLASS =
  'font-mono text-[0.6rem] tracking-[0.3em] uppercase block mb-3';
const LABEL_STYLE: React.CSSProperties = { color: 'var(--color-brand-gold)' };
const ERROR_CLASS = 'font-sans text-xs mt-1.5';
const ERROR_STYLE: React.CSSProperties = { color: '#c97b5c' };

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function JobDetailContent({ job }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', cover_letter: '' });
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    setCvError('');
    if (!file) { setCvFile(null); return; }
    if (file.type !== 'application/pdf') {
      setCvError('CV must be a PDF file');
      setCvFile(null);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setCvError('CV must be smaller than 5 MB');
      setCvFile(null);
      e.target.value = '';
      return;
    }
    setCvFile(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const data = new FormData();
      data.append('job_id', job.slug);
      data.append('name', form.name);
      data.append('email', form.email);
      data.append('phone', form.phone);
      data.append('cover_letter', form.cover_letter);
      if (cvFile) data.append('cv_file', cvFile);

      const res = await fetch('/api/apply', { method: 'POST', body: data });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please write to us at support@humancreative.id');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        <motion.div
          className="absolute top-0 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.7, ease }}
            className="mb-12"
          >
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.3em] uppercase transition-colors duration-500 hover:text-brand-gold"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={1.2} />
              Careers
            </Link>
          </motion.div>

          {/* Job title */}
          <motion.h1
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 1, ease }}
            className="font-display font-light leading-[1.05] tracking-tight mb-8 md:mb-10"
            style={{ fontSize: 'clamp(2rem, 7vw, 5.5rem)', color: 'var(--color-luxe-ink)' }}
          >
            {job.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease }}
            className="flex flex-wrap items-center gap-5 pt-6"
            style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
          >
            <span
              className="inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.3em] uppercase"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <Users className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
              {job.department}
            </span>
            <span
              className="inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.3em] uppercase"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
              {job.location}
            </span>
            <span
              className="inline-flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.3em] uppercase"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <Briefcase className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
              {job.employment_type.replace('-', ' ')}
            </span>
            <span
              className="font-mono text-[0.6rem] tracking-[0.25em] uppercase px-2.5 py-1"
              style={{
                color: 'var(--color-brand-gold)',
                border: '1px solid rgba(203,164,71,0.3)',
                background: 'rgba(203,164,71,0.06)',
              }}
            >
              {job.open_positions} position{job.open_positions !== 1 ? 's' : ''} open
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Description (pull-quote) ───────────────────── */}
      <section
        className="py-section-md relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg-soft)', borderTop: '1px solid var(--color-luxe-hairline)', borderBottom: '1px solid var(--color-luxe-hairline)' }}
      >
        <motion.div
          className="absolute -top-32 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.08) 0%, transparent 70%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12">
            <div
              className="lg:col-span-10 pl-8 md:pl-12"
              style={{ borderLeft: '1px solid rgba(203,164,71,0.4)' }}
            >
              <motion.p
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease }}
                className="font-display italic font-light leading-[1.15] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', color: 'var(--color-luxe-ink)' }}
              >
                &ldquo;{job.description.replace(/<[^>]+>/g, '').trim()}&rdquo;
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Role at a glance ──── */}
      {(() => {
        const cols = [
          { title: 'Responsibilities', items: job.responsibilities ?? [] },
          { title: 'Must Have', items: job.must_have ?? [] },
          { title: 'Nice to have', items: job.nice_to_have ?? [] },
        ].filter((c) => c.items.length > 0);
        if (cols.length === 0) return null;
        return (
          <section
            className="py-section-md relative overflow-hidden"
            style={{ background: 'var(--color-luxe-bg)' }}
          >
            <motion.div
              className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(203,164,71,0.08) 0%, transparent 70%)',
                willChange: 'transform, opacity',
              }}
              animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity }}
              aria-hidden
            />

            <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
              {/* Eyebrow + headline */}
              <div className="grid lg:grid-cols-12 gap-10 mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-15%' }}
                  transition={{ duration: 0.9, ease }}
                  className="lg:col-span-7"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
                    <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                      Role at a glance
                    </span>
                  </div>
                  <h2
                    className="font-display font-light leading-[1.1] tracking-tight"
                    style={{ fontSize: 'clamp(1.5rem, 4.2vw, 3.5rem)', color: 'var(--color-luxe-ink)' }}
                  >
                    What you&apos;ll{' '}
                    <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>bring.</span>
                  </h2>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-15%' }}
                  transition={{ delay: 0.2, duration: 0.9, ease }}
                  className="lg:col-span-5 lg:pt-12 font-sans text-base leading-[1.75]"
                  style={{ color: 'var(--color-luxe-body)' }}
                >
                  A breakdown of what the role asks of you — what you&apos;ll own, what we need from day one, and what would set you apart.
                </motion.p>
              </div>

              {/* Hairline-divided 3-column — contract clause treatment */}
              <div
                className={`grid gap-px ${cols.length === 3 ? 'lg:grid-cols-3' : cols.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-1'}`}
                style={{ background: 'rgba(203,164,71,0.35)' }}
              >
                {cols.map((col, ci) => {
                  // Column metadata — labels are legal/HR semantic equivalents; asides paraphrased from intro paragraph above
                  const COL_META = [
                    { numeral: 'I', label: 'Principal duties', aside: "What you'll own." },
                    { numeral: 'II', label: 'Minimum requisites', aside: 'From day one.' },
                    { numeral: 'III', label: 'Supplementary qualifications', aside: 'What sets you apart.' },
                  ];
                  const meta = COL_META[ci] ?? { numeral: `${ci + 1}`, label: '', aside: '' };
                  return (
                    <motion.div
                      key={col.title}
                      initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      viewport={{ once: true, margin: '-10%' }}
                      transition={{ delay: ci * 0.12, duration: 0.9, ease }}
                      className="relative flex flex-col overflow-hidden"
                      style={{ background: 'var(--color-luxe-elevated)' }}
                    >
                      {/* Ghost watermark numeral — deep background */}
                      <span
                        className="absolute -bottom-12 -right-4 font-display font-light leading-none select-none pointer-events-none"
                        style={{ fontSize: 'clamp(11rem, 22vw, 18rem)', color: 'rgba(203,164,71,0.04)' }}
                        aria-hidden
                      >
                        {meta.numeral}
                      </span>

                      {/* Article designation strip — legal-document feel */}
                      <div
                        className="relative flex items-center gap-3 px-6 sm:px-8 py-4"
                        style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
                      >
                        <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase shrink-0" style={{ color: 'var(--color-brand-gold)' }}>
                          Art. {meta.numeral}
                        </span>
                        <span className="flex-1 h-px min-w-4" style={{ background: 'rgba(203,164,71,0.25)' }} />
                        <span className="font-mono text-[0.55rem] tracking-[0.25em] uppercase shrink-0 truncate" style={{ color: 'rgba(203,164,71,0.5)' }}>
                          {meta.label}
                        </span>
                      </div>

                      {/* Column header — title + italic aside */}
                      <div className="relative px-6 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-7">
                        <h3
                          className="font-display font-light leading-[1.05] tracking-tight mb-3"
                          style={{ fontSize: 'clamp(1.5rem, 2.2vw, 1.875rem)', color: 'var(--color-luxe-ink)' }}
                        >
                          {col.title}
                        </h3>
                        <p
                          className="font-display italic font-light text-sm md:text-base leading-snug"
                          style={{ color: 'var(--color-brand-gold)' }}
                        >
                          &mdash; {meta.aside}
                        </p>
                        <span
                          className="block w-10 h-px mt-6"
                          style={{ background: 'var(--color-brand-gold)' }}
                        />
                      </div>

                      {/* Clauses — § prefixed items */}
                      <ul className="relative flex-1 flex flex-col" style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}>
                        {col.items.map((item, i) => (
                          <li
                            key={i}
                            className="group relative grid grid-cols-[auto_auto_1fr] items-baseline gap-3 sm:gap-4 px-6 sm:px-8 py-5 transition-[padding] duration-500 hover:pl-7 sm:hover:pl-10"
                            style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
                          >
                            <span
                              className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                              style={{ background: 'var(--color-brand-gold)' }}
                              aria-hidden
                            />
                            <span
                              className="font-display italic shrink-0 leading-none transition-colors duration-500 group-hover:text-brand-gold"
                              style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.1rem' }}
                              aria-hidden
                            >
                              §
                            </span>
                            <span
                              className="font-mono text-[0.6rem] tracking-[0.2em] shrink-0 transition-colors duration-500 group-hover:text-brand-gold"
                              style={{ color: 'rgba(203,164,71,0.55)' }}
                            >
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <p
                              className="font-sans text-sm leading-[1.7] transition-colors duration-500"
                              style={{ color: 'var(--color-luxe-body)' }}
                            >
                              {item}
                            </p>
                          </li>
                        ))}
                      </ul>

                      {/* Closure ornament */}
                      <div
                        className="relative flex items-center justify-center gap-3 px-6 py-4"
                        style={{ background: 'var(--color-luxe-bg-soft)' }}
                      >
                        <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                        <span className="font-display italic font-light text-[0.7rem]" style={{ color: 'var(--color-luxe-muted)' }}>
                          closure of article {meta.numeral.toLowerCase()}
                        </span>
                        <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })()}

      {/* ── Requirements (legacy fallback) ─────────────────────────────── */}
      {(!job.responsibilities?.length && !job.must_have?.length && !job.nice_to_have?.length) && job.requirements && job.requirements.length > 0 && (
        <section
          className="py-section-md"
          style={{ background: 'var(--color-luxe-bg)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, ease }}
              className="flex items-center gap-4 mb-14"
            >
              <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                What we look for
              </span>
            </motion.div>

            <div style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}>
              {job.requirements.map((req, i) => (
                <motion.div
                  key={req}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.7, ease }}
                  className="group relative grid grid-cols-[auto_1fr] items-center gap-6 md:gap-10 py-6 transition-[padding] duration-500 hover:pl-4"
                  style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
                >
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'var(--color-brand-gold)' }}
                  />
                  <span
                    className="font-display font-light text-2xl leading-none shrink-0 w-10 transition-colors duration-500 group-hover:text-brand-gold"
                    style={{ color: 'rgba(203,164,71,0.5)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p
                    className="font-display font-light"
                    style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)', color: 'var(--color-luxe-ink)' }}
                  >
                    {req}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Apply section ───────────────────────────────────── */}
      <section
        className="py-section-md"
        style={{ background: 'var(--color-luxe-bg-soft)', borderTop: '1px solid var(--color-luxe-hairline)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">

          {/* Section intro — continuation of contract */}
          <motion.div
            initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease }}
            className="mb-14 md:mb-20 max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                Make your application
              </span>
            </div>
            <h2
              className="font-display font-light leading-[1.1] tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--color-luxe-ink)' }}
            >
              The candidate&apos;s{' '}
              <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>
                covenant.
              </span>
            </h2>
          </motion.div>

          {/* Two contract panels — Art. IV + Art. V */}
          <div className="grid lg:grid-cols-12 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>

            {/* ── Art. IV — Application form ── */}
            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.95, ease }}
              className="lg:col-span-7 relative flex flex-col overflow-hidden"
              style={{ background: 'var(--color-luxe-elevated)' }}
            >
              {/* Ghost watermark */}
              <span
                className="absolute -bottom-12 -right-6 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: 'clamp(13rem, 26vw, 22rem)', color: 'rgba(203,164,71,0.04)' }}
                aria-hidden
              >
                IV
              </span>

              {/* Top strip */}
              <div
                className="relative flex items-center gap-3 px-6 sm:px-8 md:px-10 py-4"
                style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
              >
                <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase shrink-0" style={{ color: 'var(--color-brand-gold)' }}>
                  Art. IV
                </span>
                <span className="flex-1 h-px min-w-4" style={{ background: 'rgba(203,164,71,0.25)' }} />
                <span className="font-mono text-[0.55rem] tracking-[0.25em] uppercase shrink-0 truncate" style={{ color: 'rgba(203,164,71,0.5)' }}>
                  Covenant of candidate
                </span>
              </div>

              {/* Panel header */}
              <div className="relative px-6 sm:px-8 md:px-10 pt-8 sm:pt-10 pb-6">
                <h3
                  className="font-display font-light leading-[1.05] tracking-tight mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                >
                  Application
                </h3>
                <p
                  className="font-display italic font-light text-sm md:text-base leading-snug"
                  style={{ color: 'var(--color-brand-gold)' }}
                >
                  &mdash; Your turn, in writing.
                </p>
                <span className="block w-10 h-px mt-6" style={{ background: 'var(--color-brand-gold)' }} />
              </div>

              {/* Form body */}
              <div
                className="relative px-6 sm:px-8 md:px-10 py-8 md:py-10 flex-1"
                style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
              >
                {submitted ? (
                  <div className="text-center py-6 md:py-10">
                    <div className="w-12 h-px mx-auto mb-8" style={{ background: 'var(--color-brand-gold)' }} />
                    <p
                      className="font-display italic font-light leading-tight mb-4"
                      style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                    >
                      Application received.
                    </p>
                    <p className="font-sans text-base max-w-md mx-auto" style={{ color: 'var(--color-luxe-muted)' }}>
                      Thank you for applying. We will be in touch.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                      <div style={INPUT_WRAP_STYLE}>
                        <label className={LABEL_CLASS} style={LABEL_STYLE}>
                          <span className="font-display italic not-uppercase tracking-normal mr-2" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                          01 — Full Name *
                        </label>
                        <input
                          name="name"
                          type="text"
                          required
                          minLength={2}
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div style={INPUT_WRAP_STYLE}>
                        <label className={LABEL_CLASS} style={LABEL_STYLE}>
                          <span className="font-display italic not-uppercase tracking-normal mr-2" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                          02 — Email *
                        </label>
                        <input
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div style={INPUT_WRAP_STYLE}>
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        <span className="font-display italic not-uppercase tracking-normal mr-2" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                        03 — Phone Number
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+62 8xx-xxxx-xxxx"
                        className={INPUT_CLASS}
                      />
                    </div>

                    {/* CV Upload */}
                    <div>
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        <span className="font-display italic not-uppercase tracking-normal mr-2" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                        04 — CV / Resume{' '}
                        <span className="normal-case tracking-normal" style={{ color: 'var(--color-luxe-quiet)' }}>
                          (PDF, max 5 MB)
                        </span>
                      </label>
                      <label
                        htmlFor="cv_file"
                        className="flex items-center gap-3 w-full px-4 py-3 cursor-pointer transition-colors duration-500 hover:bg-[rgba(203,164,71,0.04)]"
                        style={{ border: '1px solid var(--color-luxe-hairline)' }}
                      >
                        <Paperclip className="w-4 h-4 shrink-0" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
                        <span className="font-sans text-sm truncate" style={{ color: 'var(--color-luxe-muted)' }}>
                          {cvFile ? cvFile.name : 'Upload your CV'}
                        </span>
                      </label>
                      <input
                        id="cv_file"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                      {cvError && <p className={ERROR_CLASS} style={ERROR_STYLE}>{cvError}</p>}
                    </div>

                    <div style={INPUT_WRAP_STYLE}>
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        <span className="font-display italic not-uppercase tracking-normal mr-2" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                        05 — Cover Letter *
                      </label>
                      <textarea
                        name="cover_letter"
                        required
                        minLength={20}
                        rows={6}
                        value={form.cover_letter}
                        onChange={handleChange}
                        placeholder="Tell us about yourself and why you might suit this role…"
                        className={`${INPUT_CLASS} resize-none`}
                      />
                    </div>

                    {error && (
                      <p className="font-sans text-sm" style={ERROR_STYLE}>{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)] disabled:opacity-60 disabled:pointer-events-none"
                      style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
                    >
                      <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
                        {submitting ? 'Sending…' : 'Sign & submit'}
                      </span>
                      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
                  </form>
                )}
              </div>

              {/* Closure ornament */}
              <div
                className="relative flex items-center justify-center gap-3 px-6 py-4 mt-auto"
                style={{ background: 'var(--color-luxe-bg-soft)' }}
              >
                <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                <span className="font-display italic font-light text-[0.7rem]" style={{ color: 'var(--color-luxe-muted)' }}>
                  closure of article iv
                </span>
                <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
              </div>
            </motion.div>

            {/* ── Art. V — Correspondence sidebar ── */}
            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: 0.15, duration: 0.95, ease }}
              className="lg:col-span-5 relative flex flex-col overflow-hidden"
              style={{ background: 'var(--color-luxe-elevated)' }}
            >
              {/* Ghost watermark */}
              <span
                className="absolute -bottom-10 -right-2 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: 'clamp(11rem, 22vw, 18rem)', color: 'rgba(203,164,71,0.05)' }}
                aria-hidden
              >
                V
              </span>

              {/* Top strip */}
              <div
                className="relative flex items-center gap-3 px-6 sm:px-8 md:px-10 py-4"
                style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
              >
                <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase shrink-0" style={{ color: 'var(--color-brand-gold)' }}>
                  Art. V
                </span>
                <span className="flex-1 h-px min-w-4" style={{ background: 'rgba(203,164,71,0.25)' }} />
                <span className="font-mono text-[0.55rem] tracking-[0.25em] uppercase shrink-0 truncate" style={{ color: 'rgba(203,164,71,0.5)' }}>
                  Correspondence
                </span>
              </div>

              {/* Panel header */}
              <div className="relative px-6 sm:px-8 md:px-10 pt-8 sm:pt-10 pb-6">
                <h3
                  className="font-display font-light leading-[1.05] tracking-tight mb-3"
                  style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                >
                  Questions?
                </h3>
                <p
                  className="font-display italic font-light text-sm md:text-base leading-snug"
                  style={{ color: 'var(--color-brand-gold)' }}
                >
                  &mdash; Personally answered.
                </p>
                <span className="block w-10 h-px mt-6" style={{ background: 'var(--color-brand-gold)' }} />
              </div>

              {/* Sidebar body */}
              <div
                className="relative px-6 sm:px-8 md:px-10 py-8 md:py-10 flex-1"
                style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
              >
                <p
                  className="font-display italic font-light leading-normal mb-10"
                  style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', color: 'var(--color-luxe-body)' }}
                >
                  Write or call us directly. We will respond personally — no auto-replies, no junior associates.
                </p>

                <div className="space-y-7">
                  {/* Email */}
                  <div>
                    <p className="font-mono text-[0.55rem] tracking-[0.3em] uppercase mb-2 flex items-center gap-2" style={{ color: 'rgba(203,164,71,0.55)' }}>
                      <span className="font-display italic not-uppercase tracking-normal" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                      By electronic mail
                    </p>
                    <a
                      href="mailto:support@humancreative.id"
                      className="block font-mono text-[0.75rem] tracking-[0.2em] transition-colors duration-500 hover:text-brand-gold"
                      style={{ color: 'var(--color-luxe-ink)' }}
                    >
                      support@humancreative.id
                    </a>
                  </div>

                  {/* Phone */}
                  <div>
                    <p className="font-mono text-[0.55rem] tracking-[0.3em] uppercase mb-2 flex items-center gap-2" style={{ color: 'rgba(203,164,71,0.55)' }}>
                      <span className="font-display italic not-uppercase tracking-normal" style={{ color: 'rgba(203,164,71,0.55)', fontSize: '1.05em' }}>§</span>
                      By telephone
                    </p>
                    <a
                      href="tel:+6287833219823"
                      className="block font-mono text-[0.75rem] tracking-[0.2em] transition-colors duration-500 hover:text-brand-gold"
                      style={{ color: 'var(--color-luxe-ink)' }}
                    >
                      +62 878-3321-9823
                    </a>
                  </div>
                </div>
              </div>

              {/* Closure ornament */}
              <div
                className="relative flex items-center justify-center gap-3 px-6 py-4 mt-auto"
                style={{ background: 'var(--color-luxe-bg-soft)' }}
              >
                <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                <span className="font-display italic font-light text-[0.7rem]" style={{ color: 'var(--color-luxe-muted)' }}>
                  closure of article v
                </span>
                <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
