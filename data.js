/* =====================================================================
   FILE ISI WEBSITE. Cukup edit file ini.
   Aturan: ubah HANYA teks di dalam tanda kutip "...".
   Jangan hapus tanda kutip, koma, atau kurung.
   Kalau butuh tanda kutip di dalam teks, pakai kutip tunggal '...'
   Teks setelah // adalah panduan, tidak tampil di website.
===================================================================== */
const DATA = {
  profil: {
    nama: "FEBRI STUDIO", // nama studio / nama kamu
    headline: "Dirancang hari ini, dihuni sampai nanti.", // judul besar
    subheadline: "Arsitektur Residensial & Desain Interior | Yogyakarta", // teks di bawah judul
    fotoHero: ["foto/hero-1.jpg", "foto/hero-2.jpg", "foto/hero-3.jpg"], // foto slide halaman depan, 3-5 foto
    jedaSlide: 5, // detik per foto
    tentang: "Saya adalah seorang arsitek dan desainer interior yang berfokus pada perancangan hunian serta ruang komersial berkarakter modern minimalis dan tropis kontemporer. Dengan pengalaman mengelola proses desain secara menyeluruh—mulai dari studi kebutuhan klien, pengembangan konsep 3D, hingga pengawasan konstruksi di lapangan—saya percaya bahwa arsitektur yang baik lahir dari keseimbangan antara fungsi ruang, kejujuran material, dan kepekaan terhadap iklim setempat." // profil
  },
  beranda: {
    pengantarKecil: "Arsitektur, interior, dan pengawasan dalam satu proses.", // teks kecil kiri
    pengantarBesar: "Dari studi kebutuhan, konsep 3D, hingga pengawasan lapangan, saya merancang ruang yang seimbang antara fungsi, material jujur, dan iklim setempat.", // kalimat besar
    judulLayanan: "Semua yang dibutuhkan untuk mewujudkan ruangmu.", // judul blok gelap
    fotoLayanan: "foto/layanan.jpg", // foto di blok gelap
    // Angka besar. Isi HANYA dengan angka asli. Selama "angka" kosong, tidak tampil.
    statistik: [
      { angka: "30+", keterangan: "Proyek selesai" },
      { angka: "5.000 m²", keterangan: "Luas bangunan dirancang" },
      { angka: "5", keterangan: "Tahun pengalaman" }
  ]
  },
  biodata: {
    foto: "foto/profil-2.jpg", // foto dirimu
    namaLengkap: "Febri Wahfiudin Alfian", // nama lengkap
    peran: "Desainer Arsitektur & Interior", // sebutan profesimu
    riwayat: [
      "2026 - sekarang, Arsitek, Pandawa Karya Utama, Bantul",
      "2025 - 2026, Arsitek, Karya Saka Utama, Yogyakarta",
      "2025, Arsitek, PT Windo Bangun Semesta, Yogyakarta",
      "2023 - 2024, Desainer Interior, Deizeen Interior, Yogyakarta",
      "2022 - 2023, Digital Media Content Creator, Rosalyne Group, Yogyakarta",
      "2021, Field Supervisor, PT Suharno Grub, Boyolali",
      "2017 - 2023, S1 Arsitektur, Universitas Amikom Yogyakarta"
    ], // satu baris per pengalaman, boleh ditambah atau dikurangi
    software: "SketchUp, AutoCAD, ArchiCAD, Enscape, V-Ray, Lumion", // software
    cv: "https://drive.google.com/file/d/1FuGMGQNDcno7mIVgiIXooAn6kj_K779j/view?usp=sharing" // link CV Google Drive; kosong = tombol tersembunyi
  },
  // Penghitung kunjungan (GoatCounter). Isi kode nama akunmu; kosongkan "" untuk mematikan.
  analitik: "febri",

  // Efek halus saat digulir. true = nyala, false = mati.
  efekGulir: true,

  kontak: {
    whatsapp: "62895366112016", // awali 62, tanpa + spasi atau 0
    pesanWhatsapp: "Halo, saya ingin konsultasi desain.", // pesan otomatis
    email: "febrialvian12@gmail.com", // email
    instagram: "https://instagram.com/febrixalvian", // link lengkap, diawali https://
    linkedin: "https://www.linkedin.com/in/febri-wahfiudin-alfian-38906b1a5/", // kosongkan "" untuk menyembunyikan
    behance: "" // link Behance atau Pinterest
  },
  layanan: [
    { judul: "Arsitektur Residensial & Komersial", isi: "Rumah tinggal hingga bangunan komersial: konsep, 3D, DED, PBG/SIMBG." }, // layanan 1
    { judul: "Desain Interior & Custom Furniture", isi: "Tata ruang, material, pencahayaan, dan furnitur khusus." }, // layanan 2
    { judul: "Manajemen & Pengawasan Proyek", isi: "RAB dan kontrol lapangan." } // layanan 3
  ],
  // DAFTAR PROYEK. Untuk menambah: salin satu blok dari { sampai }, (termasuk koma), lalu tempel.
  // Kategori bebas diisi apa saja, tombol filter dibuat otomatis dari kategori yang dipakai.
  proyek: [
    {
      judul: "Pesona Kopi Simo", // nama proyek
      kategori: "Komersial", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Simo, Boyolali", // lokasi
      luas: "96 m² (8 m x 12 m)", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2024", // tahun
      peran: "Perencana & pengawas", // peranmu di proyek
      deskripsi: "Kedai kopi komersial bergaya minimalis dan industrial di Simo, Boyolali. Konsepnya mixed use: kafe berdampingan dengan tempat cuci mobil, sehingga pelanggan cuci mobil bisa menunggu di kafe. Area laundry juga punya ruang tunggu umum di samping bar kafe untuk memudahkan pemesanan dan pembayaran.", // cerita konsep
      foto: ["foto/pesona-kopi-sampul.jpg", "foto/pesona-kopi-depan.jpg", "foto/pesona-kopi-konsep.jpg", "foto/pesona-kopi-render-1.jpg", "foto/pesona-kopi-render-2.jpg", "foto/pesona-kopi-render-3.jpg", "foto/pesona-kopi-lapangan.jpg", "foto/pesona-kopi-hasil-fasad.jpg", "foto/pesona-kopi-hasil-halaman.jpg", "foto/pesona-kopi-hasil-bar.jpg"], // foto pertama jadi sampul
      pdf: "" // belum ada PDF, tombol otomatis tersembunyi
    },
    {
      judul: "Mrs. L House", // nama proyek
      kategori: "Residensial", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Jakarta", // lokasi
      luas: "648 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2025", // tahun
      peran: "Perencana & visualisasi 3D", // peranmu di proyek
      deskripsi: "Rumah tinggal sekaligus kantor content creator di Jakarta, bergaya klasik Eropa. Aksen profil yang kuat dipasang di setiap sudut ruang dan bangunan. Sebagian bukaan dibuat lebih dalam dan sebagian dinding menonjol dari kolom utama untuk memberi kesan dinamis.", // cerita konsep
      foto: ["foto/l-house-malam-sudut.jpg", "foto/l-house-malam-depan.jpg", "foto/l-house-malam-samping.jpg", "foto/l-house-interior-perapian-1.jpg", "foto/l-house-interior-perapian-2.jpg"], // foto pertama jadi sampul
      pdf: "pdf/mrs-l-house-gambar-kerja.pdf" // file PDF di folder pdf/ atau link Google Drive
    },
    {
      judul: "Mr. R House", // nama proyek
      kategori: "Residensial", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Yogyakarta", // lokasi
      luas: "230,4 m² (12,8 m x 18 m)", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2025", // tahun
      peran: "Perencana & visualisasi 3D", // peranmu di proyek
      deskripsi: "Rumah tinggal bergaya modern minimalis dengan sentuhan kontemporer di Yogyakarta. Bangunan memiliki dua fasad, depan dan belakang. Pemilik menginginkan ruang tamu yang luas dan lebar: dari pintu masuk, tamu langsung tiba di area living tanpa sekat dengan pantry, sehingga ruang terasa lapang dan menyatu.", // cerita konsep
      foto: ["foto/mr-r-01-fasad-depan.jpg", "foto/mr-r-02-fasad-gerbang.jpg", "foto/mr-r-fasad-belakang.jpg", "foto/mr-r-03-living-1.jpg", "foto/mr-r-04-living-2.jpg", "foto/mr-r-05-koridor-musala.jpg", "foto/mr-r-06-kamar-utama-tempat-tidur.jpg", "foto/mr-r-07-kamar-utama-tv.jpg", "foto/mr-r-08-kamar-2-tempat-tidur.jpg", "foto/mr-r-09-kamar-2-tv.jpg"], // foto pertama jadi sampul
      pdf: "pdf/mr-r-house-denah.pdf" // file PDF di folder pdf/ atau link Google Drive
    },
    {
      judul: "Mrs. J Living Room", // nama proyek
      kategori: "Interior", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Yogyakarta", // lokasi
      luas: "100 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2023", // tahun
      peran: "Desain interior", // peranmu di proyek
      deskripsi: "Ruang keluarga dan dapur terbuka dengan palet krem hangat, panel kayu, dan backsplash batu marmer. Bukaan kaca lebar menghubungkan ruang dengan taman dan kolam renang.", // cerita konsep
      foto: ["foto/living-room-ruang-keluarga.jpg", "foto/living-room-dapur-tangga.jpg", "foto/living-room-dinding-tv.jpg", "foto/living-room-detail-meja.jpg"], // foto pertama jadi sampul
      pdf: "" // belum ada PDF, tombol otomatis tersembunyi
    },
    {
      judul: "Resort Room Bali", // nama proyek
      kategori: "Interior", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Bali", // lokasi
      luas: "100 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2023", // tahun
      peran: "Desain interior", // peranmu di proyek
      deskripsi: "Kamar pada hunian villa dengan konsep bohemian yang memadukan arsitektur modern dan nuansa romantis, menyatukan alam dan bangunan. Bukaan lebar memasukkan cahaya alami agar ruang lebih hemat energi. Dominan putih, material alami, dan kayu menciptakan kesan tropis yang tetap minimalis dan hangat.", // cerita konsep
      foto: ["foto/resort-bali-sudut-kamar.jpg", "foto/resort-bali-tempat-tidur.jpg", "foto/resort-bali-kamar-lebar.jpg", "foto/resort-bali-kursi-baca.jpg"], // foto pertama jadi sampul
      pdf: "" // belum ada PDF, tombol otomatis tersembunyi
    },
    {
      judul: "Interior Apartment Mrs. K", // nama proyek
      kategori: "Interior", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Jakarta", // lokasi
      luas: "86,6 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2024", // tahun
      peran: "Desain interior", // peranmu di proyek
      deskripsi: "Apartemen hunian bergaya klasik modern dengan sentuhan renaisans. Profil pada dinding dan plafon menegaskan kesan klasik, dipadu marmer blue onyx yang memberi nuansa mewah. Atas permintaan pemilik, ditambahkan meja serta sudut ruang untuk berdoa dan bermeditasi, dengan lampu sorot di setiap sudut ruangan.", // cerita konsep
      foto: ["foto/mrs-k-01-ruang-makan-onyx.jpg", "foto/mrs-k-02-dapur-ruang-makan.jpg", "foto/mrs-k-03-dinding-tv.jpg", "foto/mrs-k-04-ruang-keluarga.jpg", "foto/mrs-k-05-ruang-keluarga-makan.jpg", "foto/mrs-k-06-pulau-dapur.jpg", "foto/mrs-k-07-lemari-dapur.jpg", "foto/mrs-k-08-dapur-lebar.jpg"], // foto pertama jadi sampul
      video: "video/mrs-k-walkthrough-dapur.mp4", // video pendek proyek, kosongkan "" jika tidak ada
      pdf: "pdf/mrs-k-detail-wallpanel.pdf" // file PDF di folder pdf/ atau link Google Drive
    },
    {
      judul: "Interior Mrs. H", // nama proyek
      kategori: "Interior", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Semarang", // lokasi
      luas: "60 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2026", // tahun
      peran: "Desain interior", // peranmu di proyek
      deskripsi: "Interior rumah mungil bergaya Jepang yang minimalis, hangat dengan warna kayu terang. Area living menyatu dengan ruang makan tanpa sekat agar terasa lapang. Dapur memadukan kayu dan granit abu agar tidak gelap di ruang terbatas. Karena rumahnya tidak besar, pemilik meminta banyak kabinet untuk menyimpan barang.", // cerita konsep
      foto: ["foto/mrs-h-01-living-tv-tangga.jpg", "foto/mrs-h-02-living-makan.jpg", "foto/mrs-h-03-ruang-makan.jpg", "foto/mrs-h-04-kabinet-makan.jpg", "foto/mrs-h-05-kamar-utama-1.jpg", "foto/mrs-h-06-kamar-utama-2.jpg", "foto/mrs-h-07-kamar-anak-meja.jpg", "foto/mrs-h-08-kamar-anak-tidur.jpg", "foto/mrs-h-09-kamar-anak-lebar.jpg", "foto/mrs-h-10-dapur-1.jpg", "foto/mrs-h-11-dapur-2.jpg", "foto/mrs-h-12-dapur-3.jpg", "foto/mrs-h-13-mushola.jpg"], // foto pertama jadi sampul
      pdf: "pdf/mrs-h-gambar-kerja.pdf" // file PDF di folder pdf/ atau link Google Drive
    },
    {
      judul: "Interior Mrs. M", // nama proyek
      kategori: "Interior", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Yogyakarta", // lokasi
      luas: "80 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2023", // tahun
      peran: "Desain interior, perencana & pengawas", // peranmu di proyek
      deskripsi: "Interior rumah yang minimalis dan bersih dengan palet krem, putih, dan marmer yang dihangatkan aksen kuningan. Pemilik adalah seorang musisi, sehingga rumahnya dilengkapi studio musik kecil berdinding panel abu-abu yang tenang. Kamar tidur dibuat lapang dengan kabinet menyatu dinding, dan studio dilengkapi wall bed lipat agar ruangnya fleksibel.", // cerita konsep
      foto: ["foto/mrs-m-01-ruang-tv-marmer.jpg", "foto/mrs-m-02-ruang-tv-sofa.jpg", "foto/mrs-m-03-kamar-utama-1.jpg", "foto/mrs-m-04-kamar-utama-2.jpg", "foto/mrs-m-05-kamar-tidur-1.jpg", "foto/mrs-m-06-kamar-tidur-2.jpg", "foto/mrs-m-07-studio-musik.jpg", "foto/mrs-m-08-studio-musik-wallbed.jpg"], // foto pertama jadi sampul
      pdf: "" // belum ada PDF, tombol otomatis tersembunyi
    },
    {
      judul: "Padel Club", // nama proyek
      kategori: "Komersial", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Jakarta", // lokasi
      luas: "2.000 m²", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2026", // tahun
      peran: "Perencana & desain interior", // peranmu di proyek
      deskripsi: "Klub padel bermodel mixed use: selain lapangan padel, bangunan ini juga memuat kafe dan restoran serta studio pilates di lantai 3. Konsepnya modern dan elegan dengan sentuhan warna gelap yang memberi kesan glamor, dipadu suasana taman bergaya zen di area luar. Bukaan lebar dan plafon yang tinggi dipilih untuk mengurangi panas Jakarta.", // cerita konsep
      foto: ["foto/padel-01-fasad-depan.jpg", "foto/padel-02-entrance-taman.jpg", "foto/padel-03-entrance-kolam.jpg", "foto/padel-04-lobi-resepsionis.jpg", "foto/padel-05-lobi-pohon.jpg", "foto/padel-06-lapangan-padel.jpg", "foto/padel-07-lapangan-kafe.jpg", "foto/padel-08-tangga-tribun.jpg", "foto/padel-09-kafe-bar.jpg", "foto/padel-10-restoran.jpg", "foto/padel-11-studio-pilates-1.jpg", "foto/padel-12-studio-pilates-2.jpg", "foto/padel-13-area-wastafel.jpg", "foto/padel-14-toilet.jpg"], // foto pertama jadi sampul
      pdf: "pdf/padel-club-presentasi.pdf" // file PDF di folder pdf/ atau link Google Drive
    },
    {
      judul: "Tasik Madu Sugar Mill Revitalization", // nama proyek
      kategori: "Akademik", // bebas, misalnya Residensial, Interior, Komersial, Akademik
      lokasi: "Tasik Madu, Karanganyar", // lokasi
      luas: "28.364 m² (lahan)", // total luas (satu angka saja), kosongkan "" jika tidak ada
      tahun: "2022", // tahun
      peran: "Perancangan (proyek studio akhir)", // peranmu di proyek
      deskripsi: "Proyek studio akhir revitalisasi Pabrik Gula Tasikmadu, objek cagar budaya di Karanganyar. Kawasan dialihfungsikan menjadi museum, ruang pameran, kafe, foodcourt, restoran, dan area hiburan. Pendekatannya Storynomics Tourism, untuk menambah literasi budaya masyarakat.", // cerita konsep
      foto: ["foto/tasik-madu-depan.jpg", "foto/tasik-madu-sore.jpg", "foto/tasik-madu-cerobong.jpg"], // foto pertama jadi sampul
      pdf: "" // belum ada PDF, tombol otomatis tersembunyi
    }
]
};
