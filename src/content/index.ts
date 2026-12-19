import en from './en';
import * as id from './id';

// Bentuk isi mengikuti versi Indonesia, jadi teks Inggris yang terlewat langsung ketahuan saat `npm run cek`.
type Longgar<T> = T extends string ? string : T extends object ? { readonly [K in keyof T]: Longgar<T[K]> } : T;
export type Isi = Longgar<Omit<typeof id, 'kode'>> & { kode: 'id' | 'en' };

export const isi: Record<'id' | 'en', Isi> = { id, en };

// Isi dengan alamat gambar di folder public. Selama null, tempatnya tampil kosong berlabel.
export const gambar: Record<'foto' | 'teknikSipil' | 'webKce', string | null> = {
  foto: null,
  teknikSipil: null,
  webKce: null,
};
