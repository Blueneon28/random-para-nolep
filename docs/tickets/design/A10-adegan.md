# A10 · Mana foto Moci?

> Kode dan halaman labnya ada di cabang lokal `desain/A10`, tidak di `main`. Cara membukanya di [panduan Canvas 2D](../../canvas-2d.md).

Prototipe di `apps/learn/adegan.html`. Buka `/adegan.html` lewat Vite Learn. Klik Putar dan ubah kondisi server sebelum detik kelima. Hasil muncul di dialog dan gambar. Mode kurangi gerakan langsung memperlihatkan hasil.

## Pengukuran browser sebelum ada pilihan kualitas

Chromium headless, viewport 320 × 568 piksel CSS, DPR 2, lebar tampilan canvas 290 piksel CSS. Satu pemutaran lokal 10 detik per versi, server menyala. Hitung panggilan clearRect sesudah halaman siap hingga tombol Ulangi muncul. Setiap penggambaran memanggil clearRect sekali.

| Versi | Ukuran bitmap | Gambar ulang |
| --- | --- | --- |
| Awal | 1600 × 600 | 601 |
| Resolusi adaptif dan sasaran 30 fps | 584 × 219 | 301 |

Uji dua hasil cerita, jeda, lanjut, Enter dan kurangi gerakan di Chromium pada 320 × 568 dan 1000 × 710. Belum ada pengukuran HP fisik, konsumsi daya, atau perbandingan dengan pemutaran video.

## Hasil sementara bun run cek

Dihentikan atas permintaan pengguna. Pemeriksaan akhir ditunda.

```text
LOLOS tautan di 1 dokumen (0.0 dtk)
LOLOS tsc (0.4 dtk)
LOLOS bun test (4.3 dtk)
LOLOS main materi: isi, struktur, alamat, jarak, layar, periksa-ai, online, bengkel (sudah lolos di df5050f, 45 dtk nggak diulang)
LOLOS instruksi di atas jawaban (sudah lolos di df5050f, 46 dtk nggak diulang)
LOLOS main materi: penjawab (sudah lolos di e5a9e38, 19 dtk nggak diulang)
LOLOS main materi: ramai (sudah lolos di 2c41e69, 27 dtk nggak diulang)
LOLOS main komik: 48 materi (sudah lolos di df5050f, 52 dtk nggak diulang)
LOLOS skill tree: progres telat datang, isi panel muat (sudah lolos di 2c41e69, 18 dtk nggak diulang)
LOLOS poster akun, terkunci, tamat, ujian dan proyek (sudah lolos di 2c41e69, 18 dtk nggak diulang)
LOLOS akun, admin, catatan dan pengaturan (sudah lolos di 2c41e69, 33 dtk nggak diulang)
LOLOS cacat audit visual (sudah lolos di 2c41e69, 32 dtk nggak diulang)
LOLOS formulir akun (sudah lolos di e5a9e38, 3 dtk nggak diulang)
LOLOS materi diunduh saat dibuka (sudah lolos di e5a9e38, 2 dtk nggak diulang)
LOLOS tombol kembali di tengah materi, tes ulang dan ujian (sudah lolos di e5a9e38, 3 dtk nggak diulang)
LOLOS tes ulang pendek: dihitung, dibantu, ditinggal (sudah lolos di e5a9e38, 2 dtk nggak diulang)
LOLOS skill tree digeser, dizoom, dibuka-tutup (sudah lolos di df5050f, 52 dtk nggak diulang)
LOLOS papan latihan: terjangkau, terbaca, axe (sudah lolos di 0d4641a+, 66 dtk nggak diulang)
LOLOS keadaan latihan (sudah lolos di df5050f, 37 dtk nggak diulang)
LOLOS semua layar: rebah, zoom, 280 px, huruf browser, keyboard, warna paksa (sudah lolos di e5a9e38, 19 dtk nggak diulang)
```

## Pemutar dengan tiga pilihan kualitas

`mesin-canvas.js` mengatur waktu, resolusi dan jadwal gambar. `adegan.js` mengatur cerita, kamera dan efek. Hemat menargetkan 24 fps pada skala maksimal 1×, Normal 30 fps pada 1,5× dan Tinggi 60 fps pada 2×. Pilihan awal Hemat untuk browser yang melaporkan paling banyak empat prosesor logis, selain itu Normal. Pilihan manual disimpan di browser.

Pratinjau Chromium 320 × 568 DPR 2, lewat Vite dan berkas offline, menunjukkan lebar bitmap 290, 435 dan 580 piksel saat berganti kualitas di tengah pemutaran. Waktu adegan terus maju. Angka fps adalah target. Unit test versi ini ditunda.

## Lab animasi

Buka `/lab.html` dari Vite Learn untuk memilih satu dari delapan adegan. [Hasil 51 pemutaran dan cara mengulang](../../design/lab-animasi.md) memisahkan pengukuran 6×, perbandingan berpasangan 14,28× dan rencana uji HP fisik. Pemeriksaan ini khusus lab. Unit test dan pemeriksaan akhir tetap ditunda.

## Moci mengirim foto

[Protokol dan rekaman](../../design/kirim.md) untuk tujuh konfigurasi kumulatif. Buka `/kirim.html` di Vite Learn. Pemeriksaan browser meliputi pembacaan piksel terpisah, pemilihan kualitas, kuis, tampilan 320/360/1200 piksel dan versi offline. Simulasi saja. Unit test dan pemeriksaan sebelum commit masih ditunda.

Pengukuran ulang mode 6 dan 7 meliputi enam pemutaran dan 351 perbandingan RGBA identik. Lihat bagian lonjakan gambar pertama di rekaman yang sama. Pemeriksaan unit tetap ditunda.

## Disimpan

Pada 29 Desember 2026 Bryan meminta panduan, aturan di `AGENTS.md`, dan hasil pengukurannya masuk `main`. Kode lab dan prototipenya tetap di cabang `desain/A10`, karena belum ada materi yang memakainya. Bagian panduan yang berubah sejak M10 disesuaikan dengan `glitch.ts` yang sekarang. Unit test kode lab dan pengukuran di HP fisik belum ada.
