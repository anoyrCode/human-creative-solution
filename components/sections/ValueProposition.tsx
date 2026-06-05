'use client';

import { motion } from 'framer-motion';
import { Users, LayoutGrid, CalendarDays } from 'lucide-react';
import CountUp from '@/components/ui/CountUp';
import LetterReveal from '@/components/ui/LetterReveal';

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { Icon: Users, end: 25, suffix: '+', label: 'Clients Served' },
  { Icon: LayoutGrid, end: 4, suffix: '', label: 'Core Services' },
  { Icon: CalendarDays, end: 3, suffix: '+', label: 'Years Active' },
];

export default function ValueProposition() {
  return (
    <section
      className="py-section-md border-t border-ink-200 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #faf8f3 60%, #f7efd9 100%)' }}
    >
      {/* Background dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
        aria-hidden
      />
      {/* Ghost number */}
      <div
        className="absolute -top-10 -right-6 font-display leading-none select-none pointer-events-none"
        style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.07)' }}
        aria-hidden
      >
        01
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
          <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— why choose hcs</span>
          <div className="flex-1 h-px bg-ink-200" />
          <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 01 · 2026</span>
        </motion.div>

        {/* Stacked oversized headline — letter-by-letter reveal */}
        <div className="mb-16 md:mb-20">
          <LetterReveal
            text="STRATEGY,"
            delay={0.05}
            stagger={0.05}
            className="font-display font-normal text-ink-900 leading-[0.9] tracking-[-0.04em] block"
            style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
          />
          <LetterReveal
            text="tailor-made."
            delay={0.5}
            stagger={0.045}
            className="font-display italic font-normal text-brand-gold leading-[0.9] tracking-[-0.04em] pl-12 md:pl-24 block"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
          />
        </div>

        {/* Body + stats — 5/7 split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.08, duration: 0.6, ease }}
              className="font-display italic text-2xl md:text-3xl text-ink-900 leading-[1.3] tracking-[-0.01em] mb-6"
            >
              Everything you need, at your fingertips.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.14, duration: 0.6, ease }}
              className="font-sans text-base text-ink-600 leading-[1.7] max-w-[60ch]"
            >
              Optimize your processes, boost sales channels, and stay in control — anytime, anywhere. All powered by ERP and marketplace solutions tailored for your business.
            </motion.p>
          </div>

          {/* Vertical accent rule */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="h-full w-px bg-brand-gold/30 mx-auto" />
          </div>

          <div className="lg:col-span-4 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
              className="bg-ink-900 text-paper p-6 rounded-2xl relative overflow-hidden"
            >
              <span
                className="absolute -top-4 -right-2 font-display leading-none select-none pointer-events-none"
                style={{ fontSize: '7rem', color: 'rgba(203,164,71,0.12)' }}
                aria-hidden
              >
                01
              </span>
              <p className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-brand-gold mb-3 relative">— note</p>
              <p className="font-display text-xl text-paper leading-snug relative">
                We don&apos;t hand off decks — we co-build the system that runs after.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stat blocks — bold horizontal strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ delay: 0.3, duration: 0.6, ease }}
          className="grid md:grid-cols-3 gap-4 md:gap-0"
        >
          {stats.map(({ Icon, end, suffix, label }, i) => {
            const isDark = i === 1;
            const isFirst = i === 0;
            const isLast = i === stats.length - 1;
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease }}
                className={`relative overflow-hidden p-8 md:p-10 ${
                  isFirst ? 'md:rounded-l-2xl' : ''
                } ${isLast ? 'md:rounded-r-2xl' : ''} ${
                  isDark ? 'bg-ink-900' : 'bg-paper-pure'
                }`}
              >
                <span
                  className="absolute -top-3 -right-1 font-display leading-none select-none pointer-events-none"
                  style={{ fontSize: '7rem', color: isDark ? 'rgba(203,164,71,0.10)' : 'rgba(203,164,71,0.12)' }}
                  aria-hidden
                >
                  0{i + 1}
                </span>
                <div className="relative">
                  <div className="flex items-center gap-3 mb-3">
                    <Icon size={15} strokeWidth={1.5} className="text-brand-gold" />
                    <span className={`font-mono text-[0.65rem] tracking-[0.2em] uppercase ${isDark ? 'text-brand-gold' : 'text-brand-gold-deep'}`}>
                      [0{i + 1}]
                    </span>
                  </div>
                  <p
                    className="font-display font-normal text-brand-gold leading-none mb-2"
                    style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}
                  >
                    <CountUp end={end} suffix={suffix} />
                  </p>
                  <p className={`font-sans text-sm ${isDark ? 'text-ink-300' : 'text-ink-500'}`}>{label}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
