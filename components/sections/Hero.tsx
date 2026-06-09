'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] pt-10 md:pt-14 pb-section-md overflow-hidden">

      {/* ── Background — soft, warm, organic ── */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">

        {/* Cream → peach → warm gradient */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(165deg, #faf8f3 0%, #fbf1e4 55%, #f6dfca 100%)' }}
        />

        {/* Big organic blob — gold, top right */}
        <motion.svg
          className="absolute -top-40 -right-40 w-[720px] h-[720px]"
          viewBox="0 0 600 600"
          animate={{ rotate: [0, 8, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M421.3,326.1Q412,402.2,341.3,438.7Q270.5,475.1,202,438.6Q133.5,402.1,98.8,335Q64.1,267.9,103.2,201.9Q142.3,135.9,209.9,108.4Q277.4,80.9,343.8,114.5Q410.1,148.2,425.7,224.1Q441.3,300,421.3,326.1Z"
            fill="rgba(203,164,71,0.28)"
          />
        </motion.svg>

        {/* Secondary organic blob — terracotta, bottom left */}
        <motion.svg
          className="absolute -bottom-40 -left-32 w-[560px] h-[560px]"
          viewBox="0 0 500 500"
          animate={{ rotate: [0, -6, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <path
            d="M408,316Q381,382,316,409Q251,436,184,408Q117,380,91,316Q65,252,90,186Q115,120,180,90Q245,60,309,89Q373,118,402,184Q431,250,408,316Z"
            fill="rgba(201,123,92,0.20)"
          />
        </motion.svg>

        {/* Hand-drawn scribble accent — top center */}
        <svg
          className="absolute top-24 left-1/3 w-32 h-12 opacity-50"
          viewBox="0 0 120 40"
          fill="none"
        >
          <motion.path
            d="M5,20 Q15,5 25,20 T45,20 T65,20 T85,20 T105,20 T115,20"
            stroke="var(--color-terracotta)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.8, duration: 1.8, ease }}
          />
        </svg>

        {/* Floating star ornaments */}
        <motion.div
          className="absolute top-1/3 left-12"
          animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={20} strokeWidth={1.5} className="text-brand-gold opacity-60" />
        </motion.div>
        <motion.div
          className="absolute top-1/2 right-1/3"
          animate={{ y: [0, -8, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        >
          <Sparkles
            size={14}
            strokeWidth={1.5}
            style={{ color: 'var(--color-terracotta)' }}
            className="opacity-70"
          />
        </motion.div>

      </div>

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16 w-full">

        {/* ── Friendly eyebrow — italic Fraunces, not monospace caps ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.6, ease }}
          className="flex items-center gap-3 mb-8"
        >
          <Heart
            size={16}
            strokeWidth={1.5}
            style={{ color: 'var(--color-terracotta)' }}
            fill="var(--color-terracotta-soft)"
          />
          <span className="font-display italic text-[1.15rem] text-ink-700">
            hello — we&rsquo;re <span className="not-italic font-medium text-ink-900">HCS</span>, glad you&rsquo;re here.
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* ── Left — 7 cols ── */}
          <div className="lg:col-span-7">

            {/* H1 with hand-drawn underline */}
            <h1
              className="font-display font-normal text-ink-900 leading-[0.98] tracking-[-0.025em] mb-10 relative inline-block"
              style={{ fontSize: 'clamp(3rem, 6.5vw, 5.5rem)' }}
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
                className="inline relative"
              >
                {' '}potential.
                {/* Hand-drawn underline squiggle */}
                <svg
                  className="absolute -bottom-3 left-1 w-[88%] h-4"
                  viewBox="0 0 280 16"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3,9 C45,3 80,13 120,7 C160,1 200,12 240,6 C260,3 270,8 277,7"
                    stroke="var(--color-terracotta)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.1, duration: 1.2, ease }}
                  />
                </svg>
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease }}
              className="font-sans text-xl text-ink-700 leading-[1.6] max-w-[55ch] mb-5"
            >
              Whether you&rsquo;re starting up, scaling up, or just figuring it out — we&rsquo;re the team that walks alongside you.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6, ease }}
              className="font-sans text-base text-ink-500 leading-[1.7] max-w-[58ch] mb-8"
            >
              From licensing headaches to tax season to that website you&rsquo;ve been meaning to build — we make the boring stuff disappear so you can focus on what you actually love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6, ease }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.div
                whileHover={{ y: -2, rotate: -1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
              >
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink-900 text-paper font-sans text-[0.9375rem] font-medium transition-shadow"
                  style={{ boxShadow: '4px 4px 0 var(--color-terracotta)' }}
                >
                  See what we do
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -2, rotate: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3.5 font-display italic text-lg text-ink-900 underline underline-offset-4 decoration-2 hover:decoration-[3px] transition-all"
                  style={{ textDecorationColor: 'var(--color-terracotta)' }}
                >
                  or just say hello
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* ── Right — 5 cols — Photo with sticker badges ── */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative">

              {/* Hand-drawn frame backing */}
              <motion.div
                className="absolute -inset-3 rounded-[2rem]"
                style={{ background: 'var(--color-terracotta-soft)', opacity: 0.4 }}
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 0.4, rotate: -2 }}
                transition={{ delay: 0.3, duration: 0.8, ease }}
              />

              {/* Main photo — real people / collaborative */}
              <motion.div
                className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden shadow-card-hover"
                initial={{ opacity: 0, y: 20, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.35, duration: 0.9, ease }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                  alt="Team collaborating at a table"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                {/* Subtle warm overlay so it sits in palette */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(201,123,92,0.18) 100%)' }}
                />
              </motion.div>

              {/* Sticker — clients (top-left, tilted) */}
              <motion.div
                className="absolute -top-5 -left-8 bg-paper-pure rounded-2xl px-4 py-3 shadow-card border border-ink-100"
                initial={{ opacity: 0, scale: 0.6, rotate: -15 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ delay: 0.85, duration: 0.6, type: 'spring', stiffness: 200, damping: 14 }}
                whileHover={{ rotate: -4, scale: 1.05 }}
              >
                <div className="flex items-center gap-2">
                  <Sparkles size={14} strokeWidth={1.5} className="text-brand-gold" />
                  <span className="font-display text-2xl font-normal text-ink-900 leading-none">25+</span>
                </div>
                <p className="font-sans text-[0.7rem] text-ink-500 mt-1">happy clients<br />& counting</p>
              </motion.div>

              {/* Sticker — location (bottom-right, tilted other way) */}
              <motion.div
                className="absolute -bottom-6 -right-6 rounded-2xl px-4 py-3 shadow-card"
                style={{ background: 'var(--color-terracotta)' }}
                initial={{ opacity: 0, scale: 0.6, rotate: 15 }}
                animate={{ opacity: 1, scale: 1, rotate: 6 }}
                transition={{ delay: 1, duration: 0.6, type: 'spring', stiffness: 200, damping: 14 }}
                whileHover={{ rotate: 2, scale: 1.05 }}
              >
                <p className="font-display italic text-paper text-lg leading-none">made with care</p>
                <p className="font-sans text-[0.7rem] text-paper/80 mt-1">in Sidoarjo, Indonesia</p>
              </motion.div>

              {/* Small floating dot accent */}
              <motion.div
                className="absolute top-1/4 -right-3 w-4 h-4 rounded-full"
                style={{ background: 'var(--color-terracotta)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
