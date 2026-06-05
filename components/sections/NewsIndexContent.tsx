'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { NewsArticle } from '@/lib/types';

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
  const [featured, ...rest] = articles;

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const dotY     = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const glowTopY = useTransform(scrollYProgress, [0, 1], ['0%', '-45%']);
  const glowBotY = useTransform(scrollYProgress, [0, 1], ['0%',  '30%']);

  return (
    <>
      {/* ── Page Hero ───────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="pt-12 pb-section-lg relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #faf8f3 55%, #f7efd9 100%)' }}
      >
        {/* Dot grid */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(14,14,12,0.16) 1.2px, transparent 1.2px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            y: dotY,
          }}
          aria-hidden="true"
        />
        {/* Ambient glow — top-right (breathing) */}
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.18) 0%, transparent 70%)', y: glowTopY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
          aria-hidden="true"
        />
        {/* Ambient glow — bottom-left (breathing) */}
        <motion.div
          className="absolute -bottom-32 -left-20 w-md h-112 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.12) 0%, transparent 70%)', y: glowBotY, willChange: 'transform, opacity' }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity, delay: 1 }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="w-8 h-px bg-brand-gold block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
              News &amp; Stories
            </span>
          </motion.div>

          <h1
            className="font-display font-normal text-ink-900 leading-none tracking-tight"
            style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)' }}
          >
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.15, duration: 0.75, ease }}
              className="inline"
            >
              Latest{' '}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.28, duration: 0.75, ease }}
              className="italic text-brand-gold inline"
            >
              News
            </motion.span>
          </h1>
        </div>
      </section>

      {articles.length === 0 ? (
        <section
          className="border-t border-ink-200 pb-section-lg"
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-md flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease }}
              className="text-center"
            >
              <div className="w-12 h-px bg-brand-gold mx-auto mb-6" />
              <p className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                More stories coming soon
              </p>
            </motion.div>
          </div>
        </section>
      ) : (
        <>
          {/* ── Section divider stripe ─────────────────────── */}
          <section
            className="py-12 border-t border-ink-200"
            style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
          >
            <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
              <div className="flex items-baseline gap-4">
                <div className="w-12 h-px bg-brand-gold" />
                <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold-deep">— featured</span>
                <div className="flex-1 h-px bg-ink-200" />
                <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">N° 01 · cover story</span>
              </div>
            </div>
          </section>

          {/* ── Featured article — dark editorial block ──── */}
          <section className="bg-ink-900 pb-section-md pt-20 relative overflow-hidden">
            {/* Ghost number */}
            <div
              className="absolute -top-6 -left-4 font-display leading-none select-none pointer-events-none"
              style={{ fontSize: 'clamp(14rem, 28vw, 28rem)', color: 'rgba(203,164,71,0.08)' }}
              aria-hidden
            >
              01
            </div>
            <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7, ease }}
              >
                <Link href={`/news/${featured.slug}`} className="group block">
                  <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                    <div className="lg:col-span-7 order-2 lg:order-1">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-brand-gold">[01] cover story</span>
                        <span className="w-8 h-px bg-brand-gold/40" />
                        <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-300">
                          {formatDate(featured.published_at)}
                        </span>
                      </div>
                      <h2
                        className="font-display font-normal text-paper leading-[0.95] tracking-[-0.03em] mb-8 group-hover:text-brand-gold transition-colors duration-300"
                        style={{ fontSize: 'clamp(2.25rem, 5vw, 4.5rem)' }}
                      >
                        {featured.title}
                      </h2>
                      <p className="font-sans text-base text-ink-300 leading-[1.7] mb-10 max-w-xl">
                        {featured.excerpt}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-px bg-brand-gold transition-all duration-300 group-hover:w-20" />
                        <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-brand-gold">
                          <BookOpen className="w-3 h-3" strokeWidth={1.5} />
                          Read full article
                          <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-5 order-1 lg:order-2">
                      {featured.cover_image ? (
                        <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden">
                          <Image
                            src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${featured.cover_image}`}
                            alt={featured.title}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="aspect-[4/3] bg-brand-gold/15 border border-brand-gold/30 rounded-2xl flex items-center justify-center">
                          <span
                            className="font-display italic font-normal leading-none select-none"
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

          {/* ── Remaining articles — bold grid w/ ghost numbers ── */}
          {rest.length > 0 && (
            <>
              <section className="bg-ink-900 py-12 relative overflow-hidden border-t border-ink-700">
                <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
                  <div className="flex items-baseline gap-4">
                    <div className="w-12 h-px bg-brand-gold" />
                    <span className="font-mono text-[0.7rem] tracking-[0.3em] uppercase text-brand-gold">— archive</span>
                    <div className="flex-1 h-px bg-ink-700" />
                    <span className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-ink-400">{rest.length} more storie{rest.length !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              </section>
              <section
                className="pb-section-lg relative overflow-hidden"
                style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
              >
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{ backgroundImage: 'radial-gradient(circle, #cba447 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}
                  aria-hidden
                />
                <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 pt-16 relative">
                  <div className="grid md:grid-cols-3 gap-5">
                    {rest.map((article, i) => (
                      <motion.div
                        key={article.slug}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-10%' }}
                        transition={{ delay: i * 0.08, duration: 0.6, ease }}
                      >
                        <Link
                          href={`/news/${article.slug}`}
                          className="group block bg-paper-pure rounded-2xl overflow-hidden relative h-full"
                        >
                          {/* Ghost number */}
                          <span
                            className="absolute top-2 right-2 font-display leading-none select-none pointer-events-none z-10"
                            style={{ fontSize: '5rem', color: 'rgba(203,164,71,0.25)' }}
                            aria-hidden
                          >
                            {String(i + 2).padStart(2, '0')}
                          </span>
                          {article.cover_image ? (
                            <div className="relative w-full aspect-video overflow-hidden">
                              <Image
                                src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${article.cover_image}`}
                                alt={article.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>
                          ) : (
                            <div className="aspect-video bg-ink-900 flex items-center justify-center">
                              <span
                                className="font-display italic font-normal leading-none select-none"
                                style={{ fontSize: '2.5rem', color: 'rgba(203,164,71,0.6)' }}
                              >
                                HCS
                              </span>
                            </div>
                          )}
                          <div className="p-7 md:p-8 relative">
                            <div className="flex items-center gap-2 mb-4">
                              <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-brand-gold-deep">[{String(i + 2).padStart(2, '0')}]</span>
                              <span className="w-4 h-px bg-brand-gold/40" />
                              <span className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-ink-500">
                                {formatDate(article.published_at)}
                              </span>
                            </div>
                            <h3
                              className="font-display font-normal text-ink-900 leading-tight mb-3 group-hover:text-brand-gold-deep transition-colors duration-200"
                              style={{ fontSize: 'clamp(1.25rem, 2vw, 1.625rem)' }}
                            >
                              {article.title}
                            </h3>
                            <p className="font-sans text-sm text-ink-600 leading-[1.65] line-clamp-2 mb-5">
                              {article.excerpt}
                            </p>
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-px bg-ink-900 transition-all duration-300 group-hover:w-12 group-hover:bg-brand-gold-deep" />
                              <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase text-ink-700 group-hover:text-brand-gold-deep transition-colors duration-300">Read →</span>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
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
