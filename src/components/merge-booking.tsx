'use client';

import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, useInView } from 'motion/react';
import * as m from 'motion/react-m';
import { useGerak } from './gerak';
import { Judul, Teks } from './ui';

const PERJALANAN = [
  { nama: 'Perjalanan A', isi: '08.00, 2 orang' },
  { nama: 'Perjalanan B', isi: '08.15, 1 orang' },
  { nama: 'Perjalanan C', isi: '08.30, 3 orang' },
];
const gerak = { type: 'spring', stiffness: 170, damping: 24 } as const;

/** Simulasi merge booking. Berputar sendiri sampai pengunjung menekan tombolnya. */
export function MergeBooking() {
  const [gabung, setGabung] = useState(false);
  const [disentuh, setDisentuh] = useState(false);
  const kotak = useRef<HTMLDivElement>(null);
  const terlihat = useInView(kotak, { amount: 0.4 });
  const { aktif } = useGerak();

  useEffect(() => {
    if (!aktif || !terlihat || disentuh) return;
    const id = setInterval(() => setGabung((g) => !g), 3200);
    return () => clearInterval(id);
  }, [aktif, terlihat, disentuh]);

  const mobil = PERJALANAN.map((p, n) => ({
    nama: `Mobil ${n + 1}`,
    isi: gabung ? (n === 0 ? PERJALANAN : []) : [p],
    status: gabung ? (n === 0 ? '6 dari 7 kursi terisi' : 'Tersedia') : 'Dipakai',
  }));

  return (
    <div ref={kotak} className="flex flex-wrap items-center gap-x-[clamp(32px,5vw,72px)] gap-y-8 rounded bg-kabut p-[clamp(22px,3.6vw,48px)]">
      <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px]">
        <Judul tingkat={3} teks="Coba *merge booking*" />
        <Teks>Tiga perjalanan ke tujuan yang sama. Gabungkan, lalu lihat berapa kendaraan yang bisa dipakai tim lain.</Teks>
        <div className="flex flex-wrap items-center gap-x-[18px] gap-y-3">
          <button
            type="button"
            onClick={() => {
              setDisentuh(true);
              setGabung(!gabung);
            }}
            className="min-h-11 min-w-[196px] cursor-pointer rounded-[10px] bg-biru px-5 text-base font-medium text-white transition-colors hover:bg-tua"
          >
            {gabung ? 'Pisahkan lagi' : 'Gabungkan perjalanan'}
          </button>
          <span aria-live={disentuh ? 'polite' : 'off'} className="font-semibold">
            {gabung ? 1 : 3} kendaraan dipakai
          </span>
        </div>
        <p className="text-[15px] text-abu">Simulasi dengan data contoh</p>
      </div>
      {/* tinggi tetap di layar sempit supaya isi di bawahnya tidak naik turun */}
      <div className="@container min-w-0 flex-[1.6_1_420px] max-sm:basis-full">
        <div className="flex min-h-[440px] flex-col gap-2.5 @min-[540px]:min-h-0">
          <LayoutGroup>
            {mobil.map((k) => (
              <m.div
                key={k.nama}
                layout
                transition={gerak}
                style={{ borderRadius: 12 }}
                className={`flex min-h-20 flex-wrap items-center gap-x-5 gap-y-2.5 px-4 py-3 transition-colors duration-500 ${k.isi.length ? 'bg-terang' : 'bg-white'}`}
              >
                <m.div layout="position" transition={gerak} className="flex-[1_1_110px]">
                  <div className="font-semibold">{k.nama}</div>
                  <div className="text-[15px]">{k.status}</div>
                </m.div>
                {(k.isi.length > 0 || null) && (
                  <div className="flex min-w-0 flex-[3_1_372px] flex-wrap gap-2 max-sm:basis-full">
                    {k.isi.map((p) => (
                      <m.div
                        key={p.nama}
                        layoutId={p.nama}
                        transition={gerak}
                        style={{ borderRadius: 8 }}
                        className="relative z-10 bg-white px-[11px] py-[7px] text-[15px] leading-[1.35]"
                      >
                        <strong className="font-semibold">{p.nama}</strong>
                        <br />
                        {p.isi}
                      </m.div>
                    ))}
                  </div>
                )}
              </m.div>
            ))}
          </LayoutGroup>
        </div>
      </div>
    </div>
  );
}
