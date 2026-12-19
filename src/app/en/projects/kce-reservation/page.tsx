import { StudiKce } from '@/components/studi-kce';
import { isi } from '@/content';
import { buatMetadata } from '@/content/metadata';

export const metadata = buatMetadata('en', 'studi');

export default function Halaman() {
  return <StudiKce t={isi.en} />;
}
