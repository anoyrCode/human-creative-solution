'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Partner } from '@/lib/types';

const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  partners: Partner[];
}

export default function Partners({ partners }: Props) {
  return (
    <section className="py-section-md border-y border-ink-200">
      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.7, ease }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-ink-200 block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-500">
              — 04 / Our Partners
            </span>
            <span className="w-8 h-px bg-ink-200 block" />
          </div>
          <h2
            className="font-display font-normal text-ink-900 leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Partners in Growth and Innovation
          </h2>
          <p className="font-sans text-base text-ink-500">
            Trusted by leading companies
          </p>
        </motion.div>

        {/* Partner logos */}
        {partners.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20">
            {partners.map((partner, i) => (
              <motion.div
                key={`${partner.name}-${i}`}
                initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                whileInView={{ opacity: 0.85, y: 0, filter: 'blur(0px)' }}
                whileHover={{ opacity: 1, filter: 'grayscale(0%)' }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ delay: i * 0.07, duration: 0.5, ease }}
                className="grayscale hover:grayscale-0 transition-[filter] duration-200"
              >
                {partner.logo ? (
                  partner.website_url ? (
                    <a href={partner.website_url} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
                      <Image
                        src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${partner.logo}`}
                        alt={partner.name}
                        width={200}
                        height={64}
                        sizes="200px"
                        className="h-16 w-auto object-contain"
                        style={{ width: 'auto', height: '64px' }}
                      />
                    </a>
                  ) : (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${partner.logo}`}
                      alt={partner.name}
                      width={200}
                      height={64}
                      sizes="200px"
                      className="h-16 w-auto object-contain"
                      style={{ width: 'auto', height: '64px' }}
                    />
                  )
                ) : null}
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease }}
            className="text-center font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-300 py-8"
          >
            More partners coming soon
          </motion.p>
        )}

      </div>
    </section>
  );
}
