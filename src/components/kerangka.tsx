import { kontak, menu, situs } from '@/content/id';
import { Judul, Tautan } from './ui';

export function Kepalaan({ dasar = '' }: { dasar?: string }) {
  return (
    <header className="wadah flex flex-wrap items-center justify-between gap-x-7 pt-[18px] pb-2.5 text-[clamp(15px,1.25vw,18px)] font-semibold tracking-[-0.02em]">
      <a href={dasar || '#atas'} className="inline-flex min-h-11 flex-auto items-center text-[27px] font-normal tracking-[-0.05em] lg:min-w-[29%]">
        <span>
          Andi <span className="tulisan">Surya</span>
        </span>
      </a>
      <nav aria-label="Utama" className="order-3 flex basis-full flex-wrap gap-x-[clamp(14px,2.6vw,40px)] lg:order-none lg:flex-[2.6_1_320px]">
        {menu.map((m) => (
          <a key={m.tujuan} href={dasar + m.tujuan} className="inline-flex min-h-11 items-center">
            {m.teks}
          </a>
        ))}
      </nav>
      <a href="#kontak" className="inline-flex min-h-11 items-center">
        Terbuka untuk proyek baru
      </a>
    </header>
  );
}

export function Kontak() {
  return (
    <section aria-label="Kontak" id="kontak" className="mt-[clamp(104px,13vw,208px)] bg-biru text-white">
      <div className="wadah flex flex-col gap-8 pt-[clamp(64px,8vw,112px)] pb-10">
        <Judul teks={kontak.judul} className="max-w-[26ch] text-[clamp(46px,8.6vw,132px)] leading-[0.95] tracking-[-0.06em]" />
        <p className="max-w-[44ch] text-xl leading-[1.4] font-semibold tracking-[-0.015em]">{kontak.isi}</p>
        <div className="flex flex-wrap gap-x-10 gap-y-1.5">
          <Tautan href={situs.wa} terang>
            Chat WhatsApp
          </Tautan>
          <Tautan href={`mailto:${situs.email}`} terang>
            Kirim email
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
            className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-terang focus-visible:outline-white"
          >
            LinkedIn
          </a>
        </footer>
      </div>
    </section>
  );
}
