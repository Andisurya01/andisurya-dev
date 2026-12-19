import { Kepalaan } from '@/components/kerangka';
import { Judul, Tautan, Teks } from '@/components/ui';
import { isi } from '@/content';

// Satu halaman untuk semua alamat yang salah, jadi memuat dua bahasa.
export default function TidakAda() {
  return (
    <>
      <Kepalaan t={isi.id} pasangan="/en/" dasar="/" />
      <main id="isi" className="wadah flex flex-col items-start gap-6 py-[clamp(64px,10vw,160px)]">
        <Judul tingkat={1} teks="Halaman ini *tidak ada*" className="judul-2" />
        <Teks>Alamatnya mungkin salah ketik atau sudah dipindahkan.</Teks>
        <Tautan href="/">Kembali ke beranda</Tautan>
        <div lang="en" className="mt-8 flex flex-col items-start gap-3">
          <Teks>This page doesn’t exist. The address may be mistyped or moved.</Teks>
          <Tautan href="/en/">Go to the home page</Tautan>
        </div>
      </main>
    </>
  );
}
