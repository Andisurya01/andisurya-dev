import type { ReactNode } from 'react';
import { isi, type Isi } from '@/content';
import { Penanda } from './penanda';
import { TombolTema } from './tombol-tema';
import { Judul, Tautan } from './ui';

/** Pembungkus tiap halaman: bahasa, tautan lompat, menu, dan kontak. */
export function Kerangka({ t, pasangan, dasar = '', children }: { t: Isi; pasangan: string; dasar?: string; children: ReactNode }) {
  return (
    <div id="atas" data-bagian={t.label.penanda.awal} lang={t.kode}>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-dasar focus:p-3">
        {t.label.langsung}
      </a>
      <Kepalaan t={t} pasangan={pasangan} dasar={dasar} />
      <main id="isi">{children}</main>
      <Kontak t={t} />
      <Penanda label={t.label.penanda.judul} />
    </div>
  );
}

export function Kepalaan({ t, pasangan, dasar = '' }: { t: Isi; pasangan: string; dasar?: string }) {
  const lain = t.kode === 'id' ? isi.en : isi.id;
  return (
    <header className="wadah flex flex-wrap items-center justify-between gap-x-7 pt-[18px] pb-2.5 text-[clamp(15px,1.25vw,18px)] font-semibold tracking-[-0.02em]">
      <a href={dasar || '#atas'} className="inline-flex min-h-11 flex-auto items-center text-[27px] font-normal tracking-[-0.05em] lg:min-w-[29%]">
        <span>
          Andi <span className="tulisan">Surya</span>
        </span>
      </a>
      <nav aria-label={t.label.menu} className="order-3 flex basis-full flex-wrap gap-x-[clamp(14px,2.6vw,40px)] lg:order-none lg:flex-[2.6_1_320px]">
        {t.menu.map((m) => (
          <a key={m.tujuan} href={dasar + m.tujuan} className="inline-flex min-h-11 items-center">
            {m.teks}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-1">
        <a href="#kontak" className="mr-3 inline-flex min-h-11 items-center max-lg:hidden">
          {t.label.terbuka}
        </a>
        <a href={pasangan} lang={lain.kode} hrefLang={lain.kode} aria-label={lain.label.namaBahasa} title={lain.label.namaBahasa} className="grid size-11 place-items-center rounded-full">
          {lain.kode.toUpperCase()}
        </a>
        <TombolTema teks={t.label.tema} />
      </div>
    </header>
  );
}

function Kontak({ t }: { t: Isi }) {
  const { kontak, situs, label } = t;
  return (
    <section aria-label={label.bagian.kontak} id="kontak" data-bagian={label.penanda.kontak} className="mt-[clamp(104px,13vw,208px)] bg-biru text-white">
      <div className="wadah flex flex-col gap-8 pt-[clamp(64px,8vw,112px)] pb-10">
        <Judul teks={kontak.judul} className="max-w-[26ch] text-[clamp(46px,8.6vw,132px)] leading-[0.95] tracking-[-0.06em]" />
        <p className="max-w-[44ch] text-xl leading-[1.4] font-semibold tracking-[-0.015em]">{kontak.isi}</p>
        <div className="flex flex-wrap gap-x-10 gap-y-1.5">
          <Tautan href={situs.wa} terang>
            {label.chat}
          </Tautan>
          <Tautan href={`mailto:${situs.email}`} terang>
            {label.kirimEmail}
          </Tautan>
        </div>
        <footer className="mt-[clamp(32px,5vw,72px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pr-12 text-base">
          <span>
            {situs.nama}, {situs.lokasi}
          </span>
          <a
            href={situs.linkedin}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white/75 focus-visible:outline-white"
          >
            LinkedIn
          </a>
        </footer>
      </div>
    </section>
  );
}
