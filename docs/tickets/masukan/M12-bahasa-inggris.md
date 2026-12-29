# M12 · Bahasa Inggris

Halaman depan dan app belajar sekarang bisa dibaca dalam bahasa Inggris. Bahasa Indonesia tetap jadi bahasa awalnya.

## Yang berubah

- **Halaman depan:** `/en/` dan `/en/about/`, dengan tombol ID/EN di atas. Link ke app belajar membawa pilihan bahasanya.
- **App belajar:** tombol ID/EN di bilah atas, dan satu tombol di bilah materi. Di HP pilihannya ada di paling atas pengaturan, karena bilahnya sudah penuh. Saat ujian tidak ada tombolnya.
- **Isinya:** layar, semua materi dan komik, tes ulang, ujian, proyek, kamus, catatan, dan rak Library. Pilihannya disimpan di browser.
- **Mengganti bahasa di tengah latihan** tidak menghapus yang sudah diketik. Catatan lama ikut berganti bahasa.
- **Tetap Indonesia:** isi buku internet, sampul buku, dan nama di dalam contoh kode. Rak Library mengatakan bahwa bukunya baru ada dalam bahasa Indonesia.

Cara menulis konten baru ada di "Dua bahasa" di [frontend-architecture.md](../../frontend-architecture.md).

## CSS yang sengaja diubah

- `Top.module.css`: `.lang` dan `.langOne` baru, untuk tombol bahasa. Keduanya disembunyikan di layar sempit.
- `Board.module.css`, `Ujian.module.css`, `Terminal.module.css`: label yang ditulis lewat CSS mendapat versi Inggris, hanya saat `data-lang=en`. Aturan lamanya tidak berubah.

## Pemeriksaan

`bun run cek --semua` di laptop, pada 29 Desember 2026, dibandingkan dengan `438b907`. Dari 32 pemeriksaan, dua gagal dan satu `BEDA`.

- **Main materi web** kehabisan waktu tiap kali dijalankan bersama pemeriksaan lain. Dijalankan sendiri per kelompok, semua materinya lolos. Satu kelompok sempat gagal di `jarak` karena animasi kucingnya mengganti teks saat tes sedang membandingkan. Diulang, lolos.
- **Papan latihan** gagal di `isi` langkah 4 pada 360 × 740 dengan huruf besar: kursornya tertutup saat mengetik cerita. Kode asalnya gagal dengan angka yang sama, jadi bukan dari perubahan ini. Belum diperbaiki.
- **Main ujian** juga gagal di kode asal, tiga dari tiga kali, karena tesnya membaca pratinjau yang belum punya `body`. Tesnya diperbaiki dan sekarang lolos.
- **`BEDA`:** `margin-left` tombol pengaturan jadi 0, karena tombol bahasa ada di sebelahnya. Sisanya satu tampilan `riwayat-5` di 360 × 740 yang tombolnya terekam saat sudah aktif. Tiga ukuran lain sama. CSS tombol itu tidak diubah, jadi diduga soal waktu perekaman.
- Enam aturan `data-lang=en` tidak terbukti oleh pembanding, karena ia hanya membuka mode Indonesia.
- **Mode Inggris:** semua materi dimainkan sambil layarnya direkam dalam bahasa Inggris, lalu sisa teks Indonesia dibaca dan diterjemahkan. Menu, catatan, kamus, tes ulang, Library, pengaturan, dan satu materi dilihat di 393 × 760 dan 1366 × 768. Halaman depan juga. Tidak ada yang melebar.
- Sesudah itu `main` maju ke `bf32200` (Bagian 3 buku internet) dan digabungkan. Yang diulang: `tsc`, `bun test`, build kedua app, `library.cjs`, `muat.cjs`, `ujian.cjs`, dan layar mode Inggris. Semuanya lolos. `cek --semua` tidak diulang.
- Tes baru: `i18n.test.ts` gagal kalau ada kalimat materi tanpa bahasa Inggris. `tests/muat.cjs` memastikan paket Inggrisnya terunduh di hasil build.

## Belum

- HP fisik.
- Belum ada penutur asli yang membaca bahasa Inggrisnya.
- Jawaban API sungguhan dalam mode Inggris. `apps/api` tidak berubah.
- Langkah yang sudah selesai dan dibuka lagi tetap dalam bahasa saat dikerjakan.
