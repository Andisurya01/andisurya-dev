// Alamat situs. Di Vercel terisi sendiri dari domain produksi proyek;
// NEXT_PUBLIC_ALAMAT hanya perlu diisi kalau ingin memakai alamat lain.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const isi = process.env.NEXT_PUBLIC_ALAMAT || (vercel && `https://${vercel}`);

export const alamatSitus = (isi || 'http://localhost:3040').replace(/\/$/, '');

// Hanya situs produksi yang boleh diindeks mesin pencari, bukan pratinjau Vercel atau build lokal.
export const tayang = Boolean(isi) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
