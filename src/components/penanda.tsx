'use client';

import { useEffect, useState } from 'react';

type Bagian = { id: string; nama: string };

/**
 * Penanda posisi di tepi kanan layar. Isinya dibaca dari elemen yang memakai
 * atribut `data-bagian`; bagian yang sedang dibaca tampil dengan namanya.
 */
export function Penanda({ label }: { label: string }) {
  const [daftar, setDaftar] = useState<Bagian[]>([]);
  const [kini, setKini] = useState('');

  useEffect(() => {
    const el = [...document.querySelectorAll<HTMLElement>('[data-bagian]')];
    setDaftar(el.map((e) => ({ id: e.id, nama: e.dataset.bagian! })));
    let id = 0;
    const baca = () => {
      id = 0;
      const tengah = innerHeight / 2;
      let pilih = el[0];
      for (const e of el) if (e.getBoundingClientRect().top <= tengah) pilih = e;
      if (pilih) setKini(pilih.id);
    };
    const jadwalkan = () => {
      id ||= requestAnimationFrame(baca);
    };
    baca();
    addEventListener('scroll', jadwalkan, { passive: true });
    addEventListener('resize', jadwalkan);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener('scroll', jadwalkan);
      removeEventListener('resize', jadwalkan);
    };
  }, []);

  if (!daftar.length) return null;
  return (
    <nav aria-label={label} className={`penanda group ${kini === 'kontak' ? 'text-white' : 'text-nada'}`}>
      <ul>
        {daftar.map((b) => (
          <li key={b.id}>
            <a href={`#${b.id}`} aria-current={b.id === kini ? 'true' : undefined}>
              <span className="nama">{b.nama}</span>
              <span className="garis" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
