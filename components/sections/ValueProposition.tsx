'use client';

import { motion } from 'framer-motion';
import LetterReveal from '@/components/ui/LetterReveal';

const ease = [0.22, 1, 0.36, 1] as const;

const principles = [
  {
    numeral: 'I',
    label: 'The Silence',
    title: 'Discretion',
    body: 'Your business is not material for a case study. What we discuss stays between us.',
  },
  {
    numeral: 'II',
    label: 'The Tenure',
    title: 'Continuity',
    body: 'We do not hand off and disappear. We remain on call long after the engagement begins.',
  },
  {
    numeral: 'III',
    label: 'The Method',
    title: 'Precision',
    body: 'Every recommendation is weighed against your specific circumstances — not a generic playbook.',
  },
];

export default function ValueProposition() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Breathing warm gold radial — center */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(203,164,71,0.05) 0%, transparent 60%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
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
            I · Our Approach
          </span>
        </motion.div>

        {/* Editorial headline — LetterReveal */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-14 md:mb-28 items-end">
          <div className="lg:col-span-8">
            <div
              className="font-display font-light leading-[1.05] tracking-tight block"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 5rem)', color: 'var(--color-luxe-ink)' }}
            >
              <LetterReveal
                text="We do not hand off decks."
                delay={0.05}
                stagger={0.025}
                className="block"
              />
              <span className="italic block" style={{ color: 'var(--color-brand-gold)' }}>
                <LetterReveal
                  text="We remain."
                  delay={0.7}
                  stagger={0.04}
                  className="block"
                />
              </span>
            </div>
          </div>
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.4, duration: 0.9, ease }}
              className="font-sans text-base leading-[1.75] max-w-[36ch]"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              A consultancy chosen by businesses that value quiet competence over loud promises. Our work is measured in years, not quarters.
            </motion.p>
          </div>
        </div>

        {/* Three principles — jewelry-box layered cards */}
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
          {principles.map(({ numeral, label, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.15, duration: 0.9, ease }}
              className="group relative overflow-hidden"
            >
              {/* Card surface — gradient */}
              <div
                style={{
                  background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                  position: 'absolute',
                  inset: 0,
                }}
              />
              {/* Vertical gold pinstripe — left */}
              <div
                className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)' }}
                aria-hidden
              />
              {/* Ghost watermark numeral */}
              <span
                className="absolute -top-10 right-4 font-display font-light leading-none select-none pointer-events-none"
                style={{ fontSize: 'clamp(11rem, 20vw, 18rem)', color: 'rgba(203,164,71,0.05)' }}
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

              <div className="relative p-7 sm:p-10 md:p-14 h-full flex flex-col">
                {/* Metadata row */}
                <div className="flex items-center gap-3 mb-12">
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

                {/* Title */}
                <p
                  className="font-display font-light text-2xl sm:text-3xl md:text-4xl mb-6 tracking-[-0.015em]"
                  style={{ color: 'var(--color-luxe-ink)' }}
                >
                  {title}
                </p>

                {/* Gold accent */}
                <div
                  className="w-10 h-px mb-7 transition-all duration-700 group-hover:w-24"
                  style={{ background: 'var(--color-brand-gold)' }}
                />

                {/* Body */}
                <p
                  className="font-sans text-sm leading-[1.75] max-w-[36ch] flex-1"
                  style={{ color: 'var(--color-luxe-body)' }}
                >
                  {body}
                </p>

                {/* Footer ornament */}
                <div
                  className="flex items-center gap-3 mt-10 pt-6"
                  style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                >
                  <span className="font-display italic text-sm" style={{ color: 'var(--color-brand-gold)' }}>
                    principle
                  </span>
                  <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                  <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                    {String(i + 1).padStart(2, '0')} / 0{principles.length}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
