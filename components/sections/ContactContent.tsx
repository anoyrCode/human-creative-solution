'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LetterReveal from '@/components/ui/LetterReveal';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Building2, ArrowRight, ExternalLink } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().optional(),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  subject: z.string().min(3, 'Subject must be at least 3 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  honeypot: z.string().max(0),
});

type ContactFormData = z.infer<typeof contactSchema>;

const INPUT_CLASS =
  'peer w-full bg-transparent px-0 py-3 font-sans text-base focus:outline-none transition-colors duration-500';
const INPUT_STYLE: React.CSSProperties = { color: 'var(--color-luxe-ink)' };
const LABEL_CLASS =
  'font-mono text-[0.6rem] tracking-[0.3em] uppercase block mb-3 transition-colors duration-500';
const LABEL_STYLE: React.CSSProperties = { color: 'rgba(203,164,71,0.65)' };
const ERROR_CLASS = 'font-sans text-xs mt-2';
const ERROR_STYLE: React.CSSProperties = { color: '#c97b5c' };

function FieldUnderline() {
  return (
    <>
      <div
        className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'rgba(203,164,71,0.18)' }}
        aria-hidden
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 peer-focus:scale-x-100 transition-transform duration-700 ease-premium pointer-events-none"
        style={{ background: 'var(--color-brand-gold)' }}
        aria-hidden
      />
    </>
  );
}

interface ContactContentProps {
  phone?: string;
  email?: string;
  address?: string;
}

