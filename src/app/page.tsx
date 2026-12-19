import type { ReactNode } from 'react';
import { Kepalaan, Kontak } from '@/components/kerangka';
import { MergeBooking } from '@/components/merge-booking';
import { KeahlianBerjalan, PeragaAlur, PeragaCetak, PeragaPos } from '@/components/peraga';
import { Ponsel } from '@/components/ponsel';
import { StrukBiru } from '@/components/struk-biru';
import { Bagian, Daftar, Gambar, Judul, Kepala, Label, Tautan, Teks } from '@/components/ui';
import { alur, angka, gambar, harga, keahlian, layanan, masalah, pembuka, pengalaman, proyek, situs, tentang } from '@/content/id';

const Baris = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-[clamp(28px,5vw,72px)]">{children}</div>;

function IsiProyek({ p, children }: { p: typeof proyek.kce; children?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 max-sm:basis-full">
      <Judul tingkat={3} teks={p.judul} />
      <Teks>{p.isi}</Teks>
      <Daftar isi={p.daftar} />
      <Label isi={p.alat} />
      {children}
    </div>
  );
}

export default function Beranda() {
  return (
    <div id="atas">
      <Kepalaan />
      <main id="isi">
        <section aria-label="Pembuka" className="wadah flex flex-wrap-reverse items-start gap-y-7 pt-[clamp(20px,2.4vw,40px)]">
          <div className="relative z-10 flex min-w-0 flex-[1_1_360px] flex-col gap-5 pb-[clamp(0px,8vw,128px)] max-sm:basis-full max-sm:pb-0">
            <Judul tingkat={1} teks={pembuka.judul} />
            <p className="max-w-[38ch] text-[19px] leading-[1.38] font-semibold tracking-[-0.015em]">{pembuka.isi}</p>
            <div className="mt-3 flex flex-col items-start gap-1">
              <Tautan href="#proyek">Lihat proyek pilihan</Tautan>
              <Tautan href={situs.wa}>Chat WhatsApp</Tautan>
            </div>
          </div>
          <div className="min-w-0 flex-[2_1_560px] max-sm:basis-full">
            <StrukBiru alt="Lembar struk biru terlipat dengan cetakan nama Andi dan barcode" />
          </div>
        </section>

        <section aria-label="Ringkasan" className="wadah grid grid-cols-2 gap-x-6 gap-y-7 pt-[clamp(64px,8vw,128px)] lg:grid-cols-4">
          {angka.map(([n, t]) => (
            <div key={t} className="flex flex-col gap-1.5">
              <span className="text-[clamp(44px,7.4vw,112px)] leading-[0.95] tracking-[-0.065em] whitespace-nowrap text-biru">{n}</span>
              <span className="max-w-[22ch] leading-[1.35] font-semibold">{t}</span>
            </div>
          ))}
        </section>

        <Bagian id="proyek" label="Proyek" className="flex flex-col gap-[clamp(88px,10vw,168px)]">
          <Kepala judul={proyek.judul} isi={proyek.isi} />
          <Baris>
            <div className="flex h-[620px] min-w-0 flex-[1_1_420px] items-center justify-center overflow-hidden rounded bg-biru px-6 max-sm:h-auto max-sm:basis-full max-sm:py-12">
              <Ponsel gulir className="w-[min(360px,94%)]" />
            </div>
            <IsiProyek p={proyek.kce}>
              <div>
                <Tautan href="/proyek/reservasi-kce/">Baca studi kasus</Tautan>
              </div>
            </IsiProyek>
          </Baris>
          <MergeBooking />
          <Baris>
            <IsiProyek p={proyek.pos} />
            <div className="min-w-0 flex-[1.6_1_480px] max-sm:basis-full">
              <PeragaPos />
            </div>
          </Baris>
          <Baris>
            <div className="min-w-0 flex-[1_1_420px] max-sm:basis-full">
              <PeragaCetak />
            </div>
            <IsiProyek p={proyek.cetak} />
          </Baris>
          <div className="grid gap-[clamp(28px,4vw,56px)] md:grid-cols-2">
            {[
              { ...proyek.galeri, src: '/img/kalender-1280.webp', alt: 'Kalender konten di Galeri dan Studio, data contoh' },
              { ...proyek.sipil, src: gambar.teknikSipil, alt: 'Halaman depan website Teknik Sipil Untirta' },
            ].map((p) => (
              <div key={p.judul} className="flex min-w-0 flex-col gap-4">
                <Gambar src={p.src} alt={p.alt} kosong="Tangkapan layar website" className="aspect-[16/10] rounded-[10px] border border-garis" />
                <h3 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.02em]">{p.judul}</h3>
                <Teks>{p.isi}</Teks>
              </div>
            ))}
          </div>
        </Bagian>

        <Bagian id="masalah" label="Masalah yang diselesaikan" className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
          <Kepala judul={masalah.judul} isi={masalah.isi} />
          <ul>
            {masalah.daftar.map(([a, b]) => (
              <li key={a} data-muncul="" className="grid items-baseline gap-x-10 gap-y-1.5 border-t border-garis py-[26px] md:grid-cols-[1fr_1.3fr]">
                <span className="font-semibold">
                  <span className="coret">{a}</span>
                </span>
                <span className="solusi text-[clamp(23px,2.5vw,36px)] leading-[1.12] tracking-[-0.04em] text-biru">{b}</span>
              </li>
            ))}
          </ul>
        </Bagian>

        <Bagian id="layanan" label="Layanan" className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-8 lg:grid-cols-[1fr_1.15fr]">
          <Judul teks={layanan.judul} />
          <div>
            {layanan.daftar.map(([a, b]) => (
              <div key={a} className="grid gap-x-8 gap-y-1 border-t border-garis py-[22px] sm:grid-cols-[1fr_1.15fr]">
                <h3 className="judul-4">{a}</h3>
                <p className="text-abu">{b}</p>
              </div>
            ))}
          </div>
        </Bagian>

        <Bagian id="alur" label="Alur kerja sama" className="flex flex-col gap-[clamp(32px,4vw,56px)]">
          <Kepala judul={alur.judul} isi={alur.isi} />
          <PeragaAlur />
        </Bagian>

        <Bagian id="harga" label="Harga" className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
          <Kepala judul={harga.judul} isi={harga.isi} />
          <div>
            {harga.daftar.map((h) => (
              <div key={h.nama} className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-garis py-[22px]">
                <div className="min-w-0 flex-[1_1_380px] max-sm:basis-full">
                  <h3 className="judul-4">{h.nama}</h3>
                  <p className="mt-[5px] text-abu">{h.isi}</p>
                </div>
                <div className="flex-[0_1_400px]">
                  {h.angka ? (
                    <>
                      <div className="text-[15px] text-abu">Mulai dari</div>
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-[clamp(36px,4.2vw,64px)] leading-[1.05] tracking-[-0.06em] text-biru">{h.angka}</span>
                        {h.satuan && <span>{h.satuan}</span>}
                      </div>
                    </>
                  ) : (
                    <div className="tulisan text-[clamp(30px,3.2vw,48px)] leading-[1.1] text-biru">Sesuai kebutuhan</div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded bg-kabut p-[clamp(22px,3vw,36px)]">
            {[
              ['Sudah termasuk', harga.termasuk],
              ['Dihitung terpisah', harga.terpisah],
            ].map(([a, b]) => (
              <div key={a} className="min-w-0 flex-[1_1_260px]">
                <h3 className="mb-1.5 text-xl font-semibold">{a}</h3>
                <Teks>{b}</Teks>
              </div>
            ))}
            <Tautan href={situs.wa}>Minta penawaran</Tautan>
          </div>
        </Bagian>

        <Bagian id="pengalaman" label="Pengalaman" className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
          <Kepala judul={pengalaman.judul} isi={pengalaman.isi} />
          <div>
            {pengalaman.daftar.map(([waktu, peran, tempat, isi]) => (
              <div key={waktu} className="grid gap-x-10 gap-y-1 border-t border-garis py-6 md:grid-cols-[200px_1fr]">
                <div className="text-abu">{waktu}</div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-[clamp(20px,1.9vw,25px)] leading-[1.25] font-semibold tracking-[-0.015em]">{peran}</h3>
                  <p>{tempat}</p>
                  <Teks>{isi}</Teks>
                </div>
              </div>
            ))}
          </div>
        </Bagian>

        <KeahlianBerjalan />

        <section aria-label="Keahlian" className="wadah">
          <div className="grid gap-x-8 gap-y-7 rounded bg-kabut p-[clamp(22px,3vw,36px)] sm:grid-cols-2 lg:grid-cols-4">
            {keahlian.map(([a, b]) => (
              <div key={a} className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold">{a}</h3>
                <Label isi={b} putih />
              </div>
            ))}
          </div>
        </section>

        <Bagian id="tentang" label="Tentang" className="flex flex-wrap items-center gap-[clamp(28px,5vw,72px)]">
          <div className="max-w-[400px] min-w-0 flex-[1_1_300px]">
            <Gambar src={gambar.foto} alt="Foto Andi Surya Priyadi" kosong="Foto Andi" className="aspect-[4/5] rounded" />
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 max-sm:basis-full">
            <Judul teks={tentang.judul} />
            {tentang.isi.map((t) => (
              <Teks key={t}>{t}</Teks>
            ))}
          </div>
        </Bagian>
      </main>
      <Kontak />
    </div>
  );
}
