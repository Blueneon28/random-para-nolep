# Memilih teknik cahaya, gelombang warna dan glitch

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../canvas-2d.md).

Ada 24 teknik di lab dan 87 pemutaran terpilih. Semuanya memakai adegan Moci berdurasi sepuluh detik. Hasil ini bahan desain untuk fitur berikutnya. Belum ada pengukuran pada HP fisik.

Buka `/optimasi.html` di Vite Learn. Pilih teknik, tekan Bandingkan, lalu geser batas kiri dan kanan sambil menjeda gambar. Untuk melihat beban satu teknik, matikan Bandingkan. Angka simulasi berasal dari [rekap pengukuran](canvas-ekstrem.csv), terpisah dari penghitung pratinjau langsung.

## Pilihan untuk prototipe berikutnya

1. **Cahaya bergerak dengan bentuk tetap.** Mulai dari G02. Simpan gambar setiap lampu pada 50% lebar dan tinggi, lalu pindahkan dengan drawImage. Hasilnya 29,5 gambar/dtk dengan buffer tambahan 242 KiB. Tidak ada piksel dengan selisih kanal di atas 8 dari delapan cuplikan. Coba G03 saat memori lebih sempit. Buffer turun ke 62 KiB dan 0,40% piksel melewati ambang tadi. G04 unggul tipis dalam frekuensi, tetapi median penyiapannya 400 ms. G08 menggabungkan beberapa optimasi dan justru turun ke 24,4 gambar/dtk.
2. **Gelombang dengan dua warna alternatif.** P09 menyimpan dua versi aset dan memotong tampilannya mengikuti batas gelombang. Median 28,7 gambar/dtk, dengan selisih kanal di atas 8 pada 0,058% piksel dan buffer ekstra sekitar 5,28 MiB. Cocok untuk desain ini. Untuk operasi yang perlu memproses setiap piksel, uji shader P07 pada perangkat sasaran. Saat WebGL tidak tersedia, P01 memberi hasil identik dengan acuan pada sampel. P05b mengorbankan ketajaman dan bervariasi dari 16,0 sampai 28,8 gambar/dtk.
3. **Glitch berulang.** T02 menyusun pita dari aset tanpa membaca layar aktif, dengan 732 KiB buffer tambahan. Ketiga putaran mencapai setidaknya 28,3 gambar/dtk. T03 juga menyimpan garis dan mencapai 30,0 gambar/dtk dengan jeda p95 36,9 ms. Pilih T03 bila tambahan sekitar 3 MiB dapat diterima dan pergeseran tipis garis tidak mengganggu. Pertahankan T02 jika rupa garis perlu lebih dekat ke acuan.
4. **Jangan memilih worker dari angka FPS saja.** P06 tampak sangat cepat dan mempertahankan warna. Namun uji kontrol di bawah menunjukkan worker tidak mendapat perlambatan CPU yang setara. Uji langsung di HP sebelum mengambil keputusan.

## Batas simulasi worker

Pada Chromium yang sama, ukur loop perubahan warna empat kali pada buffer 540 × 1110. Sesudah enam pemanasan, lima pengukuran per kondisi memberi median berikut.

| CPU | Thread utama | Dedicated worker |
|---|---:|---:|
| 1× | 4,4 ms | 3,8 ms |
| 14,28× | 54,0 ms | 4,0 ms |

Angka worker menjelaskan perilaku sesi pengujian ini saja. Data respons sentuhan juga dipengaruhi antrian event dan proses otomasi. Pengukuran berikutnya yang berguna adalah membandingkan P06, P07 dan P09 pada HP fisik yang sama dengan mode baterai, suhu awal dan durasi yang tercatat.

## Hasil per teknik

Median tiga putaran per teknik di Chromium. Rentang menampilkan nilai terendah hingga tertinggi. P95, persiapan dan tap memakai milidetik. Estimasi buffer tambahan dibulatkan ke atas dalam KiB. Beda RGB memakai skala 0–255. Nilai di bawah 0,005 bisa tampil sebagai 0,00.

### Cahaya

