'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '@/components/ui/TiltCard';
import Link from 'next/link';
import { ArrowUpRight, Briefcase, Calculator, Laptop, Megaphone } from 'lucide-react';
import type { Service } from '@/lib/types';
import { useTranslations } from 'next-intl';

const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string; style?: React.CSSProperties }>> = {
  'management-license-consultant': Briefcase,
  'finance-tax-planning': Calculator,
  'it-services': Laptop,
  'digital-marketing': Megaphone,
};

const SERVICE_NUMERALS = ['I', 'II', 'III', 'IV'];
const SERVICE_LABELS: Record<string, string> = {
  'management-license-consultant': 'Statute',
  'finance-tax-planning': 'Capital',
  'it-services': 'System',
  'digital-marketing': 'Voice',
};

const ease = [0.22, 1, 0.36, 1] as const;

const FALLBACK_SERVICES: Pick<Service, 'slug' | 'title' | 'short_description'>[] = [
  {
    slug: 'management-license-consultant',
    title: 'Management & License Consultant',
    short_description:
      'From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.',
  },
  {
    slug: 'finance-tax-planning',
    title: 'Finance & Tax Planning Support',
    short_description:
      'Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.',
  },
  {
    slug: 'it-services',
    title: 'IT Services',
    short_description:
      'Providing innovative, reliable, and scalable technology solutions to support business growth.',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short_description:
      'Helping businesses reach the right audience at the right time with the right message.',
  },
];

interface Props {
  services: Pick<Service, 'slug' | 'title' | 'short_description'>[];
}

export default function ServicesIndexContent({ services }: Props) {
  const t = useTranslations('services_index');
  const items = services.length > 0 ? services : FALLBACK_SERVICES;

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
        {/* Breathing glow — top right */}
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
        {/* Breathing glow — bottom left */}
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
        {/* Decorative gold ring */}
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

          <h1
            className="font-display font-light leading-[1.05] tracking-tight mb-12 md:mb-20"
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

          {/* Intro — offset right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.9, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p
                className="font-sans text-base md:text-xl leading-[1.65] tracking-[-0.005em]"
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
        className="py-12 relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-baseline gap-3 sm:gap-4">
            <div className="w-8 sm:w-12 h-px shrink-0" style={{ background: 'var(--color-brand-gold)' }} />
            <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold shrink-0">{t('contents_label')}</span>
            <div className="flex-1 h-px" style={{ background: 'var(--color-luxe-hairline)' }} />
            <span className="font-mono text-[0.55rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.5)' }}>
              {t('contents_num')}
            </span>
          </div>
        </div>
      </section>

      {/* ── Services 2x2 hairline grid ────────────────────── */}
      <section
        className="pb-section-lg pt-section-sm relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
            {items.map((service, i) => {
              const Icon = SERVICE_ICONS[service.slug];
              const numeral = SERVICE_NUMERALS[i] || `${i + 1}`;
              const label = t(`service_labels.${service.slug}`) || SERVICE_LABELS[service.slug] || '';
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.1, duration: 0.9, ease }}
                >
                  <TiltCard intensity={4} className="h-full">
                    <Link href={`/services/${service.slug}`} className="group relative block h-full overflow-hidden">
                      {/* Card surface — gradient */}
                      <div
                        style={{
                          background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                          position: 'absolute',
                          inset: 0,
                        }}
                      />
                      {/* Vertical gold pinstripe */}
                      <div
                        className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                        style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)' }}
                        aria-hidden
                      />
                      {/* Ghost watermark numeral */}
                      <span
                        className="absolute -top-12 right-6 font-display font-light leading-none select-none pointer-events-none"
                        style={{ fontSize: 'clamp(14rem, 26vw, 24rem)', color: 'rgba(203,164,71,0.05)' }}
                        aria-hidden
                      >
                        {numeral}
                      </span>
                      {/* Corner brackets TL */}
                      <div
                        className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                        style={{ borderTop: '1px solid rgba(203,164,71,0.45)', borderLeft: '1px solid rgba(203,164,71,0.45)' }}
                        aria-hidden
                      />
                      {/* Corner brackets BR */}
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
                              {label}
                            </span>
                          </div>
                          {Icon && (
                            <div
                              className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-[8deg]"
                              style={{ border: '1px solid rgba(203,164,71,0.4)' }}
                            >
                              <Icon size={16} strokeWidth={1.2} style={{ color: 'rgba(203,164,71,0.8)' }} />
                            </div>
                          )}
                        </div>

                        <h3
                          className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-6"
                          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--color-luxe-ink)' }}
                        >
                          {service.title}
                        </h3>

                        <div
                          className="w-10 h-px mb-7 transition-all duration-700 group-hover:w-24"
                          style={{ background: 'var(--color-brand-gold)' }}
                        />

                        <p
                          className="font-sans text-sm leading-[1.75] mb-10 max-w-[48ch] flex-1"
                          style={{ color: 'var(--color-luxe-body)' }}
                        >
                          {service.short_description}
                        </p>

                        {/* Footer ornament */}
                        <div
                          className="flex items-center gap-3 pt-6"
                          style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                        >
                          <span className="font-display italic text-base" style={{ color: 'var(--color-brand-gold)' }}>
                            {t('footer_read')}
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

      {/* ── Statement divider ────────────────────────────────── */}
      <section
        className="py-20 md:py-28 relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg-soft)' }}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.4) 50%, transparent)' }}
        />
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative text-center">
          <div
            className="inline-flex items-center gap-3 md:gap-6 px-4 md:px-10 relative max-w-full"
            style={{ background: 'var(--color-luxe-bg-soft)' }}
          >
            <span
              className="font-display italic font-light text-3xl md:text-5xl leading-none shrink-0"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              &divide;
            </span>
            <p
              className="font-display italic font-light leading-tight tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.125rem, 3vw, 2.25rem)', color: 'var(--color-luxe-ink)' }}
            >
              {t('divider')}
            </p>
            <span
              className="font-display italic font-light text-3xl md:text-5xl leading-none shrink-0"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              &divide;
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
