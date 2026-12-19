import type { ReactNode } from 'react';

/** Mengubah kata di antara *bintang* menjadi aksen script. */
export function Aksen({ teks }: { teks: string }) {
  return teks.split('*').map((b, i) =>
    i % 2 ? (
      <span key={i} className="tulisan tulis">
        {b}
      </span>
    ) : (
      b
    ),
  );
}

export function Judul({ teks, tingkat = 2, className }: { teks: string; tingkat?: 1 | 2 | 3; className?: string }) {
  const Tag = `h${tingkat}` as 'h1' | 'h2' | 'h3';
  const ukuran = { 1: 'judul-1', 2: 'judul-2', 3: 'judul-3' }[tingkat];
  return (
    <Tag data-muncul="" className={className ?? ukuran}>
      <Aksen teks={teks} />
    </Tag>
  );
}

export function Kepala({ judul, isi }: { judul: string; isi: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3.5">
      <div className="max-w-[980px] min-w-0 flex-[1_1_560px] max-sm:basis-full">
        <Judul teks={judul} />
      </div>
      <p className="tebal min-w-0 flex-[0_1_400px]">{isi}</p>
    </div>
  );
}

export function Bagian({ id, label, className = '', children }: { id: string; label: string; className?: string; children: ReactNode }) {
  return (
    <section aria-label={label} className="wadah jarak">
      <div id={id} className={className}>
        {children}
      </div>
    </section>
  );
}

export const Teks = ({ children }: { children: ReactNode }) => <p className="max-w-[58ch] text-abu">{children}</p>;

export function Tautan({ href, children, terang = false }: { href: string; children: ReactNode; terang?: boolean }) {
  const luar = href.startsWith('https');
  return (
    <a
      href={href}
      {...(luar ? { target: '_blank', rel: 'noopener' } : {})}
      className={`inline-flex min-h-11 items-center gap-3.5 ${terang ? 'text-white hover:text-terang focus-visible:outline-white' : ''}`}
    >
      <svg className="ikon-plus flex-none" aria-hidden="true" width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="15" cy="15" r="14" />
        <path d="M15 9v12M9 15h12" />
      </svg>
      <span className="tulisan text-[25px] leading-[1.2]" style={{ letterSpacing: 'normal' }}>
        {children}
      </span>
    </a>
  );
}

export const Daftar = ({ isi }: { isi: readonly string[] }) => (
  <ul>
    {isi.map((t) => (
      <li key={t} className="border-t border-garis py-[11px]">
        {t}
      </li>
    ))}
  </ul>
);

export const Label = ({ isi, putih = false }: { isi: readonly string[]; putih?: boolean }) => (
  <ul className="flex flex-wrap gap-2">
    {isi.map((t) => (
      <li key={t} className={`rounded-md px-2.5 py-[5px] text-[15px] leading-[1.35] text-tua ${putih ? 'bg-white' : 'bg-muda'}`}>
        {t}
      </li>
    ))}
  </ul>
);

/** Gambar, atau tempat kosong berlabel bila gambarnya belum tersedia. */
export function Gambar({ src, alt, kosong, className }: { src: string | null; alt: string; kosong: string; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt={alt} loading="lazy" decoding="async" className={`block w-full object-cover ${className}`} />;
  return <div className={`flex w-full items-center justify-center bg-kabut text-base text-abu ${className}`}>{kosong}</div>;
}
