import type { Metadata } from 'next';
import AboutContent from '@/components/sections/AboutContent';
import Partners from '@/components/sections/Partners';
import { getPartners } from '@/lib/directus';
import type { Partner } from '@/lib/types';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'About Us — Human Creative Solution',
  description:
    'PT Handal Amanah Cipta Sukses — dedicated to providing innovative solutions to streamline operations, enhance efficiency, and propel your brand to new heights.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us — Human Creative Solution',
    description:
      'PT Handal Amanah Cipta Sukses — dedicated to providing innovative solutions to streamline operations, enhance efficiency, and propel your brand to new heights.',
    url: '/about',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us — Human Creative Solution',
    description:
      'PT Handal Amanah Cipta Sukses — dedicated to providing innovative solutions to streamline operations and propel your brand to new heights.',
  },
};

export default async function AboutPage() {
  let partners: Partner[] = [];
  try {
    partners = await getPartners();
  } catch {
    // Directus not yet configured
  }

  return (
    <>
      <AboutContent />
      <Partners partners={partners} />
    </>
  );
}
