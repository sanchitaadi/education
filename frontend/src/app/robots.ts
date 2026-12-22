import type { MetadataRoute } from 'next';
import { CONTACT_INFO } from '@/data/siteData';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: `${CONTACT_INFO.websiteUrl}/sitemap.xml`,
  };
}
