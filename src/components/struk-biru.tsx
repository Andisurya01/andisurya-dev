'use client';

import { useEffect, useRef } from 'react';
import { useGerak } from './gerak';

/*
 * Lembar struk biru yang bergelombang pelan.
 * Gambar diam (struk-biru.webp) tampil lebih dulu. Setelah WebGL siap, lembar yang sama
 * digambar langsung di browser, jadi tidak ada video yang perlu diunduh.
 */

const TW = 112;
const TH = 88;
const A = 1.27; // lebar lembar dibanding tingginya
const SK = 12; // piksel tekstur per satuan cetakan, supaya huruf dan garisnya halus di lipatan
const NX = 420;
const NY = 300;
// kanvas sedikit lebih besar dari gambar supaya gelombang tidak terpotong
const LUAS = 1.12;

const halus = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const acak = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const kabut = (x: number, y: number) => {
  const i = Math.floor(x), j = Math.floor(y), a = halus(x - i), b = halus(y - j);
  return (acak(i, j) * (1 - a) + acak(i + 1, j) * a) * (1 - b) + (acak(i, j + 1) * (1 - a) + acak(i + 1, j + 1) * a) * b;
};
const kusut = (u: number, v: number) => kabut(u * 4 + 3, v * 4 + 7) * 0.03 + kabut(u * 9 + 1, v * 8 + 9) * 0.006;

/**
 * Posisi kolom kisi: sejajar dengan dua lipatan utama dan lebih rapat di sana,
 * supaya tepi lipatannya halus tanpa menambah jumlah titik di bagian yang rata.
 */
const kolom = (s: number, v: number) => {
  const kiri = 0.47 + 0.287 * (v - 0.5), kanan = Math.min(1.2, 1.06 - 0.445 * (v - 0.5)), r = 0.065;
  const titik = [[0, 0], [0.12, kiri - r], [0.46, kiri + r], [0.58, kanan - r], [0.92, kanan + r], [1, A]];
  const n = titik.findIndex(([a]) => s <= a) || 1, [a0, x0] = titik[n - 1], [a1, x1] = titik[n];
  return x0 + ((s - a0) / (a1 - a0)) * (x1 - x0);
};

function cetakan(font: string) {
  const t = document.createElement('canvas');
  t.width = TW * SK;
  t.height = TH * SK;
  const c = t.getContext('2d')!;
  c.scale(SK, SK);
  c.fillStyle = '#000';
  c.fillRect(0, 0, TW, TH);
  c.fillStyle = c.strokeStyle = '#fff';
  c.save();
  c.translate(6, 62);
  c.rotate(-0.16);
  c.font = `italic 50px ${font}`;
  c.lineWidth = 1.1;
  c.fillText('Andi', 0, 0);
  c.strokeText('Andi', 0, 0);
  c.restore();
  [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 1, 1, 2].reduce((x, w, i) => {
    if (i % 2 === 0) c.fillRect(x, 70, w, 11);
    return x + w;
  }, 62);
  for (let x = 8; x < 54; x += 4) c.fillRect(x, 70, 2, 1);
  c.fillRect(8, 74, 30, 1);
  c.fillRect(8, 77, 22, 1);
  c.fillRect(8, 80, 34, 1);
  return t;
}

