# Kapan resolusi animasi perlu turun?

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../canvas-2d.md).

Buka `/strategi.html` di Vite Learn. Pilih strategi untuk melihat grafik hasil simulasi. Tombol Putar menjalankan browser lokal tanpa perlambatan. Pilihan Geser beban mengubah grafik dan tabel rekaman. Gerakan kamera tetap pada detik 2–7 di kedua rekaman.

## Cara membaca hasil

Semua pengujian HP memakai simulasi. Tiap sampel memakai halaman baru dengan emulasi sentuh, 360 × 740 piksel CSS, DPR 2, canvas 540 × 1110, tiga putaran masing-masing 10 detik. Tabel memakai median per kolom. Waktu diambil sesudah JavaScript menyerahkan perintah gambar. GPU dan layar dapat menampilkan lebih sedikit gambar. Beban laptop juga dapat berubah. Tidak ada pengukuran suhu, penggunaan energi atau RAM HP.

Chromium 152 headless menjalankan 36 pemutaran untuk kualitas, partikel dan aset. Lihat [rekap CSV](strategi.csv). CPU diperlambat melalui CDP. Faktor 14,28× mengikuti simulasi sebelumnya tanpa kalibrasi ulang. Pada uji kualitas, CPU mulai di 2× lalu beralih ke 14,28× selama kira-kira lima detik sebelum kembali ke 2×. Waktu peralihan tercatat di changes pada JSONL. Interval perhitungan tetap sesuai jadwal karena pergantian terjadi setelah browser memproses callback.

## 1–3. Adaptasi, mode 15 fps dan resolusi saat bergerak

Efek gelombang warna P00 memproses seluruh bitmap internal. Kamera bergerak pada detik 2–7. Mode tetap mengubah target fps saja. Mode otomatis dan mode kamera dapat turun ke 270 × 555 kemudian memperbesar hasil ke canvas keluaran. Kedua ukuran buffer sudah disiapkan di semua mode agar pergantian tidak perlu membuat bitmap. Biayanya adalah tambahan memori. Teks HTML tetap terpisah.

| Perlambatan | Strategi | Gambar/dtk saat sibuk | Gambar/dtk seluruh adegan | Jeda p95 (ms) |
|---|---|---:|---:|---:|
| 2–7 dtk | Tetap 30 | 9,6 | 19,7 | 107,1 |
| 2–7 dtk | Tetap 24 | 10,0 | 16,8 | 102,3 |
| 2–7 dtk | Tetap 15 | 10,0 | 12,5 | 105,7 |
| 2–7 dtk | Otomatis | 17,8 | 23,2 | 57,5 |
| 2–7 dtk | Skala mengikuti kamera | 19,4 | 24,6 | 53,7 |
| 4–9 dtk | Tetap 30 | 10,8 | 20,3 | 101,2 |
| 4–9 dtk | Otomatis | 18,2 | 23,8 | 55,9 |
| 4–9 dtk | Skala mengikuti kamera | 16,0 | 22,8 | 82,3 |


Jeda p95 memakai seluruh pemutaran. Gambar/dtk saat beban tinggi dihitung dari jumlah akhir penggambaran dalam jendela lima detik dibagi lima. Grafik menunjukkan median jumlah gambar per detik. Median tiap kolom tidak harus berasal dari putaran yang sama.

- **Mode otomatis.** Setiap sekitar 850 ms, jika laju kurang dari 25 gambar/dtk pada kualitas penuh, turunkan skala per sumbu ke 50% dan target ke 24 fps. Pulihkan kualitas saat laju di atas 21 dan rata-rata waktu perintah gambar kurang dari 7 ms. Ambang ini eksperimental. Mode otomatis mengubah dua variabel sekaligus. Mode kamera mempertahankan target 30 fps untuk mengisolasi pengaruh skala selama gerak.
- **Mode 15 fps.** Perintah gambar yang lebih sedikit saat ringan belum tentu memperbaiki jeda saat sibuk. Hasil ini tidak mendukung klaim bahwa target 15 fps menghemat baterai.
- **Resolusi saat bergerak.** Bandingkan gambar pada waktu yang sama. Selisih piksel membantu menemukan perubahan detail, tetapi belum menjawab apakah pelajar menyadarinya.

Jika jadwal beban bisa diprediksi dari kamera, uji skala mengikuti gerak. Saat beban datang belakangan, pola ini menurunkan detail terlalu awal lalu memulihkannya ketika CPU masih lambat. Strategi otomatis mengikuti perubahan beban dengan lebih baik pada skenario kedua. Jangan mengganti seluruh setelan aplikasi dari satu adegan ini.

## 4. Daur ulang partikel

Dengan CPU 14,28× sepanjang adegan, 768 partikel berganti generasi tiap setengah detik. Pada tiga putaran, membuat objek baru menghasilkan 16.128 objek partikel per pemutaran, dibanding 768 saat objek dipakai ulang. Hitungan merupakan jumlah objek partikel dari jalur kode tersebut, tanpa alokasi lain. Median 30,0 dan 29,9 gambar/dtk. P95 jeda 36,6 dan 37,0 ms. Pilih daur ulang bila jumlah alokasi penting. Belum ada pengukuran langsung jeda pengumpul sampah atau keuntungan fps yang meyakinkan.

