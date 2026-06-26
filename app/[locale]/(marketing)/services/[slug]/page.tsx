import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailContent from '@/components/sections/ServiceDetailContent';
import { JsonLd } from '@/components/JsonLd';
import { getServiceBySlug } from '@/lib/directus';
import type { Service } from '@/lib/types';

export const revalidate = 3600;

const SITE_URL = 'https://humancreativesolution.id';

type ServiceData = Pick<Service, 'slug' | 'title' | 'description' | 'items' | 'sub_services'> & {
  short_description: string;
};

const FALLBACK_SERVICES: Record<string, ServiceData> = {
  'management-license-consultant': {
    slug: 'management-license-consultant',
    title: 'Management & License Consultant',
    short_description:
      'From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.',
    description:
      'From business licensing and permits to operational audits and SOP improvements — we handle the details so you can focus on growth.',
    items: [
      'Company establishment (domestic & PMA)',
      'Company closure (domestic & PMA)',
      'Intellectual property registration',
      'General business licensing',
      'Sector-specific special permits',
      'Creation and amendment of company documents',
      'Business process optimization',
      'Strategic planning and execution',
      'Organizational restructuring',
      'Performance monitoring and improvement',
    ],
    sub_services: null,
  },
  'finance-tax-planning': {
    slug: 'finance-tax-planning',
    title: 'Finance & Tax Planning Support',
    short_description:
      'Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.',
    description:
      'Helping businesses manage finances smarter and optimize tax strategies for maximum savings and compliance.',
    items: [
      'Financial report review and optimization',
      'Tax compliance and reporting',
      'Tax planning and efficiency strategies',
      'Correction of financial and tax discrepancies',
      'Identification of hidden savings opportunities',
      'Advisory on accounting and tax regulations',
    ],
    sub_services: null,
  },
  'it-services': {
    slug: 'it-services',
    title: 'IT Services',
    short_description:
      'Providing innovative, reliable, and scalable technology solutions to support business growth.',
    description:
      'Providing innovative, reliable, and scalable technology solutions to support business growth.',
    items: [
      'Custom software / ERP development',
      'Website and e-commerce development',
      'Mobile app development',
      'System integration and automation',
      'Cloud-based solutions',
      'IT support and maintenance',
    ],
    sub_services: null,
  },
  'digital-marketing': {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    short_description:
      'Helping businesses reach the right audience at the right time with the right message.',
    description:
      'Helping businesses reach the right audience at the right time with the right message.',
    items: [],
    sub_services: [
      {
        title: 'Ads Planning & Management',
        description:
          'Strategic planning, targeting, and optimization for Google Ads, social media ads, and other digital platforms.',
      },
      {
        title: 'SEO (Search Engine Optimization)',
        description:
          'Improve website ranking and visibility to attract more organic traffic.',
      },
      {
        title: 'Content Management',
        description:
          'Plan, create, and manage engaging content that builds trust and drives conversions.',
      },
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(FALLBACK_SERVICES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = FALLBACK_SERVICES[slug];
  if (!service) return {};
  const title = `${service.title} — Human Creative Solution`;
  const description = service.short_description;
  return {
    title,
    description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title,
      description,
      url: `/services/${slug}`,
      siteName: 'Human Creative Solution',
      type: 'website',
      locale: 'id_ID',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let service: ServiceData | null = FALLBACK_SERVICES[slug] ?? null;

  if (!service) notFound();

  try {
    const fromCMS = await getServiceBySlug(slug);
    if (fromCMS) service = fromCMS;
  } catch {
    // Directus not yet configured — use fallback
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.short_description,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      '@type': 'Organization',
      name: 'Human Creative Solution',
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
      { '@type': 'ListItem', position: 3, name: service.title },
    ],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <ServiceDetailContent service={service} />
    </>
  );
}
