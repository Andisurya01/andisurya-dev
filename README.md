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
- Halaman produk (POS Retail, content planner): bagian `produk` di kedua berkas teks itu.
- Gambar: simpan di `public/img`, lalu isi alamatnya di `gambar` pada `src/content/index.ts`. Selama kosong, tempatnya tidak ditampilkan.

## Tayang di Vercel

1. Unggah repo ini ke GitHub.
2. Di vercel.com pilih **Add New > Project**, lalu impor reponya. Next.js terdeteksi sendiri, tidak ada pengaturan yang perlu diubah.
3. Klik **Deploy**. Setelah itu, setiap push ke `main` tayang otomatis.

Domain sendiri ditambahkan di **Settings > Domains**, lalu jalankan **Redeploy** supaya alamat di situs ikut berubah.
Alamat situs terbaca dari Vercel (`VERCEL_PROJECT_PRODUCTION_URL`). Isi `NEXT_PUBLIC_ALAMAT` hanya kalau ingin alamat lain.
Build lokal dan pratinjau Vercel meminta mesin pencari tidak mengindeksnya.

## Tema

Awalnya terang. Pengunjung mengganti tema lewat tombol di kanan atas, dan pilihannya tersimpan di perangkatnya. Warna kedua tema ada di awal `src/app/globals.css`.

## Animasi

Animasi hanya berjalan saat terlihat. Pengunjung bisa menghentikannya lewat tombol di kanan bawah, dan situs mengikuti pengaturan "kurangi gerakan" di perangkat.
