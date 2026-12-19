# Portofolio Andi Surya Priyadi

Website portofolio. Next.js static export, TypeScript, Tailwind CSS, Motion, Lenis.

| Perintah | Guna |
|---|---|
| `npm install` | Memasang paket |
| `npm run dev` | Menjalankan di http://localhost:3040 |
| `npm run cek` | Memeriksa TypeScript |
| `npm run build` | Membuat situs jadi di folder `out` |
| `npm run lihat` | Membuka hasil build di http://localhost:3041 |

## Mengubah isi

- Teks dan harga Indonesia: `src/content/id.ts`. Versi Inggris: `src/content/en.ts`. Kata di antara `*bintang*` tampil dengan huruf miring.
- Kalau satu bahasa diubah, ubah juga pasangannya. Teks yang belum ada di versi Inggris ketahuan saat `npm run cek`.
- Gambar: simpan di `public/img`, lalu isi alamatnya di `gambar` pada `src/content/index.ts`. Selama kosong, tampil kotak berlabel.

## Tayang

Isi `NEXT_PUBLIC_ALAMAT` (contoh `https://domain.id`, tanpa garis miring di akhir) sebelum `npm run build`.
Tanpa alamat itu, situs meminta mesin pencari tidak mengindeksnya.

## Animasi

Animasi hanya berjalan saat terlihat. Pengunjung bisa menghentikannya lewat tombol di kanan bawah, dan situs mengikuti pengaturan "kurangi gerakan" di perangkat.
