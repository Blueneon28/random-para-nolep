# L06 — Ensiklopedia bersama

**Status** · Implementasi lokal di `desain/L06` berdasarkan L05. Tinjauan komik L05 ditunda. Rute buku tetap khusus pengembangan.

## Akses

- Di `#/library`, pilih Ensiklopedia di meja Moci. Cari nama, padanan atau bagian dari definisi. Pembaca tanpa akun bisa mencari enam istilah yang diperkenalkan di buku internet.
- Di `#/library/internet/foto/2` sampai halaman 5, pilih kata bergaris titik. Enam entri pertama meliputi server, paket, router, HTTP, GET dan klien. Nomor kecil setelah kalimat tetap membuka sitasi L04.
- Di `#/kamus`, setelah ada materi yang dikuasai, buka Ensiklopedia untuk menelusuri istilah dari materi tersebut. Daftar ini tetap mengikuti [progres Learn](../../../apps/learn/src/lib/glossary.ts). Membuka istilah di buku tidak mengubah kelulusan.
- Di dalam [ensiklopedia](../../../apps/learn/src/Encyclopedia.tsx), buka istilah terkait lalu gunakan panah untuk mundur. Tombol tutup atau Escape mengembalikan fokus ke pemicu. Tautan materi, buku dan sumber membuka tab baru. Materi terkunci tetap memakai aturan Learn. Tautan buku hanya tersedia dalam mode pengembangan.

## Isi dan perubahan tampilan

Arti kata berasal dari [kamus bersama](../../../apps/learn/src/lib/istilah.ts). Klien diperkenalkan setelah pembaca melihat aplikasi Dini meminta halaman di [Siapa yang menjawab?](../../../apps/learn/src/comic/Server.tsx). Definisi server dan paket tidak lagi mengharuskan mesin selalu menyala atau setiap paket memiliki nomor urut. Kalimat HTTP dan GET disederhanakan. Enam entri di buku memakai rujukan L04 (`apps/learn/src/library/references.ts`, diganti di [L08](L08-buku-internet.md)). Istilah lain menautkan materi asalnya.

CSS yang disengaja mencakup tombol Ensiklopedia di meja dan kamus, garis titik untuk istilah dalam buku, serta dialog pencarian, daftar, dan detail. Di HP tombol meja diletakkan di sudut kiri atas ilustrasi supaya rak tidak terdorong turun.

## Rencana pemeriksaan sebelum L07

Inspeksi kode saja. Sesuai permintaan Bryan, tes ditunda sampai akhir batch. Belum menjalankan `bun test`, tes layar atau `bun run cek --semua`. Cek kamus kosong dan berisi, materi Siapa yang menjawab?, rak, teks buku dan sitasi. Periksa pencarian kosong, istilah terkait, fokus keyboard, Escape, gulir, mode dua halaman, huruf besar, tautan dalam tab baru, dan batas materi terkunci. Catat hasil serta setiap BEDA di sini.

## Hasil batch Library

Pada L07, 358 tes unit dan 31 pemeriksaan `bun run cek --semua` lulus tanpa BEDA CSS. [Laporan L07](L07-kesiapan-library.md) mencatat tes layar, hasil pemeriksaan gabungan, perubahan CSS dan batas pengujian.
