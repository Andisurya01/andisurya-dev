import type { CSSProperties, ReactNode } from 'react';
import type { Isi } from '@/content';

const BarisStruk = ({ a, b, tebal = false }: { a: string; b: string; tebal?: boolean }) => (
  <div className={`flex justify-between gap-[1em] ${tebal ? 'text-[1.2em] font-bold' : ''}`}>
    <span>{a}</span>
    <span>{b}</span>
  </div>
);
const Putus = () => <div className="my-[0.7em] border-t border-dashed border-black" />;

/** Layar kasir POS dengan struk yang tercetak berulang. */
export function PeragaPos({ alt }: { alt: string }) {
  return (
    <div data-lihat="" role="img" aria-label={alt} className="@container relative aspect-[16/11.5] w-full overflow-hidden rounded bg-biru">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/kasir-1280.webp"
        alt=""
        loading="lazy"
        className="absolute top-[12%] left-[6%] aspect-[16/10] w-4/5 rounded-[1cqw] object-cover shadow-[0_1.6cqw_4cqw_rgba(14,34,110,0.3)]"
      />
      <div className="cetak absolute top-[38%] right-[5%] w-[27%] bg-white px-[1.4cqw] pt-[1.7cqw] pb-[2cqw] text-[1.4cqw] leading-[1.45] text-black struk-font shadow-[0_1.6cqw_3.6cqw_rgba(14,34,110,0.22)]">
        <div className="text-center font-bold">Toko Sampel</div>
        <div className="text-center">PJ/2612/00020</div>
        <Putus />
        <BarisStruk a="Mi Instan Goreng" b="7.000" />
        <BarisStruk a="Beras Premium" b="78.000" />
        <BarisStruk a="Minyak Goreng" b="36.000" />
        <BarisStruk a="Gula Pasir" b="17.500" />
        <BarisStruk a="Susu Kental" b="12.500" />
        <Putus />
        <BarisStruk a="Subtotal" b="151.000" />
        <BarisStruk a="Promo" b="-10.000" />
        <BarisStruk a="Total" b="141.000" tebal />
        <Putus />
        <div className="text-center">Terima kasih</div>
      </div>
    </div>
  );
}

function Kotak({ judul, isi, className = '' }: { judul: string; isi: string; className?: string }) {
  return (
    <div className={`rounded-[10px] border border-tepi bg-white py-3.5 ${className}`}>
      <div className="font-semibold">{judul}</div>
      <div className="text-[15px] leading-[1.4] text-abu">{isi}</div>
    </div>
  );
}

/** Dokumen berjalan dari sistem ke aplikasi cetak, lalu bercabang ke printer. */
export function PeragaCetak({ teks: t }: { teks: Isi['diagram'] }) {
  // titik tengah tiga kolom dengan jarak antar kolom 10px
  const cabang = ['calc((100% - 20px) / 6)', '50%', 'calc(100% - (100% - 20px) / 6)'];
  return (
    <div data-lihat="" className="w-full rounded bg-kabut p-[clamp(20px,3vw,40px)]">
      <Kotak judul={t.sistem[0]} isi={t.sistem[1]} className="px-4" />
      <div aria-hidden="true" className="tali-1 relative mx-auto h-11 w-0.5 bg-tali">
        <span className="titik" />
      </div>
      <Kotak judul={t.aplikasi[0]} isi={t.aplikasi[1]} className="menyala px-4 outline-2 -outline-offset-2 outline-biru" />
      <div aria-hidden="true" className="cabang relative h-14">
        <span className="absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-tali" />
        <span className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-tali" style={{ left: cabang[0], right: cabang[0] }} />
        {[cabang[0], cabang[2]].map((x) => (
          <span key={x} className="absolute top-1/2 bottom-0 w-0.5 -translate-x-1/2 bg-tali" style={{ left: x }} />
        ))}
        {cabang.map((x) => (
          <span key={x} className="titik" style={{ '--x': x } as CSSProperties} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {t.tujuan.map(([judul, isi]) => (
          <Kotak key={judul} judul={judul} isi={isi} className="tujuan px-3" />
        ))}
      </div>
    </div>
  );
}

const IKON: Record<string, ReactNode> = {
  obrolan: <path d="M5 8h26v17H16l-7 6v-6H5zM12 14h12M12 19h8" />,
  dokumen: <path d="M9 4h13l6 6v22H9zM13 20l4 4 7-8" />,
  layar: (
    <>
      <rect x="4" y="6" width="28" height="19" rx="2" />
      <path d="M12 31h12M18 25v6M15 12l-4 4 4 4M21 12l4 4-4 4" />
    </>
  ),
  ponsel: (
    <>
      <rect x="10" y="3" width="16" height="30" rx="3" />
      <path d="M14 18l3 3 5-6" />
    </>
  ),
};

/** Empat langkah kerja sama; titik berpindah dari satu langkah ke langkah berikutnya. */
export function PeragaAlur({ daftar, terima }: { daftar: Isi['alur']['daftar']; terima: string }) {
  return (
    <div data-lihat="" className="alur">
      <ol className="rounded bg-kabut">
        {daftar.map((l, i) => (
          <li key={l.judul} style={{ '--tunda': `${i * 2 - 8}s` } as CSSProperties}>
            <div className="langkah flex flex-col gap-2 rounded-[10px] border border-tepi bg-white">
              <svg
                aria-hidden="true"
                width="44"
                height="44"
                viewBox="0 0 36 36"
                fill="none"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="stroke-biru"
              >
                {IKON[l.ikon]}
              </svg>
              <h3 className="mt-1.5 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em]">{l.judul}</h3>
              <p className="text-abu">{l.isi}</p>
              <p className="mt-auto pt-3 text-[15px] leading-[1.4] text-tua">
                {terima}
                <br />
                <span className="font-semibold">{l.hasil}</span>
              </p>
            </div>
            {i < daftar.length - 1 && (
              <span aria-hidden="true" className="sambung">
                <span className="titik" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

const BarisKeahlian = ({ isi, balik = false }: { isi: string[]; balik?: boolean }) => (
  <div className={`baris ${balik ? 'balik' : ''}`}>
    {[0, 1].map((n) => (
      <div key={n} className={`flex whitespace-nowrap ${balik ? 'tulisan text-biru' : ''}`}>
        {isi.map((t) => (
          <span key={t} className="pr-[0.55em]">
            {t}
          </span>
        ))}
      </div>
    ))}
  </div>
);

/** Daftar keahlian berjalan tanpa putus. Daftar yang bisa dibaca pembaca layar ada di bawahnya. */
export function KeahlianBerjalan({ keahlian }: { keahlian: Isi['keahlian'] }) {
  const semua = keahlian.flatMap(([, isi]) => isi);
  const tengah = Math.ceil(semua.length / 2);
  return (
    <div
      data-lihat=""
      aria-hidden="true"
      className="berjalan flex flex-col gap-1 overflow-hidden py-[clamp(48px,6vw,88px)] text-[clamp(44px,7vw,108px)] leading-[1.18] tracking-[-0.05em]"
    >
      <BarisKeahlian isi={semua.slice(0, tengah)} />
      <BarisKeahlian isi={semua.slice(tengah)} balik />
    </div>
  );
}
