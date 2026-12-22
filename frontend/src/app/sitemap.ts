import type { MetadataRoute } from 'next';
import { CONTACT_INFO } from '@/data/siteData';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CONTACT_INFO.websiteUrl;
  const routes = [
    '',
    '/about',
    '/courses',
    '/colleges',
    '/career-assessment',
    '/cleanliness-hygiene',
    '/blog',
    '/contact',
    '/designs',
  ];
  const now = new Date();

  return routes.map((route) => ({
    url: `${base}${route}/`,
    lastModified: now,
    changeFrequency: route === '/blog' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
