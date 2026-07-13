import { MetadataRoute } from 'next';
import { getServices, getNews, getJobs } from '@/lib/directus';

const SITE_URL = 'https://humancreativesolution.id';
const LOCALES = ['', '/en'] as const;

const FALLBACK_SERVICE_SLUGS = [
  'management-license-consultant',
  'finance-tax-planning',
  'it-services',
  'digital-marketing',
];

const FALLBACK_JOB_SLUGS = ['community-manager'];

type Entry = {
  path: string;
  lastModified: Date;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
};

function toLocalizedRoutes(entries: Entry[]): MetadataRoute.Sitemap {
  return entries.flatMap(({ path, lastModified, changeFrequency, priority }) =>
    LOCALES.map((prefix) => ({
      url: `${SITE_URL}${prefix}${path}`,
      lastModified,
      changeFrequency,
      priority,
    })),
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: Entry[] = [
    { path: '', lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { path: '/services', lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { path: '/news', lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { path: '/jobs', lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { path: '/contact', lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
  ];

  // Service routes — try Directus, fall back to known slugs
  let serviceSlugs = FALLBACK_SERVICE_SLUGS;
  try {
    const services = await getServices();
    if (services.length > 0) serviceSlugs = services.map((s) => s.slug);
  } catch {}

  const serviceEntries: Entry[] = serviceSlugs.map((slug) => ({
    path: `/services/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // News routes — dynamic from Directus
  let newsEntries: Entry[] = [];
  try {
    const articles = await getNews(100);
    newsEntries = articles.map((article) => ({
      path: `/news/${article.slug}`,
      lastModified: article.published_at ? new Date(article.published_at) : now,
      changeFrequency: 'monthly',
      priority: 0.6,
    }));
  } catch {}

  // Job routes — try Directus, fall back to known slugs
  let jobEntries: Entry[] = FALLBACK_JOB_SLUGS.map((slug) => ({
    path: `/jobs/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));
  try {
    const jobs = await getJobs();
    if (jobs.length > 0) {
      jobEntries = jobs.map((job) => ({
        path: `/jobs/${job.slug}`,
        lastModified: job.posted_at ? new Date(job.posted_at) : now,
        changeFrequency: 'weekly',
        priority: 0.6,
      }));
    }
  } catch {}

  return toLocalizedRoutes([...staticEntries, ...serviceEntries, ...newsEntries, ...jobEntries]);
}
