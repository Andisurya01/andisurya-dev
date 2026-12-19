import type { MetadataRoute } from 'next';
import { isi } from '@/content';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const alamat = process.env.NEXT_PUBLIC_ALAMAT ?? 'http://localhost:3040';
  return [isi.id, isi.en].flatMap((t) => [t.alamat.beranda, t.alamat.studi]).map((p) => ({ url: alamat + p }));
}