## 5. JJ sebagai pembuat aset

Ekspor enam lampu (`apps/learn/lab/bake.sh`) memakai CpuOverlay JJ draw list v2, Skia 144.1 dan pembuat atlas di checkout video-factory 992933a5. Browser memutar atlas PNG 300 × 200 piksel dengan enam sel 96 × 96 dan padding 2 piksel. Aset keluaran sudah disertakan. Tidak perlu checkout JJ untuk membuka demo.

| Cara | Menyiapkan atlas | Perintah gambar pertama | Gambar/dtk | Jeda p95 |
|---|---:|---:|---:|---:|
| PNG dari JJ | 79,9 ms | 21,0 ms | 29,9 | 36,7 ms |
| Dibuat di browser | 8,0 ms | 140,5 ms | 29,2 | 39,2 ms |

Angka penyiapan PNG mencakup pemuatan lokal dan dekode. Pembuatan atlas di browser dapat menunda pekerjaan sampai pemakaian pertama. Bandingkan kedua fase. Biaya di jaringan nyata dan waktu produksi di JJ tidak diukur. Varian JJ membuktikan jalur ekspor lampu. Ekspor ekspresi, latar, atlas lengkap dan satu timeline untuk video serta web masih usulan.

Pada sepuluh waktu yang sama, bandingkan semua kanal RGB canvas keluaran di luar putaran waktu. Rata-rata selisih absolut versi JJ dan versi browser sekitar 0,03 dari 255. Tidak ada piksel dengan selisih kanal di atas 8. Kedua versi partikel identik. Pada enam cuplikan selama gerakan, 8,0% sampai 10,8% piksel mode kamera melampaui ambang itu dibandingkan dengan kualitas penuh. Empat cuplikan saat kamera diam identik. Belum ada pengujian persepsi manusia.

## 6–7. WebGL dan worker

Google Chrome 153 dengan Intel UHD lewat ANGLE OpenGL menjalankan sembilan pemutaran tambahan pada CPU 14,28× tetap. Resolusi sama. Adegan di sini memakai [lab performa](canvas-ekstrem.md) dengan pengolahan gelombang warna tanpa kamera. P07 menggunakan GPU laptop lalu menyalin hasil ke canvas 2D. Simulator tidak meniru kecepatan GPU HP.

| Teknik | Gambar/dtk | Jeda p95 (ms) |
|---|---:|---:|
| P00 · CPU | 11,1 | 106,9 |
| P06 · Worker dan OffscreenCanvas | 29,9 | 37,7 |
| P07 · WebGL 2 | 30,0 | 36,3 |

Uji kontrol Chrome terpisah menjalankan perhitungan warna yang sama lima kali per kondisi. Waktu median thread utama berubah dari 3,6 ke 57,5 ms.
Waktu median worker berubah dari 3,8 ke 4,3 ms. Perlambatan tidak setara. P06 belum memberikan prediksi laju pada HP kelas bawah. Gunakan hasil ini untuk memutuskan jalur yang perlu diuji di perangkat sasaran saja.

## 8. Respons terhadap penurunan performa berkelanjutan

Untuk membandingkan sesi virtual 10–30 menit, gunakan [simulator beban panas](thermal.md).

Profil CPU di atas adalah beban sintetis singkat yang meniru perlambatan dan pemulihan. Algoritme hanya membaca waktu gambar dan laju pemutaran. Ia tidak bisa mengetahui apakah panas, proses lain atau efek yang berat menjadi penyebabnya. Hipotesis pengendalian suhu selama sesi panjang masih terbuka. Gunakan penyesuaian ini sebagai eksperimen respons beban.

## Reproduksi

Dari apps/learn, nyalakan Vite di port 5198. Pakai folder keluaran kosong dan jalankan pengukuran bergantian. Variabel LAB_GPU meminta akselerasi. Verifikasi renderer WebGL yang benar-benar dilaporkan di baris P07. Script laporan menulis rekap dan modul data di folder keluaran. Salin modul ke lab/strategy-results.js hanya bila ingin mengganti rekaman di halaman.

```sh
mkdir -p /tmp/strategi-run
node lab/trials.cjs /tmp/strategi-run/trials.jsonl
node lab/trials.cjs /tmp/strategi-run/delayed.jsonl http://127.0.0.1:5198 --delayed
node lab/trial-visual.cjs > /tmp/strategi-run/visual.json
node lab/trial-report.cjs /tmp/strategi-run
LAB_GPU=1 CHROMIUM=/usr/bin/google-chrome-stable node lab/run.cjs /tmp/strategi-run/intel.jsonl P00,P06,P07
CHROMIUM=/usr/bin/google-chrome-stable node lab/worker-check.cjs > /tmp/strategi-run/worker.json
```

Untuk membuat ulang atlas saja, gunakan `bash lab/bake.sh /lokasi/video-factory` dengan lingkungan JJ yang sudah disiapkan. Perintah ini mengganti lampu.png dan lampu.json di lab.
