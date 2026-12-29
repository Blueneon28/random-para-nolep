# Simulasi beban panas Canvas 2D

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../canvas-2d.md).

Buka `/thermal.html` di Vite Learn. Pilih durasi, waktu bergerak per menit, pendinginan, kondisi awal, asumsi beban dan strategi. Grafik membandingkan strategi dengan target tetap 30 fps. Waktu 10, 20 dan 30 menit berjalan virtual. Indeks 1 menandai ambang perlambatan yang dipilih untuk eksperimen. Tidak ada konversi ke °C, watt atau persen baterai.

## Mana yang diukur?

Chromium headless 152 pada laptop, emulasi 360 × 740 piksel CSS, DPR 2. Pencatat sampel (`apps/learn/lab/thermal-profile.cjs`) memakai gelombang warna P00 dari [percobaan strategi](strategi.md). Untuk tiap skala dan setiap perlambatan CPU, jalankan empat gambar pemanasan lalu ukur sekitar tiga detik tanpa batas fps tambahan, sebanyak tiga putaran. Urutan skala dan perlambatan berganti. Data masukan (`apps/learn/lab/thermal-data.js`) memuat median gambar per detik dan median biaya rata-rata pengiriman perintah gambar dalam ms. Browser dapat menunda kerja hingga sesudah JavaScript selesai.

| Perlambatan CPU | 540 × 1110 gbr/dtk | 270 × 555 gbr/dtk | Biaya penuh (ms) | Biaya kecil (ms) |
|---|---:|---:|---:|---:|
| 14× | 16,6 | 25,6 | 45,9 | 12,4 |
| 16× | 14,0 | 22,9 | 53,2 | 13,7 |
| 18× | 12,6 | 20,1 | 59,2 | 16,3 |
| 21× | 10,6 | 16,9 | 70,4 | 18,6 |
| 24× | 9,3 | 15,0 | 81,2 | 21,8 |

## Mana yang diasumsikan?

Model (`apps/learn/lab/thermal-model.js`) memakai satu indeks H tanpa satuan dengan langkah satu detik. Semua koefisien panas di bawah adalah asumsi untuk menguji sensitivitas. Tidak ada data daya atau suhu HP untuk menentukannya.

1. Kondisi awal 0,2 atau 0,8. Setiap menit terdiri dari 20, 40, 50 atau 60 detik aktif diikuti istirahat. Ambil pengali CPU `s = 14 + 10 × clamp((H − 1) / 0,4, 0, 1)`. Interpolasikan laju dan biaya di antara dua titik pengukuran terdekat.
2. Saat aktif, laju `f` adalah nilai terkecil antara target dan kapasitas pada skala terpilih. Saat istirahat f nol. Untuk proksi waktu gambar, gunakan `u = min(1, biaya_ms × f / 1000)`. Untuk proksi porsi kapasitas, gunakan `u = f / kapasitas`. Keduanya tidak mengukur pemakaian CPU atau GPU secara langsung.
3. Masukan sintetis `P = 0,2 + 1,25 × u × (14/s)^1,4 + 0,18 × (f/30) × luas`. Luas relatif 1 atau 0,25. Rumus mengasumsikan perlambatan mengurangi masukan panas saat beban lain sama.
4. Pendinginan lambat, sedang dan cepat memakai `k` sebesar 0,75, 1 dan 1,25. Pembaruan model RC dengan masukan tetap selama satu detik memakai `a = exp(−k/240)` dan `H berikut = a × H + (1 − a) × P/k`. Durasi lambat menghitung semua detik dengan s di atas 14, termasuk waktu istirahat saat indeks masih tinggi. Laju rata-rata hanya menghitung waktu aktif.

Target tetap memakai skala penuh. Strategi kamera memakai setengah lebar dan tinggi pada detik 2–7 di tiap siklus 10 detik. Strategi otomatis memakai adaptasi per detik dari prototipe yang aslinya menggunakan jendela sekitar 850 ms. Mulai penuh pada 30 fps, turun ke skala kecil dan 24 fps bila laju di bawah 25, lalu naik lagi bila laju di atas 21 dengan biaya kurang dari 7 ms. Setel ulang sesudah istirahat. Varian batas beban menahan skala kecil dan 15 fps mulai H 0,85 sampai indeks turun ke 0,65. Varian ini memakai indeks internal simulator. Browser tidak mengetahui indeks termal perangkat dari model ini.

## Hasil virtual dan keputusan

Ada 144 kombinasi asumsi, masing-masing dengan enam strategi. Dalam grid ini, otomatis mengungguli laju tetap 30 pada semua kombinasi dan memperpendek durasi lambat pada 82 kombinasi. Perbandingan ini bersifat deterministik. Frekuensi kemenangan dalam grid tidak menunjukkan peluang di populasi HP.

Contoh 30 menit, 50 detik aktif tiap menit, pendinginan sedang, mulai dingin. Waktu dalam menit dan detik.

| Asumsi | Strategi | Puncak | Durasi lambat | Gbr/dtk aktif | Waktu aktif skala kecil |
|---|---|---:|---:|---:|---:|
| Waktu gambar | Tetap 30 | 1,040 | 20:15 | 16,1 | 0% |
| Waktu gambar | Ikuti kamera | 0,833 | 0:00 | 21,1 | 50% |
| Waktu gambar | Otomatis | 0,556 | 0:00 | 23,9 | 98% |
| Porsi kapasitas | Tetap 30 | 1,116 | 25:07 | 14,3 | 0% |
| Porsi kapasitas | Ikuti kamera | 1,108 | 24:46 | 18,8 | 50% |
| Porsi kapasitas | Otomatis | 1,101 | 23:41 | 22,9 | 98% |
| Porsi kapasitas | Otomatis + batas beban | 0,850 | 0:00 | 16,2 | 99,7% |

Uji skala kecil untuk gelombang yang berat. Jika detail saat diam penting, pertimbangkan skala mengikuti kamera. Batas tetap 24 dan 30 memberi hasil identik karena kapasitas skala penuh di sini selalu di bawah 24. Mode otomatis hampir selalu bertahan pada skala kecil karena biaya terukur paling rendah masih di atas 7 ms. Jangan mengadopsi ambang pemulihannya tanpa menguji adegan lain. Prediksi perlambatan berubah tajam ketika proksi beban diganti. Kesimpulan tentang suhu, baterai dan waktu pemanasan perangkat belum bisa dibuat.

## Reproduksi

Dari apps/learn, nyalakan Vite pada port 5198. Gunakan folder baru untuk setiap pengukuran karena skrip menambahkan baris ke frames.jsonl.

```sh
mkdir -p /tmp/moci-thermal-run
node lab/thermal-profile.cjs /tmp/moci-thermal-run/frames.jsonl
node lab/thermal-report.cjs /tmp/moci-thermal-run
```

Laporan menghasilkan thermal.csv dan thermal-data.js di folder keluaran. Salin data ke lab/thermal-data.js hanya untuk mengganti profil lab secara sengaja. Kolom switches menghitung perubahan skala antar detik aktif yang berurutan.
