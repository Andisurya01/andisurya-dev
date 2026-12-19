import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Kepalaan, Kontak } from '@/components/kerangka';
import { MergeBooking } from '@/components/merge-booking';
import { Ponsel } from '@/components/ponsel';
import { Gambar, Judul, Kepala, Tautan, Teks } from '@/components/ui';
import { gambar, studiKce as s } from '@/content/id';

export const metadata: Metadata = { title: 'Studi kasus: platform reservasi', description: s.deskripsi };

const Belah = ({ judul, rapat = false, children }: { judul: string; rapat?: boolean; children: ReactNode }) => (
  <section className={`wadah ${rapat ? 'pt-[clamp(56px,6vw,88px)]' : 'jarak'}`}>
    <div className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-5 lg:grid-cols-[1fr_1.6fr]">
      <Judul teks={judul} />
      <div className="flex flex-col items-start gap-[18px]">{children}</div>
    </div>
  </section>
);

export default function StudiKce() {
  return (
    <div id="atas">
      <Kepalaan dasar="/" />
      <main id="isi">
        <section aria-label="Ringkasan proyek" className="wadah flex flex-col gap-[clamp(32px,4vw,56px)] pt-[clamp(40px,5.5vw,80px)]">
          <Judul tingkat={1} teks={s.judul} className="max-w-[20ch] text-[clamp(42px,7.4vw,112px)] leading-[0.96] tracking-[-0.06em]" />
          <dl className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.data.map(([a, b]) => (
              <div key={a} className="border-t border-garis pt-3.5">
                <dt className="text-base text-abu">{a}</dt>
                <dd className="font-medium">{b}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center justify-center gap-10 rounded bg-biru p-[clamp(24px,5vw,72px)]">
            <Gambar
              src={gambar.webKce}
              alt="Dashboard web platform reservasi, data contoh"
              kosong="Layar web dengan data contoh"
              className="aspect-[16/10] min-w-0 flex-[2.2_1_320px] rounded-[10px] max-sm:basis-full"
            />
            <Ponsel className="w-[270px] flex-[0_1_270px]" />
          </div>
        </section>

        <Belah judul="Masalah">
          <Teks>{s.masalah}</Teks>
        </Belah>
        <Belah judul="Solusi" rapat>
          <Teks>{s.solusi}</Teks>
        </Belah>

        <section aria-label="Fitur utama" className="wadah jarak flex flex-col gap-[clamp(28px,3.5vw,48px)]">
          <Kepala judul={s.fitur.judul} isi={s.fitur.isi} />
          <MergeBooking />
          <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {s.fitur.daftar.map(([a, b]) => (
              <div key={a} className="flex flex-col gap-1.5 border-t border-garis pt-5">
                <h3 className="text-[22px] leading-[1.3] font-semibold">{a}</h3>
                <Teks>{b}</Teks>
              </div>
            ))}
          </div>
        </section>

        <Belah judul="Tantangan *teknis*">
          <Teks>{s.tantangan}</Teks>
        </Belah>
        <Belah judul="Status" rapat>
          <Teks>{s.status}</Teks>
          <Tautan href="/#proyek">Semua proyek</Tautan>
        </Belah>
      </main>
      <Kontak />
    </div>
  );
}
