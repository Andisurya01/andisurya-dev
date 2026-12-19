// Semua teks situs versi Indonesia. Kata di antara *bintang* tampil sebagai aksen script.

export const situs = {
  nama: 'Andi Surya Priyadi',
  judul: 'Andi Surya Priyadi, Full-Stack Developer',
  deskripsi: 'Aplikasi web, mobile, dan desktop yang merapikan operasional bisnis, dari rancangan sampai dipakai tim Anda.',
  wa: 'https://wa.me/6285693418860',
  email: 'andi.suryapriyadi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/andisurya1/',
  lokasi: 'Pandeglang, Banten',
};

export const kode: 'id' | 'en' = 'id';

export const alamat = { beranda: '/', studi: '/proyek/reservasi-kce/', pos: '/proyek/pos-retail/', planner: '/proyek/content-planner/' };

export const label = {
  langsung: 'Langsung ke isi',
  menu: 'Utama',
  terbuka: 'Terbuka untuk proyek baru',
  namaBahasa: 'Bahasa Indonesia',
  tema: { gelap: 'Pakai tema gelap', terang: 'Pakai tema terang' },
  penanda: {
    judul: 'Posisi di halaman',
    awal: 'Awal',
    proyek: 'Proyek',
    masalah: 'Masalah',
    layanan: 'Layanan',
    alur: 'Cara kerja',
    harga: 'Harga',
    pengalaman: 'Pengalaman',
    tentang: 'Tentang saya',
    kontak: 'Kontak',
    tampilan: 'Tampilan',
    fitur: 'Fitur',
  },
  lihatProyek: 'Lihat proyek pilihan',
  chat: 'Chat WhatsApp',
  kirimEmail: 'Kirim email',
  bacaStudi: 'Baca studi kasus',
  lihatProduk: 'Lihat produk',
  tanyaProduk: 'Tanya produk ini',
  mulaiDari: 'Mulai dari',
  sesuai: 'Sesuai kebutuhan',
  termasuk: 'Sudah termasuk',
  terpisah: 'Dihitung terpisah',
  penawaran: 'Minta penawaran',
  terima: 'Anda terima:',
  semuaProyek: 'Semua proyek',
  masalah: 'Masalah',
  solusi: 'Solusi',
  tantangan: 'Tantangan *teknis*',
  status: 'Status',
  foto: 'Foto Andi',
  bagian: {
    pembuka: 'Pembuka',
    ringkasan: 'Ringkasan',
    proyek: 'Proyek',
    masalah: 'Masalah yang diselesaikan',
    layanan: 'Layanan',
    alur: 'Alur kerja sama',
    harga: 'Harga',
    pengalaman: 'Pengalaman',
    keahlian: 'Keahlian',
    tentang: 'Tentang',
    kontak: 'Kontak',
  },
  alt: {
    struk: 'Lembar struk biru terlipat dengan cetakan nama Andi dan barcode',
    ponsel: 'Halaman detail booking dengan catatan persetujuan dan kalender ketersediaan, data contoh',
    pos: 'Layar kasir POS Retail dan struk hasil cetak, dengan data contoh',
    sipil: 'Halaman depan website Teknik Sipil Untirta',
    kce: 'Dashboard web platform reservasi, data contoh',
  },
};

export const menu = [
  { teks: 'Proyek', tujuan: '#proyek' },
  { teks: 'Layanan', tujuan: '#layanan' },
  { teks: 'Harga', tujuan: '#harga' },
  { teks: 'Pengalaman', tujuan: '#pengalaman' },
];

export const pembuka = {
  judul: 'Aplikasi yang merapikan *operasional* bisnis',
  isi: 'Saya Andi, Full-Stack Developer. Saya membangun aplikasi web, mobile, dan desktop, dari rancangan sampai dipakai tim Anda.',
};

