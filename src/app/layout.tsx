import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Old_Standard_TT } from 'next/font/google';
import type { ReactNode } from 'react';
import { Gerak } from '@/components/gerak';
import { situs } from '@/content/id';
import './globals.css';

const utama = Inter_Tight({ subsets: ['latin'], variable: '--font-utama' });
const tulis = Old_Standard_TT({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-tulis' });

// Alamat situs diisi saat tayang. Tanpa alamat, mesin pencari diminta tidak mengindeks.
const alamat = process.env.NEXT_PUBLIC_ALAMAT;

export const metadata: Metadata = {
  metadataBase: new URL(alamat ?? 'http://localhost:3040'),
  title: { default: situs.judul, template: `%s | ${situs.nama}` },
  description: situs.deskripsi,
  robots: alamat ? undefined : { index: false, follow: false },
  openGraph: { type: 'website', locale: 'id_ID', siteName: situs.nama, images: [{ url: '/og.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

const awal = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('gerak')==='henti')d.dataset.gerak='henti'}catch(e){}})()`;

export default function Tata({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${utama.variable} ${tulis.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: awal }} />
      </head>
      <body>
        <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 focus:bg-white focus:p-3">
          Langsung ke isi
        </a>
        <Gerak>{children}</Gerak>
      </body>
    </html>
  );
}
