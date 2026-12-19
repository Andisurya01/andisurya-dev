import { Produk } from '@/components/produk';
import { isi } from '@/content';
import { buatMetadata } from '@/content/metadata';

export const metadata = buatMetadata('id', 'planner');

export default function Halaman() {
  return <Produk t={isi.id} kunci="planner" />;
}
