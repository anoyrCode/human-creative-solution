import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { JsonLd } from '@/components/JsonLd';
import ScrollProgress from '@/components/ui/ScrollProgress';
import MotionProvider from '@/components/ui/MotionProvider';

const SITE_URL = 'https://humancreativesolution.id';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Human Creative Solution',
    legalName: 'PT Handal Amanah Cipta Sukses',
    url: SITE_URL,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-878-3321-9823',
      contactType: 'customer service',
      email: 'support@humancreativesolution.id',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '61254 Valencia Garden BB 05/20',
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
      <Footer />
    </MotionProvider>
  );
}