export const angka = [
  ['200+', 'karyawan memakai platform reservasi'],
  ['3', 'platform: web, mobile, dan desktop'],
  ['±10', 'komputer memakai aplikasi cetak'],
  ['2 bulan', 'website program studi selesai'],
] as const;

export const proyek = {
  judul: 'Proyek *pilihan*',
  isi: 'Sistem yang dibangun untuk klien dan produk yang saya kembangkan sendiri.',
  kce: {
    judul: 'Platform *reservasi* kendaraan dan ruang rapat',
    isi: 'Krakatau Chandra Energi. Menggantikan pemesanan lewat WhatsApp dengan sistem web dan Android untuk 200+ karyawan.',
    daftar: [
      'Merge booking: beberapa perjalanan dalam satu kendaraan',
      'Persetujuan, penugasan pengemudi, dan kalender ketersediaan',
      'Voucher BBM, perawatan kendaraan, dan laporan Excel',
    ],
    alat: ['Next.js', 'Flutter', 'Go', 'PostgreSQL'],
  },
  pos: {
    judul: 'POS Retail dengan *akuntansi* terintegrasi',
    isi: 'Produk sendiri, dalam pengembangan. Setiap penjualan otomatis tercatat di stok dan pembukuan, jadi pemilik toko tidak mencatat dua kali.',
    daftar: ['Kasir, promo, dan tutup shift', 'Kartu stok dan pembelian', 'Laba rugi dan neraca'],
    alat: ['NestJS', 'Next.js', 'PostgreSQL'],
  },
  cetak: {
    judul: 'Pencetakan *terpusat* untuk rumah sakit',
    isi: 'Aplikasi desktop yang menghubungkan sistem rumah sakit dengan printer di tiap ruangan. Semua pengaturan dikelola dari satu panel.',
    daftar: ['Mencetak ke printer di komputer lain', 'Pembaruan aplikasi otomatis', 'Pemulihan printer dari jarak jauh'],
    alat: ['Electron', 'TypeScript', 'Socket.IO'],
  },
  galeri: { judul: 'Content planner', isi: 'Merencanakan, menjadwalkan, dan mengevaluasi konten TikTok dan Instagram dengan bantuan AI, lengkap dengan galeri karya. Produk sendiri.' },
  sipil: { judul: 'Website Teknik Sipil Untirta',
    sampul: 'Teknik Sipil Untirta', isi: 'Website resmi program studi dengan WordPress, selesai dalam dua bulan beserta optimasi SEO.' },
};

export const merge = {
  judul: 'Coba *merge booking*',
  isi: 'Tiga perjalanan ke tujuan yang sama. Gabungkan, lalu lihat berapa kendaraan yang bisa dipakai tim lain.',
  gabung: 'Gabungkan perjalanan',
  pisah: 'Pisahkan lagi',
  satu: '1 kendaraan dipakai',
  tiga: '3 kendaraan dipakai',
  catatan: 'Simulasi dengan data contoh',
  mobil: 'Mobil',
  terisi: '6 dari 7 kursi terisi',
  dipakai: 'Dipakai',
  tersedia: 'Tersedia',
  perjalanan: [
    { nama: 'Perjalanan A', isi: '08.00, 2 orang' },
    { nama: 'Perjalanan B', isi: '08.15, 1 orang' },
    { nama: 'Perjalanan C', isi: '08.30, 3 orang' },
  ],
};

export const diagram = {
  sistem: ['Sistem rumah sakit', 'Petugas menekan tombol cetak'],
  aplikasi: ['Aplikasi cetak di komputer', 'Memilih template dan printer yang tepat'],
  tujuan: [
    ['Struk', 'Kertas thermal'],
    ['Label', 'Obat dan pasien'],
    ['Invoice', 'Kertas A5'],
  ],
} as const;

