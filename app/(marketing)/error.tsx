'use client';

import { useEffect } from 'react';
import Link from 'next/link';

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
    <div className="flex-1 flex items-center">
      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-lg w-full">
        <div className="flex items-center gap-3 mb-10">
          <span className="w-8 h-px bg-ink-200 block" />
          <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-500">
            Unexpected Error
          </span>
        </div>

        <h1
          className="font-display font-normal text-ink-900 leading-none tracking-tight mb-8"
          style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}
        >
          Something went wrong.
        </h1>

        <p className="font-sans text-lg text-ink-600 leading-[1.65] mb-12 max-w-lg">
          An unexpected error occurred. Please try again, or return to the home page.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={reset}
            className="inline-flex items-center px-7 py-3.5 rounded-full bg-ink-900 text-paper font-sans text-[0.9375rem] font-medium transition-all duration-200 hover:bg-brand-gold-deep"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-7 py-3.5 rounded-full border border-ink-200 text-ink-900 font-sans text-[0.9375rem] font-medium transition-all duration-200 hover:border-ink-500"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