| Teknik | Gbr/dtk | Rentang | p95 | Persiapan | Tap p95 | KiB | Beda RGB |
|---|---:|---:|---:|---:|---:|---:|---:|
| G00 Blur langsung | 1,6 | 1,6–1,8 | 697,2 | 75,5 | 2229,3 | 0 | 0,00 |
| G01 Cache per lampu | 28,4 | 28,4–29,2 | 43,7 | 158,0 | 89,7 | 967 | 0,08 |
| G02 Cache 50% | 29,5 | 28,6–29,8 | 42,6 | 111,4 | 163,5 | 242 | 0,08 |
| G03 Cache 25% | 29,5 | 28,8–30,0 | 43,1 | 99,8 | 97,9 | 62 | 0,34 |
| G04 Atlas | 29,7 | 27,6–30,0 | 40,7 | 400,2 | 129,5 | 1284 | 0,08 |
| G05 Lapisan 50% | 20,3 | 19,8–21,4 | 60,1 | 137,1 | 148,7 | 1552 | 0,09 |
| G06 Lapisan 12 fps | 26,8 | 22,1–28,1 | 58,5 | 159,0 | 213,8 | 3308 | 1,72 |
| G07 Gradien radial | 28,4 | 28,4–29,9 | 50,0 | 73,6 | 112,4 | 0 | 1,23 |
| G08 Atlas 50%, lapisan 25% pada 12 fps | 24,4 | 24,1–26,2 | 47,4 | 144,7 | 103,7 | 473 | 1,72 |

### Gelombang warna

| Teknik | Gbr/dtk | Rentang | p95 | Persiapan | Tap p95 | KiB | Beda RGB |
|---|---:|---:|---:|---:|---:|---:|---:|
| P00 RGBA | 16,1 | 13,7–18,2 | 71,2 | 135,4 | 280,2 | 2342 | 0,00 |
| P01 Uint32 + tabel | 18,9 | 15,6–20,0 | 67,2 | 135,2 | 321,0 | 2342 | 0,00 |
| P02 Tabel hijau | 17,5 | 12,5–18,5 | 99,5 | 193,0 | 308,1 | 2342 | 0,00 |
| P03 Wilayah berubah | 20,9 | 15,7–24,6 | 60,6 | 190,0 | 251,8 | 7029 | 0,00 |
| P04 Cache sumber CPU | 9,8 | 6,2–10,2 | 125,0 | 231,7 | 465,1 | 5047 | 0,01 |
| P05 Skala 50% | 18,7 | 13,5–20,2 | 72,9 | 101,2 | 235,5 | 1171 | 1,73 |
| P05b Skala 25% | 26,7 | 16,0–28,8 | 55,7 | 83,2 | 230,6 | 294 | 3,15 |
| P06 Worker | 29,9 | 29,0–30,0 | 39,4 | 106,2 | 33,4 | 9725 | 0,00 |
| P07 Shader | 20,4 | 16,9–22,2 | 61,5 | 263,6 | 201,3 | 5042 | 0,01 |
| P08 Cache + wilayah berubah | 18,7 | 18,4–20,5 | 65,2 | 226,8 | 228,2 | 5047 | 0,01 |
| P09 Klip dua versi | 28,7 | 25,4–30,0 | 47,0 | 221,2 | 133,9 | 5402 | 0,01 |

### Glitch

| Teknik | Gbr/dtk | Rentang | p95 | Persiapan | Tap p95 | KiB | Beda RGB |
|---|---:|---:|---:|---:|---:|---:|---:|
| T00 Salin layar | 20,5 | 18,9–22,3 | 199,9 | 239,3 | 581,5 | 0 | 0,00 |
| T01 Salin pita | 28,7 | 23,7–30,0 | 46,3 | 136,3 | 118,2 | 732 | 0,00 |
| T02 Pita dari aset | 28,4 | 28,3–30,0 | 47,3 | 100,9 | 101,1 | 732 | 0,00 |
| T03 Pita + garis | 30,0 | 29,7–30,0 | 36,9 | 103,1 | 63,9 | 3089 | 0,85 |

## Google Chrome dan Chromium

Uji perintah yang sama pada dua versi browser. SwiftShader menjalankan WebGL di CPU. Kolom renderer untuk WebGL diambil dari P07. P00 adalah acuan baca dan tulis piksel di canvas 2D, sedangkan P09 memakai klip di canvas 2D. Nama renderer WebGL tidak membuktikan jalur raster per operasi Canvas 2D. Pengujian ini berurutan pada host yang juga dipakai pekerjaan lain. Selisih kecil tidak menetapkan browser yang lebih cepat.

