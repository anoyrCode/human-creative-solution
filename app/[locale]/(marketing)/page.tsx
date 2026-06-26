import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import ValueProposition from '@/components/sections/ValueProposition';
import Features from '@/components/sections/Features';
import Benefits from '@/components/sections/Benefits';
import Partners from '@/components/sections/Partners';
import ServicesGrid from '@/components/sections/ServicesGrid';
import CTASection from '@/components/sections/CTASection';
import { getPartners } from '@/lib/directus';
import type { Partner } from '@/lib/types';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Human Creative Solution — Unlock Your Business Potential',
  description:
    'Consulting services designed to elevate your business strategy and operational efficiency. Digital strategy, tax planning, licensing, and management consulting.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Human Creative Solution — Unlock Your Business Potential',
    description:
      'Consulting services designed to elevate your business strategy and operational efficiency.',
    url: '/',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Human Creative Solution — Unlock Your Business Potential',
    description:
      'Consulting services designed to elevate your business strategy and operational efficiency.',
  },
};

export default async function HomePage() {
  let partners: Partner[] = [];
  try {
    partners = await getPartners();
  } catch {
    // Directus not yet configured — render empty state in Partners
  }

  return (
    <>
      <Hero />
      <ValueProposition />
      <Features />
      <Benefits />
      <Partners partners={partners} />
      <ServicesGrid />
      <CTASection />
    </>
  );
}
