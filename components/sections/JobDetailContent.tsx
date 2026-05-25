'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, MapPin, Users, Briefcase, Paperclip } from 'lucide-react';
import type { Job } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  job: Job;
}

const INPUT_CLASS =
  'w-full border border-ink-200 bg-paper rounded-lg px-4 py-3 font-sans text-base text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-brand-gold transition-colors duration-200';
const LABEL_CLASS =
  'font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2';
const ERROR_CLASS = 'font-sans text-xs text-error mt-1.5';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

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
      setError('Something went wrong. Please email us at support@humancreative.id');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.5, ease }}
            className="mb-10"
          >
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-400 hover:text-brand-gold transition-colors duration-200"
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={1.5} />
              Careers
            </Link>
          </motion.div>

          {/* Job title */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease }}
            className="font-display font-normal text-ink-900 leading-none tracking-tight mb-10"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
          >
            {job.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-5 border-t border-ink-100 pt-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-ink-500">
              <Users className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              {job.department}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-ink-500">
              <MapPin className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-ink-500">
              <Briefcase className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              {job.employment_type.replace('-', ' ')}
            </span>
            <span className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-brand-gold-deep border border-brand-gold/30 bg-brand-gold-tint/50 px-2.5 py-1 rounded-full">
              {job.open_positions} position{job.open_positions !== 1 ? 's' : ''} open
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── Description (dark pull-quote) ───────────────────── */}
      <section className="py-section-md bg-ink-900 border-y border-ink-700 relative overflow-hidden">
        <div
          className="absolute -top-16 left-0 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.08) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-10 border-l-2 border-brand-gold/30 pl-8 md:pl-12">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease }}
                className="font-display italic font-normal text-paper leading-[1.1] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
              >
                &ldquo;{job.description}&rdquo;
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Requirements ────────────────────────────────────── */}
      {job.requirements && job.requirements.length > 0 && (
        <section
          className="py-section-md"
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 mb-12"
            >
              <span className="w-8 h-px bg-brand-gold block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                What we look for
              </span>
            </motion.div>

            <div className="border-t border-ink-200">
              {job.requirements.map((req, i) => (
                <motion.div
                  key={req}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease }}
                  className="group relative flex items-center gap-6 md:gap-10 py-6 border-b border-ink-200 hover:pl-4 transition-[padding] duration-200"
                >
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <span className="font-mono text-[0.7rem] tracking-[0.15em] text-brand-gold/40 group-hover:text-brand-gold shrink-0 w-6 transition-colors duration-200">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p
                    className="font-display font-normal text-ink-900"
                    style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)' }}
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
        className="py-section-md border-t border-ink-200"
        style={{ background: 'linear-gradient(160deg, #f7efd9 0%, #faf8f3 40%)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.6, ease }}
            className="flex items-center gap-3 mb-12"
          >
            <span className="w-8 h-px bg-brand-gold block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
              Apply Now
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Form — col 1-7 */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="lg:col-span-7"
            >
              {submitted ? (
                <div className="border border-brand-gold/20 bg-paper-pure rounded-2xl p-10 text-center">
                  <div className="w-8 h-px bg-brand-gold mx-auto mb-6" />
                  <p
                    className="font-display font-normal text-ink-900 leading-tight mb-3"
                    style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                  >
                    Application received.
                  </p>
                  <p className="font-sans text-base text-ink-500">
                    Thank you for applying. We&apos;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className={LABEL_CLASS}>
                        Full Name <span className="text-brand-gold">*</span>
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
                    <div>
                      <label className={LABEL_CLASS}>
                        Email <span className="text-brand-gold">*</span>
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

                  <div>
                    <label className={LABEL_CLASS}>Phone Number</label>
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
                    <label className={LABEL_CLASS}>
                      CV / Resume{' '}
                      <span className="normal-case tracking-normal text-ink-300">
                        (PDF, max 5 MB)
                      </span>
                    </label>
                    <label
                      htmlFor="cv_file"
                      className="flex items-center gap-3 w-full border border-ink-200 bg-paper rounded-lg px-4 py-3 cursor-pointer hover:border-brand-gold transition-colors duration-200"
                    >
                      <Paperclip className="w-4 h-4 text-brand-gold/60 shrink-0" strokeWidth={1.5} />
                      <span className="font-sans text-sm text-ink-500 truncate">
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
                    {cvError && <p className={ERROR_CLASS}>{cvError}</p>}
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Cover Letter <span className="text-brand-gold">*</span>
                    </label>
                    <textarea
                      name="cover_letter"
                      required
                      minLength={20}
                      rows={6}
                      value={form.cover_letter}
                      onChange={handleChange}
                      placeholder="Tell us about yourself and why you're a great fit..."
                      className={`${INPUT_CLASS} resize-none`}
                    />
                  </div>

                  {error && (
                    <p className="font-sans text-sm text-error">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center px-7 py-3.5 rounded-full bg-brand-gold text-ink-900 font-sans text-[0.9375rem] font-semibold transition-all duration-200 hover:bg-brand-gold-deep hover:text-paper hover:scale-[1.02] disabled:opacity-60 disabled:pointer-events-none"
                  >
                    {submitting ? 'Sending…' : 'Apply Now'}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact info — col 9-12 */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
              className="lg:col-span-4 lg:col-start-9"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-brand-gold block" />
                <p className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                  Questions?
                </p>
              </div>
              <p className="font-sans text-base text-ink-700 leading-[1.65] mb-6">
                Reach out to us directly — we&apos;re happy to answer any questions about this role.
              </p>
              <div className="space-y-3">
                <a
                  href="mailto:support@humancreative.id"
                  className="block font-mono text-[0.75rem] tracking-[0.1em] text-ink-900 hover:text-brand-gold-deep transition-colors duration-200"
                >
                  support@humancreative.id
                </a>
                <a
                  href="tel:+6287833219823"
                  className="block font-mono text-[0.75rem] tracking-[0.1em] text-ink-900 hover:text-brand-gold-deep transition-colors duration-200"
                >
                  +62 878-3321-9823
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