const V_LEMBAR = `#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
layout(location=1) in vec3 kusut;
uniform float t, kuat;
uniform vec2 arah;
out vec2 vUv; out vec3 vN; out float vZ;
const float R=3.14159265/180.;
const float F[40]=float[40](.30,.5,96.,60.,.035, .40,.5,84.,-100.,.03, .47,.5,74.,54.,.05, 1.06,.4,114.,-44.,.05, 1.18,.4,106.,34.,.04, .5,.86,172.,-26.,.05, .12,.2,-38.,30.,.06, .7,.62,62.,14.,.06);
vec3 lipat(vec2 p,float w0){
  float x=p.x,y=p.y,z=0.;
  for(int i=0;i<8;i++){
    int k=i*5; float w=F[k+4],ca=cos(F[k+2]*R),sa=sin(F[k+2]*R),dx=x-F[k],dy=y-F[k+1],d=dx*sa-dy*ca;
    if(d<=-w)continue;
    float al=dx*ca+dy*sa;
    float th=F[k+3]*R*(1.+kuat*.05*sin(t*.55+float(i)*1.7))*smoothstep(0.,1.,(d+w)/(2.*w));
    float co=cos(th),si=sin(th),d2=d*co-z*si,z2=d*si+z*co;
    x=F[k]+al*ca+d2*sa; y=F[k+1]+al*sa-d2*ca; z=z2;
  }
  z+=w0+.05*sin(p.x*3.2+p.y*2.1);
  z+=kuat*(.030*sin(p.x*4.4+p.y*1.8-t*1.05)+.014*sin(p.y*6.+t*.8-p.x*2.2));
  return vec3(x,y,z);
}
void main(){
  vec2 p=vec2(uv.x*${A},uv.y);
  float e=.002;
  vec3 a=lipat(p,kusut.x),b=lipat(p+vec2(e,0.),kusut.y),c=lipat(p+vec2(0.,e),kusut.z);
  vN=cross(b-a,c-a); vUv=uv; vZ=a.z;
  float s=-7.*R; vec2 q=a.xy-vec2(.6,.5);
  q=vec2(q.x*cos(s)-q.y*sin(s),q.x*sin(s)+q.y*cos(s));
  q+=a.z*(vec2(.16,-.22)+arah*.07);
  vec2 px=(q-vec2(-.6138,-.74066))*1841.22+vec2(131.21,30.);
  vec2 n=(px/vec2(3000.,2480.)*2.-1.)/${LUAS};
  gl_Position=vec4(n.x,-n.y,-a.z,1.);
}`;

