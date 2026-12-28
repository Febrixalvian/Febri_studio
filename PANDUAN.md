# Panduan Pemula

## 1. Menyimpan di komputer
1. Klik kanan file ZIP > Extract All (Mac: klik dua kali).
2. Pindahkan folder `portofolio` ke Documents. Jangan ubah nama file/folder di dalamnya.
3. Klik dua kali `index.html` untuk melihat website.

Isi folder: `data.js` (semua tulisan), `foto/`, `pdf/`, `video/`. File `index.html`, `style.css`, `script.js` tidak perlu disentuh.

## 2. Mengedit isi
Buka `data.js` dengan Notepad (Mac: TextEdit mode teks biasa), ubah, Save, lalu refresh browser. Setiap baris punya catatan setelah tanda `//` yang menjelaskan fungsinya. Jangan hapus tanda kutip `"` atau koma `,` di ujung baris.

### Menambah proyek baru
1. Taruh foto di folder `foto` (lebar sekitar 1600-2000 px, di bawah 500 KB per foto, nama tanpa spasi, contoh `rumah-depan.jpg`).
2. Di `data.js`, cari bagian `proyek: [`. Salin satu blok proyek lengkap (dari `{` sampai `},`) lalu tempel di bawahnya, dan ubah isinya:
   - `judul`, `kategori`, `lokasi`, `luas`, `tahun`, `peran`, `deskripsi`.
   - `foto: ["foto/a.jpg", "foto/b.jpg"]`. Foto pertama jadi sampul. Urutkan render 3D dulu, lalu foto asli.
3. Save dan refresh.

**Aturan isian**
- **Kategori:** bebas (Residensial, Interior, Komersial, dan seterusnya). Tombol filter dibuat otomatis dari kategori yang kamu pakai.
- **Luas:** isi satu angka total saja, misalnya `"96 m²"`. Kosongkan `""` kalau tidak ada.
- **Lokasi:** kosongkan `""` kalau tidak ingin ditampilkan.
- Huruf besar/kecil nama file harus sama persis (`.JPG` beda dengan `.jpg`).

### PDF dan tombol "See more"
Ada dua cara:
1. **File di folder `pdf`** (disarankan): taruh PDF di folder `pdf`, lalu tulis `pdf: "pdf/nama-file.pdf",`.
2. **Link Google Drive:** upload PDF, klik kanan > Share, ubah menjadi "Anyone with the link" (Viewer), lalu tempel `pdf: "https://drive.google.com/file/d/xxxx/view",`.

Kalau `pdf: ""`, tombol "See more" otomatis tersembunyi. Sebelum memasang PDF, cek kotak judulnya: pastikan tidak ada alamat rumah atau data klien yang tidak ingin ditampilkan. Usahakan ukuran file di bawah 6 MB.

### Video proyek
Taruh video MP4 (format H.264) di folder `video`, lalu tulis `video: "video/nama.mp4",` di dalam proyek. Kosongkan `""` atau hapus barisnya kalau tidak ada video. Ukuran ideal di bawah 8 MB.

### Bagian lain di data.js
- **Hero (halaman depan):** `headline`, `subheadline`, dan foto geser lewat `fotoHero: ["foto/hero-1.jpg", ...]` (3-5 foto horizontal). Atur lama tampil lewat `jedaSlide`.
- **Biodata dan CV:** bagian `biodata` (nama, peran, riwayat, software, link CV).
- **Layanan:** `layanan` (3 kartu), `judulLayanan`, dan `fotoLayanan` (foto di blok gelap).
- **Kontak dan medsos:** `whatsapp: "6281234567890",` (tanpa tanda +), `email`, `instagram`, `linkedin`.
- **Statistik:** angka besar (proyek, luas, tahun pengalaman) di bagian `beranda`.

## 3. Online gratis dengan Netlify
1. Buka https://app.netlify.com/drop
2. Tarik folder `portofolio` (bukan ZIP) ke halaman itu.
3. Daftar/login agar website tidak hilang.
4. Ganti nama alamat di pengaturan domain.
5. Setiap selesai mengubah isi, upload ulang folder di menu **Deploys** pada website yang sama.

## 4. Pratinjau saat link dibagikan
Sudah diatur ke https://febri-studio.netlify.app. Gambar pratinjaunya adalah `foto/og-febri-studio.jpg` (1200x630, di bawah 300 KB). Kalau ingin menggantinya, pakai nama file baru (misalnya `og-2.jpg`) dan ubah alamatnya di `index.html`, karena WhatsApp menyimpan gambar lama berdasarkan nama file.

## 5. Watermark
Setiap foto yang dibuka besar (lightbox) menampilkan tulisan "© 2026 febri studio." di pojok kanan bawah. Untuk mengubah tulisannya, edit teks di dalam `<span class="wm">` pada `index.html`.

## 6. Penghitung kunjungan
Memakai GoatCounter. Lihat angkanya di https://febri.goatcounter.com (login). Kode nama ada di `data.js` pada baris `analitik`. Kosongkan `""` untuk mematikan. Hitungan baru mulai sejak situs versi ini tayang.

## 7. Efek gulir
Efek halus saat halaman digulir (muncul perlahan, foto terbuka, angka naik). Matikan dengan `efekGulir: false` di `data.js`. Otomatis mati untuk pengunjung yang memilih "kurangi gerakan" di perangkatnya.
