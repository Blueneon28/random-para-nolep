# Biaya satu adegan Canvas 2D

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../canvas-2d.md).

Buka `/kirim.html` di Vite Learn. Pilih satu baris untuk memuat teknik tersebut beserta semua teknik sebelumnya. Putar menjalankan adegan 10 detik di browser lokal tanpa perlambatan tambahan. Tabel tetap menampilkan rekaman simulasi Hemat. Mengubah teknik atau kualitas mengembalikan cerita ke awal.

## Apa yang bergerak

Moci diam selama detik 0–1. Foto bergerak ke server pada detik 1–4, lalu berhenti. Pada detik 5–7, foto bergerak ke teman Moci bersama 144 percikan. Tiga detik terakhir memberi waktu membaca. Jawaban kuis tetap tersedia setelah animasi selesai. Dialog dan kuis memakai HTML. Keduanya tidak ikut turun resolusi.

Pemutar memilih waktu gambar terdekat yang sudah lewat. Jika terlambat, ia melewati gambar usang. Ketika tidak ada perubahan, timer membangunkan pemutar menjelang jadwal berikutnya. Lima detik diam berasal dari naskah. Ini tidak mengukur berapa lama CPU tidur. Pada mode terakhir ada pekerjaan persiapan pada detik 4,4.

## Memilih data pembanding

- Untuk membandingkan teknik dari gambar penuh sampai persiapan percikan, gunakan [21 pemutaran awal](kirim.csv). Puncak 59,5 ms berasal dari rangkaian ini.
- Untuk menilai perubahan waktu penyalinan latar, gunakan [enam pemutaran berpasangan](kirim-pair.csv). Bandingkan kolom `peak` mode 6 dan 7 dari rangkaian yang sama. Penurunan median sebesar 58,9% dihitung dari 61,6 ke 25,3 ms.
- Untuk mencari bagian yang tersendat, cocokkan `round` dan `mode` dengan [catatan per gambar](kirim-frames.csv). Kolom `time_seconds` menunjukkan waktu terjadwal dalam cerita. Kolom `draw_ms` menunjukkan biaya menggambar. Persiapan percikan di luar panggilan gambar masuk ke total `ms` pada ringkasan.

## Rekaman browser

Chromium headless 152 di laptop, emulasi sentuh 360 × 740 piksel CSS, DPR 2, bitmap 540 × 1110, perlambatan CPU CDP 14,28×. Tiga putaran dengan urutan berbeda, satu halaman baru per pemutaran. Browser pengukuran hanya menggambar canvas. [Data semua putaran](kirim.csv) memakai indeks mode mulai dari 0 sesuai urutan tabel. Median dihitung per kolom.

| Mode kumulatif | Gambar | Waktu (ms) | MP | Awal efek (ms) | Persiapan (ms) | Maks. satu gambar (ms) |
|---|---:|---:|---:|---:|---:|---:|
| Penuh | 299 | 693.4 | 179.22 | 26.9 | 47.5 | 27.5 |
| Jeda otomatis | 153 | 576.7 | 91.71 | 32.6 | 39.7 | 32.6 |
| Cache latar | 153 | 482.4 | 91.71 | 27.8 | 67.7 | 62.5 |
| Area berubah | 153 | 462.1 | 17.25 | 28.1 | 68.2 | 55.7 |
| FPS per efek | 69 | 301.2 | 8.80 | 25.8 | 66.3 | 58.1 |
| Resolusi efek | 69 | 235.6 | 8.80 | 22.4 | 75 | 58.6 |
| Siapkan lebih awal | 69 | 219.5 | 8.80 | 14.3 | 71.2 | 59.5 |

- **Gambar** menghitung pemanggilan gambar yang mengubah canvas. Waktu dalam ms mengukur JavaScript selama pengiriman perintah Canvas 2D. Persiapan efek saat pemutaran dihitung sekali. Browser bisa menunda rasterisasi. Penjadwalan, komposisi layar dan FPS yang benar-benar terlihat tidak diukur.
- **MP** menjumlah luas persegi panjang yang dipulihkan di canvas utama dalam juta piksel. Gambar berlapis, buffer efek dan kerja internal GPU tidak masuk. Perubahan MP tidak harus sebanding dengan perubahan waktu.
- **Awal efek** mengukur panggilan gambar pertama dengan percikan. **Persiapan** sebelum cerita mencakup pemuatan aset dan cache latar. Cache menambah sekitar 2,29 MiB data RGBA mentah. Jangan mengandalkan waktu muat pertama Vite untuk memperkirakan waktu muat produksi.
- Setelan Hemat menggambar foto menuju server pada 12 Hz dan percikan beserta foto kedua pada 15 Hz. Normal memakai 24/24 Hz dan Tinggi 30/30 Hz. Skala lapisan efek masing-masing 0,5/0,75/1 per sumbu. Pengurangan frekuensi bisa membuat gerak terlihat patah. Tidak ada pengukuran HP fisik, suhu, daya atau baterai.