export default function ContactContent({
  phone = '+62 878-3321-9823',
  email = 'hacs.creative@gmail.com',
  address = '61254 Valencia Garden BB 05/20, Sidoarjo',
}: ContactContentProps) {
  const t = useTranslations('contact');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { honeypot: '' },
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  async function onSubmit(data: ContactFormData) {
    try {
      const { honeypot: _hp, ...payload } = data;
      void _hp;
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast.success(t('toast_success'));
      reset();
    } catch {
      toast.error(t('toast_error'));
    }
  }

  return (
    <>
      {/* ── Page Hero ──────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Breathing warm glow */}
        <motion.div
          className="absolute -top-40 -right-40 w-175 h-175 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)',
            y: glowTopY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        <motion.div
          className="absolute -bottom-32 -left-20 w-125 h-125 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 70%)',
            y: glowBotY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[5%] w-140 h-140 rounded-full hidden lg:block pointer-events-none"
          style={{ border: '1px solid rgba(203,164,71,0.10)', y: ringY, willChange: 'transform' }}
          aria-hidden
        />

        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.9, ease }}
            className="flex items-center gap-4 mb-12"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('eyebrow')}
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7">
              <h1
                className="font-display font-light leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2.25rem, 8vw, 6rem)', color: 'var(--color-luxe-ink)' }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.2, duration: 1, ease }}
                  className="inline"
                >
                  {t('h1_1')}{' '}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.4, duration: 1, ease }}
                  className="italic inline"
                  style={{ color: 'var(--color-brand-gold)' }}
                >
                  {t('h1_2')}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.55, duration: 1, ease }}
                  className="inline"
                >
                  .
                </motion.span>
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.9, ease }}
              className="lg:col-span-5 flex items-end pb-2"
            >
              <p
                className="font-sans text-base leading-[1.7]"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {t('intro')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section divider stripe ─────────────────────────── */}
      <section
        className="py-12"
        style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-baseline gap-3 sm:gap-4">
            <div className="w-8 sm:w-12 h-px shrink-0" style={{ background: 'var(--color-brand-gold)' }} />
            <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold shrink-0">{t('divider_label')}</span>
            <div className="flex-1 h-px" style={{ background: 'var(--color-luxe-hairline)' }} />
            <span className="font-mono text-[0.55rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.5)' }}>
              {t('divider_num')}
            </span>
          </div>
          <div className="mt-12">
            <div
              className="font-display font-light leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', color: 'var(--color-luxe-ink)' }}
            >
              <LetterReveal
                text={t('big_word_1')}
                delay={0.05}
                stagger={0.05}
                className="inline-block"
              />
              <span className="inline-block">&nbsp;</span>
              <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>
                <LetterReveal
                  text={t('big_word_2')}
                  delay={0.3}
                  stagger={0.05}
                  className="inline-block"
                />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form + Contact Info ──── */}
      <section
        className="pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 pt-16 lg:pt-20 relative">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">

            {/* ═════════════ FORM PANEL — "Writing Desk" (cool slate-black) ═════════════ */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
              className="group lg:col-span-7 relative overflow-hidden"
              style={{ borderRadius: '2px' }}
            >
              {/* Cool slate-black surface */}
              <div
                style={{
                  background: 'linear-gradient(165deg, #0f0e0c 0%, #18171a 55%, #0c0b0a 100%)',
                  position: 'absolute',
                  inset: 0,
                }}
                aria-hidden
              />
              {/* Subtle radial lamp glow — top-left, like a desk lamp */}
              <div
                className="absolute -top-32 -left-32 w-120 h-120 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(203,164,71,0.08) 0%, transparent 60%)',
                }}
                aria-hidden
              />
              {/* Outer border */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ border: '1px solid rgba(203,164,71,0.18)', borderRadius: '2px' }}
                aria-hidden
              />
              {/* Animated vertical pinstripe — left, draws in on mount */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.3 }}
                className="absolute left-0 top-8 bottom-8 w-px pointer-events-none origin-top"
                style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.55) 50%, transparent)' }}
                aria-hidden
              />
              {/* Envelope ghost watermark — replaces Roman numeral, distinctive icon */}
              <svg
                className="absolute -top-12 -right-12 w-105 h-105 pointer-events-none select-none"
                viewBox="0 0 100 100"
                fill="none"
                stroke="rgba(203,164,71,0.05)"
                strokeWidth="0.3"
                aria-hidden
              >
                <rect x="15" y="28" width="70" height="44" rx="1" />
                <path d="M15 30 L50 55 L85 30" />
                <path d="M15 70 L40 50" />
                <path d="M85 70 L60 50" />
              </svg>
              {/* Top + bottom corner brackets */}
              <div
                className="absolute top-5 left-5 w-6 h-6 pointer-events-none transition-all duration-700 group-hover:w-9 group-hover:h-9"
                style={{ borderTop: '1px solid rgba(203,164,71,0.55)', borderLeft: '1px solid rgba(203,164,71,0.55)' }}
                aria-hidden
              />
              <div
                className="absolute bottom-5 right-5 w-6 h-6 pointer-events-none transition-all duration-700 group-hover:w-9 group-hover:h-9"
                style={{ borderBottom: '1px solid rgba(203,164,71,0.55)', borderRight: '1px solid rgba(203,164,71,0.55)' }}
                aria-hidden
              />

              <div className="relative p-6 sm:p-9 md:p-12 lg:p-14">
                {/* Header strip — "I · WRITING DESK · Compose" */}
                <div className="flex items-center justify-between gap-3 mb-10 md:mb-12 pb-5 md:pb-6" style={{ borderBottom: '1px solid rgba(203,164,71,0.15)' }}>
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    {/* Numeral I in a small ring badge */}
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display italic font-light leading-none shrink-0"
                      style={{
                        border: '1px solid rgba(203,164,71,0.5)',
                        background: 'rgba(203,164,71,0.04)',
                        color: 'var(--color-brand-gold)',
                        fontSize: '0.95rem',
                      }}
                    >
                      I
                    </span>
                    <span className="hidden sm:block w-6 h-px shrink-0" style={{ background: 'rgba(203,164,71,0.4)' }} />
                    <div className="flex flex-col min-w-0">
                      <span className="font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand-gold truncate">
                        {t('panel1_label')}
                      </span>
                      <span className="font-display italic text-xs mt-1" style={{ color: 'var(--color-luxe-muted)' }}>
                        {t('panel1_sub')}
                      </span>
                    </div>
                  </div>
                  <span className="hidden md:inline-block font-mono text-[0.55rem] tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.45)' }}>
                    N° 01 / 02
                  </span>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-9 relative" noValidate>
                  {/* Honeypot */}
                  <div className="absolute -left-2499.75 w-0 h-0 overflow-hidden" aria-hidden>
                    <input type="text" {...register('honeypot')} tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-x-8 md:gap-x-10 gap-y-7 md:gap-y-9">
                    <div className="relative">
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        {t('field_name')} *
                      </label>
                      <input
                        {...register('name')}
                        type="text"
                        placeholder="Your full name"
                        className={INPUT_CLASS}
                        style={INPUT_STYLE}
                      />
                      <FieldUnderline />
                      {errors.name && (
                        <p className={ERROR_CLASS} style={ERROR_STYLE}>{errors.name.message}</p>
                      )}
                    </div>
                    <div className="relative">
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        {t('field_email')} *
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        placeholder="your@email.com"
                        className={INPUT_CLASS}
                        style={INPUT_STYLE}
                      />
                      <FieldUnderline />
                      {errors.email && (
                        <p className={ERROR_CLASS} style={ERROR_STYLE}>{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-x-8 md:gap-x-10 gap-y-7 md:gap-y-9">
                    <div className="relative">
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        {t('field_phone')}
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        placeholder="+62 8xx-xxxx-xxxx"
                        className={INPUT_CLASS}
                        style={INPUT_STYLE}
                      />
                      <FieldUnderline />
                    </div>
                    <div className="relative">
                      <label className={LABEL_CLASS} style={LABEL_STYLE}>
                        {t('field_company')}
                      </label>
                      <input
                        {...register('company')}
                        type="text"
                        placeholder="Your company name"
                        className={INPUT_CLASS}
                        style={INPUT_STYLE}
                      />
                      <FieldUnderline />
                    </div>
                  </div>

                  <div className="relative">
                    <label className={LABEL_CLASS} style={LABEL_STYLE}>
                      {t('field_subject')} *
                    </label>
                    <input
                      {...register('subject')}
                      type="text"
                      placeholder="What is this regarding?"
                      className={INPUT_CLASS}
                      style={INPUT_STYLE}
                    />
                    <FieldUnderline />
                    {errors.subject && (
                      <p className={ERROR_CLASS} style={ERROR_STYLE}>{errors.subject.message}</p>
                    )}
                  </div>

                  <div className="relative">
                    <label className={LABEL_CLASS} style={LABEL_STYLE}>
                      {t('field_message')} *
                    </label>
                    <textarea
                      {...register('message')}
                      rows={6}
                      placeholder="Tell us what you are considering…"
                      className={`${INPUT_CLASS} resize-none`}
                      style={INPUT_STYLE}
                    />
                    <FieldUnderline />
                    {errors.message && (
                      <p className={ERROR_CLASS} style={ERROR_STYLE}>{errors.message.message}</p>
                    )}
                  </div>

                  {/* Footer ornament + submit */}
                  <div className="pt-8" style={{ borderTop: '1px solid rgba(203,164,71,0.15)' }}>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group/btn relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 overflow-hidden transition-colors duration-700 disabled:opacity-60 disabled:pointer-events-none"
                        style={{
                          border: '1px solid rgba(203,164,71,0.6)',
                          color: 'var(--color-brand-gold)',
                        }}
                      >
                        {/* Gold sweep fill */}
                        <span
                          className="absolute inset-0 origin-left scale-x-0 group-hover/btn:scale-x-100 transition-transform duration-700 ease-premium"
                          style={{ background: 'var(--color-brand-gold)' }}
                          aria-hidden
                        />
                        <span className="relative font-mono text-[0.65rem] tracking-[0.3em] uppercase transition-colors duration-700 group-hover/btn:text-luxe-bg">
                          {isSubmitting ? t('submitting') : t('submit')}
                        </span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.5}
                          className="relative transition-all duration-700 group-hover/btn:translate-x-1 group-hover/btn:text-luxe-bg"
                        />
                      </button>
                      <div className="flex items-center gap-3">
                        <span className="font-display italic text-sm" style={{ color: 'var(--color-brand-gold)' }}>
                          {t('in_confidence')}
                        </span>
                        <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                        <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                          {t('sealed')}
                        </span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* ═════════════ SIDEBAR — "Brass Call Card" (warm amber-tinted) ═════════════ */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.9, ease }}
              className="group lg:col-span-5 relative overflow-hidden"
              style={{ borderRadius: '2px' }}
            >
              {/* Warm amber-tinted surface */}
              <div
                style={{
                  background: 'linear-gradient(165deg, #1a1409 0%, #221908 55%, #14100a 100%)',
                  position: 'absolute',
                  inset: 0,
                }}
                aria-hidden
              />
              {/* Gold sheen — top-right corner like brass plaque catching light */}
              <div
                className="absolute top-0 right-0 w-95 h-95 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(203,164,71,0.16) 0%, transparent 55%)',
                }}
                aria-hidden
              />
              {/* Outer brass border — stronger than form */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ border: '1px solid rgba(203,164,71,0.32)', borderRadius: '2px' }}
                aria-hidden
              />
              {/* Animated vertical pinstripe — right edge (mirror), draws in */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease, delay: 0.45 }}
                className="absolute right-0 top-8 bottom-8 w-px pointer-events-none origin-top"
                style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.65) 50%, transparent)' }}
                aria-hidden
              />
              {/* Compass watermark — replaces "II" */}
              <svg
                className="absolute -bottom-20 -left-20 w-95 h-95 pointer-events-none select-none"
                viewBox="0 0 100 100"
                fill="none"
                stroke="rgba(203,164,71,0.06)"
                strokeWidth="0.25"
                aria-hidden
              >
                <circle cx="50" cy="50" r="38" />
                <circle cx="50" cy="50" r="30" />
                <circle cx="50" cy="50" r="2" fill="rgba(203,164,71,0.08)" />
                <path d="M50 12 L52 50 L50 88 L48 50 Z" fill="rgba(203,164,71,0.04)" />
                <path d="M12 50 L50 52 L88 50 L50 48 Z" fill="rgba(203,164,71,0.03)" />
                <text x="50" y="9" fontSize="3.5" fill="rgba(203,164,71,0.1)" textAnchor="middle" fontFamily="serif">N</text>
                <text x="50" y="95" fontSize="3.5" fill="rgba(203,164,71,0.1)" textAnchor="middle" fontFamily="serif">S</text>
              </svg>
              {/* Corner brackets — TR + BL (mirrored) */}
              <div
                className="absolute top-5 right-5 w-6 h-6 pointer-events-none transition-all duration-700 group-hover:w-9 group-hover:h-9"
                style={{ borderTop: '1px solid rgba(203,164,71,0.65)', borderRight: '1px solid rgba(203,164,71,0.65)' }}
                aria-hidden
              />
              <div
                className="absolute bottom-5 left-5 w-6 h-6 pointer-events-none transition-all duration-700 group-hover:w-9 group-hover:h-9"
                style={{ borderBottom: '1px solid rgba(203,164,71,0.65)', borderLeft: '1px solid rgba(203,164,71,0.65)' }}
                aria-hidden
              />

              <div className="relative p-6 sm:p-9 md:p-12 lg:p-14">
                {/* Header strip — mirror of form, "II · BRASS PLAQUE · Visit" */}
                <div className="flex items-center justify-between gap-3 mb-10 md:mb-12 pb-5 md:pb-6" style={{ borderBottom: '1px solid rgba(203,164,71,0.25)' }}>
                  <span className="hidden md:inline-block font-mono text-[0.55rem] tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.55)' }}>
                    N° 02 / 02
                  </span>
                  <div className="flex items-center gap-3 sm:gap-4 ml-auto min-w-0">
                    <div className="flex flex-col items-end min-w-0">
                      <span className="font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.3em] sm:tracking-[0.35em] uppercase text-brand-gold truncate">
                        {t('panel2_label')}
                      </span>
                      <span className="font-display italic text-xs mt-1" style={{ color: 'var(--color-luxe-muted)' }}>
                        {t('panel2_sub')}
                      </span>
                    </div>
                    <span className="hidden sm:block w-6 h-px shrink-0" style={{ background: 'rgba(203,164,71,0.5)' }} />
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center font-display italic font-light leading-none shrink-0"
                      style={{
                        border: '1px solid rgba(203,164,71,0.65)',
                        background: 'rgba(203,164,71,0.08)',
                        color: 'var(--color-brand-gold)',
                        fontSize: '0.95rem',
                      }}
                    >
                      II
                    </span>
                  </div>
                </div>

                <p
                  className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-12 relative"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                >
                  {t('sidebar_headline_1')} <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>{t('sidebar_headline_2')}</span>
                </p>

                {/* Interactive contact rows */}
                <div className="space-y-1 relative">
                  {/* Building / company */}
                  <div className="group/row relative block py-5 px-4 -mx-4 transition-colors duration-500 hover:bg-[rgba(203,164,71,0.04)] rounded-sm">
                    <div className="flex items-start gap-4">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 group-hover/row:scale-110 group-hover/row:bg-[rgba(203,164,71,0.1)]"
                        style={{ border: '1px solid rgba(203,164,71,0.3)' }}
                      >
                        <Building2 className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--color-brand-gold)' }} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-sm font-medium" style={{ color: 'var(--color-luxe-ink)' }}>Human Creative Solution</p>
                        <p className="font-sans text-xs mt-1" style={{ color: 'var(--color-luxe-muted)' }}>PT Handal Amanah Cipta Sukses</p>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-4 right-4 h-px" style={{ background: 'rgba(203,164,71,0.12)' }} aria-hidden />
                    <div
                      className="absolute bottom-0 left-4 h-px origin-left scale-x-0 group-hover/row:scale-x-100 transition-transform duration-700 ease-premium"
                      style={{ width: 'calc(100% - 2rem)', background: 'var(--color-brand-gold)' }}
                      aria-hidden
                    />
                  </div>

                  {/* Address — clickable, opens map */}
                  <a
                    href="https://maps.google.com/?q=Valencia+Garden+Sidoarjo+Indonesia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/row relative block py-5 px-4 -mx-4 transition-colors duration-500 hover:bg-[rgba(203,164,71,0.04)] rounded-sm"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 group-hover/row:scale-110 group-hover/row:bg-[rgba(203,164,71,0.1)]"
                        style={{ border: '1px solid rgba(203,164,71,0.3)' }}
                      >
                        <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--color-brand-gold)' }} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-sans text-sm font-medium" style={{ color: 'var(--color-luxe-ink)' }}>61254 Valencia Garden BB 05/20</p>
                        <p className="font-sans text-xs mt-1" style={{ color: 'var(--color-luxe-muted)' }}>Sidoarjo · Indonesia</p>
                      </div>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        className="opacity-0 -translate-x-2 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-500 mt-2 shrink-0"
                        style={{ color: 'var(--color-brand-gold)' }}
                      />
                    </div>
                    <div className="absolute bottom-0 left-4 right-4 h-px" style={{ background: 'rgba(203,164,71,0.12)' }} aria-hidden />
                    <div
                      className="absolute bottom-0 left-4 h-px origin-left scale-x-0 group-hover/row:scale-x-100 transition-transform duration-700 ease-premium"
                      style={{ width: 'calc(100% - 2rem)', background: 'var(--color-brand-gold)' }}
                      aria-hidden
                    />
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${phone.replace(/[\s\-]/g, '')}`}
                    className="group/row relative block py-5 px-4 -mx-4 transition-colors duration-500 hover:bg-[rgba(203,164,71,0.04)] rounded-sm"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 group-hover/row:scale-110 group-hover/row:bg-[rgba(203,164,71,0.1)]"
                        style={{ border: '1px solid rgba(203,164,71,0.3)' }}
                      >
                        <Phone className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--color-brand-gold)' }} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.6)' }}>{t('phone_label')}</p>
                        <p className="font-mono text-sm mt-1" style={{ color: 'var(--color-luxe-ink)' }}>{phone}</p>
                      </div>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        className="opacity-0 -translate-x-2 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-500 shrink-0"
                        style={{ color: 'var(--color-brand-gold)' }}
                      />
                    </div>
                    <div className="absolute bottom-0 left-4 right-4 h-px" style={{ background: 'rgba(203,164,71,0.12)' }} aria-hidden />
                    <div
                      className="absolute bottom-0 left-4 h-px origin-left scale-x-0 group-hover/row:scale-x-100 transition-transform duration-700 ease-premium"
                      style={{ width: 'calc(100% - 2rem)', background: 'var(--color-brand-gold)' }}
                      aria-hidden
                    />
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${email}`}
                    className="group/row relative block py-5 px-4 -mx-4 transition-colors duration-500 hover:bg-[rgba(203,164,71,0.04)] rounded-sm"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 group-hover/row:scale-110 group-hover/row:bg-[rgba(203,164,71,0.1)]"
                        style={{ border: '1px solid rgba(203,164,71,0.3)' }}
                      >
                        <Mail className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--color-brand-gold)' }} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.6)' }}>{t('email_label')}</p>
                        <p className="font-mono text-sm mt-1 break-all" style={{ color: 'var(--color-luxe-ink)' }}>{email}</p>
                      </div>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.5}
                        className="opacity-0 -translate-x-2 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-500 shrink-0"
                        style={{ color: 'var(--color-brand-gold)' }}
                      />
                    </div>
                  </a>
                </div>

                {/* Map embed — brass-edged with hover overlay */}
                <a
                  href="https://maps.google.com/?q=Valencia+Garden+Sidoarjo+Indonesia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/map mt-10 relative block"
                >
                  <div
                    className="absolute -top-2 -left-2 w-7 h-7 pointer-events-none z-10 transition-all duration-500 group-hover/map:w-10 group-hover/map:h-10"
                    style={{ borderTop: '1px solid rgba(203,164,71,0.75)', borderLeft: '1px solid rgba(203,164,71,0.75)' }}
                    aria-hidden
                  />
                  <div
                    className="absolute -bottom-2 -right-2 w-7 h-7 pointer-events-none z-10 transition-all duration-500 group-hover/map:w-10 group-hover/map:h-10"
                    style={{ borderBottom: '1px solid rgba(203,164,71,0.75)', borderRight: '1px solid rgba(203,164,71,0.75)' }}
                    aria-hidden
                  />
                  <div className="overflow-hidden aspect-4/3 relative" style={{ border: '1px solid rgba(203,164,71,0.3)' }}>
                    <iframe
                      title="Human Creative Solution location"
                      src="https://maps.google.com/maps?q=Valencia+Garden+Sidoarjo+Indonesia&output=embed&z=15"
                      width="100%"
                      height="100%"
                      style={{ border: 0, filter: 'grayscale(0.85) brightness(0.55) contrast(1.1) sepia(0.4) hue-rotate(355deg)', pointerEvents: 'none' }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    {/* Hover overlay */}
                    <div
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/map:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{ background: 'rgba(10,9,8,0.65)' }}
                    >
                      <span
                        className="inline-flex items-center gap-3 px-6 py-3"
                        style={{ border: '1px solid var(--color-brand-gold)', color: 'var(--color-brand-gold)' }}
                      >
                        <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase">Open in Maps</span>
                        <ExternalLink size={12} strokeWidth={1.5} />
                      </span>
                    </div>
                  </div>
                </a>

                {/* Footer ornament */}
                <div
                  className="mt-10 pt-6 flex items-center gap-3"
                  style={{ borderTop: '1px solid rgba(203,164,71,0.18)' }}
                >
                  <span className="font-display italic text-sm" style={{ color: 'var(--color-brand-gold)' }}>
                    by appointment
                  </span>
                  <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                  <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.55)' }}>
                    stamped
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
