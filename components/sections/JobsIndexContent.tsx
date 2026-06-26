'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '@/components/ui/TiltCard';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Users } from 'lucide-react';
import type { Job } from '@/lib/types';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const FALLBACK_JOBS: Job[] = [
  {
    slug: 'community-manager',
    title: 'Community Manager',
    department: 'Partner — Coway Indonesia',
    location: 'Sidoarjo / Remote',
    employment_type: 'full-time',
    open_positions: 1,
    description:
      'As Community Manager at our partner company Coway Indonesia, you will build and grow the community, collaborate across departments, and drive engagement and growth.',
    requirements: [
      'Creative and strategic mindset',
      'Think outside the box',
      'Proactive attitude',
      '"Get it done" mentality',
      'Strong problem-solving skills',
      'Communication expertise',
      'Relationship building skills',
    ],
    responsibilities: [],
    must_have: [],
    nice_to_have: [],
    benefits: [],
    posted_at: '2025-01-01T00:00:00Z',
    status: 'open',
  },
];

interface Props {
  jobs: Job[];
}

export default function JobsIndexContent({ jobs }: Props) {
  const t = useTranslations('jobs_index');
  const items = jobs.length > 0 ? jobs : FALLBACK_JOBS;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Breathing warm glow */}
        <motion.div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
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
          className="absolute -bottom-32 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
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
          className="absolute top-1/2 -translate-y-1/2 right-[5%] w-[560px] h-[560px] rounded-full hidden lg:block pointer-events-none"
          style={{ border: '1px solid rgba(203,164,71,0.10)', y: ringY, willChange: 'transform' }}
          aria-hidden
        />

        {/* Top hairline */}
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
                style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', color: 'var(--color-luxe-ink)' }}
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
            <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold shrink-0">{t('openings_label')}</span>
            <div className="flex-1 h-px" style={{ background: 'var(--color-luxe-hairline)' }} />
            <span className="font-mono text-[0.55rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.5)' }}>
              {items.length} position{items.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </section>

      {/* ── Jobs hairline grid ───── */}
      <section
        className="pb-section-lg pt-12 relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
            {items.map((job, i) => {
              const numeral = NUMERALS[i] || `${i + 1}`;
              return (
                <motion.div
                  key={job.slug}
                  initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.1, duration: 0.9, ease }}
                  className={items.length === 1 ? 'md:col-span-2' : ''}
                >
                  <TiltCard intensity={4} className="h-full">
                    <Link href={`/jobs/${job.slug}`} className="group relative block h-full overflow-hidden">
                      {/* Card surface */}
                      <div
                        style={{
                          background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                          position: 'absolute',
                          inset: 0,
                        }}
                      />
                      {/* Pinstripe */}
                      <div
                        className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                        style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)' }}
                        aria-hidden
                      />
                      {/* Ghost numeral */}
                      <span
                        className="absolute -top-12 right-6 font-display font-light leading-none select-none pointer-events-none"
                        style={{ fontSize: 'clamp(14rem, 26vw, 24rem)', color: 'rgba(203,164,71,0.05)' }}
                        aria-hidden
                      >
                        {numeral}
                      </span>
                      {/* Corner brackets */}
                      <div
                        className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                        style={{ borderTop: '1px solid rgba(203,164,71,0.45)', borderLeft: '1px solid rgba(203,164,71,0.45)' }}
                        aria-hidden
                      />
                      <div
                        className="absolute bottom-6 right-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                        style={{ borderBottom: '1px solid rgba(203,164,71,0.45)', borderRight: '1px solid rgba(203,164,71,0.45)' }}
                        aria-hidden
                      />

                      <div className="relative p-7 sm:p-10 md:p-16 h-full flex flex-col">
                        {/* Metadata row */}
                        <div className="flex items-center justify-between mb-14">
                          <div className="flex items-center gap-3">
                            <span
                              className="font-display font-light leading-none"
                              style={{ fontSize: '1.5rem', color: 'rgba(203,164,71,0.7)' }}
                            >
                              {numeral}
                            </span>
                            <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.4)' }} />
                            <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase text-brand-gold">
                              {t('open_badge')}
                            </span>
                          </div>
                          <span
                            className="font-mono text-[0.6rem] tracking-[0.3em] uppercase px-3 py-1.5"
                            style={{
                              color: 'var(--color-brand-gold)',
                              border: '1px solid rgba(203,164,71,0.3)',
                              background: 'rgba(203,164,71,0.06)',
                            }}
                          >
                            {job.open_positions} open
                          </span>
                        </div>

                        <h3
                          className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-6 transition-colors duration-500 group-hover:text-brand-gold"
                          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-luxe-ink)' }}
                        >
                          {job.title}
                        </h3>

                        <div
                          className="w-10 h-px mb-7 transition-all duration-700 group-hover:w-24"
                          style={{ background: 'var(--color-brand-gold)' }}
                        />

                        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-10 flex-1">
                          <span
                            className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.25em] uppercase"
                            style={{ color: 'var(--color-luxe-body)' }}
                          >
                            <Users className="w-3 h-3 shrink-0" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
                            {job.department}
                          </span>
                          <span
                            className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] tracking-[0.25em] uppercase"
                            style={{ color: 'var(--color-luxe-body)' }}
                          >
                            <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
                            {job.location}
                          </span>
                        </div>

                        {/* Footer ornament */}
                        <div
                          className="flex items-center gap-3 pt-6"
                          style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                        >
                          <span className="font-display italic text-base" style={{ color: 'var(--color-brand-gold)' }}>
                            {t('footer_apply')}
                          </span>
                          <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.2}
                            style={{ color: 'var(--color-brand-gold)' }}
                            className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                          <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                            {String(i + 1).padStart(2, '0')} / 0{items.length}
                          </span>
                        </div>
                      </div>
                    </Link>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
