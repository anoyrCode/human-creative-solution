'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TiltCard from '@/components/ui/TiltCard';
import LetterReveal from '@/components/ui/LetterReveal';
import { Star, TrendingUp, Heart, Rocket, Target, Lightbulb, Award } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const commitments = [
  { Icon: Star, text: 'Delivering superior service' },
  { Icon: TrendingUp, text: 'Exceeding expectations' },
  { Icon: Heart, text: 'Humanistic approach' },
  { Icon: Rocket, text: 'Empowering business growth' },
];

const focusItems = [
  { Icon: Target, number: '01', label: 'Expert guidance' },
  { Icon: Lightbulb, number: '02', label: 'Innovative thinking' },
  { Icon: Award, number: '03', label: 'Dedication to client success' },
];

export default function AboutContent() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(heroProgress, [0, 1], ['0%', '-35%']);
  const glowTopY = useTransform(heroProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(heroProgress, [0, 1], ['0%',  '30%']);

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
        style={{ background: 'linear-gradient(135deg, #faf8f3 60%, #f7efd9 100%)' }}
      >
        {/* Dot grid */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            y: dotY,
          }}
          aria-hidden="true"
        />
        {/* Ambient glow — top-right (breathing) */}
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden="true"
        />
        {/* Ambient glow — bottom-left (breathing) */}
        <motion.div
          className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-8 h-px bg-brand-gold block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
              About HCS
            </span>
          </motion.div>

          <h1
            className="font-display font-normal text-ink-900 leading-[0.95] tracking-[-0.03em] mb-14 md:mb-20"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15, duration: 0.75, ease }}
              className="inline"
            >
              About Human{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.28, duration: 0.75, ease }}
              className="italic text-brand-gold inline"
            >
              Creative
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.41, duration: 0.75, ease }}
              className="inline"
            >
              {' '}Solution
            </motion.span>
          </h1>

          {/* Intro — offset to the right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p className="font-sans text-xl text-ink-700 leading-[1.55] tracking-[-0.005em]">
                A company dedicated to providing innovative solutions to meet your business needs. Founded as PT Handal Amanah Cipta Sukses, we specialize in services designed to streamline operations, enhance efficiency, and propel your brand to new heights.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Tagline pull-quote ──────────────────────────────── */}
      <section ref={taglineRef} className="py-section-md relative overflow-hidden" style={{ background: '#0e0e0c' }}>
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <motion.div
          className="absolute left-0 top-1/4 bottom-1/4 w-px pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #cba447, transparent)', y: accentLineY }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-8"
            >
              <div className="w-8 h-px bg-brand-gold mb-8" />
              <p
                className="font-display italic font-normal text-paper leading-[1.1] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                &ldquo;Smart HAC&apos;S for Smarter Business&rdquo;
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
              className="lg:col-span-4"
            >
              <p className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold mb-2">
                Legal name
              </p>
              <p className="font-sans text-base text-ink-300">
                PT Handal Amanah Cipta Sukses
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Our Commitment — bold oversized header + dark/light list ── */}
      <section
        ref={commitRef}
        className="py-section-md relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
          aria-hidden
        />
        {/* Ghost number (parallax) */}
        <motion.div
          className="absolute -top-10 -right-6 font-display leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.08)', y: ghostNumY }}
          aria-hidden
        >
          01
        </motion.div>

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          {/* Divider stripe */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.7, ease }}
            className="flex items-baseline gap-4 mb-12"
          >
            <div className="w-12 h-px bg-brand-gold" />
            <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— our commitment</span>
            <div className="flex-1 h-px bg-ink-200" />
            <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 01 · principles</span>
          </motion.div>

          {/* Stacked oversized headline — letter-by-letter reveal */}
          <div className="mb-20 md:mb-24">
            <LetterReveal
              text="WHAT WE"
              delay={0.05}
              stagger={0.05}
              className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            />
            <LetterReveal
              text="promise."
              delay={0.45}
              stagger={0.05}
              className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] pl-16 md:pl-32 block"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            />
          </div>

          {/* Commitment cards — 2x2 alternating dark/light grid */}
          <div className="grid md:grid-cols-2 gap-4 md:gap-0">
            {commitments.map(({ Icon, text }, i) => {
              const isDark = i % 2 === 0;
              const isFirstRow = i < 2;
              const isLastRow = i >= commitments.length - 2;
              const isLeftCol = i % 2 === 0;
              return (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease }}
                >
                  <TiltCard
                    intensity={5}
                    className={`group relative overflow-hidden p-10 md:p-12 h-full ${
                      isFirstRow && isLeftCol ? 'md:rounded-tl-3xl' : ''
                    } ${isFirstRow && !isLeftCol ? 'md:rounded-tr-3xl' : ''} ${
                      isLastRow && isLeftCol ? 'md:rounded-bl-3xl' : ''
                    } ${isLastRow && !isLeftCol ? 'md:rounded-br-3xl' : ''} ${
                      isDark ? 'bg-ink-900' : 'bg-paper-pure'
                    }`}
                  >
                  <span
                    className="absolute -top-6 -right-2 font-display leading-none select-none pointer-events-none"
                    style={{ fontSize: '11rem', color: isDark ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.14)' }}
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="relative flex items-center gap-6">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${isDark ? 'bg-brand-gold/15 group-hover:bg-brand-gold' : 'bg-brand-gold-tint group-hover:bg-brand-gold'}`}>
                      <Icon size={18} strokeWidth={1.5} className="text-brand-gold group-hover:text-ink-900 transition-colors duration-300" />
                    </div>
                    <div className="flex-1">
                      <span className={`font-mono text-[0.65rem] tracking-[0.2em] uppercase block mb-1 ${isDark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                        [{String(i + 1).padStart(2, '0')}]
                      </span>
                      <p
                        className={`font-display font-normal leading-tight tracking-[-0.01em] ${isDark ? 'text-paper' : 'text-ink-900'}`}
                        style={{ fontSize: 'clamp(1.375rem, 2.25vw, 1.75rem)' }}
                      >
                        {text}
                      </p>
                    </div>
                  </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Statement divider ──────────────────────────────── */}
      <section className="bg-ink-900 py-24 relative overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px bg-brand-gold opacity-30" />
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative text-center">
          <div className="inline-flex items-center gap-6 bg-ink-900 px-10 relative">
            <span className="font-display italic text-brand-gold text-5xl leading-none">&divide;</span>
            <p className="font-display italic font-normal text-paper leading-tight tracking-[-0.02em]" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              focus over breadth.
            </p>
            <span className="font-display italic text-brand-gold text-5xl leading-none">&divide;</span>
          </div>
        </div>
      </section>

      {/* ── Our Focus — bold cards ────────────────────────── */}
      <section
        className="py-section-md relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
          aria-hidden
        />
        <div
          className="absolute -top-10 -left-6 font-display leading-none select-none pointer-events-none"
          style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.07)' }}
          aria-hidden
        >
          02
        </div>

        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ duration: 0.7, ease }}
            className="flex items-baseline gap-4 mb-12"
          >
            <div className="w-12 h-px bg-brand-gold" />
            <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— our focus</span>
            <div className="flex-1 h-px bg-ink-200" />
            <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 02 · disciplines</span>
          </motion.div>

          <div className="mb-16 flex flex-wrap items-baseline gap-x-6">
            <LetterReveal
              text="THREE"
              delay={0.05}
              stagger={0.06}
              className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            />
            <LetterReveal
              text="pillars."
              delay={0.4}
              stagger={0.05}
              className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] block"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            />
          </div>

          {/* 3-column cards with ghost numbers */}
          <div className="grid md:grid-cols-3 gap-4 md:gap-0">
            {focusItems.map(({ Icon, number, label }, i) => {
              const isDark = i === 1;
              const isFirst = i === 0;
              const isLast = i === focusItems.length - 1;
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease }}
                >
                  <TiltCard
                    intensity={5}
                    className={`group relative overflow-hidden p-10 md:p-12 h-full ${
                      isFirst ? 'md:rounded-l-3xl' : ''
                    } ${isLast ? 'md:rounded-r-3xl' : ''} ${
                      isDark ? 'bg-ink-900' : 'bg-paper-pure'
                    }`}
                  >
                  <span
                    className="absolute -top-6 -right-2 font-display leading-none select-none pointer-events-none"
                    style={{ fontSize: '11rem', color: isDark ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.14)' }}
                    aria-hidden
                  >
                    {number}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between mb-10">
                      <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                        [{number}]
                      </span>
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${isDark ? 'bg-brand-gold/15 group-hover:bg-brand-gold' : 'bg-brand-gold-tint group-hover:bg-brand-gold'}`}>
                        <Icon size={20} strokeWidth={1.5} className="text-brand-gold group-hover:text-ink-900 transition-colors duration-300" />
                      </div>
                    </div>
                    <p
                      className={`font-display font-normal leading-[0.95] tracking-[-0.02em] mb-8 ${isDark ? 'text-paper' : 'text-ink-900'}`}
                      style={{ fontSize: 'clamp(1.5rem, 2.75vw, 2.25rem)' }}
                    >
                      {label}
                    </p>
                    <div className="flex items-center gap-2 pt-6 border-t border-current/10">
                      <div className={`w-8 h-px transition-all duration-300 group-hover:w-16 ${isDark ? 'bg-brand-gold' : 'bg-ink-900 group-hover:bg-brand-gold-deep'}`} />
                      <span className={`font-mono text-[0.65rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-ink-700'}`}>
                        {String(i + 1).padStart(2, '0')} / 0{focusItems.length}
                      </span>
                    </div>
                  </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
