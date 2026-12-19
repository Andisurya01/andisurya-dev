'use client';

import { useEffect, useState } from 'react';
import { useGerak } from './gerak';

/** Beralih antara tema terang dan gelap. Pilihan disimpan di perangkat pengunjung. */
export function TombolTema({ teks }: { teks: { gelap: string; terang: string } }) {
  const [gelap, setGelap] = useState(false);
  const { aktif } = useGerak();

  useEffect(() => setGelap(document.documentElement.dataset.tema === 'gelap'), []);

  const ganti = () => {
    const baru = !gelap;
    const pasang = () => {
      document.documentElement.dataset.tema = baru ? 'gelap' : 'terang';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', baru ? '#0b0d12' : '#ffffff');
    };
    setGelap(baru);
    if (aktif && document.startViewTransition) document.startViewTransition(pasang);
    else pasang();
    try {
      localStorage.setItem('tema', baru ? 'gelap' : 'terang');
    } catch {
      // penyimpanan diblokir: pilihan berlaku sampai halaman ditutup
    }
  };

  const nama = gelap ? teks.terang : teks.gelap;
  return (
    <button type="button" onClick={ganti} aria-label={nama} title={nama} className="grid size-11 cursor-pointer place-items-center rounded-full hover:text-nada">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {gelap ? (
          <>
            <circle cx="10" cy="10" r="3.6" />
            <path d="M10 1.8v1.8M10 16.4v1.8M1.8 10h1.8M16.4 10h1.8M4.2 4.2l1.3 1.3M14.5 14.5l1.3 1.3M4.2 15.8l1.3-1.3M14.5 5.5l1.3-1.3" />
          </>
        ) : (
          <path d="M17 11.6A7.3 7.3 0 0 1 8.4 3a7.3 7.3 0 1 0 8.6 8.6z" />
        )}
      </svg>
    </button>
  );
}