## Cara mengulang

Dari `apps/learn`, jalankan Vite di port 5198. Di terminal lain dari direktori yang sama, gunakan Node 25, Playwright Core dan Chromium di `/usr/bin/chromium`.

```sh
out=$(mktemp)
node lab/kirim-bench.cjs "$out"
pair=$(mktemp)
node lab/kirim-bench.cjs "$pair" http://127.0.0.1:5198 --paired
node lab/kirim-report.cjs "$out" "$pair"
node lab/kirim-visual.cjs
```

Pemeriksaan visual terpisah membaca RGBA pada 19 sampel termasuk lompatan maju dan mundur. Mode 0–3 cocok persis. Mode 5 dan 6 juga cocok. Antara mode 4 dan 5, rata-rata selisih absolut RGB seluruh layar paling besar 0,40 dari 255 pada sampel percikan. Rata-rata ini bisa menyamarkan perbedaan lokal. Pemeriksaan tersebut tidak menilai kelancaran gerak.

## Batas compiler

Definisi adegan (`apps/learn/lab/kirim.json`) menyimpan waktu, dialog, pilihan jawaban dan kualitas. Jalankan `node lab/compile.cjs` untuk menyusun jadwal dan vektor percikan. Untuk membuat ulang atlas sekaligus jadwal, jalankan `bash lab/bake.sh /lokasi/video-factory` dengan lingkungan JJ yang sudah terpasang. JJ merender enam sprite cahaya melalui Skia dan alat atlas JJ menyatukannya. Browser memakai hasil yang sudah disimpan.

Prototipe hanya mengenal dua rentang gerak berurutan dengan jeda untuk persiapan. Gambar kota dan logika gerak ada di pemutar web. Belum ada ekspor video otomatis dari naskah ini atau dukungan untuk sembarang timeline JJ.

## Temuan tujuh mode awal

Untuk menjaga gerak 30 Hz, mulai dari jeda otomatis. Dengan cache dan area berubah, waktu gambar turun dari 693,4 ke 462,1 ms. Perubahan area saja mengurangi 91,71 menjadi 17,25 MP, tetapi hanya memangkas sekitar 20 ms dari median waktu gambar. Periksa lonjakan biaya ketika cache dipakai. Median gambar termahal pada mode terakhir mencapai 59,5 ms, melewati anggaran 33,3 ms pada 30 Hz. Profil ini belum mengisolasi penyebab lonjakan.

Jika gerak 12/15 Hz bisa diterima, coba mode Hemat. Persiapan lebih awal mengurangi median biaya gambar pertama percikan dari 22,4 ke 14,3 ms pada tiga putaran. Selisih total antara dua mode terakhir kecil dibanding variasi antarputaran. Jangan menganggap persiapan awal selalu mengurangi total pekerjaan.

## Mengurangi lonjakan gambar pertama

Pada pengukuran awal, median puncak mode 6 sebesar 59,5 ms. Saat mengulang mode 6 dan membandingkannya dengan mode 7 pada profil yang sama, ketiga puncak mode 6 terjadi pada detik 0. Penelusuran terpisah dengan pembungkus drawImage mencatat 56,1 dari 58,6 ms pada penyalinan pertama latar dari canvas cache. Pengukuran ini tidak memisahkan kerja internal browser.

Mode 7 menggambar latar langsung ke canvas utama. Sebelum foto bergerak pada detik 1, pemutar menyalin latar yang masih bersih ke cache. Hanya gunakan cara ini jika belum ada objek bergerak yang menimpa latar. Saat membuka adegan langsung di tengah, pemutar menggambar latar bersih lebih dulu.

| Median tiga putaran Hemat | Siapkan lebih awal (6) | Salin setelah tampil (7) |
|---|---:|---:|
| Gambar termahal, detik 0 (ms) | 61,6 | 25,3 |
| Gambar saat foto mulai bergerak (ms) | 0,0 | 16,3 |
| Persiapan sebelum cerita (ms) | 67,4 | 45,2 |
| Waktu gambar termasuk persiapan percikan (ms) | 226,7 | 204,2 |
| Jumlah gambar | 69 | 69 |

[Tiap gambar dalam enam pemutaran](kirim-frames.csv) dicatat terpisah dari [ringkasan pasangan](kirim-pair.csv). Urutannya 6–7, 7–6, 6–7. Angka 0,0 mengikuti resolusi timer. Tiga puncak mode 7 sebesar 30,2, 25,3 dan 25,1 ms. Tidak ada yang melampaui 33,3 ms dalam sampel ini. Biaya detik 1 naik menjadi 14,7–19,9 ms. Perbandingan RGBA terpisah atas semua jadwal Hemat, Normal, Tinggi dan lompatan waktu menghasilkan 351 pasangan identik. Halaman lab memakai pengukuran ulang untuk dua baris terakhir dan memilih mode 7 saat dibuka. Pengaturan Learn di luar lab tetap sama.
