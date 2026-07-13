import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import JobDetailContent from '@/components/sections/JobDetailContent';
import { JsonLd } from '@/components/JsonLd';
import { getJobBySlug } from '@/lib/directus';
import type { Job } from '@/lib/types';

export const revalidate = 3600;

const SITE_URL = 'https://humancreativesolution.id';

const EMPLOYMENT_TYPE_MAP: Record<Job['employment_type'], string> = {
  'full-time': 'FULL_TIME',
  'part-time': 'PART_TIME',
  contract: 'CONTRACTOR',
  internship: 'INTERN',
};

const FALLBACK_JOBS: Record<string, Job> = {
  'community-manager': {
    slug: 'community-manager',
    title: 'Community Manager',
    department: 'Partner — Coway Indonesia',
    location: 'Sidoarjo / Remote',
    employment_type: 'full-time',
    open_positions: 1,
    description:
      'As Community Manager at our partner company Coway Indonesia, you will build and grow the community, collaborate across departments, and drive engagement and growth.',
    requirements: [
      'Creative and strategic mindset',
      'Think outside the box',
      'Proactive attitude',
      '"Get it done" mentality',
      'Strong problem-solving skills',
      'Communication expertise',
      'Relationship building skills',
    ],
    responsibilities: [],
    must_have: [],
    nice_to_have: [],
    benefits: [],
    posted_at: '2025-01-01T00:00:00Z',
    status: 'open',
  },
};

export async function generateStaticParams() {
  return Object.keys(FALLBACK_JOBS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = FALLBACK_JOBS[slug];
  if (!job) return {};
  const title = `${job.title} — Human Creative Solution`;
  return {
    title,
    description: job.description,
    alternates: { canonical: `/jobs/${slug}` },
    openGraph: {
      title,
      description: job.description,
      url: `/jobs/${slug}`,
      siteName: 'Human Creative Solution',
      type: 'website',
      locale: 'id_ID',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: job.description,
    },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let job: Job | null = FALLBACK_JOBS[slug] ?? null;

  if (!job) notFound();

  try {
    const fromCMS = await getJobBySlug(slug);
    if (fromCMS) job = fromCMS;
  } catch {
    // Directus not yet configured — use fallback
  }

  const jobPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: (job.posted_at ?? new Date().toISOString()).split('T')[0],
    employmentType: EMPLOYMENT_TYPE_MAP[job.employment_type] ?? 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Human Creative Solution',
      sameAs: SITE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Sidoarjo',
        addressCountry: 'ID',
      },
    },
    ...(job.requirements?.length
      ? { qualifications: job.requirements.join('; ') }
      : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Careers', item: `${SITE_URL}/jobs` },
      { '@type': 'ListItem', position: 3, name: job.title },
    ],
  };

  return (
    <>
      <JsonLd data={jobPostingSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JobDetailContent job={job} />
    </>
  );
}
