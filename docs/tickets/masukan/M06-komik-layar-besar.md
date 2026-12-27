# M06 · Komik di layar besar

Komik berhenti di 1130 × 680, jadi di 4K tanpa skala ia cuma 29% lebar layar dengan teks 16 px, dan di 1920 × 1080 sepertiga layar bawah kosong. Diminta Bryan sesudah melihat gambarnya.

## Yang diubah

- `Comic.module.css`: `zoom` bertahap 1,2 sampai 2,5 untuk `.play .comic`. Tiap tahap punya syarat lebar dan tinggi. Mulai 1420 × 900. Di bawah itu tidak ada yang berubah.
- Mulai ukuran yang sama komik ada di tengah layar, bukan menempel di atas.
- Kucing dan kerumunan di DASAR-02 digambar dengan piksel sebanyak ukuran sesudah diperbesar (`sharpness` di `comic/draw.ts`).

Baris `BEDA` yang diharapkan dari cek akhir batch: `zoom` di komik dan `align-content` di `main`, hanya di layar besar.

## Pemeriksaan

- `tsc` lolos, `bun test` 356 lolos.
- `komik.cjs` 48 dari 48, `penjawab.cjs`, `ramai.cjs`, `ulang.cjs`, `palet.cjs` dan `kembali.cjs` lolos.
- Lima materi diukur di 1366 × 768, 1280 × 800, 1440 × 900, 1920 × 950, 1920 × 1080, 2560 × 1300, 2560 × 1440, 3840 × 2030, 3840 × 2160 dan 1080 × 1920: tidak melebar, tombol dan kotak soal tidak keluar layar, kucing tidak buram.
- Arti istilah dan layar langkah sebelumnya dilihat di 1920 × 1080.
- Belum: Firefox dan Safari, layar 4K sungguhan, dan `bun run cek --semua` (menunggu rilis bersama perpustakaan).

Bar atas tetap sebesar halaman lain. Monitor yang diputar tegak tidak ikut membesar, karena lebarnya tidak cukup.
