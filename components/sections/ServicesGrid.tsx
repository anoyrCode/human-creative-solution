'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Briefcase, Calculator, Laptop, Megaphone, ArrowUpRight } from 'lucide-react';
import LetterReveal from '@/components/ui/LetterReveal';
import TiltCard from '@/components/ui/TiltCard';

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    Icon: Briefcase,
    numeral: 'I',
    label: 'Statute',
    title: 'Management & Licensing',
    slug: 'management-license-consultant',
    description:
      'Regulatory architecture, permits, operational refinement — the foundation upon which serious businesses are built.',
  },
  {
    Icon: Calculator,
    numeral: 'II',
    label: 'Capital',
    title: 'Finance & Tax',
    slug: 'finance-tax-planning',
    description:
      'Strategic financial planning and tax optimization, designed to preserve capital and reveal opportunity within compliance.',
  },
  {
    Icon: Laptop,
    numeral: 'III',
    label: 'System',
    title: 'Technology',
    slug: 'it-services',
    description:
      'Considered, durable systems — built to outlast the trend cycle and serve the operation, not the demo.',
  },
  {
    Icon: Megaphone,
    numeral: 'IV',
    label: 'Voice',
    title: 'Marketing',
    slug: 'digital-marketing',
    description:
      'A deliberate approach to audience and message. Reach the right rooms; spare yourself the noise.',
  },
];

export default function ServicesGrid() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Breathing warm radial */}
      <motion.div
        className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(203,164,71,0.06) 0%, transparent 60%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Eyebrow + view all */}
        <div className="flex items-center justify-between mb-14 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease }}
            className="flex items-center gap-4"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              IV · Disciplines
            </span>
          </motion.div>
          <Link
            href="/services"
            className="font-mono text-[0.65rem] tracking-[0.3em] uppercase transition-colors duration-500 hover:text-brand-gold"
            style={{ color: 'rgba(203,164,71,0.6)' }}
          >
            View the full register →
          </Link>
        </div>

        {/* Editorial headline — full-bleed magazine cover */}
        <div className="mb-14 md:mb-24">
          <div
            className="font-display font-light leading-[1] tracking-tight"
            style={{ fontSize: 'clamp(2rem, 6.5vw, 5.5rem)', color: 'var(--color-luxe-ink)' }}
          >
            <LetterReveal
              text="Four disciplines,"
              delay={0.05}
              stagger={0.025}
              className="block"
            />
            <span className="italic block" style={{ color: 'var(--color-brand-gold)' }}>
              <LetterReveal
                text="one quiet standard."
                delay={0.55}
                stagger={0.035}
                className="block"
              />
            </span>
          </div>
        </div>

        {/* 2×2 jewelry-box card grid */}
        <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
          {services.map(({ Icon, numeral, label, title, slug, description }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.1, duration: 0.9, ease }}
            >
              <TiltCard intensity={4} className="h-full">
                <Link href={`/services/${slug}`} className="group relative block h-full overflow-hidden">
                  {/* Card surface — elevated gradient */}
                  <div
                    style={{
                      background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                      position: 'absolute',
                      inset: 0,
                    }}
                  />

                  {/* Vertical gold pinstripe — left edge */}
                  <div
                    className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                    style={{
                      background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)',
                    }}
                    aria-hidden
                  />

                  {/* Ghost Roman numeral watermark */}
                  <span
                    className="absolute -top-12 right-6 font-display font-light leading-none select-none pointer-events-none"
                    style={{
                      fontSize: 'clamp(14rem, 26vw, 24rem)',
                      color: 'rgba(203,164,71,0.05)',
                    }}
                    aria-hidden
                  >
                    {numeral}
                  </span>

                  {/* Corner brackets — TL */}
                  <div
                    className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                    style={{
                      borderTop: '1px solid rgba(203,164,71,0.45)',
                      borderLeft: '1px solid rgba(203,164,71,0.45)',
                    }}
                    aria-hidden
                  />
                  {/* Corner brackets — BR */}
                  <div
                    className="absolute bottom-6 right-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                    style={{
                      borderBottom: '1px solid rgba(203,164,71,0.45)',
                      borderRight: '1px solid rgba(203,164,71,0.45)',
                    }}
                    aria-hidden
                  />

                  <div className="relative p-7 sm:p-10 md:p-16 h-full flex flex-col">
                    {/* Top metadata row */}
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
                      {/* Icon in delicate gold circle */}
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-[8deg]"
                        style={{ border: '1px solid rgba(203,164,71,0.4)' }}
                      >
                        <Icon size={16} strokeWidth={1.2} style={{ color: 'rgba(203,164,71,0.8)' }} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-6"
                      style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: 'var(--color-luxe-ink)' }}
                    >
                      {title}
                    </h3>

                    {/* Gold accent */}
                    <div
                      className="w-10 h-px mb-7 transition-all duration-700 group-hover:w-24"
                      style={{ background: 'var(--color-brand-gold)' }}
                    />

                    {/* Description */}
                    <p
                      className="font-sans text-sm leading-[1.75] mb-10 max-w-[48ch] flex-1"
                      style={{ color: 'var(--color-luxe-body)' }}
                    >
                      {description}
                    </p>

                    {/* Footer ornament */}
                    <div
                      className="flex items-center gap-3 pt-6"
                      style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                    >
                      <span className="font-display italic text-base" style={{ color: 'var(--color-brand-gold)' }}>
                        explore
                      </span>
                      <span className="flex-1 h-px transition-all duration-700 group-hover:bg-[rgba(203,164,71,0.5)]" style={{ background: 'rgba(203,164,71,0.2)' }} />
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.2}
                        style={{ color: 'var(--color-brand-gold)' }}
                        className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                      <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                        {String(i + 1).padStart(2, '0')} / 0{services.length}
                      </span>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
