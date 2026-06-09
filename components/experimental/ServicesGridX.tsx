'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Briefcase, Calculator, Laptop, Megaphone, ArrowUpRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    Icon: Briefcase,
    numeral: 'I',
    title: 'Management & Licensing',
    slug: 'management-license-consultant',
    description:
      'Regulatory architecture, permits, operational refinement — the foundation upon which serious businesses are built.',
  },
  {
    Icon: Calculator,
    numeral: 'II',
    title: 'Finance & Tax',
    slug: 'finance-tax-planning',
    description:
      'Strategic financial planning and tax optimization, designed to preserve capital and reveal opportunity within compliance.',
  },
  {
    Icon: Laptop,
    numeral: 'III',
    title: 'Technology',
    slug: 'it-services',
    description:
      'Considered, durable systems — built to outlast the trend cycle and serve the operation, not the demo.',
  },
  {
    Icon: Megaphone,
    numeral: 'IV',
    title: 'Marketing',
    slug: 'digital-marketing',
    description:
      'A deliberate approach to audience and message. Reach the right rooms; spare yourself the noise.',
  },
];

export default function ServicesGridX() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: '#0a0908' }}
    >
      {/* Faint warm gold radial */}
      <div
        className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.06) 0%, transparent 60%)' }}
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

        {/* Editorial headline */}
        <div className="mb-20 md:mb-28 max-w-[24ch]">
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1, ease }}
            className="font-display font-light leading-[1] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)', color: '#f0ebde' }}
          >
            Four disciplines,
            <br />
            <span className="italic" style={{ color: '#cba447' }}>one quiet standard</span>.
          </motion.h2>
        </div>

        {/* 2×2 hairline-divided dark grid */}
        <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(203,164,71,0.15)' }}>
          {services.map(({ Icon, numeral, title, slug, description }, i) => (
            <motion.div
              key={slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.1, duration: 0.9, ease }}
              style={{ background: '#0a0908' }}
            >
              <Link
                href={`/services/${slug}`}
                className="group block p-10 md:p-14 h-full transition-colors duration-700 hover:bg-[#100e0c]"
              >
                {/* Top row — numeral + icon */}
                <div className="flex items-start justify-between mb-12">
                  <p
                    className="font-display font-light leading-none"
                    style={{ fontSize: '3rem', color: 'rgba(203,164,71,0.4)' }}
                  >
                    {numeral}
                  </p>
                  <Icon
                    size={22}
                    strokeWidth={1.2}
                    style={{ color: 'rgba(203,164,71,0.7)' }}
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Title */}
                <h3
                  className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-6"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#f0ebde' }}
                >
                  {title}
                </h3>

                {/* Gold accent */}
                <div
                  className="w-10 h-px mb-6 transition-all duration-700 group-hover:w-20"
                  style={{ background: '#cba447' }}
                />

                {/* Description */}
                <p
                  className="font-sans text-sm leading-[1.75] mb-10 max-w-[44ch]"
                  style={{ color: '#a8a89f' }}
                >
                  {description}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-3 transition-colors duration-500">
                  <span
                    className="font-mono text-[0.65rem] tracking-[0.3em] uppercase"
                    style={{ color: '#cba447' }}
                  >
                    Explore the discipline
                  </span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.2}
                    style={{ color: '#cba447' }}
                    className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
