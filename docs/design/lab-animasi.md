# Memilih efek Canvas 2D untuk HP kelas bawah

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../canvas-2d.md).

Gunakan hasil ini untuk memilih teknik yang layak dicoba di fitur berikutnya. Di Learn, teks, kontrol, dan kesimpulan adegan tetap dapat dibaca tanpa animasi. Lihat juga [aturan interaksi Canvas 2D](../canvas-2d.md).

## Apa yang dicoba

Simulasi Chromium headless 152.0.7977.82 pada Intel Core i5-13500HX. Layar 360 × 740 piksel CSS, DPR 2, sentuh aktif, mode Normal dengan target 30 fps. Kecuali uji skala 1×, canvas 540 × 1110 piksel di belakang teks dan kontrol HTML. Perlambatan CPU tetap 14,28× diambil dari [pengukuran P04](mobile.md#sesudah-p04). Tidak ada kalibrasi ulang pada sesi ini. GPU, tekanan memori, panas dan baterai HP fisik belum diuji.

Setiap pasangan dijalankan bergantian tiga kali per cara di halaman baru. Urutan pertama dibalik tiap putaran. Setiap sel adalah median dari tiga nilai yang dihitung per pemutaran 10 detik. Angka gambar/dtk menghitung interval antarawal penggambaran terhadap lama putar. Jeda p95 menunjukkan batas yang mencakup 95% jeda antarawal penggambaran. Kolom terakhir menghitung berapa kali jeda melampaui 50 ms dalam satu pemutaran. Ini proksi kerja pemutar. Browser masih bisa melewatkan presentasi frame.

| Adegan | Cara | Gambar/dtk | Jeda p95 (ms) | Jeda >50 ms |
|---|---|---:|---:|---:|
| Glitch | 12 salinan dari canvas aktif | 19,3 | 246,1 | 19 |
| Glitch | Satu salinan area ke canvas terpisah | 27,7 | 47,7 | 8 |
| Cahaya | Enam blur per gambar | 1,6 | 710,0 | 17 |
| Cahaya | Enam gambar cahaya siap pakai | 20,2 | 63,1 | 74 |
| Piksel | Konteks biasa | 11,3 | 117,0 | 115 |
| Piksel | Konteks dengan `willReadFrequently` | 10,7 | 146,9 | 109 |
| Piksel, uji skala | 540 × 1110 | 11,8 | 127,6 | 119 |
| Piksel, uji skala | 360 × 740 | 23,9 | 54,9 | 22 |


## Cara memakai hasil

1. **Cahaya yang hanya berpindah.** Gambar setiap cahaya sekali ke canvas kecil, lalu gunakan `drawImage` untuk memindahkannya. Median naik dari 1,6 ke 20,2 gambar/dtk. Jeda p95 masih 63,1 ms, sehingga target 30 fps belum tercapai. Pada perangkat lambat, kandidat berikutnya adalah mengurangi jumlah lampu. Perubahan jumlah lampu belum diuji di sini.
2. **Glitch yang memindahkan banyak potongan.** Ambil satu salinan rentang baris yang dipakai pada frame itu. Semua potongan membaca dari salinan yang sama. P95 turun dari 246,1 ke 47,7 ms. Cocok ketika setiap potongan seharusnya membaca gambar awal. Jika hasil potongan pertama harus terlihat oleh potongan berikutnya, teknik ini mengubah hasil.
3. **Gelombang warna seluruh layar.** Jangan mengaktifkan `willReadFrequently` sebagai bawaan semua adegan. Dalam tiga pasang pengukuran ini hasilnya bervariasi dan median p95 justru naik. [MDN menjelaskan opsi konteks 2D](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext) dan konsekuensi menggambar lewat perangkat lunak saat sering membaca data piksel.
4. **Uji skala terpisah.** Buka `/lab.html?scale=1`, pilih Normal kemudian adegan 8. Skala 1× memproses 266.400 piksel per frame, turun dari 599.400 piksel pada 1,5×. Efek masih meliputi layar penuh. Median naik dari 11,8 ke 23,9 gambar/dtk, dengan p95 turun dari 127,6 ke 54,9 ms. Detail gambar dapat menjadi lebih lunak, sedangkan teks HTML tetap mengikuti resolusi layar. Bandingkan dua baris uji skala saja karena pasangan ini diukur pada waktu yang berbeda.

Gunakan p95 bersama frekuensi dan jumlah sampel. Saat blur langsung hanya sempat menggambar belasan kali, jumlah jeda di atas 50 ms juga terbatas. Kolom hitungan mentah saja dapat memberi kesan yang terbalik.


## Biaya yang pindah ke awal

Enam gambar cahaya dibuat saat variasi dinyalakan dan dibuat ulang ketika resolusi berubah. Ukuran kotak mencakup ekor blur. Setiap frame berikutnya hanya memindahkan gambar dan menggambar titik inti. Waktu penyiapan awal berada di luar pengukuran putar. Jangan membuat cache baru setiap frame. Saat dipakai di fitur lain, buang cache saat layar ditutup dan buat ulang jika ukuran, warna atau bentuk berubah. [MDN tentang menggambar objek berulang ke canvas terpisah](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas) menjelaskan teknik ini.

Perkiraan dari kode, memakai empat byte per piksel RGBA pada konfigurasi 540 × 1110.

| Buffer | Ukuran | Perkiraan |
|---|---|---:|
| Enam cahaya | Enam kotak bersisi 172, 184, 196, 208, 220 dan 232 piksel | 966 KiB |
| Salinan area glitch | 540 × 347 piksel | 732 KiB |
| Satu ImageData seluruh layar | 540 × 1110 piksel | 2,29 MiB |

Ini hanya ukuran data piksel. Browser dapat memegang salinan tambahan. Angka ini tidak mengukur RAM atau VRAM puncak. Cache cahaya dan salinan glitch bisa sama-sama tertahan jika pelajar berganti adegan di lab.

## Sebelum dipakai di fitur berikutnya

- Tentukan bagian mana yang harus bergerak agar penjelasan terbaca. Pertahankan dialog dan hasil akhir saat gerak dimatikan. Hitung posisi dari [timestamp requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) agar penurunan fps tidak memperpanjang cerita.
- Bandingkan di adegan yang sama, pada durasi, DPR dan ukuran bitmap yang sama. Rekam juga biaya masuk layar dan respons tombol. Bila targetnya 30 fps, satu interval ideal sekitar 33,3 ms. Periksa jeda panjang selain rata-rata.
- Pada HP fisik, coba mulai saat cache kosong, ulangi sesudah cache terisi, lalu ganti orientasi dan kualitas. Amati input yang tertunda, memori setelah beberapa putaran, suhu dan konsumsi daya. Ini rencana validasi.
- Dugaan lanjutan untuk efek warna di sebagian layar adalah membaca hanya area yang berubah. Lab piksel sengaja memproses seluruh bitmap. Penghematan dari pembatasan area belum diukur.

## Reproduksi

Dari apps/learn, jalankan Vite di port 5198 lalu buka `/lab.html`. Adegan 6 dan 7 punya tombol untuk menukar implementasi. Untuk mengaktifkan petunjuk baca piksel buka `/lab.html?read` sebelum memilih adegan 8. Pada satu canvas, pengaturan konteks dipilih saat konteks pertama kali dibuat.

```sh
node benchmark-lab.cjs http://127.0.0.1:5198/lab.html pasangan.jsonl 14.28 5,6,7 pairs
node benchmark-lab.cjs http://127.0.0.1:5198/lab.html skala.jsonl 14.28 7 scale
```

Gunakan nama berkas baru tiap kali. Indeks pada perintah dan JSONL mulai dari nol. Nomor di layar dan CSV mulai dari satu. Kolom cached pada JSONL menandai varian kedua tiap pasangan, termasuk opsi baca piksel atau batas skala 1×. Lihat [rekap 51 pemutaran](lab-animasi.csv).

## Pengukuran awal pada CPU 6×

Chromium headless 152.0.7977.82 di Intel Core i5-13500HX, viewport 360 × 640 piksel CSS, DPR 2, emulasi mobile dan sentuh, perlambatan CPU 6× lewat CDP. Satu pemutaran 10 detik per kombinasi di halaman baru. Urutan kualitas digilir. Mulai setelah font dan gambar siap. Teks dan kontrol HTML berada di atas canvas. Mode piksel memproses semua piksel canvas setiap gambar.

Hemat menargetkan 24 fps pada 360 × 640, Normal 30 fps pada 540 × 960, Tinggi 60 fps pada 720 × 1280. Adegan partikel menggambar 192, 448 dan 768 titik. Adegan cahaya memakai enam lapisan blur dan transparansi.

Setiap sel berisi gambar ulang per detik dan jeda p95 dalam milidetik. Jeda p95 berarti 95% jeda antargambar tidak melebihi nilai tersebut. Frekuensi dihitung dari jumlah interval antar-panggilan clearRect dibagi durasi sampai akhir adegan. Pengukuran ini tidak memastikan frame ditampilkan oleh GPU. CPU yang diperlambat tidak meniru GPU, RAM, panas atau baterai HP fisik.

| Adegan | Hemat | Normal | Tinggi |
|---|---:|---:|---:|
| Dialog dan ekspresi | 24,0 / 51,4 | 30,0 / 34,8 | 53,5 / 23,3 |
| Infografik bergerak | 24,0 / 51,0 | 30,0 / 34,9 | 59,4 / 18,7 |
| Kamera, zoom dan pan | 24,0 / 50,8 | 30,0 / 34,5 | 59,8 / 18,1 |
| Sprite dan paralaks | 24,0 / 50,8 | 30,0 / 34,4 | 59,8 / 18,1 |
| Ratusan partikel | 24,0 / 50,8 | 29,9 / 48,3 | 44,6 / 32,7 |
| Glitch dan layar tabung | 24,0 / 51,2 | 22,9 / 118,5 | 43,4 / 112,4 |
| Blur, cahaya dan transparansi | 11,7 / 98,1 | 5,4 / 204,0 | 2,7 / 408,4 |
| Piksel seluruh layar | 24,0 / 50,9 | 29,6 / 44,7 | 22,0 / 68,9 |


Untuk mengulang, nyalakan Vite Learn di port 5198, lalu dari apps/learn jalankan perintah di bawah. Gunakan nama keluaran baru setiap kali karena skrip menambahkan satu baris per sampel.

```sh
node benchmark-lab.cjs http://127.0.0.1:5198/lab.html hasil.jsonl 6 7,6,4,5,0,1,2,3
```
### Pembanding untuk adegan 7

Kondisi sama, dengan enam cahaya digambar ke bitmap terpisah sebelum pemutaran dan digunakan ulang. Pengukuran hanya mencakup pemutaran. Menyimpan bitmap menambah kebutuhan memori. Untuk mengulang gunakan argumen akhir `6 6 cache` sesudah nama keluaran.

| Kualitas | Gambar ulang per detik | Jeda p95 (ms) |
|---|---:|---:|
| Hemat | 24,0 | 51,2 |
| Normal | 29,8 | 34,7 |
| Tinggi | 50,4 | 23,0 |


Angka ini berasal dari satu percobaan per konfigurasi. Pembacaan piksel, glitch dan lapisan cahaya layak diperiksa lagi pada HP fisik sebelum menentukan setelan bawaan. Pengujian ini tidak memakai engine JJ native.
