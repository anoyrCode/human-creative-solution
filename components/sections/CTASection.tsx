'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTASection() {
  return (
    <section
      className="py-section-md"
      style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
    >
      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.7, ease }}
          className="relative rounded-3xl overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #cba447 0%, #a8862f 60%, #8a6e22 100%)' }}
        >
          {/* Decorative overlay shapes */}
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'rgba(255,255,255,0.06)' }}
            aria-hidden="true"
          />
          <div
            className="absolute bottom-0 left-1/3 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'rgba(255,255,255,0.04)' }}
            aria-hidden="true"
          />
          {/* Dot grid */}
          <div
            className="absolute top-8 right-8 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 1.5px)',
              backgroundSize: '18px 18px',
              width: '90px',
              height: '90px',
            }}
            aria-hidden="true"
          />

          <div className="relative p-10 md:p-14 lg:p-20">
            <div className="flex items-center gap-3 mb-10">
              <Sparkles size={14} strokeWidth={1.5} className="text-ink-900/50" />
              <span className="w-8 h-px bg-ink-900/30 block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-900/60">
                — 06 / Get Started
              </span>
            </div>

            {/* Asymmetric 8 / 4 split */}
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-8">
                <h2
                  className="font-display font-normal text-ink-900 leading-none tracking-tight"
                  style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
                >
                  Ready to unlock your business potential?
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-col items-start gap-6">
                <p className="font-sans text-base text-ink-900/70 leading-[1.65]">
                  Start a conversation with our team and discover how we can help your business grow.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink-900 text-paper font-sans text-[0.9375rem] font-medium transition-all duration-200 hover:bg-ink-700 hover:scale-[1.02]"
                >
                  Get in Touch
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
