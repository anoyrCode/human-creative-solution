import type { Metadata } from 'next';
import MotionProvider from '@/components/ui/MotionProvider';
import ScrollProgress from '@/components/ui/ScrollProgress';
import NavbarLuxe from '@/components/experimental/NavbarLuxe';
import HeroLuxe from '@/components/experimental/HeroLuxe';
import ValuePropositionX from '@/components/experimental/ValuePropositionX';
import FeaturesX from '@/components/experimental/FeaturesX';
import BenefitsX from '@/components/experimental/BenefitsX';
import ServicesGridX from '@/components/experimental/ServicesGridX';
import CTASectionX from '@/components/experimental/CTASectionX';
import FooterX from '@/components/experimental/FooterX';

export const metadata: Metadata = {
  title: 'Concept Preview — dark luxury direction',
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <NavbarLuxe />
      <main
        id="main-content"
        className="flex-1 pt-18"
        style={{ background: '#0a0908' }}
      >
        <HeroLuxe />
        <ValuePropositionX />
        <FeaturesX />
        <BenefitsX />
        <ServicesGridX />
        <CTASectionX />
      </main>
      <FooterX />

      {/* Floating compare badge */}
      <div
        className="fixed bottom-6 right-6 z-50 px-5 py-3 text-sm font-sans font-medium flex items-center gap-3 backdrop-blur-sm"
        style={{
          background: 'rgba(10,9,8,0.85)',
          border: '1px solid rgba(203,164,71,0.4)',
          color: '#f0ebde',
        }}
      >
        <span className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: '#cba447' }}>
          Concept · Dark Luxe
        </span>
        <span style={{ color: 'rgba(203,164,71,0.4)' }}>|</span>
        <a
          href="/"
          className="font-mono text-[0.6rem] tracking-[0.3em] uppercase transition-colors hover:text-brand-gold"
          style={{ color: '#a8a89f' }}
        >
          ← Live
        </a>
      </div>
    </MotionProvider>
  );
}
