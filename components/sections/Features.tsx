'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield } from 'lucide-react';
import TiltCard from '@/components/ui/TiltCard';
import LetterReveal from '@/components/ui/LetterReveal';

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    Icon: TrendingUp,
    num: '01',
    title: 'Discover New Strategies',
    description:
      'Optimize your digital strategy, uncover new growth opportunities, and strengthen your online presence. Our focus is on you — we listen to your needs and provide tailored solutions.',
  },
  {
    Icon: Zap,
    num: '02',
    title: 'Everything Made Simple & Fast',
    description:
      "Simplify your licensing process, avoid delays, and focus on growing your business. Expert guidance is just a call away — and it's hassle-free.",
  },
  {
    Icon: Shield,
    num: '03',
    title: 'Optimize Your Finances',
    description:
      'Unlock the full potential of your finances — fix hidden gaps, reclaim missed savings, and make every tax report work for you. Expert guidance, zero hassle.',
  },
];

export default function Features() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
    >
      {/* Decorative dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
        aria-hidden
      />

      {/* Decorative ghost number — top right */}
      <div
        className="absolute -top-10 -right-6 font-display leading-none select-none pointer-events-none"
        style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.07)' }}
        aria-hidden
      >
        02
      </div>

      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">

        {/* Section divider stripe */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease }}
          className="flex items-baseline gap-4 mb-12"
        >
          <div className="w-12 h-px bg-brand-gold" />
          <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— why hcs</span>
          <div className="flex-1 h-px bg-ink-200" />
          <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 02 · 2026</span>
        </motion.div>

        {/* Stacked oversized headline — letter-by-letter reveal */}
        <div className="mb-20 md:mb-28">
          <LetterReveal
            text="WHAT SETS"
            delay={0.05}
            stagger={0.05}
            className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}
          />
          <LetterReveal
            text="us apart."
            delay={0.5}
            stagger={0.05}
            className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] pl-16 md:pl-32 block"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
          />
        </div>

        {/* Blocky 2-col alternating cards — 3D tilt on hover */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-0">
          {features.map(({ Icon, num, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.1, duration: 0.65, ease }}
            >
              <TiltCard
                intensity={5}
                className={`group relative overflow-hidden p-10 md:p-12 h-full ${
                  i % 2 === 0 ? 'bg-ink-900' : 'bg-paper-pure'
                } ${i === 0 ? 'md:rounded-l-3xl' : ''} ${i === features.length - 1 ? 'md:rounded-r-3xl' : ''}`}
              >
              {/* Ghost number */}
              <span
                className="absolute -top-6 -right-2 font-display leading-none select-none pointer-events-none"
                style={{
                  fontSize: '11rem',
                  color: i % 2 === 0 ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.14)',
                }}
                aria-hidden
              >
                {num}
              </span>

              <div className="relative">
                <div className="flex items-center justify-between mb-8">
                  <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${i % 2 === 0 ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                    [{num}]
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${i % 2 === 0 ? 'bg-brand-gold/15 group-hover:bg-brand-gold' : 'bg-brand-gold-tint group-hover:bg-brand-gold'}`}>
                    <Icon
                      size={16}
                      strokeWidth={1.5}
                      className={`${i % 2 === 0 ? 'text-brand-gold group-hover:text-ink-900' : 'text-brand-gold group-hover:text-ink-900'} transition-colors duration-300`}
                    />
                  </div>
                </div>
                <h3
                  className={`font-display font-normal leading-[0.95] tracking-[-0.02em] mb-5 ${i % 2 === 0 ? 'text-paper' : 'text-ink-900'}`}
                  style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                >
                  {title}
                </h3>
                <p className={`font-sans text-sm leading-[1.7] ${i % 2 === 0 ? 'text-ink-300' : 'text-ink-600'}`}>
                  {description}
                </p>

                {/* Bottom accent line */}
                <div className="flex items-center gap-2 mt-8 pt-6 border-t border-current/10">
                  <div className={`w-6 h-px transition-all duration-300 group-hover:w-12 ${i % 2 === 0 ? 'bg-brand-gold' : 'bg-ink-900 group-hover:bg-brand-gold-deep'}`} />
                  <span className={`font-mono text-[0.65rem] tracking-[0.2em] uppercase ${i % 2 === 0 ? 'text-brand-gold' : 'text-ink-700'}`}>
                    {String(i + 1).padStart(2, '0')} / 0{features.length}
                  </span>
                </div>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
