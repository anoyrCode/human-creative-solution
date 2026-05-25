'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LetterReveal from '@/components/ui/LetterReveal';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';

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
  'w-full border border-ink-200 bg-paper rounded-lg px-4 py-3 font-sans text-base text-ink-900 placeholder:text-ink-300 focus:outline-none focus:border-brand-gold transition-colors duration-200';
const ERROR_CLASS = 'font-sans text-xs text-error mt-1.5';

export default function ContactContent() {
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
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '30%']);

  async function onSubmit(data: ContactFormData) {
    try {
      const { honeypot: _hp, ...payload } = data;
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast.success("Message sent! We'll be in touch soon.");
      reset();
    } catch {
      toast.error('Something went wrong. Please email us directly.');
    }
  }

  return (
    <>
      {/* ── Page Hero ──────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
      >
        {/* Dot grid */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            y: dotY,
          }}
          aria-hidden="true"
        />
        {/* Ambient glow — top-right (breathing) */}
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden="true"
        />
        {/* Ambient glow — bottom-left (breathing) */}
        <motion.div
          className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-8 h-px bg-brand-gold block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
              Contact
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7">
              <h1
                className="font-display font-normal text-ink-900 leading-none tracking-tight"
                style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.15, duration: 0.75, ease }}
                  className="inline"
                >
                  Get in{' '}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ delay: 0.28, duration: 0.75, ease }}
                  className="italic text-brand-gold inline"
                >
                  Touch
                </motion.span>
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="lg:col-span-5 flex items-end pb-2"
            >
              <p className="font-sans text-base text-ink-600 leading-[1.65]">
                Have a question or project in mind? We&apos;d love to hear from you.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section divider stripe ─────────────────────────── */}
      <section
        className="py-12 border-t border-ink-200"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-baseline gap-4">
            <div className="w-12 h-px bg-brand-gold" />
            <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— begin</span>
            <div className="flex-1 h-px bg-ink-200" />
            <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 01 · message</span>
          </div>
          <div className="mt-10 flex flex-wrap items-baseline gap-x-6">
            <LetterReveal
              text="SAY"
              delay={0.05}
              stagger={0.07}
              className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            />
            <LetterReveal
              text="hello."
              delay={0.3}
              stagger={0.06}
              className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] block"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            />
          </div>
        </div>
      </section>

      {/* ── Form + Contact Info — bold dark/light blocks ──── */}
      <section
        className="pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
          aria-hidden
        />
        <div
          className="absolute -top-10 -right-6 font-display leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.07)' }}
          aria-hidden
        >
          01
        </div>

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 pt-16 lg:pt-20 relative">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-0">

            {/* Form — col 1-7 — light card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="lg:col-span-7 bg-paper-pure lg:rounded-l-3xl p-8 md:p-12 lg:p-14 relative overflow-hidden"
            >
              <span
                className="absolute -top-6 -right-2 font-display leading-none select-none pointer-events-none"
                style={{ fontSize: '11rem', color: 'rgba(203,164,71,0.10)' }}
                aria-hidden
              >
                01
              </span>
              <div className="flex items-center gap-3 mb-8 relative">
                <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-brand-gold-deep">[01] form</span>
                <div className="flex-1 h-px bg-ink-200" />
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative" noValidate>
                {/* Honeypot — visually hidden, traps bots */}
                <div className="absolute -left-2499.75 w-0 h-0 overflow-hidden" aria-hidden="true">
                  <input
                    type="text"
                    {...register('honeypot')}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                      Name <span className="text-brand-gold">*</span>
                    </label>
                    <input
                      {...register('name')}
                      type="text"
                      placeholder="Your full name"
                      className={INPUT_CLASS}
                    />
                    {errors.name && (
                      <p className={ERROR_CLASS}>{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                      Email <span className="text-brand-gold">*</span>
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="your@email.com"
                      className={INPUT_CLASS}
                    />
                    {errors.email && (
                      <p className={ERROR_CLASS}>{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                      Phone Number
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+62 8xx-xxxx-xxxx"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                      Company
                    </label>
                    <input
                      {...register('company')}
                      type="text"
                      placeholder="Your company name"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                    Subject <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    {...register('subject')}
                    type="text"
                    placeholder="What is this regarding?"
                    className={INPUT_CLASS}
                  />
                  {errors.subject && (
                    <p className={ERROR_CLASS}>{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-ink-500 block mb-2">
                    Question <span className="text-brand-gold">*</span>
                  </label>
                  <textarea
                    {...register('message')}
                    rows={6}
                    placeholder="Tell us about your project or question…"
                    className={`${INPUT_CLASS} resize-none`}
                  />
                  {errors.message && (
                    <p className={ERROR_CLASS}>{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center px-7 py-3.5 rounded-full bg-brand-gold text-ink-900 font-sans text-[0.9375rem] font-semibold transition-all duration-200 hover:bg-brand-gold-deep hover:text-paper hover:scale-[1.02] disabled:opacity-60 disabled:pointer-events-none"
                >
                  {isSubmitting ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Contact Info + Map — col 8-12 — dark sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
              className="lg:col-span-5 bg-ink-900 lg:rounded-r-3xl p-8 md:p-12 lg:p-14 relative overflow-hidden"
            >
              <span
                className="absolute -top-6 -right-2 font-display leading-none select-none pointer-events-none"
                style={{ fontSize: '11rem', color: 'rgba(203,164,71,0.10)' }}
                aria-hidden
              >
                02
              </span>

              <div className="flex items-center gap-3 mb-10 relative">
                <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-brand-gold">[02] reach us</span>
                <div className="flex-1 h-px bg-ink-700" />
              </div>

              <p
                className="font-display font-normal text-paper leading-[0.95] tracking-[-0.02em] mb-10 relative"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Visit, call, <span className="italic text-brand-gold">or write.</span>
              </p>

              <div className="space-y-5 relative">
                <div className="flex items-start gap-4 pb-5 border-b border-ink-700">
                  <Building2 className="w-4 h-4 text-brand-gold mt-1 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-sans text-sm font-medium text-paper">Human Creative Solution</p>
                    <p className="font-sans text-xs text-ink-400 mt-1">PT Handal Amanah Cipta Sukses</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 pb-5 border-b border-ink-700">
                  <MapPin className="w-4 h-4 text-brand-gold mt-1 shrink-0" strokeWidth={1.5} />
                  <p className="font-sans text-sm text-ink-300 leading-[1.6]">
                    61254 Valencia Garden BB 05/20,
                    <br />
                    Sidoarjo
                  </p>
                </div>
                <div className="flex items-center gap-4 pb-5 border-b border-ink-700">
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" strokeWidth={1.5} />
                  <a
                    href="tel:+6287833219823"
                    className="font-mono text-sm text-paper hover:text-brand-gold transition-colors duration-200"
                  >
                    +62 878-3321-9823
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-4 h-4 text-brand-gold shrink-0" strokeWidth={1.5} />
                  <a
                    href="mailto:support@humancreativesolution.id"
                    className="font-mono text-sm text-paper hover:text-brand-gold transition-colors duration-200 break-all"
                  >
                    support@humancreativesolution.id
                  </a>
                </div>
              </div>

              {/* Map embed */}
              <div className="mt-10 rounded-xl overflow-hidden border border-ink-700 aspect-4/3 relative">
                <iframe
                  title="Human Creative Solution location"
                  src="https://maps.google.com/maps?q=Valencia+Garden+Sidoarjo+Indonesia&output=embed&z=15"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.4) brightness(0.9)' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
