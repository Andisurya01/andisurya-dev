import type { ReactNode } from 'react';
import { Kerangka } from '@/components/kerangka';
import { MergeBooking } from '@/components/merge-booking';
import { KeahlianBerjalan, PeragaAlur, PeragaCetak, PeragaPos } from '@/components/peraga';
import { Ponsel } from '@/components/ponsel';
import { StrukBiru } from '@/components/struk-biru';
import { Bagian, Daftar, Gambar, Judul, Kepala, Label, Tautan, Teks } from '@/components/ui';
import { gambar, isi, type Isi } from '@/content';

const Baris = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-[clamp(28px,5vw,72px)]">{children}</div>;

function IsiProyek({ p, children }: { p: Isi['proyek']['kce']; children?: ReactNode }) {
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

export function Beranda({ t }: { t: Isi }) {
  const { alur, angka, harga, keahlian, label, layanan, masalah, pembuka, pengalaman, proyek, situs, tentang } = t;
  const pasangan = t.kode === 'id' ? isi.en.alamat.beranda : isi.id.alamat.beranda;
  return (
    <Kerangka t={t} pasangan={pasangan}>
      <section aria-label={label.bagian.pembuka} className="wadah flex flex-wrap-reverse items-start gap-y-7 pt-[clamp(20px,2.4vw,40px)]">
        <div className="relative z-10 flex min-w-0 flex-[1_1_360px] flex-col gap-5 pb-[clamp(0px,8vw,128px)] max-sm:basis-full max-sm:pb-0">
          <Judul tingkat={1} teks={pembuka.judul} />
          <p className="max-w-[38ch] text-[19px] leading-[1.38] font-semibold tracking-[-0.015em]">{pembuka.isi}</p>
          <div className="mt-3 flex flex-col items-start gap-1">
            <Tautan href="#proyek">{label.lihatProyek}</Tautan>
            <Tautan href={situs.wa}>{label.chat}</Tautan>
          </div>
        </div>
        <div className="min-w-0 flex-[2_1_560px] max-sm:basis-full">
          <StrukBiru alt={label.alt.struk} />
        </div>
      </section>

      <section aria-label={label.bagian.ringkasan} className="wadah grid grid-cols-2 gap-x-6 gap-y-7 pt-[clamp(64px,8vw,128px)] lg:grid-cols-4">
        {angka.map(([n, t]) => (
          <div key={t} className="flex flex-col gap-1.5">
            <span className="text-[clamp(44px,7.4vw,112px)] leading-[0.95] tracking-[-0.065em] whitespace-nowrap text-nada">{n}</span>
            <span className="max-w-[22ch] leading-[1.35] font-semibold">{t}</span>
          </div>
        ))}
      </section>

      <Bagian id="proyek" penanda={label.penanda.proyek} label={label.bagian.proyek} className="flex flex-col gap-[clamp(88px,10vw,168px)]">
        <Kepala judul={proyek.judul} isi={proyek.isi} />
        <Baris>
          <div className="flex h-[620px] min-w-0 flex-[1_1_420px] items-center justify-center overflow-hidden rounded bg-biru px-6 max-sm:h-auto max-sm:basis-full max-sm:py-12">
            <Ponsel alt={label.alt.ponsel} gulir className="w-[min(360px,94%)]" />
          </div>
          <IsiProyek p={proyek.kce}>
            <div>
              <Tautan href={t.alamat.studi}>{label.bacaStudi}</Tautan>
            </div>
          </IsiProyek>
        </Baris>
        <MergeBooking teks={t.merge} />
        <Baris>
          <IsiProyek p={proyek.pos}>
            <div>
              <Tautan href={t.alamat.pos}>{label.lihatProduk}</Tautan>
            </div>
          </IsiProyek>
          <div className="min-w-0 flex-[1.6_1_480px] max-sm:basis-full">
            <PeragaPos alt={label.alt.pos} />
          </div>
        </Baris>
        <Baris>
          <div className="min-w-0 flex-[1_1_420px] max-sm:basis-full">
            <PeragaCetak teks={t.diagram} />
          </div>
          <IsiProyek p={proyek.cetak} />
        </Baris>
        <div className="grid gap-[clamp(28px,4vw,56px)] md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-4">
            <a href={t.alamat.planner} tabIndex={-1} aria-hidden="true">
              <Gambar src="/img/kalender-1280.webp" alt="" className="aspect-[16/10] rounded-[10px] border border-garis" />
            </a>
            <h3 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.02em]">{proyek.galeri.judul}</h3>
            <Teks>{proyek.galeri.isi}</Teks>
            <Tautan href={t.alamat.planner}>{label.lihatProduk}</Tautan>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            {gambar.teknikSipil ? (
              <Gambar src={gambar.teknikSipil} alt={label.alt.sipil} className="aspect-[16/10] rounded-[10px] border border-garis" />
            ) : (
              <div aria-hidden="true" className="flex aspect-[16/10] items-end rounded-[10px] bg-kabut p-[clamp(20px,3vw,40px)]">
                <span className="tulisan text-[clamp(44px,6vw,92px)] leading-[0.95] text-nada">{proyek.sipil.sampul}</span>
              </div>
            )}
            <h3 className="text-[26px] leading-[1.2] font-semibold tracking-[-0.02em]">{proyek.sipil.judul}</h3>
            <Teks>{proyek.sipil.isi}</Teks>
          </div>
        </div>
      </Bagian>

      <Bagian id="masalah" penanda={label.penanda.masalah} label={label.bagian.masalah} className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
        <Kepala judul={masalah.judul} isi={masalah.isi} />
        <ul>
          {masalah.daftar.map(([a, b]) => (
            <li key={a} data-muncul="" className="grid items-baseline gap-x-10 gap-y-1.5 border-t border-garis py-[26px] md:grid-cols-[1fr_1.3fr]">
              <span className="font-semibold">
                <span className="coret">{a}</span>
              </span>
              <span className="solusi text-[clamp(23px,2.5vw,36px)] leading-[1.12] tracking-[-0.04em] text-nada">{b}</span>
            </li>
          ))}
        </ul>
      </Bagian>

      <Bagian id="layanan" penanda={label.penanda.layanan} label={label.bagian.layanan} className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-8 lg:grid-cols-[1fr_1.15fr]">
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

      <Bagian id="alur" penanda={label.penanda.alur} label={label.bagian.alur} className="flex flex-col gap-[clamp(32px,4vw,56px)]">
        <Kepala judul={alur.judul} isi={alur.isi} />
        <PeragaAlur daftar={alur.daftar} terima={label.terima} />
      </Bagian>

      <Bagian id="harga" penanda={label.penanda.harga} label={label.bagian.harga} className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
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
                    <div className="text-[15px] text-abu">{label.mulaiDari}</div>
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[clamp(36px,4.2vw,64px)] leading-[1.05] tracking-[-0.06em] text-nada">{h.angka}</span>
                      {h.satuan && <span>{h.satuan}</span>}
                    </div>
                  </>
                ) : (
                  <div className="tulisan text-[clamp(30px,3.2vw,48px)] leading-[1.1] text-nada">{label.sesuai}</div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-10 gap-y-6 rounded bg-kabut p-[clamp(22px,3vw,36px)]">
          {[
            [label.termasuk, harga.termasuk],
            [label.terpisah, harga.terpisah],
          ].map(([a, b]) => (
            <div key={a} className="min-w-0 flex-[1_1_260px]">
              <h3 className="mb-1.5 text-xl font-semibold">{a}</h3>
              <Teks>{b}</Teks>
            </div>
          ))}
          <Tautan href={situs.wa}>{label.penawaran}</Tautan>
        </div>
      </Bagian>

      <Bagian id="pengalaman" penanda={label.penanda.pengalaman} label={label.bagian.pengalaman} className="flex flex-col gap-[clamp(28px,3.5vw,48px)]">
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

      <KeahlianBerjalan keahlian={keahlian} />

      <section aria-label={label.bagian.keahlian} className="wadah">
        <div className="grid gap-x-8 gap-y-7 rounded bg-kabut p-[clamp(22px,3vw,36px)] sm:grid-cols-2 lg:grid-cols-4">
          {keahlian.map(([a, b]) => (
            <div key={a} className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold">{a}</h3>
              <Label isi={b} putih />
            </div>
          ))}
        </div>
      </section>

      <Bagian id="tentang" penanda={label.penanda.tentang} label={label.bagian.tentang} className="flex flex-wrap items-center gap-[clamp(28px,5vw,72px)]">
        {gambar.foto && (
          <div className="max-w-[400px] min-w-0 flex-[1_1_300px]">
            <Gambar src={gambar.foto} alt={label.foto} className="aspect-[4/5] rounded" />
          </div>
        )}
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5 max-sm:basis-full">
          <Judul teks={tentang.judul} />
          {tentang.isi.map((t) => (
            <Teks key={t}>{t}</Teks>
          ))}
        </div>
      </Bagian>
    </Kerangka>
  );
}
