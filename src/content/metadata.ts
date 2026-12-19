import type { Metadata } from 'next';
import { isi } from './index';

/** Judul, deskripsi, dan tautan antarbahasa untuk mesin pencari. */
export function buatMetadata(kode: 'id' | 'en', halaman: 'beranda' | 'studi'): Metadata {
  const t = isi[kode];
  const title = halaman === 'beranda' ? t.situs.judul : `${t.studiKce.judulHalaman} | ${t.situs.nama}`;
  const description = halaman === 'beranda' ? t.situs.deskripsi : t.studiKce.deskripsi;
  return {
    title,
    description,
    alternates: { canonical: t.alamat[halaman], languages: { id: isi.id.alamat[halaman], en: isi.en.alamat[halaman] } },
    openGraph: {
      type: 'website',
      title,
      description,
      url: t.alamat[halaman],
      siteName: t.situs.nama,
      locale: kode === 'id' ? 'id_ID' : 'en_US',
      images: [{ url: '/og.png', width: 1200, height: 630 }],
    },
  };
}
