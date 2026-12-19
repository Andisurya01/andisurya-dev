import { Beranda } from '@/components/beranda';
import { isi } from '@/content';
import { buatMetadata } from '@/content/metadata';

export const metadata = buatMetadata('en', 'beranda');

export default function Halaman() {
  return <Beranda t={isi.en} />;
}
