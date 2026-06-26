import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6" style={{ background: 'var(--color-luxe-bg)' }}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(203,164,71,0.07) 0%, transparent 60%)' }}
        aria-hidden
      />
      <div className="relative text-center">
        <div className="flex items-center justify-center gap-4 mb-10">
          <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
          <span className="font-mono text-[0.65rem] tracking-[0.4em] uppercase text-brand-gold">
            Error · 404
          </span>
          <span className="w-12 h-px" style={{ background: 'rgba(203,164,71,0.6)' }} />
        </div>

        <h1
          className="font-display font-light leading-none tracking-tight mb-10"
          style={{ fontSize: 'clamp(6rem, 18vw, 14rem)', color: 'var(--color-luxe-ink)' }}
        >
          CD<span className="italic" style={{ color: 'var(--color-brand-gold)' }}>I</span>V
        </h1>

        <p
          className="font-display italic font-light text-xl md:text-2xl leading-[1.3] mb-12 max-w-xl mx-auto"
          style={{ color: 'var(--color-luxe-body)' }}
        >
          Halaman yang Anda cari tidak ditemukan.
        </p>

        <Link
          href="/"
          className="group inline-flex items-center gap-3 px-8 py-4 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
          style={{ borderColor: 'rgba(203,164,71,0.6)', color: 'var(--color-brand-gold)' }}
        >
          <ArrowLeft className="w-4 h-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.5} />
          <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
            Kembali ke Beranda
          </span>
        </Link>
      </div>
    </div>
  );
}
