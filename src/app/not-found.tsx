import { Kepalaan } from '@/components/kerangka';
import { Judul, Tautan, Teks } from '@/components/ui';

export default function TidakAda() {
  return (
    <>
      <Kepalaan dasar="/" />
      <main id="isi" className="wadah flex flex-col items-start gap-6 py-[clamp(64px,10vw,160px)]">
        <Judul tingkat={1} teks="Halaman ini *tidak ada*" className="judul-2" />
        <Teks>Alamatnya mungkin salah ketik atau sudah dipindahkan.</Teks>
        <Tautan href="/">Kembali ke beranda</Tautan>
      </main>
    </>
  );
}
