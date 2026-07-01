import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import ValueProposition from '@/components/sections/ValueProposition';
import Features from '@/components/sections/Features';
import Benefits from '@/components/sections/Benefits';
import Partners from '@/components/sections/Partners';
import ServicesGrid from '@/components/sections/ServicesGrid';
import CTASection from '@/components/sections/CTASection';
import { getPartners, getSiteSettings } from '@/lib/directus';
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
  let email = 'hacs.creative@gmail.com';
  try {
    const [fetchedPartners, settings] = await Promise.all([getPartners(), getSiteSettings()]);
    partners = fetchedPartners;
    if (settings.email) email = settings.email;
  } catch {
    // Directus not yet configured — use fallbacks
  }

  return (
    <>
      <Hero />
      <ValueProposition />
      <Features />
      <Benefits />
      <Partners partners={partners} />
      <ServicesGrid />
      <CTASection email={email} />
    </>
  );
}
