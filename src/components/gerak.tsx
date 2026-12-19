'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { LazyMotion, MotionConfig } from 'motion/react';

/*
 * Pengatur gerak untuk seluruh situs:
 * - smooth scrolling (Lenis)
 * - animasi infinite hanya berjalan saat bagiannya terlihat: pasang atribut data-lihat
 * - animasi sekali jalan saat muncul di layar: pasang atribut data-muncul
 * - tombol henti, dan mengikuti pengaturan "kurangi gerakan" di perangkat
 */

const Konteks = createContext({ aktif: false });
export const useGerak = () => useContext(Konteks);

const muatFitur = () => import('./fitur-motion').then((m) => m.default);

export function Gerak({ children }: { children: ReactNode }) {
  const jalur = usePathname();
  const inggris = /^\/en(\/|$)/.test(jalur);
  const [siap, setSiap] = useState(false);
  const [henti, setHenti] = useState(false);
  const [kurangi, setKurangi] = useState(false);
  const aktif = siap && !henti && !kurangi;

  useEffect(() => {
    const q = matchMedia('(prefers-reduced-motion: reduce)');
    const baca = () => setKurangi(q.matches);
    baca();
    setHenti(document.documentElement.dataset.gerak === 'henti');
    setSiap(true);
    q.addEventListener('change', baca);
    return () => q.removeEventListener('change', baca);
  }, []);

  useEffect(() => {
    if (!aktif) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.22, wheelMultiplier: 1.15, anchors: { lerp: 0.14 } });
    return () => lenis.destroy();
  }, [aktif]);

  useEffect(() => {
    const pantau = new IntersectionObserver(
      (daftar) => {
        for (const e of daftar) {
          const el = e.target as HTMLElement;
          if (el.hasAttribute('data-lihat')) el.toggleAttribute('data-aktif', e.isIntersecting);
          else if (e.isIntersecting) {
            el.setAttribute('data-tampil', '');
            pantau.unobserve(el);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    // judul utama langsung ditulis saat halaman dibuka, di layar setinggi apa pun
    document.querySelectorAll('h1[data-muncul]').forEach((el) => el.setAttribute('data-tampil', ''));
    document.querySelectorAll('[data-lihat], [data-muncul]:not([data-tampil])').forEach((el) => pantau.observe(el));
    return () => pantau.disconnect();
  }, [jalur]);

  const nama = inggris ? (henti ? 'Play animations' : 'Pause animations') : henti ? 'Jalankan animasi' : 'Hentikan animasi';

  const ganti = () => {
    const baru = !henti;
    setHenti(baru);
    document.documentElement.dataset.gerak = baru ? 'henti' : '';
    try {
      localStorage.setItem('gerak', baru ? 'henti' : '');
    } catch {
      // penyimpanan diblokir: pilihan berlaku sampai halaman ditutup
    }
  };

  return (
    <Konteks.Provider value={{ aktif }}>
      <LazyMotion features={muatFitur} strict>
        <MotionConfig reducedMotion={henti ? 'always' : 'user'}>{children}</MotionConfig>
      </LazyMotion>
      {siap && !kurangi && (
        <button
          type="button"
          onClick={ganti}
          aria-label={nama}
          title={nama}
          className="fixed right-4 bottom-4 z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-garis bg-kartu text-tinta hover:text-nada"
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            {henti ? <path d="M4 2l10 6-10 6z" /> : <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />}
          </svg>
        </button>
      )}
    </Konteks.Provider>
  );
}