| Browser | WebGL | Teknik | Gbr/dtk | p95 (ms) |
|---|---|---|---:|---:|
| Chromium 152.0.7977.82 | SwiftShader | P00 | 16,1 | 71,2 |
| Chromium 152.0.7977.82 | SwiftShader | P07 | 20,4 | 61,5 |
| Chromium 152.0.7977.82 | SwiftShader | P09 | 28,7 | 47,0 |
| Google Chrome 153.0.8010.36 | Intel UHD | P00 | 11,9 | 90,4 |
| Google Chrome 153.0.8010.36 | Intel UHD | P07 | 30,0 | 36,5 |
| Google Chrome 153.0.8010.36 | Intel UHD | P09 | 30,0 | 35,9 |
| Google Chrome 153.0.8010.36 | SwiftShader | P00 | 16,4 | 70,0 |
| Google Chrome 153.0.8010.36 | SwiftShader | P07 | 21,1 | 53,8 |


## Apa yang dibandingkan

Semua teknik memakai Moci yang bergerak vertikal dan latar kota dari aset yang sama. Keduanya disiapkan sebelum pencatatan. Angka di sini tidak dibandingkan langsung dengan [pengujian delapan adegan sebelumnya](lab-animasi.md) karena pemutar, cara menggambar latar, dan titik pengambilan waktu berbeda.

- **Simulasi.** Chromium 152.0.7977.82 headless, CPU diperlambat 14,28× melalui CDP pada Intel Core i5-13500HX. Angka ini mengikuti eksperimen P04 di laptop yang sama tanpa kalibrasi ulang. Jendela 360 × 740 piksel CSS, DPR 2, sentuh aktif. Target 30 gambar per detik pada bitmap 540 × 1110, kecuali buffer efek P05 dan P05b yang diperkecil sebelum ditampilkan kembali.
- **Urutan.** Tiga pemutaran 10 detik per teknik di halaman baru. Urutan kedua dibalik dan urutan ketiga digeser. Tidak ada dua sampel animasi yang diukur bersamaan. Pengukuran G01 dan G02 putaran pertama serta G08 putaran ketiga diulang untuk menghindari pekerjaan pratinjau atau identifikasi renderer di sekitar pemutaran. Ringkasan memakai hasil pengulangan tersebut. Sampel asli tetap tersedia di arsip.
- **Waktu.** Pemutar menunggu requestAnimationFrame, melewati jatah yang terlambat dan menghitung posisi dari waktu. Interval dihitung setelah pengiriman perintah menggambar selesai di JavaScript, termasuk waktu menunggu worker pada P06. Untuk tiap putaran, jumlah interval dibagi lama pemutaran aktual. Angka ini tidak mengukur kapan GPU selesai atau gambar tampil di panel HP. Jeda p95 dan p99 adalah persentil per putaran, kemudian diambil median. Jika sampel hanya belasan gambar, p99 dapat sama dengan jeda terpanjang.
- **Respons.** Lima sentuhan melalui Playwright dijadwalkan per putaran. Latensi dihitung dari cap waktu peristiwa ke awal handler pointerdown. Nilai p95 menggabungkan semua sentuhan untuk satu teknik. Sampel kecil, p95 dari 15 sentuhan sama dengan nilai terburuk. Tidak mencakup waktu sampai perubahan terlihat di layar. Angka nol pada jumlah gambar yang hilang berarti interval mencapai target menurut pencacah, bukan bukti bahwa semua gambar tampil.
- **Persiapan dan memori.** Waktu persiapan dari pembuatan efek sampai penyerahan gambar pertama setelah aset siap. Buffer ekstra dihitung dari kapasitas bitmap atau array yang dialokasikan untuk efek. Kota dan Moci memakai 2.765.328 byte bersama dan canvas keluaran memakai 2.397.600 byte. Ketiganya tidak termasuk kolom ekstra. Angka tidak mencakup semua salinan sementara, overhead browser, kompilasi tertunda atau alokasi internal GPU. Jangan membacanya sebagai RAM atau VRAM puncak.
- **Visual.** Pengukuran terpisah dari waktu, di Chromium. Delapan posisi pada detik 0,17, 0,47, 1,81, 2,57, 3,63, 5,28, 7,19 dan 9,78. Bandingkan piksel bitmap penuh terhadap G00, P00 atau T00. Beda RGB adalah rata-rata selisih absolut tiap kanal pada skala 0–255. Persentase beda di CSV menghitung piksel dengan setidaknya satu kanal berbeda lebih dari 8. Latar yang sama bisa mengecilkan rata-rata. Lihat juga kacamata, tepi gelombang dan lampu menggunakan mode Bandingkan. Delapan cuplikan tidak menilai kelancaran gerak.
- **HP fisik.** Belum diukur. Simulasi tidak mewakili biaya GPU mobile, suhu, RAM, baterai, compositor atau perilaku mode hemat daya. Coba satu HP sasaran sebelum menentukan kualitas bawaan.

