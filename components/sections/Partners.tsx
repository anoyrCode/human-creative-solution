'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Partner } from '@/lib/types';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;
const MARQUEE_THRESHOLD = 5;

interface Props {
  partners: Partner[];
}

function PartnerLogo({ partner }: { partner: Partner }) {
  if (!partner.logo) return null;
  const isDark = partner.logo_bg === 'dark';
  const card = (
    <div
      className="group/logo relative flex items-center justify-center px-12 py-8 transition-all duration-500 hover:-translate-y-1.5"
      style={{
        background: isDark
          ? 'linear-gradient(155deg, #1c1608 0%, #221b08 100%)'
          : 'linear-gradient(155deg, #ffffff 0%, #fbf7ee 100%)',
        boxShadow: isDark
          ? '0 10px 40px rgba(0,0,0,0.35), 0 2px 10px rgba(0,0,0,0.25)'
          : '0 1px 0 rgba(255,255,255,0.6) inset, 0 10px 40px rgba(0,0,0,0.28), 0 2px 10px rgba(0,0,0,0.18)',
        borderRadius: '14px',
        minWidth: '240px',
        minHeight: '110px',
      }}
    >
      {/* Faint gold inner ring */}
      <div
        className="absolute inset-0 rounded-[14px] pointer-events-none transition-opacity duration-500 opacity-0 group-hover/logo:opacity-100"
        style={{ boxShadow: '0 0 0 1px rgba(203,164,71,0.35) inset' }}
      />
      <Image
        src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${partner.logo}`}
        alt={partner.name}
        width={160}
        height={56}
        sizes="160px"
        className="h-12 w-auto object-contain transition-transform duration-500 group-hover/logo:scale-[1.04]"
        style={{ width: 'auto', maxHeight: '56px', filter: isDark ? 'brightness(1.5) contrast(1.05)' : undefined }}
      />
    </div>
  );
  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
      {card}
    </a>
  ) : (
    card
  );
}

export default function Partners({ partners }: Props) {
  const t = useTranslations('partners');
  const useMarquee = partners.length >= MARQUEE_THRESHOLD;
  // Duplicate so the -50% translation lands seamlessly on the start of the duplicate
  const marqueeItems = useMarquee ? [...partners, ...partners] : partners;
  // Roughly 6 seconds per logo — slow & luxurious
  const marqueeDuration = Math.max(28, partners.length * 6);

  return (
    <section
      className="py-section-md relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Top + bottom hairlines */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.12) 50%, transparent)' }}
      />

      {/* Warm candlelight glow — anchors the logos in the dark */}
      <motion.div
        className="absolute left-1/2 top-[62%] -translate-x-1/2 -translate-y-1/2 w-225 h-130 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(203,164,71,0.10) 0%, rgba(203,164,71,0.03) 38%, transparent 68%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Header — refined editorial */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.9, ease }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.5)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('eyebrow')}
            </span>
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.5)' }} />
          </div>
          <h2
            className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-luxe-ink)' }}
          >
            {t('heading_1')}{' '}
            <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>{t('heading_gold')}</span> {t('heading_2')}
          </h2>
        </motion.div>

      </div>

      {/* Partner logos */}
      {partners.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7, ease }}
          className="text-center font-mono text-[0.65rem] tracking-[0.3em] uppercase py-8"
          style={{ color: 'var(--color-luxe-quiet)' }}
        >
          {t('empty')}
        </motion.p>
      ) : useMarquee ? (
        // ── Auto-scrolling marquee — for many partners ──
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1, ease }}
          className="marquee-mask relative overflow-hidden"
        >
          <div
            className="marquee-track flex items-center gap-16 lg:gap-24 w-max"
            style={{ ['--marquee-duration' as string]: `${marqueeDuration}s` } as React.CSSProperties}
          >
            {marqueeItems.map((partner, i) => (
              <div key={`${partner.name}-${i}`} className="shrink-0">
                <PartnerLogo partner={partner} />
              </div>
            ))}
          </div>
        </motion.div>
      ) : (
        // ── Static centered — for few partners (<5) ──
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex flex-col items-center">
            {/* Logo row with flanking decorative dots */}
            <div className="flex items-center justify-center gap-8 lg:gap-12">
              <motion.span
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="hidden md:flex items-center gap-2 origin-right"
                aria-hidden
              >
                <span className="w-16 lg:w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.4))' }} />
                <span className="w-1 h-1 rounded-full" style={{ background: 'rgba(203,164,71,0.6)' }} />
              </motion.span>

              <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
                {partners.map((partner, i) => (
                  <motion.div
                    key={`${partner.name}-${i}`}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ delay: i * 0.09, duration: 0.7, ease }}
                  >
                    <PartnerLogo partner={partner} />
                  </motion.div>
                ))}
              </div>

              <motion.span
                initial={{ opacity: 0, scaleX: 0 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
                className="hidden md:flex items-center gap-2 origin-left"
                aria-hidden
              >
                <span className="w-1 h-1 rounded-full" style={{ background: 'rgba(203,164,71,0.6)' }} />
                <span className="w-16 lg:w-24 h-px" style={{ background: 'linear-gradient(90deg, rgba(203,164,71,0.4), transparent)' }} />
              </motion.span>
            </div>

            {/* Subline — closes the composition */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ delay: 0.25, duration: 0.8, ease }}
              className="mt-12 font-display italic text-center text-base md:text-lg"
              style={{ color: 'var(--color-luxe-quiet)' }}
            >
              {t('subline')}
            </motion.p>
          </div>
        </div>
      )}
    </section>
  );
}
