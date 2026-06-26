'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function MarketingError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center relative overflow-hidden" style={{ background: 'var(--color-luxe-bg)' }}>
      {/* Subtle warm radial */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 60%)' }}
        aria-hidden
      />
      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-lg w-full">
        <div className="flex items-center gap-4 mb-12">
          <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
          <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
            Unexpected Disruption
          </span>
        </div>

        <h1
          className="font-display font-light leading-none tracking-tight mb-10"
          style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--color-luxe-ink)' }}
        >
          A small <span className="italic" style={{ color: 'var(--color-brand-gold)' }}>fault</span>
          <br />
          has occurred.
        </h1>

        <p
          className="font-display italic font-light text-xl md:text-2xl leading-[1.4] mb-12 max-w-2xl"
          style={{ color: 'var(--color-luxe-body)' }}
        >
          Our apologies. Please try again, or return to the entrance.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={reset}
            className="group inline-flex items-center gap-3 px-8 py-4 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
            style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
            <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
              Try again
            </span>
          </button>
          <Link
            href="/"
            className="group inline-flex items-center gap-3 px-8 py-4 transition-colors duration-500 hover:text-brand-gold"
            style={{ color: 'var(--color-luxe-muted)' }}
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.5} />
            <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
              Return to home
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
