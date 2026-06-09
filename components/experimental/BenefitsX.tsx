'use client';

import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const benefits = [
  {
    numeral: 'I',
    title: 'Quiet attention',
    body: 'No mass marketing. No CRM cadences. When you write, a partner reads it. When you call, a partner answers.',
  },
  {
    numeral: 'II',
    title: 'Embedded craft',
    body: 'Your concerns become ours. Our team learns your operation as if we had built it ourselves.',
  },
  {
    numeral: 'III',
    title: 'A single relationship',
    body: 'Licensing, finance, technology, marketing — four disciplines, one accountable team. You will never be passed between vendors.',
  },
];

export default function BenefitsX() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0908 0%, #100e0c 50%, #0a0908 100%)' }}
    >
      {/* Warm gold radial glow — top */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(203,164,71,0.10) 0%, transparent 60%)' }}
        aria-hidden
      />

      {/* Top + bottom hairlines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.12) 50%, transparent)' }}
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
            III · Why Clients Remain
          </span>
        </motion.div>

        {/* Editorial centered headline */}
        <div className="max-w-4xl mb-20 md:mb-28">
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1, ease }}
            className="font-display font-light leading-[1.05] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)', color: '#f0ebde' }}
          >
            We are not the largest firm in the room.
            <br />
            <span className="italic" style={{ color: '#cba447' }}>
              We are, however, the one that picks up the phone.
            </span>
          </motion.h2>
        </div>

        {/* Three benefits — editorial split list with hairline */}
        <ul className="space-y-px" style={{ background: 'rgba(203,164,71,0.15)' }}>
          {benefits.map(({ numeral, title, body }, i) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.12, duration: 0.9, ease }}
              className="grid md:grid-cols-12 gap-6 md:gap-10 py-10 md:py-14 px-2"
              style={{ background: 'transparent' }}
            >
              <div className="md:col-span-1">
                <p
                  className="font-display font-light leading-none"
                  style={{ fontSize: '2.5rem', color: 'rgba(203,164,71,0.6)' }}
                >
                  {numeral}
                </p>
              </div>
              <div className="md:col-span-4">
                <h3
                  className="font-display font-light leading-[1.05] tracking-[-0.015em]"
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)', color: '#f0ebde' }}
                >
                  {title}
                </h3>
                <div
                  className="w-10 h-px mt-4"
                  style={{ background: '#cba447' }}
                />
              </div>
              <div className="md:col-span-7">
                <p
                  className="font-sans text-base leading-[1.75] max-w-[58ch]"
                  style={{ color: '#c4bfb1' }}
                >
                  {body}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