export const masalah = {
  judul: 'Dari kerja manual ke *sistem*',
  isi: 'Beberapa kondisi yang sudah saya bantu selesaikan.',
  daftar: [
    ['Pemesanan lewat chat dan sulit dilacak', 'Satu alur pengajuan dengan status yang jelas'],
    ['Satu kendaraan untuk satu perjalanan', 'Perjalanan digabung ke kendaraan yang sama'],
    ['Pengaturan printer berbeda di tiap komputer', 'Template dan printer diatur dari satu panel'],
    ['Kuitansi harus dicetak dan diambil', 'Kuitansi elektronik lewat WhatsApp dan email'],
  ],
} as const;

export const layanan = {
  judul: 'Yang bisa saya *kerjakan*',
  daftar: [
    ['Aplikasi web bisnis', 'Sistem internal, alur persetujuan, dashboard, dan laporan.'],
    ['Aplikasi mobile', 'Aplikasi Android yang terhubung ke sistem web, lengkap dengan notifikasi.'],
    ['Aplikasi desktop dan cetak', 'Struk thermal, label, barcode, dan invoice.'],
    ['Website dan integrasi', 'Website profil dengan WordPress, REST API, dan notifikasi email.'],
  ],
} as const;

export const alur = {
  judul: 'Alur *kerja sama*',
  isi: 'Empat langkah, dari obrolan pertama sampai aplikasi dipakai.',
  daftar: [
    { ikon: 'obrolan', judul: 'Cerita kebutuhan', isi: 'Ceritakan masalahnya lewat WhatsApp. Gratis.', hasil: 'Saran solusi' },
    {
      ikon: 'dokumen',
      judul: 'Sepakati harga',
      isi: 'Harga dan jadwal saya tulis jelas. Pengerjaan dimulai setelah Anda setuju.',
      hasil: 'Penawaran tertulis',
    },
    {
      ikon: 'layar',
      judul: 'Saya kerjakan, Anda coba',
      isi: 'Anda melihat rancangannya dulu, lalu mencoba aplikasinya. Yang belum pas saya perbaiki.',
      hasil: 'Versi uji coba',
    },
    {
      ikon: 'ponsel',
      judul: 'Aplikasi siap dipakai',
      isi: 'Saya pasang dan ajarkan ke tim Anda. Dukungan berlanjut sesuai kesepakatan.',
      hasil: 'Aplikasi dan panduan',
    },
  ],
} as const;

export const harga: {
  judul: string;
  isi: string;
  daftar: { nama: string; isi: string; angka: string | null; satuan?: string }[];
  termasuk: string;
  terpisah: string;
} = {
  judul: 'Harga *layanan*',
  isi: 'Harga awal per layanan. Harga pastinya tertulis di penawaran setelah konsultasi.',
  daftar: [
    { nama: 'Landing page', isi: 'Satu halaman untuk promosi atau produk, rapi di HP.', angka: 'Rp1,2 juta' },
    { nama: 'Website profil', isi: '5 sampai 10 halaman, dengan SEO dasar.', angka: 'Rp3 juta' },
    { nama: 'Aplikasi web bisnis', isi: 'Alur persetujuan, hak akses, dashboard, dan laporan.', angka: 'Rp10 juta' },
    { nama: 'Aplikasi mobile', isi: 'Aplikasi Android dengan notifikasi dan pendampingan rilis di Play Store.', angka: 'Rp12 juta' },
    { nama: 'Aplikasi desktop dan cetak', isi: 'Struk, label, barcode, dan koneksi ke printer.', angka: null },
    { nama: 'Pemeliharaan', isi: 'Pembaruan, perbaikan, backup, dan perubahan kecil.', angka: 'Rp300 ribu', satuan: 'per bulan' },
  ],
  termasuk: 'Rancangan, uji bersama, pemasangan, dan panduan penggunaan.',
  terpisah: 'Domain, server, perangkat, akun toko aplikasi, dan PPN.',
};

