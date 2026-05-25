import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="bg-paper min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 pt-18 flex items-center">
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-lg w-full">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-8 h-px bg-ink-200 block" />
            <span className="font-mono text-[0.7rem] tracking-[0.15em] uppercase text-ink-500">
              Error 404
            </span>
          </div>

          <h1
            className="font-display font-normal text-ink-900 leading-none tracking-tight mb-8"
            style={{ fontSize: 'clamp(6rem, 18vw, 14rem)' }}
          >
            404
          </h1>

          <p className="font-sans text-lg text-ink-600 leading-[1.65] mb-12 max-w-lg">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink-900 text-paper font-sans text-[0.9375rem] font-medium transition-all duration-200 hover:bg-brand-gold-deep"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
