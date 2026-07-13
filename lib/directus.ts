import { createDirectus, rest, readItems, readSingleton, createItem } from '@directus/sdk';
import type {
  Service, NewsArticle, Job, Partner, SiteSettings,
  ContactPayload, ApplicationPayload,
} from './types';

export const directus = createDirectus(process.env.NEXT_PUBLIC_DIRECTUS_URL!).with(rest());

export async function getServices(): Promise<Service[]> {
  return directus.request(readItems('services', { filter: { status: { _eq: 'published' } }, sort: ['order'] })) as Promise<Service[]>;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const items = await directus.request(readItems('services', { filter: { slug: { _eq: slug }, status: { _eq: 'published' } } })) as (Service & { items: unknown[] })[];
  if (!items[0]) return null;
  const raw = items[0];
  // directus gives these back as [{item:"..."}] sometimes instead of plain strings, flatten it
  const normalizeArr = (arr: unknown[]): string[] => arr.map(r => {
    if (typeof r === 'string') return r;
    if (r && typeof r === 'object') {
      const o = r as Record<string, unknown>;
      const v = o.item ?? o.title ?? o.value ?? o.text ?? o.name ?? Object.values(o).find(x => typeof x === 'string');
      return typeof v === 'string' ? v : String(r);
    }
    return String(r);
  });
  return { ...raw, items: normalizeArr(raw.items ?? []) };
}

export async function getNews(limit = 9): Promise<NewsArticle[]> {
  return directus.request(readItems('news', { filter: { status: { _eq: 'published' } }, sort: ['-published_at'], limit })) as Promise<NewsArticle[]>;
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  const items = await directus.request(readItems('news', { filter: { slug: { _eq: slug }, status: { _eq: 'published' } } })) as NewsArticle[];
  return items[0] ?? null;
}

export async function getJobs(): Promise<Job[]> {
  return directus.request(readItems('jobs', { filter: { status: { _eq: 'open' } }, sort: ['-posted_at'] })) as Promise<Job[]>;
}

export async function getJobBySlug(slug: string): Promise<Job | null> {
  const items = await directus.request(readItems('jobs', { filter: { slug: { _eq: slug }, status: { _eq: 'open' } } })) as (Job & {
    requirements: unknown[]; responsibilities: unknown[]; must_have: unknown[]; nice_to_have: unknown[]; benefits: unknown[];
  })[];
  if (!items[0]) return null;
  const raw = items[0];
  const normalizeArr = (arr: unknown[]): string[] => arr.map(r => {
    if (typeof r === 'string') return r;
    if (r && typeof r === 'object') {
      const o = r as Record<string, unknown>;
      const v = o.item ?? o.title ?? o.value ?? o.text ?? o.name ?? Object.values(o).find(x => typeof x === 'string');
      return typeof v === 'string' ? v : String(r);
    }
    return String(r);
  });
  return {
    ...raw,
    requirements: normalizeArr(raw.requirements ?? []),
    responsibilities: normalizeArr(raw.responsibilities ?? []),
    must_have: normalizeArr(raw.must_have ?? []),
    nice_to_have: normalizeArr(raw.nice_to_have ?? []),
    benefits: normalizeArr(raw.benefits ?? []),
  };
}

export async function getPartners(): Promise<Partner[]> {
  return directus.request(readItems('partners', { filter: { status: { _eq: 'active' } }, sort: ['order'] })) as Promise<Partner[]>;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return directus.request(readSingleton('site_settings')) as Promise<SiteSettings>;
}

export async function submitContact(data: ContactPayload): Promise<void> {
  await directus.request(createItem('contact_submissions', data));
}

export async function submitJobApplication(data: ApplicationPayload): Promise<void> {
  await directus.request(createItem('job_applications', data));
}