export const pengalaman = {
  judul: 'Pengalaman *kerja*',
  isi: 'Proyek freelance dan pekerjaan tetap.',
  daftar: [
    ['Jun 2026 – sekarang', 'Technical Lead dan Full-Stack Developer', 'Krakatau Chandra Energi, freelance', 'Platform reservasi kendaraan dan ruang rapat.'],
    [
      'Apr 2026 – sekarang',
      'Frontend Developer (Forward Deployed Engineer)',
      'PT Data Integrasi Inovasi',
      'Sistem informasi rumah sakit: farmasi, penagihan, antrean, dan pencetakan.',
    ],
    ['Jun – Jul 2025', 'WordPress Developer', 'Program Studi Teknik Sipil Untirta, freelance', 'Website resmi program studi.'],
    ['Feb – Jul 2024', 'Full-Stack Developer Intern', 'PT Krakatau Tirta Industri', 'Aplikasi pemeliharaan perangkat dan pelaporan kerusakan.'],
  ],
} as const;

export const keahlian: [string, string[]][] = [
  ['Web', ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'WordPress']],
  ['Mobile dan desktop', ['Flutter', 'Dart', 'Electron', 'Firebase']],
  ['Backend', ['Go', 'Node.js', 'NestJS', 'Express.js', 'Socket.IO', 'RabbitMQ']],
  ['Data dan tools', ['PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Git']],
];

export const tentang = {
  judul: 'Dikerjakan langsung, didukung *tim*',
  isi: [
    'Saya lulusan S1 Informatika Universitas Sultan Ageng Tirtayasa (IPK 3,87). Sehari-hari saya bekerja di lokasi klien, sehingga terbiasa mendengar kebutuhan langsung dari orang yang memakai sistemnya.',
    'Untuk proyek yang lebih besar, saya bekerja bersama Cula, tim pengembang kami di Pandeglang.',
  ],
};

export const kontak = {
  judul: 'Ceritakan proses kerja yang ingin Anda *rapikan*',
  isi: 'Kirim gambaran singkatnya lewat WhatsApp atau email. Kita mulai dari kebutuhan, baru membahas fitur dan biaya.',
};

export const studiKce = {
  judulHalaman: 'Studi kasus: platform reservasi',
  judul: 'Platform *reservasi* untuk kendaraan dan ruang rapat',
  deskripsi: 'Studi kasus: platform web dan Android untuk memesan kendaraan dan ruang rapat di Krakatau Chandra Energi.',
  data: [
    ['Klien', 'Krakatau Chandra Energi'],
    ['Peran', 'Technical Lead, Full-Stack Developer'],
    ['Waktu', 'Juni 2026 – sekarang'],
    ['Teknologi', 'Next.js, Flutter, Go, PostgreSQL'],
  ],
  masalah: 'Karyawan memesan kendaraan dan ruang rapat lewat WhatsApp. Permintaan sulit dilacak, dan ketersediaan kendaraan harus ditanyakan satu per satu.',
  solusi: 'Satu platform web dan Android untuk 200+ karyawan. Karyawan mengajukan, admin menyetujui dan menugaskan, dan semua pihak melihat status yang sama.',
  fitur: {
    judul: 'Fitur *utama*',
    isi: 'Dirancang untuk karyawan, admin, dan pengemudi.',
    daftar: [
      ['Persetujuan digital', 'Admin menyetujui serta menugaskan kendaraan dan pengemudi dalam satu alur.'],
      ['Kalender ketersediaan', 'Jadwal kendaraan dan ruangan terlihat sebelum karyawan memesan.'],
      ['Voucher BBM', 'Pengisian di SPBU mitra tercatat per kendaraan.'],
      ['Perawatan kendaraan', 'Permintaan ke vendor dilengkapi surat PDF otomatis.'],
      ['Laporan Excel', 'Data booking dan kendaraan dapat diekspor.'],
      ['Riwayat aktivitas', 'Setiap perubahan booking tercatat dan bisa ditelusuri.'],
    ],
  },
  tantangan:
    'Perubahan di web harus langsung terlihat di aplikasi Android, dan sebaliknya. Server mengirim pemberitahuan setiap kali data berubah, lalu tiap layar memperbarui hanya bagian yang terdampak.',
  status: 'Versi web digunakan di lingkungan perusahaan. Aplikasi Android sedang dalam tahap pengujian di Google Play.',
} as const;

