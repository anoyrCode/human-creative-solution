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

export default function Benefits() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, var(--color-luxe-bg) 0%, var(--color-luxe-bg-soft) 50%, var(--color-luxe-bg) 100%)' }}
    >
      {/* Breathing warm gold radial — top */}
      <motion.div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(203,164,71,0.10) 0%, transparent 60%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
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
        <div className="max-w-4xl mb-16 md:mb-28">
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1, ease }}
            className="font-display font-light leading-[1.1] tracking-tight"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 4.5rem)', color: 'var(--color-luxe-ink)' }}
          >
            We are not the largest firm in the room.
            <br className="hidden sm:inline" />{' '}
            <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>
              We are, however, the one that picks up the phone.
            </span>
          </motion.h2>
        </div>

        {/* Three benefits — magazine-spread editorial, alternating layout */}
        <div className="relative">
          {/* Central vertical thread — gold filigree connecting all three */}
          <div
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.25) 8%, rgba(203,164,71,0.25) 92%, transparent)' }}
            aria-hidden
          />

          <div className="space-y-0">
            {benefits.map(({ numeral, title, body }, i) => {
              const isReversed = i % 2 === 1;
              const dropCap = body.charAt(0);
              const restOfBody = body.slice(1);
              return (
                <motion.article
                  key={title}
                  initial={{ opacity: 0, y: 32, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-15%' }}
                  transition={{ delay: i * 0.15, duration: 1, ease }}
                  className="relative py-10 md:py-24"
                >
                  {/* Section divider above (except first) — ornament in middle */}
                  {i > 0 && (
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-center">
                      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25))' }} />
                      <span
                        className="font-display italic px-6"
                        style={{ fontSize: '1.75rem', color: 'rgba(203,164,71,0.6)' }}
                      >
                        &divide;
                      </span>
                      <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(203,164,71,0.25), transparent)' }} />
                    </div>
                  )}

                  {/* Center medallion — gold ring with Roman numeral */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: '-15%' }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className="w-20 h-20 rounded-full flex items-center justify-center relative"
                      style={{
                        background: 'var(--color-luxe-bg-soft)',
                        border: '1px solid rgba(203,164,71,0.4)',
                      }}
                    >
                      {/* Inner ring */}
                      <div
                        className="absolute inset-2 rounded-full"
                        style={{ border: '1px solid rgba(203,164,71,0.2)' }}
                        aria-hidden
                      />
                      <span
                        className="font-display font-light italic leading-none"
                        style={{ fontSize: '1.75rem', color: 'var(--color-brand-gold)' }}
                      >
                        {numeral}
                      </span>
                    </motion.div>
                  </div>

                  {/* Mobile-only numeral medallion at top (since desktop center one is hidden) */}
                  <div className="md:hidden flex items-center gap-3 mb-5">
                    <span
                      className="w-12 h-12 rounded-full flex items-center justify-center font-display italic font-light leading-none shrink-0"
                      style={{
                        border: '1px solid rgba(203,164,71,0.5)',
                        background: 'rgba(203,164,71,0.04)',
                        color: 'var(--color-brand-gold)',
                        fontSize: '1.25rem',
                      }}
                    >
                      {numeral}
                    </span>
                    <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                    <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.7)' }}>
                      Reason · {numeral}
                    </span>
                  </div>

                  {/* Content split — alternating sides */}
                  <div
                    className={`grid md:grid-cols-2 gap-6 md:gap-24 items-center ${isReversed ? 'md:[&>*:first-child]:order-2' : ''}`}
                  >
                    {/* Title side */}
                    <div className={isReversed ? 'md:pl-24' : 'md:pr-24'}>
                      <div className={`hidden md:flex items-center gap-3 mb-6 ${isReversed ? 'md:justify-end md:flex-row-reverse' : ''}`}>
                        <span className="font-mono text-[0.6rem] tracking-[0.4em] uppercase" style={{ color: 'rgba(203,164,71,0.7)' }}>
                          Reason · {numeral}
                        </span>
                        <span className="w-8 h-px" style={{ background: 'rgba(203,164,71,0.4)' }} />
                      </div>
                      <h3
                        className={`font-display font-light leading-[1.05] tracking-tight ${isReversed ? 'md:text-right' : ''}`}
                        style={{ fontSize: 'clamp(1.75rem, 4.5vw, 4rem)', color: 'var(--color-luxe-ink)' }}
                      >
                        {title}
                      </h3>
                    </div>

                    {/* Body side — drop cap */}
                    <div className={isReversed ? 'md:pr-12' : 'md:pl-12'}>
                      <p
                        className="font-sans text-base md:text-lg leading-[1.8] max-w-[42ch]"
                        style={{ color: 'var(--color-luxe-body)' }}
                      >
                        <span
                          className="font-display italic float-left mr-3 mt-1 leading-none"
                          style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                            color: 'var(--color-brand-gold)',
                            lineHeight: '0.85',
                          }}
                        >
                          {dropCap}
                        </span>
                        {restOfBody}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
