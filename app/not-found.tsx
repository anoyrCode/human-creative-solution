import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-luxe-bg)' }}>
      <Navbar />
      <main id="main-content" className="flex-1 pt-18 flex items-center relative overflow-hidden">
        {/* Subtle warm radial */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 60%)' }}
          aria-hidden
        />
        {/* Top hairline */}
        <div
          className="absolute top-18 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.18) 50%, transparent)' }}
        />

        <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16 py-section-lg w-full">
          <div className="flex items-center gap-4 mb-12">
            <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
            <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
              Error · 404
            </span>
          </div>

          <h1
            className="font-display font-light leading-none tracking-tight mb-10"
            style={{ fontSize: 'clamp(6rem, 18vw, 14rem)', color: 'var(--color-luxe-ink)' }}
          >
            CD<span className="italic" style={{ color: 'var(--color-brand-gold)' }}>I</span>V
          </h1>

          <p
            className="font-display italic font-light text-2xl md:text-3xl leading-[1.3] mb-12 max-w-2xl"
            style={{ color: 'var(--color-luxe-body)' }}
          >
            The page you sought is no longer in residence.
          </p>

          <Link
            href="/"
            className="group inline-flex items-center gap-3 px-8 py-4 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
            style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.5} />
            <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
              Return to the entrance
            </span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