export const produk = {
  pos: {
    judulHalaman: 'POS Retail: kasir dan akuntansi dalam satu sistem',
    deskripsi: 'Aplikasi kasir untuk minimarket dan toko sembako dengan stok, pembelian, dan pembukuan yang tercatat otomatis.',
    judul: 'Kasir, stok, dan *pembukuan* dalam satu sistem',
    isi: 'POS Retail untuk minimarket dan toko sembako. Kasir cukup melayani pembeli, stok dan pembukuannya tercatat sendiri.',
    altSampul: 'Layar kasir POS Retail dan struk hasil cetak, dengan data contoh',
    altHp: '',
    pesan: 'Halo Andi, saya ingin tanya tentang POS Retail.',
    tampilan: {
      judul: 'Lihat *tampilannya*',
      isi: 'Tangkapan layar dari aplikasinya, dengan data toko contoh.',
      daftar: [
        {
          gambar: '/img/pos-stok.webp',
          alt: 'Kartu stok minyak goreng berisi saldo awal, penerimaan, dan pemindahan barang',
          judul: 'Setiap barang *terlacak*',
          isi: 'Kartu stok menunjukkan kapan barang masuk, keluar, atau dipindah, beserta dokumennya. Jumlah stok tidak bisa diubah tanpa catatan.',
        },
        {
          gambar: '/img/pos-rekonsiliasi.webp',
          alt: 'Halaman rekonsiliasi bank yang mencocokkan rekening koran dengan catatan sistem',
          judul: 'Cocokkan dengan *rekening bank*',
          isi: 'Impor rekening koran, lalu sistem mencocokkannya dengan catatan toko. Selisihnya langsung terlihat.',
        },
        {
          gambar: '/img/pos-akses.webp',
          alt: 'Pengaturan hak akses tiap peran, dari admin sampai kasir',
          judul: 'Atur siapa boleh *apa*',
          isi: 'Owner, admin, gudang, keuangan, dan kasir punya hak akses sendiri. Pembatalan dan diskon manual perlu PIN supervisor.',
        },
      ],
    },
    alur: {
      judul: 'Satu penjualan, *semua* tercatat',
      isi: 'Kasir hanya menekan tombol bayar. Struk tercetak, stok berkurang, dan pembukuan terisi pada saat yang sama, jadi tidak ada yang dicatat dua kali.',
      diagram: {
        sistem: ['Kasir', 'Menerima pembayaran'],
        aplikasi: ['POS Retail', 'Mencatat penjualan satu kali'],
        tujuan: [
          ['Struk', 'Untuk pembeli'],
          ['Stok', 'Berkurang otomatis'],
          ['Jurnal', 'Masuk pembukuan'],
        ],
      },
    },
    fitur: {
      judul: 'Yang *didapat*',
      isi: 'Dari meja kasir sampai laporan keuangan.',
      daftar: [
        ['Kasir cepat', 'Pindai barcode, tahan transaksi, bayar campuran, dan tombol pintas di keyboard.'],
        ['Promo dan member', 'Harga member, diskon, dan paket bundel berlaku otomatis sesuai periodenya.'],
        ['Buka dan tutup shift', 'Uang di laci dicocokkan dengan catatan sistem setiap ganti shift.'],
        ['Pembelian', 'Saran belanja, purchase order, penerimaan barang, sampai pembayaran ke supplier.'],
        ['Gudang', 'Stock opname, pemindahan antar lokasi, dan tanggal kedaluwarsa.'],
        ['Laporan keuangan', 'Laba rugi, neraca, arus kas, dan rekap PPN. Bisa diekspor ke Excel.'],
      ],
    },
    status: 'Kasir, pembelian, gudang, dan akuntansi untuk satu toko sudah selesai dan bisa saya demokan dengan data contoh. Aplikasi dipasang di server toko Anda sendiri.',
    alat: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL'],
  },
  planner: {
    judulHalaman: 'Content planner untuk TikTok dan Instagram',
    deskripsi: 'Aplikasi untuk mencatat ide, menjadwalkan, dan mengevaluasi konten TikTok dan Instagram dengan bantuan AI.',
    judul: 'Rencanakan *konten* tanpa kehilangan ide',
    isi: 'Content planner untuk kreator. Ide, produksi, jadwal, dan hasil tiap konten TikTok dan Instagram ada di satu tempat.',
    altSampul: 'Kalender konten bulan Desember dengan slot posting, data contoh',
    altHp: 'Beranda content planner di HP, data contoh',
    pesan: 'Halo Andi, saya ingin tanya tentang content planner.',
    tampilan: {
      judul: 'Lihat *tampilannya*',
      isi: 'Tangkapan layar dari aplikasinya, dengan data contoh.',
      daftar: [
        {
          gambar: '/img/planner-pipeline.webp',
          alt: 'Papan pipeline konten dari perencanaan sampai siap posting',
          judul: 'Tahu apa yang *dikerjakan* hari ini',
          isi: 'Konten bergerak dari perencanaan, produksi, editing, sampai siap posting. Yang macet terlalu lama diberi tanda.',
        },
        {
          gambar: '/img/planner-analitik.webp',
          alt: 'Halaman analitik dengan grafik followers dan rata-rata engagement',
          judul: 'Lihat konten yang *berhasil*',
          isi: 'Hasil dibandingkan per tema, format, dan jam posting. TikTok dan Instagram dihitung terpisah.',
        },
        {
          gambar: '/img/planner-galeri.webp',
          alt: 'Halaman depan galeri karya dengan patung clay merah',
          judul: 'Pajang karya di *galeri*',
          isi: 'Karya yang sudah jadi bisa tampil di galeri publik, lengkap dengan foto, ukuran, dan ceritanya.',
        },
      ],
    },
    alur: {
      judul: 'Satu ide, *dua* platform',
      isi: 'Satu konten cukup direncanakan sekali. Setiap platform punya jadwal dan caption sendiri, lalu hasilnya dicatat untuk bahan evaluasi.',
      diagram: {
        sistem: ['Ide', 'Dicatat dari HP'],
        aplikasi: ['Content planner', 'Dari produksi sampai siap posting'],
        tujuan: [
          ['TikTok', 'Jadwal dan caption'],
          ['Instagram', 'Jadwal dan caption'],
          ['Analitik', 'Catat hasilnya'],
        ],
      },
    },
    fitur: {
      judul: 'Yang *didapat*',
      isi: 'Dari ide pertama sampai evaluasi mingguan.',
      daftar: [
        ['Bank ide', 'Catat ide kapan saja dari HP, juga saat tidak ada internet.'],
        ['Kalender konten', 'Slot posting mingguan terlihat jelas, tinggal geser kontennya.'],
        ['Asisten AI', 'Menyusun draf hook, script, dan caption. Anda yang memilih dan menyunting.'],
        ['Saran otomatis', 'Mengingatkan jadwal yang kosong, seri yang perlu dilanjutkan, dan jam terbaik.'],
        ['Uji A/B', 'Bandingkan dua versi konten, lalu lihat mana yang lebih baik.'],
        ['Review mingguan', 'Ringkasan hasil minggu ini dan rencana minggu depan.'],
      ],
    },
    status: 'Aplikasinya sudah berjalan untuk satu kreator dan bisa saya demokan dengan data contoh. Versi untuk mengelola banyak merek sedang saya kerjakan.',
    alat: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Claude API'],
  },
} as const;
