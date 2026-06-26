'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import type { NewsArticle } from '@/lib/types';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

interface Props {
  articles: NewsArticle[];
}

export default function NewsIndexContent({ articles }: Props) {
  const t = useTranslations('news_index');
  const [featured, ...rest] = articles;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const ringY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'var(--color-luxe-bg)' }}
      >
        {/* Breathing warm glow — top right */}
        <motion.div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.10) 0%, transparent 65%)',
            y: glowTopY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden
        />
        {/* Breathing warm glow — bottom left */}
        <motion.div
          className="absolute -bottom-32 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 70%)',
            y: glowBotY,
            willChange: 'transform, opacity',
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden
        />
        {/* Decorative gold ring */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-[5%] w-[560px] h-[560px] rounded-full hidden lg:block pointer-events-none"
          style={{ border: '1px solid rgba(203,164,71,0.10)', y: ringY, willChange: 'transform' }}
          aria-hidden
        />

        {/* Top hairline */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.9, ease }}
            className="flex items-center gap-4 mb-12"
          >
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              {t('eyebrow')}
            </span>
          </motion.div>

          <h1
            className="font-display font-light leading-[1.05] tracking-tight"
            style={{ fontSize: 'clamp(2.25rem, 8vw, 6rem)', color: 'var(--color-luxe-ink)' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.2, duration: 1, ease }}
              className="inline"
            >
              {t('h1_1')}{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.4, duration: 1, ease }}
              className="italic inline"
              style={{ color: 'var(--color-brand-gold)' }}
            >
              {t('h1_2')}
            </motion.span>
          </h1>
        </div>
      </section>

      {articles.length === 0 ? (
        <section
          className="pb-section-lg"
          style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-md flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease }}
              className="text-center"
            >
              <div className="w-12 h-px mx-auto mb-6" style={{ background: 'var(--color-brand-gold)' }} />
              <p className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                {t('empty')}
              </p>
            </motion.div>
          </div>
        </section>
      ) : (
        <>
          {/* ── Section divider stripe ─────────────────────── */}
          <section
            className="py-12"
            style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
          >
            <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
              <div className="flex items-baseline gap-3 sm:gap-4">
                <div className="w-8 sm:w-12 h-px shrink-0" style={{ background: 'var(--color-brand-gold)' }} />
                <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold shrink-0">{t('featured_label')}</span>
                <div className="flex-1 h-px" style={{ background: 'var(--color-luxe-hairline)' }} />
                <span className="font-mono text-[0.55rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.5)' }}>
                  {t('featured_num')}
                </span>
              </div>
            </div>
          </section>

          {/* ── Featured article ──── */}
          <section
            className="pb-section-md pt-12 relative overflow-hidden"
            style={{ background: 'var(--color-luxe-bg-soft)' }}
          >
            {/* Ghost numeral */}
            <div
              className="absolute -top-6 -left-4 font-display font-light leading-none select-none pointer-events-none"
              style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.06)' }}
              aria-hidden
            >
              I
            </div>
            <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
              <motion.div
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.3, duration: 1, ease }}
              >
                <Link href={`/news/${featured.slug}`} className="group block">
                  <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <div className="flex items-center flex-wrap gap-x-3 gap-y-2 sm:gap-4 mb-5 md:mb-6">
                        <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold">[I] Cover Story</span>
                        <span className="hidden sm:block w-8 h-px" style={{ background: 'rgba(203,164,71,0.4)' }} />
                        <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase" style={{ color: 'var(--color-luxe-muted)' }}>
                          {formatDate(featured.published_at)}
                        </span>
                      </div>
                      <h2
                        className="font-display font-light leading-[1.05] tracking-tight mb-6 md:mb-8 transition-colors duration-500 group-hover:text-brand-gold"
                        style={{ fontSize: 'clamp(1.75rem, 5vw, 4.5rem)', color: 'var(--color-luxe-ink)' }}
                      >
                        {featured.title}
                      </h2>
                      <p
                        className="font-sans text-sm md:text-base leading-[1.75] mb-8 md:mb-10 max-w-xl"
                        style={{ color: 'var(--color-luxe-body)' }}
                      >
                        {featured.excerpt}
                      </p>
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-px transition-all duration-500 group-hover:w-20"
                          style={{ background: 'var(--color-brand-gold)' }}
                        />
                        <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.3em] uppercase text-brand-gold">
                          <BookOpen className="w-3 h-3" strokeWidth={1.2} />
                          {t('read_article')}
                          <ArrowUpRight className="w-3 h-3 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.2} />
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 order-1 lg:order-2">
                      {featured.cover_image ? (
                        <div className="relative w-full aspect-4/3 overflow-hidden">
                          {/* Gold corner brackets */}
                          <div
                            className="absolute -top-3 -left-3 w-10 h-10 pointer-events-none z-10"
                            style={{ borderTop: '1px solid rgba(203,164,71,0.6)', borderLeft: '1px solid rgba(203,164,71,0.6)' }}
                          />
                          <div
                            className="absolute -bottom-3 -right-3 w-10 h-10 pointer-events-none z-10"
                            style={{ borderBottom: '1px solid rgba(203,164,71,0.6)', borderRight: '1px solid rgba(203,164,71,0.6)' }}
                          />
                          <Image
                            src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${featured.cover_image}`}
                            alt={featured.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            style={{ filter: 'grayscale(0.4) brightness(0.85) contrast(1.05)' }}
                          />
                          <div
                            className="absolute inset-0"
                            style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(10,9,8,0.55) 100%)' }}
                          />
                        </div>
                      ) : (
                        <div
                          className="aspect-[4/3] flex items-center justify-center"
                          style={{ background: 'rgba(203,164,71,0.06)', border: '1px solid rgba(203,164,71,0.3)' }}
                        >
                          <span
                            className="font-display italic font-light leading-none select-none"
                            style={{ fontSize: '5rem', color: 'rgba(203,164,71,0.6)' }}
                          >
                            HCS
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            </div>
          </section>

          {/* ── Remaining articles — hairline grid ── */}
          {rest.length > 0 && (
            <>
              <section
                className="py-12 relative overflow-hidden"
                style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
              >
                <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <div className="w-8 sm:w-12 h-px shrink-0" style={{ background: 'var(--color-brand-gold)' }} />
                    <span className="font-mono text-[0.6rem] sm:text-[0.65rem] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-brand-gold shrink-0">{t('archive_label')}</span>
                    <div className="flex-1 h-px" style={{ background: 'var(--color-luxe-hairline)' }} />
                    <span className="font-mono text-[0.55rem] sm:text-[0.65rem] tracking-[0.25em] sm:tracking-[0.3em] uppercase shrink-0" style={{ color: 'rgba(203,164,71,0.5)' }}>
                      {rest.length} further entries
                    </span>
                  </div>
                </div>
              </section>
              <section
                className="pb-section-lg relative overflow-hidden"
                style={{ background: 'var(--color-luxe-bg)' }}
              >
                <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 pt-12 relative">
                  <div className="grid md:grid-cols-3 gap-px" style={{ background: 'rgba(203,164,71,0.35)' }}>
                    {rest.map((article, i) => {
                      const numerals = ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
                      const numeral = numerals[i] || `${i + 2}`;
                      return (
                        <motion.div
                          key={article.slug}
                          initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          viewport={{ once: true, margin: '-10%' }}
                          transition={{ delay: i * 0.1, duration: 0.9, ease }}
                          style={{ background: 'var(--color-luxe-elevated)' }}
                        >
                          <Link
                            href={`/news/${article.slug}`}
                            className="group block relative h-full transition-colors duration-700 hover:bg-[var(--color-luxe-bg-soft)]"
                          >
                            {article.cover_image ? (
                              <div className="relative w-full aspect-video overflow-hidden">
                                <Image
                                  src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${article.cover_image}`}
                                  alt={article.title}
                                  fill
                                  sizes="(max-width: 768px) 100vw, 33vw"
                                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                                  style={{ filter: 'grayscale(0.5) brightness(0.75)' }}
                                />
                                <div
                                  className="absolute inset-0"
                                  style={{ background: 'linear-gradient(180deg, transparent 30%, rgba(10,9,8,0.7) 100%)' }}
                                />
                              </div>
                            ) : (
                              <div
                                className="aspect-video flex items-center justify-center"
                                style={{ background: 'var(--color-luxe-bg-soft)' }}
                              >
                                <span
                                  className="font-display italic font-light leading-none select-none"
                                  style={{ fontSize: '2.5rem', color: 'rgba(203,164,71,0.4)' }}
                                >
                                  HCS
                                </span>
                              </div>
                            )}
                            <div className="p-6 sm:p-8 md:p-10 relative">
                              <div className="flex items-center justify-between mb-6">
                                <span
                                  className="font-display font-light leading-none"
                                  style={{ fontSize: '1.75rem', color: 'rgba(203,164,71,0.4)' }}
                                >
                                  {numeral}
                                </span>
                                <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: 'var(--color-luxe-muted)' }}>
                                  {formatDate(article.published_at)}
                                </span>
                              </div>
                              <div
                                className="w-10 h-px mb-5 transition-all duration-700 group-hover:w-20"
                                style={{ background: 'var(--color-brand-gold)' }}
                              />
                              <h3
                                className="font-display font-light leading-tight mb-4 transition-colors duration-500 group-hover:text-brand-gold tracking-[-0.015em]"
                                style={{ fontSize: 'clamp(1.25rem, 2vw, 1.625rem)', color: 'var(--color-luxe-ink)' }}
                              >
                                {article.title}
                              </h3>
                              <p
                                className="font-sans text-sm leading-[1.7] line-clamp-2 mb-6"
                                style={{ color: 'var(--color-luxe-muted)' }}
                              >
                                {article.excerpt}
                              </p>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: 'var(--color-brand-gold)' }}>
                                  Read →
                                </span>
                              </div>
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </section>
            </>
          )}
        </>
      )}
    </>
  );
}
