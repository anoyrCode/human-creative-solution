'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Service } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;

const SERVICE_NUMERALS: Record<string, string> = {
  'management-license-consultant': 'I',
  'finance-tax-planning': 'II',
  'it-services': 'III',
  'digital-marketing': 'IV',
};

type ServiceProps = Pick<Service, 'slug' | 'title' | 'description' | 'items' | 'sub_services'>;

interface Props {
  service: ServiceProps;
}

export default function ServiceDetailContent({ service }: Props) {
  const numeral = SERVICE_NUMERALS[service.slug] ?? 'I';

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Breathing warm glow */}
        <motion.div
          className="absolute top-0 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />

        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Back + eyebrow row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.9, ease }}
            className="flex items-center justify-between gap-4 mb-10 md:mb-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase transition-colors duration-500 hover:text-brand-gold"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <ArrowLeft className="w-3 h-3 shrink-0" strokeWidth={1.2} />
              Disciplines
            </Link>
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="hidden sm:block w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold">
                {numeral} · Discipline
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 1, ease }}
            className="font-display font-light leading-[1.05] tracking-tight mb-12 md:mb-20"
            style={{ fontSize: 'clamp(2.25rem, 7vw, 5.5rem)', color: 'var(--color-luxe-ink)' }}
          >
            {service.title}
          </motion.h1>

          {/* Description — offset right */}
          <div className="grid lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease }}
              className="lg:col-start-6 lg:col-span-7"
            >
              <p
                className="font-sans text-base md:text-xl leading-[1.65] tracking-[-0.005em]"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {service.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Service items ──────────── */}
      {service.items && service.items.length > 0 && (
        <section
          className="pb-section-md"
          style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, ease }}
              className="flex items-center gap-4 py-14"
            >
              <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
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
                  transition={{ delay: i * 0.08, duration: 0.7, ease }}
                  className="group relative grid grid-cols-[auto_1fr] items-center gap-4 sm:gap-6 md:gap-10 py-5 md:py-6 transition-[padding] duration-500 hover:pl-4"
                  style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
                >
                  <span
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: 'var(--color-brand-gold)' }}
                  />
                  <span
                    className="font-display font-light text-xl sm:text-2xl md:text-3xl leading-none shrink-0 w-7 sm:w-10 transition-colors duration-500 group-hover:text-brand-gold"
                    style={{ color: 'rgba(203,164,71,0.5)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p
                    className="font-display font-light text-base sm:text-lg md:text-xl leading-snug tracking-[-0.005em]"
                    style={{ color: 'var(--color-luxe-ink)' }}
                  >
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Sub-services grid ───────────── */}
      {service.sub_services && service.sub_services.length > 0 && (
        <section
          className="pb-section-md"
          style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, ease }}
              className="flex items-center gap-4 py-14"
            >
              <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                What we offer
              </span>
            </motion.div>

            {/* 3-col hairline grid */}
            <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
              {service.sub_services.map(({ title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ delay: i * 0.1, duration: 0.9, ease }}
                  className="group p-7 sm:p-9 md:p-10 transition-colors duration-700 hover:bg-[var(--color-luxe-bg-soft)]"
                  style={{ background: 'var(--color-luxe-elevated)' }}
                >
                  <p
                    className="font-display font-light leading-none mb-5 md:mb-6"
                    style={{ fontSize: '1.75rem', color: 'rgba(203,164,71,0.45)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <div
                    className="w-10 h-px mb-5 md:mb-6 transition-all duration-700 group-hover:w-20"
                    style={{ background: 'var(--color-brand-gold)' }}
                  />
                  <p
                    className="font-display font-light leading-tight mb-4 tracking-[-0.015em]"
                    style={{ fontSize: 'clamp(1.125rem, 2vw, 1.65rem)', color: 'var(--color-luxe-ink)' }}
                  >
                    {title}
                  </p>
                  <p
                    className="font-sans text-sm leading-[1.7]"
                    style={{ color: 'var(--color-luxe-muted)' }}
                  >
                    {description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section
        className="py-section-md relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg-soft)' }}
      >
        {/* Breathing warm glow */}
        <motion.div
          className="absolute -bottom-32 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 70%)',
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
              className="lg:col-span-8"
            >
              <div className="w-12 h-px mb-6 md:mb-8" style={{ background: 'var(--color-brand-gold)' }} />
              <p
                className="font-display font-light leading-[1.1] tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 4vw, 3.5rem)', color: 'var(--color-luxe-ink)' }}
              >
                Would this practice suit your situation?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.9, ease }}
              className="lg:col-span-4"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 rounded-none border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
                style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
              >
                <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
                  Begin a conversation
                </span>
                <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
