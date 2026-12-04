# SPtLDV Farmasi: MPI untuk SMK Kesehatan

Media Pembelajaran Interaktif (MPI) **Sistem Pertidaksamaan Linear Dua Variabel** untuk **kelas X (Fase E) SMK Kesehatan** (SMKS Sentosa Cilawu), disusun berdasarkan RPP Program Peningkatan Kompetensi Numerasi (model *Problem Based Learning*, 2 × 45 menit).

Siswa membantu **Unit Produksi Farmasi** sekolah menentukan berapa batch *hand sanitizer* dan *obat kumur antiseptik* yang bisa dibuat dengan etanol dan waktu mesin pengaduk yang terbatas. Mereka memodelkan masalahnya, menggambar grafiknya dengan **sentuhan jari**, lalu menafsirkan daerah penyelesaiannya. Semua level terbuka, sehingga siswa dan guru bebas memilih urutan.

## Isi materi (alur siswa)

| Level | Halaman | Indikator / kegiatan RPP |
|---|---|---|
| 0 | Beranda: identitas, tujuan, peta belajar | Pendahuluan |
| 1 | Cek Kesiapan: kuis prasyarat + tes awal, *Pojok Ingat Lagi* | Asesmen diagnostik |
| 2 | Pemantik Masalah: tebakan + simulator dapur | Orientasi masalah (PBL) |
| 3 | Materi Pembelajaran: 9 subbab penjelasan (pengertian, tanda, model, garis batas, uji titik, sistem & titik pojok, tafsiran, contoh soal lengkap, kesalahan umum) dengan grafik sentuh, cek pemahaman, dan permainan simbol | Memahami |
| 4 | Dari Cerita ke Model: tandai info, variabel, tabel, model | Indikator 1 & 2 |
| 5 | Lab Grafik: titik potong, ketuk titik, uji titik, DP, titik pojok, slider | Indikator 3 & 4 |
| 6 | Tafsirkan Hasil: ketuk titik, kembali ke pemantik, kesimpulan | Indikator 5 |
| 7 | LKPD Kelompok: kasus klinik / laboratorium klinik / distribusi obat + unduh PNG / cetak PDF | Kerja kelompok & presentasi |
| 8 | Evaluasi: 10 soal format AKM, laporan per indikator, kode hasil | Asesmen sumatif |
| 9 | Refleksi & Tindak Lanjut: remedial atau pengayaan (nilai optimum), rangkuman, lencana | Penutup |

Fitur pendukung:
- Animasi garis dan arsiran yang "menyapu"
- Getar halus saat menjawab
- Konfeti dan lencana
- Glosarium istilah: ketuk kata berwarna ungu untuk melihat artinya
- Kotak petunjuk dengan narasi suara (tombol 🔊)
- Mode teks besar
- Menghormati pengaturan *kurangi animasi* di perangkat

## Mode Guru

Guru mata pelajaran: **Ima Saktiany, S.Pd., Gr.** (SMKS Sentosa)

Buka `guru.html`. PIN bawaannya `1234`; ubah konstanta `PIN` di `js/guru.js`. PIN ini hanya penghalang ringan agar siswa tidak iseng membuka kunci jawaban, bukan pengamanan sungguhan.

- **Presentasi:** membuka materi dalam mode guru (`index.html?guru`), cocok untuk proyektor.
- **Keselarasan RPP:** tabel yang memetakan identitas, TP, indikator, materi, langkah PBL, asesmen, tindak lanjut, serta media RPP ke level-level MPI.
- **Rekap Nilai:**
  1. Siswa mengirim *kode hasil* dari Level 8, misalnya lewat WhatsApp.
  2. Guru menempelkan kode-kode itu di halaman ini.
  3. Rata-rata kelas, kenaikan nilai tes awal → evaluasi, capaian per indikator, dan status tuntas/remedial langsung muncul.
  4. Klik **Unduh Excel (CSV)** untuk menyimpan rekapnya.
- **Kunci & Pembahasan:** jawaban dan penjelasan untuk **semua** soal dan aktivitas, Level 1–9: kuis prasyarat, tes awal, pemantik, permainan simbol, cerita ke model, langkah Lab Grafik, tafsiran, tiga kasus LKPD, evaluasi, remedial, dan pengayaan. Bisa dicetak atau disimpan sebagai PDF.

KKM diatur di `js/soal.js` (`M.KKM = 75`).

## Cara menjalankan

Tidak perlu instalasi atau server khusus. Semua file berupa HTML, CSS, dan JavaScript biasa.

- **Coba di komputer:** buka `index.html` di browser.
- **Bagikan ke siswa (GitHub Pages, gratis):**
  1. Gabungkan (merge) branch ini ke `main`.
  2. Di GitHub, buka **Settings → Pages**, pilih *Deploy from a branch*, lalu pilih `main` dan folder `/ (root)`.
  3. Setelah beberapa menit, materi tersedia di `https://<nama-akun>.github.io/MPI-MATEMATIKA/`.
  4. Bagikan tautan itu, atau buat kode QR-nya.
- **Offline:** saat dibuka lewat `https://`, materi otomatis disimpan oleh *service worker*. Setelah dibuka sekali, materi tetap bisa dipakai tanpa kuota. Siswa juga bisa memilih **Tambahkan ke layar utama** agar materi tampil seperti aplikasi.

## Privasi

Progres dan nilai siswa hanya disimpan di **perangkat siswa itu sendiri** (`localStorage`). Tidak ada data yang dikirim ke server mana pun. Nilai sampai ke guru hanya jika siswa sendiri mengirim kode hasilnya.

## Struktur folder

```
index.html            halaman siswa
guru.html             Mode Guru
css/style.css         tampilan (warna, animasi, cetak)
js/ui.js              komponen umum, kotak petunjuk, toast, konfeti
js/extras.js          narasi suara & glosarium
js/graph.js           bidang Kartesius interaktif (SVG + sentuhan)
js/data.js            data kasus (farmasi, klinik, laboratorium, distribusi obat)
js/quiz.js            mesin kuis format AKM
js/soal.js            bank soal tes awal & evaluasi, kode hasil
js/lab.js             mesin Lab Grafik langkah demi langkah
js/app.js             navigasi & penyimpanan progres
js/guru.js            Mode Guru
js/screens/*.js       satu file per level
sw.js, manifest.webmanifest, icons/   PWA (offline & pasang di HP)
```

**Mengubah soal atau kasus:** edit `js/soal.js` (soal) atau `js/data.js` (kasus LKPD). Setelah mengubah file, naikkan `VERSION` di `sw.js` agar perangkat siswa mengunduh versi terbaru.
