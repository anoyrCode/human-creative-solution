import { MetadataRoute } from 'next';
import { getServices, getNews, getJobs } from '@/lib/directus';

const SITE_URL = 'https://humancreativesolution.id';

const FALLBACK_SERVICE_SLUGS = [
  'management-license-consultant',
  'finance-tax-planning',
  'it-services',
  'digital-marketing',
];

const FALLBACK_JOB_SLUGS = ['community-manager'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/news`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/jobs`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
  ];

  // Service routes — try Directus, fall back to known slugs
  let serviceSlugs = FALLBACK_SERVICE_SLUGS;
  try {
    const services = await getServices();
    if (services.length > 0) serviceSlugs = services.map((s) => s.slug);
  } catch {}

  const serviceRoutes: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // News routes — dynamic from Directus
  let newsRoutes: MetadataRoute.Sitemap = [];
  try {
    const articles = await getNews(100);
    newsRoutes = articles.map((article) => ({
      url: `${SITE_URL}/news/${article.slug}`,
      lastModified: article.published_at ? new Date(article.published_at) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));
  } catch {}

  // Job routes — try Directus, fall back to known slugs
  let jobRoutes: MetadataRoute.Sitemap = FALLBACK_JOB_SLUGS.map((slug) => ({
    url: `${SITE_URL}/jobs/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));
  try {
    const jobs = await getJobs();
    if (jobs.length > 0) {
      jobRoutes = jobs.map((job) => ({
        url: `${SITE_URL}/jobs/${job.slug}`,
        lastModified: job.posted_at ? new Date(job.posted_at) : now,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      }));
    }
  } catch {}

  return [...staticRoutes, ...serviceRoutes, ...newsRoutes, ...jobRoutes];
}
