'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowLeft, Check, Copy } from 'lucide-react';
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
  article: NewsArticle;
}

export default function NewsDetailContent({ article }: Props) {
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
        style={{ background: 'linear-gradient(135deg, #faf8f3 60%, #f7efd9 100%)' }}
      >
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05, duration: 0.5, ease }}
            className="mb-10"
          >
            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-400 hover:text-brand-gold transition-colors duration-200"
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={1.5} />
              News
            </Link>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease }}
            className="font-display font-normal text-ink-900 leading-none tracking-tight mb-10"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            {article.title}
          </motion.h1>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease }}
            className="flex flex-wrap items-center gap-6 border-t border-ink-200 pt-6"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-ink-500">
              <User className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.12em] text-ink-500">
              <Calendar className="w-3.5 h-3.5 text-brand-gold" strokeWidth={1.5} />
              {formatDate(article.published_at)}
            </span>
            {article.tags && article.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[0.65rem] tracking-[0.12em] uppercase text-brand-gold-deep border border-brand-gold/30 bg-brand-gold-tint/50 px-2.5 py-1 rounded-full"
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
          style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf8f3 100%)' }}
        >
          <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7, ease }}
              className="relative w-full aspect-16/7 rounded-2xl overflow-hidden"
            >
              <Image
                src={`${process.env.NEXT_PUBLIC_DIRECTUS_URL}/assets/${article.cover_image}`}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1320px) 100vw, 1320px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Article body ─────────────────────────────────────── */}
      <section
        className="pb-section-md border-t border-ink-100"
        style={{ background: 'linear-gradient(180deg, #faf8f3 0%, #f4ecd1 100%)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12 pt-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease }}
              className="lg:col-start-2 lg:col-span-8"
            >
              <div
                className="article-body"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Share section ───────────────────────────────────── */}
      <section
        className="py-section-md border-t border-ink-200"
        style={{ background: 'linear-gradient(160deg, #f7efd9 0%, #faf8f3 40%)' }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-start-2 lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-px bg-brand-gold block" />
                  <p className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-brand-gold-deep">
                    Share this article
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-200 font-sans text-[0.875rem] text-ink-700 hover:border-brand-gold hover:text-brand-gold-deep transition-colors duration-200"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Share on X
                  </a>
                  <a
                    href={linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-200 font-sans text-[0.875rem] text-ink-700 hover:border-brand-gold hover:text-brand-gold-deep transition-colors duration-200"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    Share on LinkedIn
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink-200 font-sans text-[0.875rem] text-ink-700 hover:border-brand-gold hover:text-brand-gold-deep transition-colors duration-200"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" strokeWidth={1.5} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Copy Link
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
