import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const alamat = process.env.NEXT_PUBLIC_ALAMAT;
  return alamat ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${alamat}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } };
}
