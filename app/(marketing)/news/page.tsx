import type { Metadata } from 'next';
import NewsIndexContent from '@/components/sections/NewsIndexContent';
import { getNews } from '@/lib/directus';
import type { NewsArticle } from '@/lib/types';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'News — Human Creative Solution',
  description:
    'Latest news, insights, and updates from Human Creative Solution.',
  alternates: { canonical: '/news' },
  openGraph: {
    title: 'News — Human Creative Solution',
    description: 'Latest news, insights, and updates from Human Creative Solution.',
    url: '/news',
    siteName: 'Human Creative Solution',
    type: 'website',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'News — Human Creative Solution',
    description: 'Latest news, insights, and updates from Human Creative Solution.',
  },
};

export default async function NewsPage() {
  let articles: NewsArticle[] = [];
  try {
    articles = await getNews(9);
  } catch {
    // Directus not yet configured — render empty state
  }

  return <NewsIndexContent articles={articles} />;
}
