import { Produk } from '@/components/produk';
import { isi } from '@/content';
import { buatMetadata } from '@/content/metadata';

export const metadata = buatMetadata('en', 'planner');

export default function Halaman() {
  return <Produk t={isi.en} kunci="planner" />;
}
