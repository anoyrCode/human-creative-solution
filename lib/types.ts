export interface Service {
  slug: string;
  title: string;
  short_description: string;
  description: string;
  icon: string;
  cover_image: string | null;
  items: string[];
  sub_services: { title: string; description: string }[] | null;
  order: number;
  status: 'published' | 'draft';
}

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  cover_image: string | null;
  content: string;
  author: string;
  published_at: string;
  tags: string[];
  status: 'published' | 'draft';
  seo_title: string | null;
  seo_description: string | null;
}

export interface Job {
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'internship';
  open_positions: number;
  description: string;
  requirements: string[];
  responsibilities: string[];
  must_have: string[];
  nice_to_have: string[];
  benefits: string[];
  posted_at: string;
  status: 'open' | 'closed';
}

export interface Partner {
  name: string;
  logo: string;
  logo_bg: 'light' | 'dark';
  website_url: string | null;
  order: number;
  status: 'active' | 'inactive';
}

export interface SiteSettings {
  company_name: string;
  legal_name: string;
  tagline: string;
  logo: string | null;
  email: string;
  phone: string;
  address: string;
  social_links: { platform: string; url: string }[];
  seo_default_title: string;
  seo_default_description: string;
  seo_default_og_image: string | null;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export interface ApplicationPayload {
  job_id: string;
  name: string;
  email: string;
  phone: string;
  cv_file: string;
  cover_letter: string;
}