## Peta teknik

| Kode | Yang berubah | Batas perbandingan |
|---|---|---|
| G00–G03 | Enam blur langsung, lalu cache 100%, 50% dan 25% per sumbu | Buffer lebih kecil dapat mengubah tepi |
| G04 | Enam gambar cahaya di satu atlas | Ada ruang kosong antarubin |
| G05–G06 | Lapisan separuh resolusi atau lapisan resolusi penuh pada 12 fps | Inti lampu dan karakter tetap mengikuti pemutar 30 fps |
| G07–G08 | Gradien radial, lalu kombinasi atlas 50% dan lapisan 25% pada 12 fps | Aproksimasi bentuk atau waktu |
| P00–P02 | RGBA, Uint32Array dengan tabel, atau tabel saja | P01 untuk susunan little-endian dengan keluaran buram penuh. Pada big-endian dipakai jalur tabel |
| P03 | Hitung ulang area karakter dan gelombang | Tetap membaca seluruh bitmap. Wilayah tulis berupa satu persegi pembatas |
| P04 | Simpan piksel sumber lalu gabung sendiri di CPU | Pembulatan alfa bisa berbeda |
| P05, P05b | Setengah dan seperempat lebar serta tinggi | Masing-masing memproses 25% dan 6,25% jumlah piksel |
| P06 | Worker, OffscreenCanvas dan satu ImageBitmap dalam perjalanan | Pemutar menunggu balasan sebelum mengirim gambar berikutnya |
| P07 | Fragment shader WebGL 2, lalu salin ke Canvas 2D | Angka mencakup penyerahan salinan ke Canvas 2D |
| P08 | Cache sumber, tabel dan wilayah berubah | Masih menghitung warna di CPU |
| P09 | Pilih dua versi aset yang sudah diwarnai dengan satu jalur klip | Tiruan visual khusus efek dua keadaan. Tidak memproses seluruh piksel setiap frame |
| T00–T03 | Salin layar 12 kali, satu salinan pita, pita dari aset, atau pita dan pola garis siap pakai | T03 membulatkan posisi garis ke piksel perangkat |

## Mengulang pengukuran

Jalankan dari apps/learn dalam worktree A10. Skrip memerlukan Chromium, Playwright Core dan untuk pembanding kedua Google Chrome. Jalankan satu per satu pada mesin yang sedang senggang. Gunakan folder keluaran baru. Skrip melewati pasangan teknik dan putaran yang sudah tercatat. Untuk pratinjau dan perbandingan visual, jalankan Vite Learn pada port 5198.

```sh
mkdir -p /tmp/moci-run
node lab/run.cjs /tmp/moci-run/raw.jsonl G00,G01,G02,G03,G04,G05,G06,G07,G08
node lab/run.cjs /tmp/moci-run/pixel.jsonl P00,P01,P02,P03,P04,P05,P05b,P06,P07,P08,P09,T00,T01,T02,T03
CHROMIUM=/usr/bin/google-chrome-stable LAB_GPU=1 node lab/run.cjs /tmp/moci-run/intel.jsonl P00,P07,P09
CHROMIUM=/usr/bin/google-chrome-stable node lab/run.cjs /tmp/moci-run/chrome.jsonl P00,P07
node lab/worker-check.cjs > /tmp/moci-run/worker.json
node lab/visual.cjs > /tmp/moci-run/visual.json
node lab/report.cjs /tmp/moci-run /tmp/moci-run/summary.csv
```

Lihat kolom renderer di JSONL P07 sebelum menamai hasil GPU. `LAB_GPU=1` meminta akselerasi melalui ANGLE OpenGL. Ketersediaan perangkat keras tergantung mesin. Lab bisa dimuat di `/optimasi.html?mode=P07` dan teknik bisa dipilih lewat menu. Jalankan `node lab/report.cjs /tmp/moci-run /tmp/moci-run/summary.csv lab/results.js` hanya jika hasil di halaman perlu diganti.
