import type { Metadata } from 'next';
import { isi, type Isi } from './index';

/** Judul, deskripsi, dan tautan antarbahasa untuk mesin pencari. */
export function buatMetadata(kode: 'id' | 'en', halaman: keyof Isi['alamat']): Metadata {
  const t = isi[kode];
  const h = halaman === 'beranda' ? null : halaman === 'studi' ? t.studiKce : t.produk[halaman];
  const title = h ? `${h.judulHalaman} | ${t.situs.nama}` : t.situs.judul;
  const description = h ? h.deskripsi : t.situs.deskripsi;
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
