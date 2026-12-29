# Agen RPN

- Untuk audit performa, bedakan inspeksi kode, simulasi, pengukuran browser dan HP fisik. Tetapkan prioritas setelah reproduksi di browser dengan kondisi, satuan dan bukti yang jelas. Jika belum diukur, catat sebagai hipotesis.

- **Per tiket:** `bun test`, lalu tes tiap layar yang tersentuh, termasuk layar yang cuma ditambahi link atau satu baris. `bun run cek --rencana` menyebut tes mana saja itu tanpa menjalankannya, dan cara menjalankan satu tes ada di [tests/README.md](apps/learn/tests/README.md). Kalau `apps/api` berubah, tambah `bun run api:tes`. Tulis di tiket apa yang dijalankan, hasilnya, dan apa yang belum.
- **Akhir batch:** koordinator menjalankan `bun run cek --semua` sekali di hasil gabungan semua tiket, lalu menyalin hasil dan daftar yang belum dijalankan ke tiketnya. Tiket yang dikerjakan sendirian adalah batch berisi satu.
- **Kalau ada yang gagal:** perbaiki, lalu ulangi tes itu dan tes layar yang memakai berkas yang diperbaiki. Cek akhir batch diulang penuh hanya kalau perbaikannya menyentuh berkas bersama, seperti gaya di `src/styles`, `lib/progress.ts`, atau kerangka materi. Tulis di tiket apa yang diulang.
- Sebelum menambah tes, baca [docs/testing-efisien.md](docs/testing-efisien.md). Tes baru hanya untuk bug nyata yang lolos atau akibat yang besar.

## Tampilan dan kode

- Sebelum membuat animasi Learn, memilih renderer, atau mengoptimalkan efek untuk HP kelas bawah, baca [panduan Canvas 2D](docs/canvas-2d.md).
- Menyusun layar atau materi baru: baca "Putting a screen together" di [DESIGN.md](DESIGN.md). Pakai komponen yang sudah ada. Warna baru harus jadi token.
- Teks baru ditulis dalam dua bahasa di perubahan yang sama. Tempatnya ada di "Dua bahasa" di [docs/frontend-architecture.md](docs/frontend-architecture.md).
- Mengubah, memindahkan atau menghapus CSS: cek akhir batch membandingkan aturan yang menang dengan versi asal. Tulis di tiket apa yang sengaja diubah, supaya koordinator bisa menjelaskan tiap baris `BEDA`. Jangan membuat pembanding sendiri. Caranya di [styles/README.md](apps/learn/src/styles/README.md).
- Mencari bagian kode, atau bingung di mana menaruh sesuatu: mulai dari [docs/frontend-architecture.md](docs/frontend-architecture.md).

## Istilah teknis

Pelajar melihat bendanya dulu, lalu nama aslinya, dan sesudah itu hanya nama aslinya. Kamusnya satu, di `apps/learn/src/lib/istilah.ts`.

- Di naskah komik tulis `[queue]` pada kemunculan pertama di tiap bagian. App menampilkannya sebagai **queue/antrean** yang bisa ditap. Sesudahnya cukup `queue`.
- Sebelum bagian yang memperkenalkannya, pakai kata sehari-hari. Sesudahnya kata lamanya tidak dipakai lagi.
- Di materi web aturannya sekali per materi, mengikuti urutan `needs`. Kalimat biasa memakai `[css]`, dan di dalam JSX pakai `<Istilah word="CSS" />`.
- Istilah baru: tambahkan ke kamus dengan arti satu kalimat dan bagian yang memperkenalkannya. Komik baru: daftarkan bagiannya di `parts`.
- `bun test` memeriksa naskahnya, dan tes yang memainkan materi memeriksa layarnya. Pengecualian ditulis di `ALLOWED` beserta alasannya.
- Akhiri setiap materi komik dengan `Recap`, yaitu kesimpulan empat panel.

## Worktree

- Buat worktree baru hanya di `.worktrees/<ID-tiket>` dalam checkout utama `random-para-nolep`. Jalankan `git worktree list` untuk melihat checkout utama di baris pertama dan cek apakah tiket sudah punya worktree.
- Jalankan perintah dari akar checkout utama. Contoh untuk tiket baru D08 di branch desain, gunakan `git worktree add -b desain/D08 .worktrees/D08 main`. Ganti ID dan revisi dasar sesuai penugasan.
- Kerjakan perubahan di worktree tiket. Jangan buat folder saudara seperti `../rpn-D08`, menumpuk worktree di dalam worktree agen, atau memindahkan worktree aktif milik agen lain.

## GitHub

Ada dua repo, dan isinya sengaja berbeda.

- `origin` adalah repo publik. Isinya potret bersih dari `main` di laptop, tanpa `deploy/` dan tanpa riwayat commit lokal, karena keduanya memuat keterangan server. Jangan push branch lokal apa pun ke `origin`.
- `arsip` adalah repo privat untuk riwayat lengkap `main`.
- Hanya koordinator yang mengirim ke keduanya, sesudah Bryan setuju untuk pengiriman itu.
- Perubahan yang masuk lewat GitHub harus dibawa ke `main` di laptop dulu. Kalau tidak, potret berikutnya menimpanya.
- Setiap rilis situs dicatat di [CHANGELOG.md](CHANGELOG.md) dengan bagian Materi baru, Fitur baru, Peningkatan, Perbaikan bug, dan Untuk yang ikut mengembangkan. Tulis hanya yang sudah tayang. Bug yang tidak pernah sampai ke pengguna tidak masuk Perbaikan bug.
- Teks rilis untuk Discord ada di [docs/update-log.md](docs/update-log.md). Timpa isinya tiap rilis, dengan aturan yang tertulis di sana.
- Semua yang masuk `main` di luar `deploy/` akan terbaca umum. Jangan menulis alamat server, email pribadi, atau rahasia di kode, dokumen, maupun tiket.
