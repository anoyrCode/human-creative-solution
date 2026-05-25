'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Briefcase, Calculator, Laptop, Megaphone, ArrowRight } from 'lucide-react';
import TiltCard from '@/components/ui/TiltCard';
import LetterReveal from '@/components/ui/LetterReveal';

const ease = [0.22, 1, 0.36, 1] as const;

const services = [
  {
    Icon: Briefcase,
    title: 'Management & License Consultant',
    slug: 'management-license-consultant',
    description:
      'From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.',
    number: '01',
  },
  {
    Icon: Calculator,
    title: 'Finance & Tax Planning Support',
    slug: 'finance-tax-planning',
    description:
      'Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.',
    number: '02',
  },
  {
    Icon: Laptop,
    title: 'IT Services',
    slug: 'it-services',
    description:
      'Providing innovative, reliable, and scalable technology solutions to support business growth.',
    number: '03',
  },
  {
    Icon: Megaphone,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    description:
      'Helping businesses reach the right audience at the right time with the right message.',
    number: '04',
  },
];

export default function ServicesGrid() {
  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f7efd9 0%, #faf8f3 40%)' }}
    >
      {/* Background dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
        aria-hidden
      />
      {/* Ghost number */}
      <div
        className="absolute -top-10 -left-6 font-display leading-none select-none pointer-events-none"
        style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.07)' }}
        aria-hidden
      >
        05
      </div>

      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">

        {/* Divider stripe */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.8, ease }}
          className="flex items-baseline gap-4 mb-12"
        >
          <div className="w-12 h-px bg-brand-gold" />
          <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— our services</span>
          <div className="flex-1 h-px bg-ink-200" />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-brand-gold-deep hover:text-brand-gold transition-colors duration-200 group"
          >
            View all →
          </Link>
        </motion.div>

        {/* Stacked oversized headline — letter-by-letter reveal */}
        <div className="mb-20 md:mb-24">
          <LetterReveal
            text="FOUR"
            delay={0.05}
            stagger={0.06}
            className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}
          />
          <LetterReveal
            text="disciplines."
            delay={0.35}
            stagger={0.045}
            className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] pl-16 md:pl-32 block"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
          />
        </div>

        {/* 2×2 alternating dark/light blocky grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-0">
          {services.map(({ Icon, title, slug, description, number }, i) => {
            const isDark = i % 2 === 0;
            const isFirstRow = i < 2;
            const isLastRow = i >= services.length - 2;
            const isLeftCol = i % 2 === 0;
            return (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.08, duration: 0.6, ease }}
              >
                <TiltCard
                  intensity={5}
                  className={`${
                    isFirstRow && isLeftCol ? 'md:rounded-tl-3xl' : ''
                  } ${isFirstRow && !isLeftCol ? 'md:rounded-tr-3xl' : ''} ${
                    isLastRow && isLeftCol ? 'md:rounded-bl-3xl' : ''
                  } ${isLastRow && !isLeftCol ? 'md:rounded-br-3xl' : ''} ${
                    isDark ? 'bg-ink-900' : 'bg-paper-pure'
                  } overflow-hidden h-full`}
                >
                <Link href={`/services/${slug}`} className="group relative block p-10 md:p-14 h-full">
                  <span
                    className="absolute -top-8 -right-2 font-display leading-none select-none pointer-events-none"
                    style={{
                      fontSize: '14rem',
                      color: isDark ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.14)',
                    }}
                    aria-hidden
                  >
                    {number}
                  </span>

                  <div className="relative">
                    <div className="flex items-center justify-between mb-10">
                      <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                        [{number}]
                      </span>
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-300 ${isDark ? 'bg-brand-gold/15 group-hover:bg-brand-gold' : 'bg-brand-gold-tint group-hover:bg-brand-gold'}`}>
                        <Icon size={18} strokeWidth={1.5} className="text-brand-gold group-hover:text-ink-900 transition-colors duration-300" />
                      </div>
                    </div>

                    <h3
                      className={`font-display font-normal leading-[0.95] tracking-[-0.02em] mb-5 transition-colors duration-300 ${isDark ? 'text-paper group-hover:text-brand-gold' : 'text-ink-900 group-hover:text-brand-gold-deep'}`}
                      style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.125rem)' }}
                    >
                      {title}
                    </h3>

                    <p className={`font-sans text-sm leading-[1.7] mb-8 ${isDark ? 'text-ink-300' : 'text-ink-600'}`}>
                      {description}
                    </p>

                    <div className="flex items-center gap-3 pt-6 border-t border-current/10">
                      <div className={`w-8 h-px transition-all duration-300 group-hover:w-16 ${isDark ? 'bg-brand-gold' : 'bg-ink-900 group-hover:bg-brand-gold-deep'}`} />
                      <span className={`font-mono text-[0.7rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-ink-900'}`}>
                        Learn more
                      </span>
                      <ArrowRight size={12} strokeWidth={1.5} className={`ml-1 transition-transform duration-300 group-hover:translate-x-1 ${isDark ? 'text-brand-gold' : 'text-ink-900'}`} />
                    </div>
                  </div>
                </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
