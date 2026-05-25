'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '@/components/ui/TiltCard';
import Link from 'next/link';
import { ArrowRight, Briefcase, Calculator, Laptop, Megaphone } from 'lucide-react';
import type { Service } from '@/lib/types';

const SERVICE_ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>> = {
  'management-license-consultant': Briefcase,
  'finance-tax-planning': Calculator,
  'it-services': Laptop,
  'digital-marketing': Megaphone,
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
  const items = services.length > 0 ? services : FALLBACK_SERVICES;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '30%']);

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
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
              Our Services
            </span>
          </motion.div>

          <h1
            className="font-display font-normal text-ink-900 leading-none tracking-tight mb-14 md:mb-20"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15, duration: 0.75, ease }}
              className="inline"
            >
              What we{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.28, duration: 0.75, ease }}
              className="italic text-brand-gold inline"
            >
              do
            </motion.span>
          </h1>

          {/* Intro — offset right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p className="font-sans text-xl text-ink-700 leading-[1.55] tracking-[-0.005em]">
                Four core service areas designed to help your business grow, operate efficiently, and reach new heights.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section divider stripe ─────────────────────────── */}
      <section
        className="py-12 border-t border-ink-200 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-baseline gap-4">
            <div className="w-12 h-px bg-brand-gold" />
            <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— contents</span>
            <div className="flex-1 h-px bg-ink-200" />
            <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 01 · disciplines</span>
          </div>
        </div>
      </section>

      {/* ── Services blocky grid (Option C — alternating dark/light) ── */}
      <section
        className="pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
      >
        {/* Background dot grid */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
          aria-hidden
        />

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-0">
            {items.map((service, i) => {
              const Icon = SERVICE_ICONS[service.slug];
              const isDark = i % 2 === 0;
              const isFirstRow = i < 2;
              const isLastRow = i >= items.length - 2;
              const isLeftCol = i % 2 === 0;
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease }}
                >
                  <TiltCard
                    intensity={5}
                    className={`${
                      isFirstRow && isLeftCol ? 'lg:rounded-tl-3xl' : ''
                    } ${isFirstRow && !isLeftCol ? 'lg:rounded-tr-3xl' : ''} ${
                      isLastRow && isLeftCol ? 'lg:rounded-bl-3xl' : ''
                    } ${isLastRow && !isLeftCol ? 'lg:rounded-br-3xl' : ''} ${
                      isDark ? 'bg-ink-900' : 'bg-paper-pure'
                    } overflow-hidden h-full`}
                  >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative block p-10 md:p-14 h-full"
                  >
                    {/* Ghost number */}
                    <span
                      className="absolute -top-8 -right-2 font-display leading-none select-none pointer-events-none"
                      style={{
                        fontSize: '14rem',
                        color: isDark ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.14)',
                      }}
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <div className="relative">
                      <div className="flex items-center justify-between mb-10">
                        <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                          [{String(i + 1).padStart(2, '0')}]
                        </span>
                        {Icon && (
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-300 ${isDark ? 'bg-brand-gold/15 group-hover:bg-brand-gold' : 'bg-brand-gold-tint group-hover:bg-brand-gold'}`}>
                            <Icon size={18} strokeWidth={1.5} className="text-brand-gold group-hover:text-ink-900 transition-colors duration-300" />
                          </div>
                        )}
                      </div>

                      <h3
                        className={`font-display font-normal leading-[0.95] tracking-[-0.02em] mb-6 transition-colors duration-300 ${isDark ? 'text-paper group-hover:text-brand-gold' : 'text-ink-900 group-hover:text-brand-gold-deep'}`}
                        style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                      >
                        {service.title}
                      </h3>

                      <p className={`font-sans text-base leading-[1.7] mb-10 max-w-md ${isDark ? 'text-ink-300' : 'text-ink-600'}`}>
                        {service.short_description}
                      </p>

                      <div className="flex items-center gap-3 pt-6 border-t border-current/10">
                        <div className={`w-8 h-px transition-all duration-300 group-hover:w-16 ${isDark ? 'bg-brand-gold' : 'bg-ink-900 group-hover:bg-brand-gold-deep'}`} />
                        <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-ink-900'}`}>
                          Read detail
                        </span>
                        <ArrowRight size={12} strokeWidth={1.5} className={`ml-1 transition-transform duration-300 group-hover:translate-x-1 ${isDark ? 'text-brand-gold' : 'text-ink-900'}`} />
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
      <section className="bg-ink-900 py-28 relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px bg-brand-gold opacity-30" />
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative text-center">
          <div className="inline-flex items-center gap-6 bg-ink-900 px-10 relative">
            <span className="font-display italic text-brand-gold text-5xl leading-none">&divide;</span>
            <p className="font-display italic font-normal text-paper leading-tight tracking-[-0.02em]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              every discipline, deliberate.
            </p>
            <span className="font-display italic text-brand-gold text-5xl leading-none">&divide;</span>
          </div>
        </div>
      </section>
    </>
  );
}
