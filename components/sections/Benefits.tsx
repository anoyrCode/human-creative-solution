'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const benefits = [
  {
    title: 'Exceptional service',
    description: 'Every project delivered with precision, professionalism, and genuine care for your business goals.',
  },
  {
    title: 'Responsive support',
    description: 'Fast, reliable assistance whenever you need it — our team is always ready to help you move forward.',
  },
  {
    title: 'Comprehensive resources',
    description: 'All the tools, guidance, and expertise you need — management, finance, IT, and marketing — under one roof.',
  },
];

export default function Benefits() {
  return (
    <section className="py-section-md relative overflow-hidden" style={{ background: '#0e0e0c' }}>
      {/* Decorative gold glow — top left */}
      <div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      {/* Subtle gold vertical line */}
      <div
        className="absolute left-0 top-1/4 bottom-1/4 w-px pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #cba447, transparent)' }}
        aria-hidden="true"
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Asymmetric 7 / 5 split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left — 7 cols: eyebrow + heading */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-px bg-brand-gold block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold">
                — 03 / Benefits
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16, filter: 'blur(5px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.08, duration: 0.7, ease }}
              className="font-display font-normal text-paper leading-[1.05] tracking-[-0.02em]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Many businesses trust our consulting services to enhance their operations and drive growth.
            </motion.h2>

            {/* Large decorative numeral */}
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8, ease }}
              className="font-display font-normal leading-none select-none mt-10 block"
              style={{ fontSize: 'clamp(6rem, 10vw, 10rem)', color: 'rgba(203,164,71,0.08)' }}
              aria-hidden="true"
            >
              03
            </motion.span>
          </div>

          {/* Right — 5 cols: subheading + benefit list */}
          <div className="lg:col-span-5 lg:pt-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, ease }}
              className="font-sans text-base text-ink-300 leading-[1.6] mb-10"
            >
              What you will gain from our services
            </motion.p>
            <ul className="space-y-8">
              {benefits.map(({ title, description }, i) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, x: 16, filter: 'blur(3px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.55, ease }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-0.5 shrink-0">
                    <CheckCircle size={18} strokeWidth={1.5} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="font-sans text-base text-paper font-medium mb-1">{title}</p>
                    <p className="font-sans text-sm text-ink-400 leading-[1.6]">{description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
