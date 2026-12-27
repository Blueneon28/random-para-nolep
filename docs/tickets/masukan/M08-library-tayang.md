# M08 · Library ikut tayang

**Status** · Gabungan `desain/L07` dan M01 sampai M07. Tayang 27 Desember 2026, 19.05, halaman dan API dari `8985178`.

Bryan meminta Library ikut di rilis ini pada 27 Desember 2026. Tinjauan editor kedua untuk L04 dan tinjauan komik L05 belum ada.

## Yang berubah

- Menu, rute `#/library`, dan tautan buku di ensiklopedia sekarang juga ada di hasil build.
- Tiga buku yang baru berisi pembukaan (Bulan, Kota Tanpa Sinyal, Perpustakaan Terakhir) menyebut **Cuplikan** di pratinjaunya. Sebelumnya pembaca baru tahu di halaman terakhir.
- `tests/library.cjs` membuka semua buku di hasil build, dan `cek` menjalankannya kalau berkas library berubah. Sebelum ini tidak ada tes yang membuka Library, jadi `cek --semua` lolos tanpa memeriksanya.

- Menu jadi lima baris untuk yang punya tes ulang. Di laptop setinggi 600 sampai 730 piksel judul dan baris terakhir terpotong, dan di HP yang direbahkan LIBRARY tidak bisa dicapai penuh. Barisnya sekarang lebih rapat kalau ada lima, dan layar pendek bisa digulir. Menu empat baris di layar tegak dan laptop tidak berubah.
- `visual-defects.cjs` mengukur menu lima baris di delapan ukuran. Dengan CSS lama ia menemukan 18 cacat, sekarang 0.

## Cek pertama

`cek --semua` di `3c0da3b`: 32 pemeriksaan dalam 1.029 detik, tidak ada yang gagal, 19 jenis `BEDA`.

- 16 jenis di `menu-ulang / catatan`: langkahnya memilih baris terakhir, yang sekarang Library. Langkah itu sekarang memilih Catatanku.
- 3 jenis di `pohon-siap-proyek`, satu tombol, `opacity: 0`. Kode peta tidak berubah.

Memeriksa `BEDA` inilah yang memperlihatkan menu yang terpotong. Tidak ada tes yang mengukurnya.

## Sesudah menu diperbaiki

Cek penuh tidak diulang, atas permintaan Bryan. Berkas CSS yang berubah cuma dipakai menu, jadi yang diulang hanya yang menyentuhnya:

- Tata letak menu 61 dari 61, aksesibilitas `#/`, `semua-layar.cjs` 67 dari 67, `visual-defects.cjs` 63 tanpa cacat, `library.cjs`, `tsc`, `bun test` 358.
- Pembanding CSS untuk menu dan peta terhadap `4256d23`: 11 jenis `BEDA`, semuanya di menu dan disengaja. Tujuh untuk menu lima baris (tinggi baris, ukuran huruf, jarak), empat supaya layar pendek bisa digulir. `opacity` di peta tidak muncul lagi, jadi itu tombol yang tertangkap di tengah animasi.

## Diperiksa

- `tsc` dan `bun test` 358.
- `library.cjs` di 320 × 568 dan 1280 × 800. Terbukti bisa gagal: label cuplikan satu buku dihapus, tesnya berhenti di buku itu.
- `cargo test` di `apps/api`: 43 dari 43. Butuh `DATABASE_URL`, yang tidak ada di worktree baru.
- Alur akun dengan API tes: 17 lolos, 2 dilewati (HP fisik, dan email verifikasi yang memang tidak ada).

Belum: HP fisik, pembaca layar, Firefox, Safari, dan pemutaran video YouTube di buku Bulan.
