'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    Icon: TrendingUp,
    numeral: 'I',
    title: 'A strategy made for you alone',
    description:
      'We begin by listening. Then we shape a course of action specific to your business — your constraints, your ambitions, your circumstances.',
  },
  {
    Icon: Zap,
    numeral: 'II',
    title: 'Bureaucracy, handled in silence',
    description:
      'Licensing, permits, regulatory complexity — managed quietly, behind the scenes. You receive the result, not the friction.',
  },
  {
    Icon: Shield,
    numeral: 'III',
    title: 'Finances, refined',
    description:
      'Where most see compliance, we see opportunity. We close the gaps, recover what was missed, and present clarity where there was once confusion.',
  },
];

export default function FeaturesX() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: '#0a0908' }}
    >
      {/* Faint warm radial */}
      <div
        className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.06) 0%, transparent 65%)' }}
        aria-hidden
      />

      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, ease }}
          className="flex items-center gap-4 mb-14"
        >
          <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
          <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
            II · The Practice
          </span>
        </motion.div>

        {/* Editorial headline */}
        <div className="mb-20 md:mb-28 max-w-[20ch]">
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1, ease }}
            className="font-display font-light leading-[1] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', color: '#f0ebde' }}
          >
            What distinguishes{' '}
            <span className="italic" style={{ color: '#cba447' }}>our work</span>.
          </motion.h2>
        </div>

        {/* Three refined dark cards — hairline-divided */}
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.15)' }}>
          {features.map(({ Icon, numeral, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.15, duration: 0.9, ease }}
              className="group relative p-10 md:p-14 transition-colors duration-700 hover:bg-[#100e0c]"
              style={{ background: '#0a0908' }}
            >
              {/* Top metadata row */}
              <div className="flex items-center justify-between mb-12">
                <span
                  className="font-display font-light"
                  style={{ fontSize: '2rem', color: 'rgba(203,164,71,0.4)' }}
                >
                  {numeral}
                </span>
                <Icon
                  size={20}
                  strokeWidth={1.2}
                  style={{ color: 'rgba(203,164,71,0.7)' }}
                  className="transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Title */}
              <h3
                className="font-display font-light leading-[1.1] tracking-[-0.015em] mb-6"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: '#f0ebde' }}
              >
                {title}
              </h3>

              {/* Gold accent line */}
              <div
                className="w-10 h-px mb-6 transition-all duration-700 group-hover:w-20"
                style={{ background: '#cba447' }}
              />

              {/* Body */}
              <p
                className="font-sans text-sm leading-[1.75]"
                style={{ color: '#a8a89f' }}
              >
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
