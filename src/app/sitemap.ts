import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const alamat = process.env.NEXT_PUBLIC_ALAMAT ?? 'http://localhost:3040';
  return ['/', '/proyek/reservasi-kce/'].map((p) => ({ url: alamat + p }));
}