const F_LEMBAR = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vN; in float vZ;
uniform sampler2D cetak;
layout(location=0) out vec4 warna; layout(location=1) out vec4 dalam;
void main(){
  // tepi bawah bergerigi seperti sobekan struk
  if(vUv.y>1.-.022*abs(fract(vUv.x*34.)-.5)*2.)discard;
  vec3 n=normalize(vN); bool balik=n.z<0.; if(balik)n=-n;
  vec3 L=vec3(-.52,-.50,.69);
  float df=max(0.,dot(n,L)), s=.10+1.22*pow(df,1.12), sp=pow(max(0.,2.*df*n.z-L.z),14.)*.10, s1=min(1.12,s);
  float putih=balik?0.:smoothstep(.25,.75,texture(cetak,vUv).r);
  vec3 w=mix(vec3(6.+46.*s1,24.+66.*s1,112.+100.*s1),vec3(250.,250.,252.)*(.60+.42*min(1.,s1)),putih);
  w+=sp*vec3(200.,210.,200.);
  warna=vec4(clamp(w/255.,0.,1.),1.);
  float z=clamp((vZ+.4)/1.2,0.,1.)*255.;
  dalam=vec4(floor(z)/255.,fract(z),0.,1.);
}`;

const V_LAYAR = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

const F_LAYAR = `#version 300 es
precision highp float;
uniform sampler2D gambar,dalam; uniform vec2 ukuran,asal;
out vec4 hasil;
float z(vec2 p){vec4 d=texture(dalam,p);return d.a<.5?-1e3:(d.r*255.+d.g)/255.*1.2;}
void main(){
  vec2 px=1./ukuran, p=gl_FragCoord.xy*px;
  vec4 c=.25*(texture(gambar,p+px*vec2(.25,.25))+texture(gambar,p+px*vec2(-.25,.25))+texture(gambar,p+px*vec2(.25,-.25))+texture(gambar,p+px*vec2(-.25,-.25)));
  float z0=z(p),o=0.;
  if(z0>-1.)for(int n=1;n<=14;n++){
    vec2 q=p+vec2(-1.,1.)*float(n)*7./(vec2(3000.,2480.)*${LUAS});
    if(q.x<0.||q.y>1.)break;
    float d=z(q)-z0; if(d<5.&&d>float(n)*7./1841.22*.95+.012)o+=1./14.;
  }
  float f=1.-.5*min(1.,o*1.6);
  c.rgb*=vec3(f,f,.35+.65*f);
  hasil=c;
}`;

function siapkan(kanvas: HTMLCanvasElement, font: string) {
  const g = kanvas.getContext('webgl2', { antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!g) return null;

  const program = (v: string, f: string) => {
    const p = g.createProgram()!;
    for (const [jenis, kode] of [[g.VERTEX_SHADER, v], [g.FRAGMENT_SHADER, f]] as const) {
      const s = g.createShader(jenis)!;
      g.shaderSource(s, kode);
      g.compileShader(s);
      g.attachShader(p, s);
      g.deleteShader(s);
    }
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p) ?? 'shader gagal');
    return p;
  };

  const lembar = program(V_LEMBAR, F_LEMBAR);
  const layar = program(V_LAYAR, F_LAYAR);
  const uL = (n: string) => g.getUniformLocation(lembar, n);
  const uS = (n: string) => g.getUniformLocation(layar, n);

  const titik = new Float32Array((NX + 1) * (NY + 1) * 5);
  let k = 0;
  for (let j = 0; j <= NY; j++)
    for (let i = 0; i <= NX; i++) {
      const v = j / NY, x = kolom(i / NX, v), u = x / A;
      titik.set([u, v, kusut(x, v), kusut(x + 0.002, v), kusut(x, v + 0.002)], k);
      k += 5;
    }
  const urut = new Uint32Array(NX * NY * 6);
  k = 0;
  for (let j = 0; j < NY; j++)
    for (let i = 0; i < NX; i++) {
      const a = j * (NX + 1) + i, c = a + NX + 1;
      urut.set([a, a + 1, c, a + 1, c + 1, c], k);
      k += 6;
    }

  const vao = g.createVertexArray();
  g.bindVertexArray(vao);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, titik, g.STATIC_DRAW);
  g.enableVertexAttribArray(0);
  g.vertexAttribPointer(0, 2, g.FLOAT, false, 20, 0);
  g.enableVertexAttribArray(1);
  g.vertexAttribPointer(1, 3, g.FLOAT, false, 20, 8);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ELEMENT_ARRAY_BUFFER, urut, g.STATIC_DRAW);
  const kosong = g.createVertexArray();

  const tekstur = (saring: number) => {
    const t = g.createTexture();
    g.bindTexture(g.TEXTURE_2D, t);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, saring);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, saring);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    return t;
  };
  const cetak = tekstur(g.LINEAR);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, cetakan(font));
  g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
  const aniso = g.getExtension('EXT_texture_filter_anisotropic');
  if (aniso) g.texParameterf(g.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, g.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  const gambar = tekstur(g.LINEAR);
  const dalam = tekstur(g.NEAREST);
  const kedalaman = g.createRenderbuffer();
  const bingkai = g.createFramebuffer();
  let w = 0, h = 0;

  const ukur = () => {
    const lebar = Math.min(1500, Math.round(kanvas.clientWidth * Math.min(2, devicePixelRatio)));
    const tinggi = Math.round((lebar * 1240) / 1500);
    if (!lebar || (kanvas.width === lebar && kanvas.height === tinggi)) return;
    kanvas.width = lebar;
    kanvas.height = tinggi;
    w = Math.min(2200, lebar * 2);
    h = Math.round((w * 1240) / 1500);
    for (const t of [gambar, dalam]) {
      g.bindTexture(g.TEXTURE_2D, t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    }
    g.bindRenderbuffer(g.RENDERBUFFER, kedalaman);
    g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, w, h);
    g.bindFramebuffer(g.FRAMEBUFFER, bingkai);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, gambar, 0);
    g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT1, g.TEXTURE_2D, dalam, 0);
    g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, kedalaman);
    g.drawBuffers([g.COLOR_ATTACHMENT0, g.COLOR_ATTACHMENT1]);
  };

  const u = { t: uL('t'), kuat: uL('kuat'), arah: uL('arah'), cetak: uL('cetak'), gambar: uS('gambar'), dalam: uS('dalam'), ukuran: uS('ukuran') };
  const pasang = (n: number, t: WebGLTexture | null) => {
    g.activeTexture(g.TEXTURE0 + n);
    g.bindTexture(g.TEXTURE_2D, t);
  };

  return {
    gambar(t: number, kuat: number, x: number, y: number) {
      ukur();
      if (!w) return false;
      g.bindFramebuffer(g.FRAMEBUFFER, bingkai);
      g.viewport(0, 0, w, h);
      g.enable(g.DEPTH_TEST);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.useProgram(lembar);
      pasang(0, cetak);
      g.uniform1i(u.cetak, 0);
      g.uniform1f(u.t, t);
      g.uniform1f(u.kuat, kuat);
      g.uniform2f(u.arah, x, y);
      g.bindVertexArray(vao);
      g.drawElements(g.TRIANGLES, urut.length, g.UNSIGNED_INT, 0);

      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, kanvas.width, kanvas.height);
      g.disable(g.DEPTH_TEST);
      g.clear(g.COLOR_BUFFER_BIT);
      g.useProgram(layar);
      pasang(0, gambar);
      pasang(1, dalam);
      g.uniform1i(u.gambar, 0);
      g.uniform1i(u.dalam, 1);
      g.uniform2f(u.ukuran, kanvas.width, kanvas.height);
      g.bindVertexArray(kosong);
      g.drawArrays(g.TRIANGLES, 0, 3);
      return true;
    },
  };
}

export function StrukBiru({ alt }: { alt: string }) {
  const kotak = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const { aktif } = useGerak();
  const jalan = useRef(aktif);
  const mulai = useRef<() => void>(() => {});

  useEffect(() => {
    jalan.current = aktif;
    if (aktif) mulai.current();
  }, [aktif]);

  useEffect(() => {
    const el = kanvas.current!, wadah = kotak.current!;
    let mesin: ReturnType<typeof siapkan> = null;
    let batal = false, memuat = false, terlihat = false, id = 0, lalu = 0, t = 0, kuat = 0;
    let x = 0, y = 0, tx = 0, ty = 0;

    const putar = (kini: number) => {
      id = 0;
      if (batal || !terlihat || !jalan.current || !mesin) return;
      const dt = Math.min(0.05, (kini - (lalu || kini)) / 1000);
      lalu = kini;
      t += dt;
      kuat = Math.min(1, kuat + dt / 2);
      x += (tx - x) * Math.min(1, dt * 3);
      y += (ty - y) * Math.min(1, dt * 3);
      if (mesin.gambar(t, kuat, x, y)) wadah.dataset.siap = '1';
      id = requestAnimationFrame(putar);
    };
    const lanjut = async () => {
      if (batal || !terlihat || !jalan.current) return;
      if (!mesin) {
        if (memuat) return;
        memuat = true;
        const font = getComputedStyle(document.documentElement).getPropertyValue('--font-tulis') || 'serif';
        try {
          await document.fonts.load(`italic 50px ${font}`, 'Andi');
          if (batal) return;
          mesin = siapkan(el, font);
        } catch (e) {
          // tanpa WebGL, gambar diam tetap tampil
          console.warn('Struk bergerak tidak tersedia:', e);
        }
        if (!mesin) return;
      }
      lalu = 0;
      if (!id) id = requestAnimationFrame(putar);
    };
    mulai.current = lanjut;

    const pantau = new IntersectionObserver(([e]) => {
      terlihat = e.isIntersecting;
      if (terlihat) lanjut();
    });
    pantau.observe(wadah);
    const geser = (e: PointerEvent) => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };
    const hilang = (e: Event) => {
      e.preventDefault();
      mesin = null;
      delete wadah.dataset.siap;
    };
    addEventListener('pointermove', geser, { passive: true });
    el.addEventListener('webglcontextlost', hilang);
    return () => {
      batal = true;
      cancelAnimationFrame(id);
      pantau.disconnect();
      removeEventListener('pointermove', geser);
      el.removeEventListener('webglcontextlost', hilang);
      mulai.current = () => {};
    };
  }, []);

  return (
    <div ref={kotak} className="struk relative aspect-[1500/1240] w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/struk-biru.webp" alt={alt} width={1500} height={1240} fetchPriority="high" className="block h-full w-full" />
      <canvas ref={kanvas} aria-hidden="true" className="pointer-events-none absolute left-[-6%] top-[-6%] h-[112%] w-[112%]" />
    </div>
  );
}
