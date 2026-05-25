'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Service } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICE_NUMBERS: Record<string, string> = {
  'management-license-consultant': '01',
  'finance-tax-planning': '02',
  'it-services': '03',
  'digital-marketing': '04',
};

type ServiceProps = Pick<Service, 'slug' | 'title' | 'description' | 'items' | 'sub_services'>;

interface Props {
  service: ServiceProps;
}

export default function ServiceDetailContent({ service }: Props) {
  const number = SERVICE_NUMBERS[service.slug] ?? '01';

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
      >
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Back + eyebrow row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease }}
            className="flex items-center justify-between mb-10"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-400 hover:text-brand-gold transition-colors duration-200"
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={1.5} />
              Services
            </Link>
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-brand-gold block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                — {number} / Services
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease }}
            className="font-display font-normal text-ink-900 leading-none tracking-tight mb-14 md:mb-20"
            style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
          >
            {service.title}
          </motion.h1>

          {/* Description — offset right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p className="font-sans text-xl text-ink-700 leading-[1.55] tracking-[-0.005em]">
                {service.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Service items (numbered editorial list) ──────────── */}
      {service.items && service.items.length > 0 && (
        <section
          className="pb-section-md border-t border-ink-200"
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 py-12"
            >
              <span className="w-8 h-px bg-brand-gold block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                What we offer
              </span>
            </motion.div>

            <div>
              {service.items.map((item, i) => (
                <motion.div
                  key={`item-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease }}
                  className="group relative flex items-center gap-6 md:gap-10 py-6 border-b border-ink-100 hover:pl-4 transition-[padding] duration-200"
                >
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  <span className="font-mono text-[0.7rem] tracking-[0.15em] text-brand-gold/40 group-hover:text-brand-gold shrink-0 w-6 transition-colors duration-200">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="font-sans text-base md:text-lg text-ink-800 leading-snug">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Sub-services grid (Digital Marketing) ───────────── */}
      {service.sub_services && service.sub_services.length > 0 && (
        <section
          className="pb-section-md border-t border-ink-200"
          style={{ background: 'linear-gradient(160deg, #f7efd9 0%, #faf8f3 45%)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-3 py-12"
            >
              <span className="w-8 h-px bg-brand-gold block" />
              <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                What we offer
              </span>
            </motion.div>

            {/* Individual rounded cards instead of hairline grid */}
            <div className="grid md:grid-cols-3 gap-5">
              {service.sub_services.map(({ title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease }}
                  className="bg-paper-pure rounded-2xl border border-ink-100 shadow-card p-8 md:p-10 hover:border-brand-gold/30 hover:shadow-card-hover transition-all duration-300"
                >
                  <span className="font-mono text-[0.7rem] tracking-[0.15em] text-brand-gold block mb-6">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="w-8 h-px bg-brand-gold mb-6" />
                  <p
                    className="font-display font-normal text-ink-900 leading-tight mb-4"
                    style={{ fontSize: 'clamp(1.25rem, 2vw, 1.75rem)' }}
                  >
                    {title}
                  </p>
                  <p className="font-sans text-sm text-ink-600 leading-[1.65]">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-section-md relative overflow-hidden" style={{ background: '#0e0e0c' }}>
        <div
          className="absolute -bottom-24 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
              className="lg:col-span-8"
            >
              <div className="w-8 h-px bg-brand-gold mb-8" />
              <p
                className="font-display font-normal text-paper leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
              >
                Interested in this service?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, ease }}
              className="lg:col-span-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center px-7 py-3.5 rounded-full bg-brand-gold text-ink-900 font-sans text-[0.9375rem] font-semibold transition-all duration-200 hover:bg-brand-gold-deep hover:text-paper hover:scale-[1.02]"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
