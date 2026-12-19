import type { MetadataRoute } from 'next';
import { alamatSitus, tayang } from '@/content/alamat';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return tayang ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${alamatSitus}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } };
}
