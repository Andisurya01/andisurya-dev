import type { ReactNode } from 'react';
import { Kerangka } from '@/components/kerangka';
import { PeragaCetak, PeragaPos } from '@/components/peraga';
import { Bagian, Belah, Gambar, Judul, Kepala, KisiFitur, Label, Tautan, Teks } from '@/components/ui';
import { isi, type Isi } from '@/content';

const SAMPUL: Record<'pos' | 'planner', (alt: string, altHp: string) => ReactNode> = {
  pos: (alt) => <PeragaPos alt={alt} />,
  planner: (alt, altHp) => (
    <div className="relative rounded bg-biru px-[6%] pt-[6%] pb-[9%]">
      <Gambar src="/img/kalender-1280.webp" alt={alt} className="aspect-[16/10] w-[88%]! rounded-[10px] shadow-[0_24px_60px_rgba(14,34,110,0.3)]" />
      <div className="absolute right-[5%] bottom-[5%] w-[19%] overflow-hidden rounded-[clamp(8px,1.6vw,24px)] bg-black p-[clamp(2px,0.4vw,6px)] shadow-[0_18px_44px_rgba(14,34,110,0.34)]">
        <Gambar src="/img/planner-hp.webp" alt={altHp} className="rounded-[clamp(6px,1.3vw,19px)]" />
      </div>
    </div>
  ),
};

/** Halaman produk sendiri: manfaat, tampilan, cara kerja, fitur, dan ajakan bertanya. */
export function Produk({ t, kunci }: { t: Isi; kunci: 'pos' | 'planner' }) {
  const p = t.produk[kunci], { label } = t;
  const pasangan = (t.kode === 'id' ? isi.en : isi.id).alamat[kunci];
  const tanya = `${t.situs.wa}?text=${encodeURIComponent(p.pesan)}`;
  return (
    <Kerangka t={t} pasangan={pasangan} dasar={t.alamat.beranda}>
      <section aria-label={label.bagian.ringkasan} className="wadah flex flex-col gap-[clamp(32px,4vw,56px)] pt-[clamp(40px,5.5vw,80px)]">
        <Judul tingkat={1} teks={p.judul} className="max-w-[20ch] text-[clamp(42px,7.4vw,112px)] leading-[0.96] tracking-[-0.06em]" />
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <p className="max-w-[52ch] text-[19px] leading-[1.4] font-semibold tracking-[-0.015em]">{p.isi}</p>
          <Tautan href={tanya}>{label.tanyaProduk}</Tautan>
        </div>
        {SAMPUL[kunci](p.altSampul, p.altHp)}
      </section>

      <Bagian id="tampilan" label={label.penanda.tampilan} penanda={label.penanda.tampilan} className="flex flex-col gap-[clamp(56px,7vw,112px)]">
        <Kepala judul={p.tampilan.judul} isi={p.tampilan.isi} />
        {p.tampilan.daftar.map((l, i) => (
          <div key={l.judul} className={`flex flex-wrap items-center gap-[clamp(24px,4.5vw,64px)] ${i % 2 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="min-w-0 flex-[2_1_520px] max-sm:basis-full">
              <Gambar src={l.gambar} alt={l.alt} className="rounded-[10px] border border-garis" />
            </div>
            <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 max-sm:basis-full">
              <Judul tingkat={3} teks={l.judul} />
              <Teks>{l.isi}</Teks>
            </div>
          </div>
        ))}
      </Bagian>

      <Bagian id="alur" label={label.penanda.alur} penanda={label.penanda.alur} className="flex flex-wrap items-center gap-[clamp(28px,5vw,72px)]">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5 max-sm:basis-full">
          <Judul teks={p.alur.judul} />
          <Teks>{p.alur.isi}</Teks>
        </div>
        <div className="min-w-0 flex-[1.2_1_440px] max-sm:basis-full">
          <PeragaCetak teks={p.alur.diagram} />
        </div>
      </Bagian>

      <Bagian id="fitur" label={label.penanda.fitur} penanda={label.penanda.fitur} className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
        <Kepala judul={p.fitur.judul} isi={p.fitur.isi} />
        <KisiFitur daftar={p.fitur.daftar} />
      </Bagian>

      <Belah id="status" judul={label.status}>
        <Teks>{p.status}</Teks>
        <Label isi={p.alat} />
        <div className="flex flex-wrap gap-x-10 gap-y-1">
          <Tautan href={tanya}>{label.tanyaProduk}</Tautan>
          <Tautan href={`${t.alamat.beranda}#proyek`}>{label.semuaProyek}</Tautan>
        </div>
      </Belah>
    </Kerangka>
  );
}
