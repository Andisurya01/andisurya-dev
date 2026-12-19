'use client';

import { useRef } from 'react';
import { useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useGerak } from './gerak';

/** Layar ponsel. Dengan `gulir`, isinya ikut bergulir saat halaman di-scroll. */
export function Ponsel({ alt, gulir = false, className = '' }: { alt: string; gulir?: boolean; className?: string }) {
  const kotak = useRef<HTMLDivElement>(null);
  const { aktif } = useGerak();
  const { scrollYProgress } = useScroll({ target: kotak, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0.3, 0.72], ['0%', '-17.6%']);
  return (
    <div ref={kotak} className={`relative overflow-hidden rounded-[30px] bg-black p-[7px] shadow-[0_18px_44px_rgba(14,34,110,0.24)] ${className}`}>
      <div className={`overflow-hidden rounded-[24px] bg-white ${gulir ? 'aspect-[838/1170]' : 'aspect-[838/1420]'}`}>
        <m.img
          src="/img/detail-booking.webp"
          alt={alt}
          width={838}
          height={1420}
          loading="lazy"
          style={{ y: gulir && aktif ? y : 0 }}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
}
