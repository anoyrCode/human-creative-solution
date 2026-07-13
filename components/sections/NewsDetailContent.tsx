'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Check, Copy } from 'lucide-react';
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
  article: NewsArticle;
}

export default function NewsDetailContent({ article }: Props) {
  const t = useTranslations('news_detail');
  const [copied, setCopied] = useState(false);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`;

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
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.7, ease }}
            className="mb-12"
          >
            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.3em] uppercase transition-colors duration-500 hover:text-brand-gold"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={1.2} />
              {t('back')}
            </Link>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.2, duration: 1, ease }}
            className="font-display font-light leading-[1.05] tracking-tight mb-8 md:mb-10"
            style={{ fontSize: 'clamp(1.75rem, 6vw, 4.5rem)', color: 'var(--color-luxe-ink)' }}
          >
            {article.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease }}
            className="flex flex-wrap items-center gap-6 pt-6"
            style={{ borderTop: '1px solid var(--color-luxe-hairline)' }}
          >
            <span
              className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.25em]"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
              {article.author}
            </span>
            <span
              className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.25em]"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              <Calendar className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
              {formatDate(article.published_at)}
            </span>
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[0.6rem] tracking-[0.2em] uppercase px-2.5 py-1"
                    style={{
                      color: 'var(--color-brand-gold)',
                      border: '1px solid rgba(203,164,71,0.3)',
                      background: 'rgba(203,164,71,0.06)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Cover image ─────────────────────────────────────── */}
      {article.cover_image && (
        <section
          className="pb-section-md"
          style={{ background: 'var(--color-luxe-bg)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.55, duration: 1, ease }}
              className="relative w-full aspect-4/3 sm:aspect-video lg:aspect-16/7 overflow-hidden"
            >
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
                src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${article.cover_image}`}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="object-cover"
                style={{ filter: 'grayscale(0.4) brightness(0.85) contrast(1.05)' }}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(180deg, transparent 60%, rgba(10,9,8,0.4) 100%)' }}
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Article body ─────────────────────────────────────── */}
      <section
        className="pb-section-md"
        style={{ background: 'var(--color-luxe-bg)', borderTop: '1px solid var(--color-luxe-hairline)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12 pt-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9, ease }}
              className="lg:col-start-2 lg:col-span-8"
            >
              {article.content && (
                <div
                  className="article-body"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Share section ───────────────────────────────────── */}
      <section
        className="py-section-md"
        style={{ background: 'var(--color-luxe-bg-soft)', borderTop: '1px solid var(--color-luxe-hairline)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-start-2 lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="w-12 h-px" style={{ background: 'var(--color-brand-gold)' }} />
                  <p className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
                    {t('share_label')}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    {
                      href: twitterUrl,
                      label: t('share_x'),
                      svg: (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      ),
                    },
                    {
                      href: linkedInUrl,
                      label: t('share_linkedin'),
                      svg: (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      ),
                    },
                  ].map(({ href, label, svg }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[0.6rem] tracking-[0.3em] uppercase transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
                      style={{ border: '1px solid var(--color-luxe-hairline)', color: 'var(--color-luxe-body)' }}
                    >
                      {svg}
                      {label}
                    </a>
                  ))}
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[0.6rem] tracking-[0.3em] uppercase transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
                    style={{ border: '1px solid var(--color-luxe-hairline)', color: 'var(--color-luxe-body)' }}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.2} style={{ color: 'var(--color-brand-gold)' }} />
                        {t('share_copied')}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.2} />
                        {t('share_copy')}
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
