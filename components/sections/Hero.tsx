'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Users, LayoutGrid, MapPin } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '30%']);
  const ring1Y   = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const ring2Y   = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const ring3Y   = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const dotTopY  = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const dotBotY  = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const lineY    = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);

  return (
    <section ref={sectionRef} className="relative min-h-[92vh] flex items-center py-section-lg overflow-hidden">

      {/* Background layers */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">

        {/* Warm gradient base */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(140deg, #faf8f3 0%, #faf8f3 30%, #edddb0 100%)' }}
        />

        {/* Ambient glow — top right */}
        <motion.div
          className="absolute -top-20 -right-20 w-[700px] h-[700px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 60%)', y: glowTopY, willChange: 'transform' }}
        />

        {/* Ambient glow — bottom left */}
        <motion.div
          className="absolute -bottom-20 -left-10 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)', y: glowBotY, willChange: 'transform' }}
        />

        {/* Decorative rings — right side, 3 layers */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[560px] h-[560px] rounded-full"
          style={{ border: '1px solid rgba(203,164,71,0.18)', y: ring1Y, willChange: 'transform' }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[400px] h-[400px] rounded-full"
          style={{ border: '1px solid rgba(203,164,71,0.13)', y: ring2Y, willChange: 'transform' }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[2%] w-[240px] h-[240px] rounded-full"
          style={{ border: '1px solid rgba(203,164,71,0.08)', y: ring3Y, willChange: 'transform' }}
        />

        {/* Dot grid — top right */}
        <motion.div
          className="absolute top-0 right-0 opacity-[0.28]"
          style={{
            backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            width: '320px',
            height: '300px',
            y: dotTopY,
          }}
        />

        {/* Dot grid — bottom left */}
        <motion.div
          className="absolute bottom-0 left-0 opacity-[0.16]"
          style={{
            backgroundImage: 'radial-gradient(circle, #cba447 1.2px, transparent 1.2px)',
            backgroundSize: '20px 20px',
            width: '240px',
            height: '220px',
            y: dotBotY,
          }}
        />

        {/* Vertical gold line — left edge accent */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(180deg, transparent 10%, rgba(203,164,71,0.3) 50%, transparent 90%)', y: lineY }}
        />

        {/* Image strip — right edge, faded into background (atmospheric) */}
        <div
          className="absolute top-0 right-0 bottom-0 w-[45%] overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to left, black 0%, black 30%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to left, black 0%, black 30%, transparent 100%)',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80"
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(0.5) sepia(0.4) brightness(1.1) opacity(0.45)' }}
          />
        </div>

        {/* Circular image inside innermost ring — focal accent */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[2%] w-60 h-60 rounded-full overflow-hidden"
          style={{ border: '1px solid rgba(203,164,71,0.35)', y: ring3Y }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1664575602807-ed01ce93b5a4?w=800&q=80"
            alt=""
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(0.6) sepia(0.3) brightness(1.05)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.2) 0%, rgba(203,164,71,0.4) 100%)', mixBlendMode: 'multiply' }}
          />
        </motion.div>

        {/* Horizontal rule — top */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.35) 50%, transparent)' }}
        />

        {/* Horizontal rule — bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.20) 50%, transparent)' }}
        />

      </div>

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16 w-full">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.6, ease }}
          className="flex items-center gap-3 mb-10 md:mb-12"
        >
          <span className="w-8 h-px bg-brand-gold block" />
          <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
            Human Creative Solution
          </span>
        </motion.div>

        {/* H1 — editorial, full width */}
        <h1
          className="font-display font-normal text-ink-900 leading-[0.95] tracking-[-0.03em] mb-14 md:mb-16"
          style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
        >
          <motion.span
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.15, duration: 0.75, ease }}
            className="inline"
          >
            Unlock your{' '}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.28, duration: 0.75, ease }}
            className="italic text-brand-gold inline"
          >
            business
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.41, duration: 0.75, ease }}
            className="inline"
          >
            {' '}potential.
          </motion.span>
        </h1>

        {/* Grid: 7 / 5 */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left — 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="font-sans text-xl text-ink-700 leading-[1.55] tracking-[-0.005em]"
            >
              Our consulting services are designed to elevate your business strategy and operational efficiency.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease }}
              className="font-sans text-base text-ink-500 leading-[1.65] max-w-[60ch]"
            >
              We help businesses grow by streamlining processes, strengthening online presence, ensuring legal and tax compliance, and providing technology and strategy-driven solutions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6, ease }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-gold text-ink-900 font-sans text-[0.9375rem] font-semibold transition-all duration-200 hover:bg-brand-gold-deep hover:text-paper hover:scale-[1.02]"
              >
                Explore Our Services
                <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 rounded-full border border-ink-200 text-ink-900 font-sans text-[0.9375rem] font-medium transition-all duration-200 hover:border-brand-gold hover:text-brand-gold-deep"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>

          {/* Right — 5 cols — Stat cards composition */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative h-90">

              {/* Card 1 — white / clients — top right */}
              <motion.div
                className="absolute top-0 right-0 w-52"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity, delay: 1.5 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28, duration: 0.9, ease }}
                  className="bg-paper-pure rounded-2xl border border-ink-100 shadow-card p-6"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Users size={13} strokeWidth={1.5} className="text-brand-gold" />
                    <span className="font-mono text-[0.6rem] tracking-[0.15em] uppercase text-ink-400">
                      Clients Served
                    </span>
                  </div>
                  <span
                    className="font-display font-normal text-brand-gold leading-none block mb-1"
                    style={{ fontSize: '3.25rem' }}
                  >
                    <CountUp end={50} suffix="+" />
                  </span>
                  <p className="font-sans text-xs text-ink-400">Businesses across Indonesia</p>
                </motion.div>
              </motion.div>

              {/* Card 2 — gold bg / services — mid left */}
              <motion.div
                className="absolute top-32.5 left-0 w-44"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, ease: 'easeInOut', repeat: Infinity, delay: 2.2 }}
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.9, ease }}
                  className="bg-brand-gold rounded-2xl p-6"
                >
                  <LayoutGrid size={18} strokeWidth={1.5} className="text-ink-900/50 mb-4" />
                  <span
                    className="font-display font-normal text-ink-900 leading-none block mb-1"
                    style={{ fontSize: '3rem' }}
                  >
                    <CountUp end={4} />
                  </span>
                  <p className="font-sans text-sm text-ink-900/70 font-medium">Core Services</p>
                </motion.div>
              </motion.div>

              {/* Card 3 — dark / location — bottom right */}
              <motion.div
                className="absolute bottom-0 right-6 w-48"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity, delay: 1.8 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.52, duration: 0.9, ease }}
                  className="bg-ink-900 rounded-2xl p-6"
                >
                  <MapPin size={16} strokeWidth={1.5} className="text-brand-gold mb-3" />
                  <p className="font-sans text-sm text-paper font-medium">Sidoarjo, Indonesia</p>
                  <p className="font-mono text-[0.6rem] tracking-[0.12em] uppercase text-ink-500 mt-2">
                    Est. 2023
                  </p>
                </motion.div>
              </motion.div>

              {/* Connecting line accent */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <motion.line
                  x1="52" y1="100" x2="52" y2="210"
                  stroke="#cba447" strokeWidth="1" strokeDasharray="4 4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.4 }}
                  transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
                />
              </svg>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
