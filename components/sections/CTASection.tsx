'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTASection() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Breathing warm gold radial — centered, like candlelight */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(203,164,71,0.12) 0%, rgba(203,164,71,0.04) 35%, transparent 65%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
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
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 1, ease }}
          className="max-w-4xl mx-auto text-center py-20 md:py-28"
        >
          {/* Ornament */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <span className="w-16 h-px" style={{ background: 'rgba(203,164,71,0.5)' }} />
            <span className="font-mono text-[0.6rem] tracking-[0.5em] uppercase" style={{ color: 'var(--color-brand-gold)' }}>
              V · An Invitation
            </span>
            <span className="w-16 h-px" style={{ background: 'rgba(203,164,71,0.5)' }} />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 1, ease }}
            className="font-display font-light leading-[1.1] tracking-[-0.025em] mb-12"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.75rem)', color: 'var(--color-luxe-ink)' }}
          >
            We accept a limited number
            <br />
            of <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>new engagements</span> each year.
          </motion.h2>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ delay: 0.2, duration: 0.9, ease }}
            className="font-sans text-lg leading-[1.7] mb-14 max-w-[52ch] mx-auto"
            style={{ color: 'var(--color-luxe-muted)' }}
          >
            Should our practice align with your needs, we would be glad to begin a conversation. There is no obligation — only an exchange.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ delay: 0.3, duration: 0.9, ease }}
            className="flex flex-col items-center gap-4"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-10 py-4 rounded-none border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
              style={{
                borderColor: 'rgba(203,164,71,0.6)',
                color: 'var(--color-brand-gold)',
              }}
            >
              <span className="font-sans text-sm tracking-[0.2em] uppercase font-medium">
                Request an introduction
              </span>
              <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <p className="font-display italic text-base" style={{ color: 'var(--color-luxe-quiet)' }}>
              or write to us directly at{' '}
              <a
                href="mailto:support@humancreativesolution.id"
                className="underline underline-offset-4 hover:text-brand-gold transition-colors duration-500"
                style={{ textDecorationColor: 'rgba(203,164,71,0.4)' }}
              >
                support@humancreativesolution.id
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
