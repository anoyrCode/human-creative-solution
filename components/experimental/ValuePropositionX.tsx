'use client';

import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const principles = [
  {
    numeral: 'I',
    title: 'Discretion',
    body: 'Your business is not material for a case study. What we discuss stays between us.',
  },
  {
    numeral: 'II',
    title: 'Continuity',
    body: 'We do not hand off and disappear. We remain on call long after the engagement begins.',
  },
  {
    numeral: 'III',
    title: 'Precision',
    body: 'Every recommendation is weighed against your specific circumstances — not a generic playbook.',
  },
];

export default function ValuePropositionX() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: '#0a0908' }}
    >
      {/* Faint warm gold radial — center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.05) 0%, transparent 60%)' }}
        aria-hidden
      />

      {/* Thin gold hairline — top */}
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

        {/* Editorial headline — asymmetric, generous */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 mb-20 md:mb-28 items-end">
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 1, ease }}
              className="font-display font-light leading-[1] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)', color: '#f0ebde' }}
            >
              We do not hand off decks.
              <br />
              <span className="italic" style={{ color: '#cba447' }}>We remain.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.2, duration: 0.9, ease }}
              className="font-sans text-base leading-[1.75] max-w-[36ch]"
              style={{ color: '#a8a89f' }}
            >
              A consultancy chosen by businesses that value quiet competence over loud promises. Our work is measured in years, not quarters.
            </motion.p>
          </div>
        </div>

        {/* Three principles — refined columns with serif numerals */}
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.15)' }}>
          {principles.map(({ numeral, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.15, duration: 0.9, ease }}
              className="p-10 md:p-12"
              style={{ background: '#0a0908' }}
            >
              <p
                className="font-display font-light leading-none mb-8"
                style={{ fontSize: '3.5rem', color: 'rgba(203,164,71,0.35)' }}
              >
                {numeral}
              </p>
              <p
                className="font-display font-light text-2xl md:text-3xl mb-5 tracking-[-0.01em]"
                style={{ color: '#f0ebde' }}
              >
                {title}
              </p>
              <div
                className="w-10 h-px mb-5"
                style={{ background: 'rgba(203,164,71,0.5)' }}
              />
              <p
                className="font-sans text-sm leading-[1.75] max-w-[34ch]"
                style={{ color: '#a8a89f' }}
              >
                {body}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
