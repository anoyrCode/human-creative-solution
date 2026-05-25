import type { Metadata } from 'next';
import JobsIndexContent from '@/components/sections/JobsIndexContent';
import { getJobs } from '@/lib/directus';
import type { Job } from '@/lib/types';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Careers — Human Creative Solution',
  description:
    "Join a team of passionate people whose goal is to improve everyone's life through disruptive products. View open positions at Human Creative Solution.",
  alternates: { canonical: '/jobs' },
  openGraph: {
    title: 'Careers — Human Creative Solution',
    description:
      "Join a team of passionate people whose goal is to improve everyone's life through disruptive products.",
    url: '/jobs',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Careers — Human Creative Solution',
    description:
      "Join a team of passionate people whose goal is to improve everyone's life through disruptive products.",
  },
};

export default async function JobsPage() {
  let jobs: Job[] = [];
  try {
    jobs = await getJobs();
  } catch {
    // Directus not yet configured — render seed data fallback
  }

  return <JobsIndexContent jobs={jobs} />;
}
