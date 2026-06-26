'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield } from 'lucide-react';
import LetterReveal from '@/components/ui/LetterReveal';
import TiltCard from '@/components/ui/TiltCard';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;
const ICONS = [TrendingUp, Zap, Shield];
const NUMERALS = ['I', 'II', 'III'];

export default function Features() {
  const t = useTranslations('features');

  const features = [0, 1, 2].map((i) => ({
    Icon: ICONS[i],
    numeral: NUMERALS[i],
    label: t(`items.${i}.label`),
    title: t(`items.${i}.title`),
    description: t(`items.${i}.description`),
    footer: t(`items.${i}.footer`),
  }));

  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Breathing warm radial — right */}
      <motion.div
        className="absolute top-1/3 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(203,164,71,0.06) 0%, transparent 65%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Header row — headline left, body text right */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-14 md:mb-24">

          {/* Left: eyebrow + headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-15%' }}
              transition={{ duration: 0.9, ease }}
              className="flex items-center gap-4 mb-14"
            >
              <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
              <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                {t('eyebrow')}
              </span>
            </motion.div>

            <div
              className="font-display font-light leading-[1.05] tracking-tight"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 4.75rem)', color: 'var(--color-luxe-ink)' }}
            >
              <LetterReveal
                text={t('h2_1')}
                delay={0.05}
                stagger={0.025}
                className="block"
              />
              <span className="italic block" style={{ color: 'var(--color-brand-gold)' }}>
                <LetterReveal
                  text={t('h2_2')}
                  delay={0.55}
                  stagger={0.04}
                  className="block"
                />
              </span>
            </div>
          </div>

          {/* Right: body text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-15%' }}
            transition={{ delay: 0.4, duration: 0.9, ease }}
            className="lg:col-span-5 flex items-end"
          >
            <p
              className="font-sans text-base leading-[1.75]"
              style={{ color: 'var(--color-luxe-body)' }}
            >
              {t('body')}
            </p>
          </motion.div>
        </div>

        {/* Three TiltCards — hairline-divided, jewelry-box detailed */}
        <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
          {features.map(({ Icon, numeral, label, title, description, footer }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: i * 0.15, duration: 0.9, ease }}
            >
              <TiltCard
                intensity={4}
                className="group relative h-full"
              >
                {/* Card surface — elevated */}
                <div
                  style={{
                    background: 'linear-gradient(180deg, var(--color-luxe-elevated) 0%, var(--color-luxe-bg-soft) 100%)',
                    position: 'absolute',
                    inset: 0,
                  }}
                />

                {/* Vertical gold pinstripe — left edge */}
                <div
                  className="absolute left-0 top-12 bottom-12 w-px pointer-events-none transition-all duration-700 group-hover:top-6 group-hover:bottom-6"
                  style={{
                    background: 'linear-gradient(180deg, transparent, rgba(203,164,71,0.5) 50%, transparent)',
                  }}
                  aria-hidden
                />

                {/* Ghost Roman numeral watermark — huge, top-right */}
                <span
                  className="absolute -top-8 right-4 font-display font-light leading-none select-none pointer-events-none transition-opacity duration-700"
                  style={{
                    fontSize: 'clamp(11rem, 20vw, 18rem)',
                    color: 'rgba(203,164,71,0.05)',
                  }}
                  aria-hidden
                >
                  {numeral}
                </span>

                {/* Corner brackets — top-left */}
                <div
                  className="absolute top-6 left-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                  style={{
                    borderTop: '1px solid rgba(203,164,71,0.45)',
                    borderLeft: '1px solid rgba(203,164,71,0.45)',
                  }}
                  aria-hidden
                />
                {/* Corner brackets — bottom-right */}
                <div
                  className="absolute bottom-6 right-6 w-5 h-5 pointer-events-none transition-all duration-700 group-hover:w-7 group-hover:h-7"
                  style={{
                    borderBottom: '1px solid rgba(203,164,71,0.45)',
                    borderRight: '1px solid rgba(203,164,71,0.45)',
                  }}
                  aria-hidden
                />

                <div className="relative p-7 sm:p-10 md:p-14 lg:p-16 h-full flex flex-col">
                  {/* Top metadata row — engraved label + icon */}
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-3">
                      <span
                        className="font-display font-light leading-none"
                        style={{ fontSize: '1.5rem', color: 'rgba(203,164,71,0.7)' }}
                      >
                        {numeral}
                      </span>
                      <span
                        className="w-6 h-px"
                        style={{ background: 'rgba(203,164,71,0.4)' }}
                      />
                      <span className="font-mono text-[0.6rem] tracking-[0.35em] uppercase text-brand-gold">
                        {label}
                      </span>
                    </div>
                    {/* Icon in delicate gold-outlined circle */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:rotate-[8deg]"
                      style={{ border: '1px solid rgba(203,164,71,0.4)' }}
                    >
                      <Icon
                        size={14}
                        strokeWidth={1.2}
                        style={{ color: 'rgba(203,164,71,0.8)' }}
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className="font-display font-light leading-[1.1] tracking-[-0.015em] mb-6"
                    style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: 'var(--color-luxe-ink)' }}
                  >
                    {title}
                  </h3>

                  {/* Gold accent line */}
                  <div
                    className="w-10 h-px mb-7 transition-all duration-700 group-hover:w-24"
                    style={{ background: 'var(--color-brand-gold)' }}
                  />

                  {/* Body */}
                  <p
                    className="font-sans text-sm leading-[1.75] mb-10 flex-1"
                    style={{ color: 'var(--color-luxe-body)' }}
                  >
                    {description}
                  </p>

                  {/* Footer — decorative ornamental line */}
                  <div
                    className="flex items-center gap-3 pt-6"
                    style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
                  >
                    <span className="font-display italic text-base" style={{ color: 'var(--color-brand-gold)' }}>
                      {footer}
                    </span>
                    <span className="flex-1 h-px" style={{ background: 'rgba(203,164,71,0.2)' }} />
                    <span className="font-mono text-[0.55rem] tracking-[0.3em] uppercase" style={{ color: 'rgba(203,164,71,0.5)' }}>
                      {String(i + 1).padStart(2, '0')} / {String(features.length).padStart(2, '0')}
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
