import type { MetadataRoute } from 'next';
import { isi } from '@/content';
import { alamatSitus } from '@/content/alamat';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [isi.id, isi.en].flatMap((t) => Object.values(t.alamat)).map((p) => ({ url: alamatSitus + p }));
}
