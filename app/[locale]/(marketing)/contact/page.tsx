import type { Metadata } from 'next';
import ContactContent from '@/components/sections/ContactContent';
import { JsonLd } from '@/components/JsonLd';
import { getSiteSettings } from '@/lib/directus';

const SITE_URL = 'https://humancreativesolution.id';

export const metadata: Metadata = {
  title: 'Contact Us — Human Creative Solution',
  description:
    "Get in touch with Human Creative Solution. Whether you have a question, a project in mind, or want to learn more about our services, we'd love to hear from you.",
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us — Human Creative Solution',
    description:
      "Get in touch with Human Creative Solution. We'd love to hear about your project.",
    url: '/contact',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — Human Creative Solution',
    description:
      "Get in touch with Human Creative Solution. We'd love to hear about your project.",
  },
};


export default async function ContactPage() {
  let phone = '+62 878-3321-9823';
  let email = 'hacs.creative@gmail.com';
  let address = '61254 Valencia Garden BB 05/20, Sidoarjo';
  try {
    const settings = await getSiteSettings();
    if (settings.phone) phone = settings.phone;
    if (settings.email) email = settings.email;
    if (settings.address) address = settings.address;
  } catch {
    // Directus not available — use fallback values
  }

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Human Creative Solution',
    legalName: 'PT Handal Amanah Cipta Sukses',
    url: SITE_URL,
    telephone: phone,
    email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address,
      addressLocality: 'Sidoarjo',
      addressCountry: 'ID',
    },
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <ContactContent phone={phone} email={email} address={address} />
    </>
  );
}
