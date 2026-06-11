'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Partner } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;
const MARQUEE_THRESHOLD = 5;

interface Props {
  partners: Partner[];
}

function PartnerLogo({ partner }: { partner: Partner }) {
  if (!partner.logo) return null;
  const img = (
    <Image
      src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${partner.logo}`}
      alt={partner.name}
      width={200}
      height={64}
      sizes="200px"
      className="h-16 w-auto object-contain"
      style={{ width: 'auto', height: '64px' }}
    />
  );
  return partner.website_url ? (
    <a href={partner.website_url} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
      {img}
    </a>
  ) : (
    img
  );
}

export default function Partners({ partners }: Props) {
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
              In Company
            </span>
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.5)' }} />
          </div>
          <h2
            className="font-display font-light leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-luxe-ink)' }}
          >
            Those who have placed{' '}
            <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>their trust</span> with us.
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
          Further relationships in due course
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
              <div
                key={`${partner.name}-${i}`}
                className="shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-500"
                style={{ filter: 'grayscale(1) brightness(2.2) contrast(0.85)' }}
              >
                <PartnerLogo partner={partner} />
              </div>
            ))}
          </div>
        </motion.div>
      ) : (
        // ── Static centered — for few partners (<5) ──
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20">
            {partners.map((partner, i) => (
              <motion.div
                key={`${partner.name}-${i}`}
                initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                whileInView={{ opacity: 0.5, y: 0, filter: 'blur(0px)' }}
                whileHover={{ opacity: 1 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.07, duration: 0.6, ease }}
                className="transition-[filter,opacity] duration-500"
                style={{ filter: 'grayscale(1) brightness(2.2) contrast(0.85)' }}
              >
                <PartnerLogo partner={partner} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
