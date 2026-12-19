import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Old_Standard_TT } from 'next/font/google';
import type { ReactNode } from 'react';
import { Gerak } from '@/components/gerak';
import { alamatSitus, tayang } from '@/content/alamat';
import './globals.css';

const utama = Inter_Tight({ subsets: ['latin'], variable: '--font-utama' });
const tulis = Old_Standard_TT({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-tulis' });

export const metadata: Metadata = {
  metadataBase: new URL(alamatSitus),
  title: 'Andi Surya Priyadi',
  robots: tayang ? undefined : { index: false, follow: false },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

const awal = `(function(){var d=document.documentElement;d.classList.add('js');if(/^\\/en(\\/|$)/.test(location.pathname))d.lang='en';try{if(localStorage.getItem('gerak')==='henti')d.dataset.gerak='henti';if(localStorage.getItem('tema')==='gelap')d.dataset.tema='gelap'}catch(e){}})()`;

export default function Tata({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${utama.variable} ${tulis.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: awal }} />
      </head>
      <body>
        <Gerak>{children}</Gerak>
      </body>
    </html>
  );
}
