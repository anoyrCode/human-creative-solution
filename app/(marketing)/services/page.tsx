import type { Metadata } from 'next';
import ServicesIndexContent from '@/components/sections/ServicesIndexContent';
import { getServices } from '@/lib/directus';
import type { Service } from '@/lib/types';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Services — Human Creative Solution',
  description:
    'Management & License Consulting, Finance & Tax Planning, IT Services, and Digital Marketing solutions tailored for your business.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services — Human Creative Solution',
    description:
      'Management & License Consulting, Finance & Tax Planning, IT Services, and Digital Marketing solutions tailored for your business.',
    url: '/services',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Human Creative Solution',
    description:
      'Management & License Consulting, Finance & Tax Planning, IT Services, and Digital Marketing solutions.',
  },
};

export default async function ServicesPage() {
  let services: Pick<Service, 'slug' | 'title' | 'short_description'>[] = [];
  try {
    const all = await getServices();
    services = all.map(({ slug, title, short_description }) => ({ slug, title, short_description }));
  } catch {
    // Directus not yet configured
  }

  return <ServicesIndexContent services={services} />;
}
