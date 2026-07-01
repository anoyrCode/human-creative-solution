import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { JsonLd } from '@/components/JsonLd';
import ScrollProgress from '@/components/ui/ScrollProgress';
import MotionProvider from '@/components/ui/MotionProvider';
import { getSiteSettings } from '@/lib/directus';

const SITE_URL = 'https://humancreativesolution.id';

const FALLBACK = {
  phone: '+62 878-3321-9823',
  email: 'hacs.creative@gmail.com',
  address: '61254 Valencia Garden BB 05/20, Sidoarjo',
};

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let contact = FALLBACK;
  try {
    const settings = await getSiteSettings();
    contact = {
      phone: settings.phone || FALLBACK.phone,
      email: settings.email || FALLBACK.email,
      address: settings.address || FALLBACK.address,
    };
  } catch {
    // Directus not available — use fallback values
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Human Creative Solution',
    legalName: 'PT Handal Amanah Cipta Sukses',
    url: SITE_URL,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contact.phone,
      contactType: 'customer service',
      email: contact.email,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address,
      addressLocality: 'Sidoarjo',
      addressCountry: 'ID',
    },
  };

  return (
    <MotionProvider>
      <ScrollProgress />
      <JsonLd data={organizationSchema} />
      <Navbar />
      <main id="main-content" className="flex-1 pt-18">{children}</main>
      <Footer phone={contact.phone} email={contact.email} address={contact.address} />
    </MotionProvider>
  );
}
