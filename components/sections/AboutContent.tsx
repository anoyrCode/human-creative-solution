'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '@/components/ui/TiltCard';
import LetterReveal from '@/components/ui/LetterReveal';
import { Star, TrendingUp, Heart, Rocket, Target, Lightbulb, Award } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;
const COMMIT_ICONS = [Star, TrendingUp, Heart, Rocket];
const FOCUS_ICONS = [Target, Lightbulb, Award];
const COMMIT_NUMERALS = ['I', 'II', 'III', 'IV'];
const FOCUS_NUMERALS = ['I', 'II', 'III'];

export default function AboutContent() {
  const t = useTranslations('about');

  const commitments = [0, 1, 2, 3].map((i) => ({
    Icon: COMMIT_ICONS[i],
    numeral: COMMIT_NUMERALS[i],
    label: t(`commitments.${i}.label`),
    text: t(`commitments.${i}.text`),
  }));

  const focusItems = [0, 1, 2].map((i) => ({
    Icon: FOCUS_ICONS[i],
    numeral: FOCUS_NUMERALS[i],
    label: t(`focus_items.${i}.label`),
    title: t(`focus_items.${i}.title`),
  }));

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const glowTopY = useTransform(heroProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(heroProgress, [0, 1], ['0%', '30%']);
  const ringY = useTransform(heroProgress, [0, 1], ['0%', '-15%']);

  const taglineRef = useRef<HTMLElement>(null);
  const { scrollYProgress: taglineProgress } = useScroll({
    target: taglineRef,
    offset: ['start end', 'end start'],
  });
  const accentLineY = useTransform(taglineProgress, [0, 1], ['0%', '-25%']);

  const commitRef = useRef<HTMLElement>(null);
  const { scrollYProgress: commitProgress } = useScroll({
    target: commitRef,
    offset: ['start end', 'end start'],
  });
  const ghostNumY = useTransform(commitProgress, [0, 1], ['0%', '-55%']);

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Breathing warm glow — top right */}
        <motion.div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)',
            y: glowTopY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        {/* Breathing warm glow — bottom left */}
        <motion.div
          className="absolute -bottom-32 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 70%)',
            y: glowBotY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden
        />
        {/* Decorative gold ring — right side */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[5%] w-[560px] h-[560px] rounded-full hidden lg:block pointer-events-none"
          style={{ border: '1px solid rgba(203,164,71,0.10)', y: ringY, willChange: 'transform' }}
          aria-hidden
        />

        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.9, ease }}
            className="flex items-center gap-4 mb-12"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('eyebrow')}
            </span>
          </motion.div>

          <h1
            className="font-display font-light leading-[1.05] tracking-tight mb-12 md:mb-20"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', color: 'var(--color-luxe-ink)' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.2, duration: 1, ease }}
              className="inline"
            >
              {t('h1_1')}{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.4, duration: 1, ease }}
              className="italic inline"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              {t('h1_2')}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.6, duration: 1, ease }}
              className="inline"
            >
              {' '}{t('h1_3')}
            </motion.span>
          </h1>

          {/* Intro — offset to the right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.9, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p
                className="font-sans text-base md:text-xl leading-[1.65] tracking-[-0.005em]"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {t('intro')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tagline pull-quote — asymmetric oversized magazine spread ── */}
      <section
        ref={taglineRef}
        className="py-section-md relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, var(--color-luxe-bg) 0%, var(--color-luxe-bg-soft) 50%, var(--color-luxe-bg) 100%)' }}
      >
        <motion.div
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 70%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        <motion.div
          className="absolute left-10 top-1/4 bottom-1/4 w-px pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(203,164,71,0.4), transparent)', y: accentLineY }}
          aria-hidden
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Section eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease }}
            className="flex items-center gap-4 mb-12 md:mb-16"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('manifesto_eyebrow')}
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-end relative">

            {/* ── Oversized asymmetric quote — left, breaks grid ── */}
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 1.1, ease }}
              className="lg:col-span-9 relative"
            >
              {/* Oversized opening quote — decoration in negative margin */}
              <motion.span
                initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '-15%' }}
                transition={{ duration: 1.2, ease, delay: 0.2 }}
                className="absolute font-display italic font-light leading-none select-none pointer-events-none -top-4 sm:-top-8 md:-top-16 -left-1 sm:-left-3 md:-left-8"
                style={{
                  fontSize: 'clamp(5rem, 16vw, 16rem)',
                  color: 'rgba(203,164,71,0.18)',
                  fontFeatureSettings: '"swsh", "ss01"',
                }}
                aria-hidden
              >
                &ldquo;
              </motion.span>

              <p
                className="font-display italic font-light leading-[0.95] tracking-tight relative pl-6 sm:pl-12 md:pl-20 lg:pl-24"
                style={{
                  fontSize: 'clamp(2.25rem, 9vw, 7.5rem)',
                  color: 'var(--color-luxe-ink)',
                }}
              >
                Smart{' '}
                <span style={{ color: 'var(--color-brand-gold)' }}>HAC&apos;S</span>
                <br />
                for{' '}
                <span className="not-italic" style={{ color: 'var(--color-luxe-muted)' }}>
                  Smarter
                </span>
                <br />
                Business<span style={{ color: 'var(--color-brand-gold)' }}>.</span>
              </p>

              {/* Hand-drawn flourish under the quote */}
              <motion.svg
                viewBox="0 0 280 32"
                fill="none"
                className="mt-6 md:mt-8 ml-6 sm:ml-12 md:ml-20 lg:ml-24 w-40 sm:w-56 md:w-64 h-6 md:h-7"
                style={{ color: 'var(--color-brand-gold)' }}
                aria-hidden
              >
                <motion.path
                  d="M4,18 C28,8 52,24 80,16 C108,8 136,22 168,14 C200,6 232,20 260,12 L256,16 M260,12 L254,9"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.85 }}
                  viewport={{ once: true, margin: '-15%' }}
                  transition={{ delay: 0.9, duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
                />
              </motion.svg>
            </motion.div>

            {/* ── Right column — legal name as marginalia ── */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.9, ease }}
              className="lg:col-span-3 lg:pb-6 relative"
            >
              {/* Vertical hairline on desktop only — magazine sidebar rule */}
              <div
                className="hidden lg:block absolute -left-6 top-2 bottom-2 w-px"
                style={{ background: 'rgba(203,164,71,0.3)' }}
                aria-hidden
              />
              <p className="font-mono text-[0.6rem] tracking-[0.4em] uppercase text-brand-gold mb-3 flex items-center gap-2">
                <span className="opacity-60">⁂</span> {t('manifesto_filed')}
              </p>
              <p className="font-display italic text-base sm:text-lg leading-[1.5]" style={{ color: 'var(--color-luxe-body)' }}>
                PT Handal Amanah Cipta Sukses
              </p>
              <p className="font-mono text-[0.55rem] tracking-[0.3em] uppercase mt-4" style={{ color: 'var(--color-luxe-quiet)' }}>
                {t('manifesto_est')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Commitment ──────────────────────────────── */}
      <section
        ref={commitRef}
        className="py-section-md relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Ghost numeral parallax */}
        <motion.div
          className="absolute -top-10 -right-6 font-display font-light leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.06)', y: ghostNumY }}
          aria-hidden
        >
          I
        </motion.div>

        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
        />

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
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
              {t('commitment_eyebrow')}
            </span>
          </motion.div>

          {/* Headline — 2-column: LetterReveal left + body text right */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-14 md:mb-24">
            <div className="lg:col-span-7">
              <div
                className="font-display font-light leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 5.5vw, 4.75rem)', color: 'var(--color-luxe-ink)' }}
              >
                <LetterReveal
                  text={t('commitment_h2_1')}
                  delay={0.05}
                  stagger={0.04}
                  className="block"
                />
                <span className="italic block" style={{ color: 'var(--color-brand-gold)' }}>
                  <LetterReveal
                    text={t('commitment_h2_2')}
                    delay={0.45}
                    stagger={0.05}
                    className="block"
                  />
                </span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.5, duration: 0.9, ease }}
              className="lg:col-span-5 flex items-end"
            >
              <p
                className="font-sans text-base md:text-lg leading-[1.7] tracking-[-0.005em]"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {t('commitment_body')}
              </p>
            </motion.div>
          </div>

          {/* Commitment cards — 2x2 jewelry-box grid */}
          <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
            {commitments.map(({ Icon, numeral, label, text }, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.1, duration: 0.9, ease }}
              >
                <TiltCard intensity={4} className="h-full">
                  <div className="group relative h-full overflow-hidden">
                    {/* Card surface */}
                    <div
                      style={{
                        background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                        position: 'absolute',
                        inset: 0,
                      }}
                    />
                    {/* Pinstripe */}
                    <div
                      className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                      style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)' }}
                      aria-hidden
                    />
                    {/* Ghost numeral */}
                    <span
                      className="absolute -top-10 right-6 font-display font-light leading-none select-none pointer-events-none"
                      style={{ fontSize: 'clamp(11rem, 22vw, 20rem)', color: 'rgba(203,164,71,0.05)' }}
                      aria-hidden
                    >
                      {numeral}
                    </span>
                    {/* Corner brackets */}
                    <div
                      className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                      style={{ borderTop: '1px solid rgba(203,164,71,0.45)', borderLeft: '1px solid rgba(203,164,71,0.45)' }}
                      aria-hidden
                    />
                    <div
                      className="absolute bottom-6 right-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                      style={{ borderBottom: '1px solid rgba(203,164,71,0.45)', borderRight: '1px solid rgba(203,164,71,0.45)' }}
                      aria-hidden
                    />

                    <div className="relative p-7 sm:p-10 md:p-14 h-full flex flex-col">
                      {/* Metadata row */}
                      <div className="flex items-center justify-between mb-12">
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
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-[8deg]"
                          style={{ border: '1px solid rgba(203,164,71,0.4)' }}
                        >
                          <Icon size={14} strokeWidth={1.2} style={{ color: 'rgba(203,164,71,0.8)' }} />
                        </div>
                      </div>

                      {/* Statement */}
                      <p
                        className="font-display font-light leading-tight tracking-[-0.01em] mb-6 flex-1"
                        style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                      >
                        {text}
                      </p>

                      {/* Gold accent */}
                      <div
                        className="w-10 h-px mb-6 transition-all duration-700 group-hover:w-24"
                        style={{ background: 'var(--color-brand-gold)' }}
                      />

                      {/* Footer ornament */}
                      <div
                        className="flex items-center gap-3 pt-4"
                        style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                      >
                        <span className="font-display italic text-sm" style={{ color: 'var(--color-brand-gold)' }}>
                          {t('commitment_footer')}
                        </span>
                        <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                        <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                          {String(i + 1).padStart(2, '0')} / 0{commitments.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Statement divider ──────────────────────────────── */}
      <section
        className="py-16 md:py-24 relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg-soft)' }}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.4) 50%, transparent)' }}
        />
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative text-center">
          <div
            className="inline-flex items-center gap-3 md:gap-6 px-4 md:px-10 relative max-w-full"
            style={{ background: 'var(--color-luxe-bg-soft)' }}
          >
            <span
              className="font-display italic font-light text-3xl md:text-5xl leading-none shrink-0"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              &divide;
            </span>
            <p
              className="font-display italic font-light leading-tight tracking-[-0.02em]"
              style={{ fontSize: 'clamp(1.125rem, 3vw, 2.25rem)', color: 'var(--color-luxe-ink)' }}
            >
              {t('divider')}
            </p>
            <span
              className="font-display italic font-light text-3xl md:text-5xl leading-none shrink-0"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              &divide;
            </span>
          </div>
        </div>
      </section>

      {/* ── Our Focus ────────────────────────── */}
      <section
        className="py-section-md relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        <div
          className="absolute -top-10 -left-6 font-display font-light leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.06)' }}
          aria-hidden
        >
          II
        </div>

        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
        />

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.9, ease }}
            className="flex items-center gap-4 mb-14"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('focus_eyebrow')}
            </span>
          </motion.div>

          {/* Headline — 2-column: LetterReveal left + body text right */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-14 md:mb-24">
            <div className="lg:col-span-7">
              <div
                className="font-display font-light leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2rem, 5.5vw, 4.75rem)', color: 'var(--color-luxe-ink)' }}
              >
                <LetterReveal
                  text={t('focus_h2_1')}
                  delay={0.05}
                  stagger={0.05}
                  className="block"
                />
                <span className="italic block" style={{ color: 'var(--color-brand-gold)' }}>
                  <LetterReveal
                    text={t('focus_h2_2')}
                    delay={0.4}
                    stagger={0.05}
                    className="block"
                  />
                </span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.5, duration: 0.9, ease }}
              className="lg:col-span-5 flex items-end"
            >
              <p
                className="font-sans text-base md:text-lg leading-[1.7] tracking-[-0.005em]"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {t('focus_body')}
              </p>
            </motion.div>
          </div>

          {/* 3-column jewelry-box TiltCards */}
          <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
            {focusItems.map(({ Icon, numeral, label, title }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.12, duration: 0.9, ease }}
              >
                <TiltCard intensity={4} className="h-full">
                  <div className="group relative h-full overflow-hidden">
                    {/* Card surface */}
                    <div
                      style={{
                        background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                        position: 'absolute',
                        inset: 0,
                      }}
                    />
                    {/* Pinstripe */}
                    <div
                      className="absolute left-0 top-16 bottom-16 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                      style={{ background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)' }}
                      aria-hidden
                    />
                    {/* Ghost numeral */}
                    <span
                      className="absolute -top-10 right-4 font-display font-light leading-none select-none pointer-events-none"
                      style={{ fontSize: 'clamp(11rem, 20vw, 18rem)', color: 'rgba(203,164,71,0.05)' }}
                      aria-hidden
                    >
                      {numeral}
                    </span>
                    {/* Corner brackets */}
                    <div
                      className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                      style={{ borderTop: '1px solid rgba(203,164,71,0.45)', borderLeft: '1px solid rgba(203,164,71,0.45)' }}
                      aria-hidden
                    />
                    <div
                      className="absolute bottom-6 right-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                      style={{ borderBottom: '1px solid rgba(203,164,71,0.45)', borderRight: '1px solid rgba(203,164,71,0.45)' }}
                      aria-hidden
                    />

                    <div className="relative p-7 sm:p-10 md:p-14 h-full flex flex-col">
                      {/* Metadata row */}
                      <div className="flex items-center justify-between mb-12">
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
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-[8deg]"
                          style={{ border: '1px solid rgba(203,164,71,0.4)' }}
                        >
                          <Icon size={14} strokeWidth={1.2} style={{ color: 'rgba(203,164,71,0.8)' }} />
                        </div>
                      </div>

                      {/* Title */}
                      <p
                        className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-6 flex-1"
                        style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                      >
                        {title}
                      </p>

                      {/* Gold accent */}
                      <div
                        className="w-10 h-px mb-6 transition-all duration-700 group-hover:w-24"
                        style={{ background: 'var(--color-brand-gold)' }}
                      />

                      {/* Footer ornament */}
                      <div
                        className="flex items-center gap-3 pt-4"
                        style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                      >
                        <span className="font-display italic text-sm" style={{ color: 'var(--color-brand-gold)' }}>
                          {t('focus_footer')}
                        </span>
                        <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                        <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                          {String(i + 1).padStart(2, '0')} / 0{focusItems.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
