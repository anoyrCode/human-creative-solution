'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] flex items-center pt-10 md:pt-14 pb-section-md overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* ── Background — dark luxury, sparse gold ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden>
        {/* Breathing warm gold radial — top right */}
        <motion.div
          className="absolute -top-40 -right-40 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, rgba(203,164,71,0.04) 35%, transparent 70%)',
            y: glowY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Faint warm vignette — bottom left */}
        <motion.div
          className="absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.05) 0%, transparent 60%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />

        {/* Thin gold hairlines — top + bottom of section */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.35) 30%, rgba(203,164,71,0.35) 70%, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
        />

        {/* Vertical thin gold rule — left edge */}
        <div
          className="absolute left-10 top-1/4 bottom-1/4 w-px hidden lg:block"
          style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        {/* Decorative gold rings — right side, parallax */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[8%] w-[640px] h-[640px] rounded-full hidden lg:block"
          style={{ border: '1px solid rgba(203,164,71,0.12)', y: ringY, willChange: 'transform' }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[8%] w-[480px] h-[480px] rounded-full hidden lg:block"
          style={{ border: '1px solid rgba(203,164,71,0.07)', y: ringY, willChange: 'transform' }}
        />
      </div>

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16 w-full">

        {/* ── Refined eyebrow ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.9, ease }}
          className="flex items-center gap-4 mb-12 md:mb-16"
        >
          <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
          <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
            Human Creative Solution
          </span>
          <span className="hidden md:block flex-1 h-px" style={{ background: 'rgba(203,164,71,0.15)' }} />
          <span className="hidden md:block font-mono text-[0.65rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
            Est. Sidoarjo, 2023
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* ── Left — 7 cols ── */}
          <div className="lg:col-span-7">

            {/* H1 — serif, gold italic, word stagger blur */}
            <h1
              className="font-display font-light leading-[1] tracking-[-0.025em] mb-10 md:mb-12"
              style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', color: 'var(--color-luxe-ink)' }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.2, duration: 1, ease }}
                className="inline"
              >
                Unlock your{' '}
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.4, duration: 1, ease }}
                className="italic inline-block relative"
                style={{ color: 'var(--color-brand-gold)' }}
              >
                business
                {/* Hand-drawn wavy underline — drawn in after word reveals */}
                <motion.svg
                  viewBox="0 0 100 8"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute left-0 -bottom-1 w-full pointer-events-none"
                  style={{ height: '0.18em' }}
                  aria-hidden
                >
                  <motion.path
                    d="M1,4 C12,1 22,7 35,4 C48,1 60,7 72,4 C84,1 92,6 99,3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ delay: 1.1, duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
                    vectorEffect="non-scaling-stroke"
                  />
                </motion.svg>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.6, duration: 1, ease }}
                className="inline"
              >
                {' '}potential.
              </motion.span>
            </h1>

            {/* Refined paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.9, ease }}
              className="font-sans text-base md:text-lg leading-[1.7] max-w-[52ch] mb-10 md:mb-12"
              style={{ color: 'var(--color-luxe-body)' }}
            >
              A private consultancy for businesses that prize precision, discretion, and outcomes over decks. We work alongside you — and we stay.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.9, ease }}
              className="flex flex-wrap items-center gap-x-6 gap-y-4"
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-none border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
                style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
              >
                <span className="font-sans text-xs sm:text-sm tracking-[0.15em] uppercase font-medium">
                  Discover our practice
                </span>
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="font-sans text-xs sm:text-sm tracking-[0.15em] uppercase font-medium transition-colors duration-500 hover:text-brand-gold"
                style={{ color: 'var(--color-luxe-muted)' }}
              >
                Request an introduction
              </Link>
            </motion.div>

            {/* Refined stat row — CountUp on numerals */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.9, ease }}
              className="mt-14 md:mt-20 pt-8 md:pt-10 grid grid-cols-3 gap-3 sm:gap-6 md:flex md:items-end md:gap-16"
              style={{ borderTop: '1px solid rgba(203,164,71,0.15)' }}
            >
              <div>
                <p
                  className="font-display font-light leading-none mb-1.5 md:mb-2"
                  style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)', color: 'var(--color-brand-gold)' }}
                >
                  <CountUp end={25} suffix="+" />
                </p>
                <p className="font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.2em] sm:tracking-[0.3em] uppercase leading-snug" style={{ color: 'var(--color-luxe-quiet)' }}>
                  Businesses entrusted
                </p>
              </div>
              <div className="hidden md:block w-px h-12" style={{ background: 'rgba(203,164,71,0.18)' }} />
              <div>
                <p
                  className="font-display font-light leading-none mb-1.5 md:mb-2"
                  style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)', color: 'var(--color-brand-gold)' }}
                >
                  <CountUp end={4} />
                </p>
                <p className="font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.2em] sm:tracking-[0.3em] uppercase leading-snug" style={{ color: 'var(--color-luxe-quiet)' }}>
                  Disciplines
                </p>
              </div>
              <div className="hidden md:block w-px h-12" style={{ background: 'rgba(203,164,71,0.18)' }} />
              <div>
                <p
                  className="font-display font-light leading-none mb-1.5 md:mb-2"
                  style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)', color: 'var(--color-brand-gold)' }}
                >
                  III
                </p>
                <p className="font-mono text-[0.55rem] sm:text-[0.6rem] tracking-[0.2em] sm:tracking-[0.3em] uppercase leading-snug" style={{ color: 'var(--color-luxe-quiet)' }}>
                  Years
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Right — 5 cols — Framed dark portrait ── */}
          <div className="hidden lg:block lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 1.1, ease }}
              className="relative aspect-[4/5]"
            >
              {/* Gold corner brackets */}
              <div
                className="absolute -top-3 -left-3 w-10 h-10 pointer-events-none z-10"
                style={{ borderTop: '1px solid rgba(203,164,71,0.6)', borderLeft: '1px solid rgba(203,164,71,0.6)' }}
              />
              <div
                className="absolute -bottom-3 -right-3 w-10 h-10 pointer-events-none z-10"
                style={{ borderBottom: '1px solid rgba(203,164,71,0.6)', borderRight: '1px solid rgba(203,164,71,0.6)' }}
              />

              {/* Dark portrait — cinematic treatment */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=85"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  style={{ filter: 'grayscale(1) brightness(0.55) contrast(1.15)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, rgba(10,9,8,0.2) 0%, rgba(10,9,8,0.55) 70%, rgba(10,9,8,0.85) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 mix-blend-overlay"
                  style={{
                    background: 'linear-gradient(135deg, rgba(203,164,71,0.18) 0%, transparent 60%)',
                  }}
                />
              </div>

              {/* Caption block */}
              <div
                className="absolute bottom-6 left-6 right-6 pt-4"
                style={{ borderTop: '1px solid rgba(203,164,71,0.4)' }}
              >
                <p
                  className="font-display italic font-light text-xl mb-1"
                  style={{ color: 'var(--color-luxe-ink)' }}
                >
                  &ldquo;Quietly, with great care.&rdquo;
                </p>
                <p className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.6)' }}>
                  — the hcs philosophy
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
