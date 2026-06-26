import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import NewsDetailContent from '@/components/sections/NewsDetailContent';
import { JsonLd } from '@/components/JsonLd';
import { getNewsBySlug } from '@/lib/directus';

export const revalidate = 3600;

const SITE_URL = 'https://humancreativesolution.id';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;
    const article = await getNewsBySlug(slug);
    if (!article) return {};
    const title = article.seo_title ?? `${article.title} — Human Creative Solution`;
    const description = article.seo_description ?? article.excerpt;
    return {
      title,
      description,
      alternates: { canonical: `/news/${slug}` },
      openGraph: {
        title: article.seo_title ?? article.title,
        description,
        url: `/news/${slug}`,
        siteName: 'Human Creative Solution',
        type: 'article',
        publishedTime: article.published_at,
        authors: [article.author],
        tags: article.tags,
        ...(article.cover_image
          ? { images: [{ url: article.cover_image, alt: article.title }] }
          : {}),
      },
      twitter: {
        card: 'summary_large_image',
        title: article.seo_title ?? article.title,
        description,
        ...(article.cover_image ? { images: [article.cover_image] } : {}),
      },
    };
  } catch {
    return {};
  }
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let article = null;
  try {
    article = await getNewsBySlug(slug);
  } catch {
    // Directus not yet configured
  }

  if (!article) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published_at,
    author: { '@type': 'Person', name: article.author },
    publisher: {
      '@type': 'Organization',
      name: 'Human Creative Solution',
      url: SITE_URL,
    },
    url: `${SITE_URL}/news/${article.slug}`,
    ...(article.cover_image ? { image: article.cover_image } : {}),
    ...(article.tags?.length ? { keywords: article.tags.join(', ') } : {}),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'News', item: `${SITE_URL}/news` },
      { '@type': 'ListItem', position: 3, name: article.title },
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />
      <NewsDetailContent article={article} />
    </>
  );
}
