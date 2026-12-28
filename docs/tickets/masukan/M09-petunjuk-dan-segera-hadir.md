# M09 · Tombol petunjuk yang kelihatan, dan label Segera hadir

Seorang pelajar mengira “Colek dikit” di DASAR-01 salah satu jawaban, dan tidak langsung menghubungkan “Titipkan halaman” dengan komputer di tengah gambar. Bryan menyetujui perbaikannya pada 28 Desember 2026, lalu meminta frontend, backend dan fullstack diberi tulisan “Segera hadir” tanpa ditutup.

## Yang diganti

- “Colek dikit” dan “Colek lagi” jadi “Petunjuk” dan “Petunjuk lagi” di semua materi. “Tanya pelanggan” di bengkel tetap, karena bagian dari ceritanya.
- Di DASAR-01 dan DASAR-02 tombolnya pindah dari deretan tombol jawaban ke tepi kotak soal, tempat petunjuknya muncul. Memakai `hint` baru di `comic/Frame.tsx` dengan gaya tombol “Tadi”.
- “Titipkan halaman” jadi “Titip ke komputer lain”, sama dengan label di gambarnya. “Simpan ke server” tidak dipakai, karena kata server baru dikenalkan di bagian berikutnya.
- Induk frontend, backend dan fullstack menulis “Segera hadir” di tempat hitungannya: peta, panel, versi teks dan baris berjalan. Tandanya `soon` di `lib/tree.ts`. Materi, ujian, proyek, kunci dan saran di menu tidak berubah.
- DASAR-01 dan DASAR-02 sekarang ikut warna jawaban komik lain: ungu saat menebak, merah saat belum, hijau saat benar. Bryan mengira warnanya hilang di versi lokal. Dibandingkan dengan situs yang tayang, keduanya memang belum pernah memakainya. Percobaan bebas di “Coba sendiri” tetap tanpa warna sampai selesai. Tanda ✓ dan × di kalimat jawabannya dihapus, karena labelnya sudah bilang.

## Diterapkan ke soal lain

Bryan menyetujui bagian di atas, lalu meminta hal yang sama untuk semua soal. Semua 13.541 keadaan layar komik ditelusuri dari datanya, dan tiap adegan WEB dibaca.

| Yang diperiksa | Sebelumnya | Sekarang |
|---|---|---|
| Tes ulang, 96 kasus | Pertanyaan kedua tidak ungu di semuanya | Ungu |
| Tantangan di materi NOL dan KOM | 32 tantangan punya soal yang tidak ungu | Ungu, dihitung dari jawabannya di `Explore` |
| WEB-01 sampai WEB-08 | Pink dan cyan, soalnya biru | Ungu, merah, hijau seperti komik |
| Petunjuk di NOL dan KOM | Bergaya sama dengan jawaban, kadang berjejer dengannya | Gelap, berlampu, di bawah jawaban |
| Petunjuk di WEB | Tanpa tanda | Berlampu |

- Dua adegan WEB tidak pernah merah walau salah: keluhan mandiri di `online` dan hasil pemeriksaan di `periksa-ai`. Sekarang merah.
- “Buka pintunya” di DASAR-02 jadi “Mulai layani”. Tidak ada pintu di gambarnya.
- Tetap tanpa ungu: membangun, menarik, mengetik dan menjalankan program, karena itu mencoba, bukan menebak. Ujian tetap tidak menilai sampai akhir.
- `Mark` pindah ke `ui/art/Mark.tsx` karena dipakai papan latihan juga. Token `--reply-right` dihapus karena tidak dipakai lagi.

## Soal yang ambigu

Teks 685 bentuk soal NOL dan KOM dibaca bersama pilihannya, ditambah soal WEB, bengkel dan ujian. Gambarnya tidak dilihat satu per satu.

| Soal | Masalahnya | Sekarang |
|---|---|---|
| KOM-26, nasib aplikasi Lagu, dan tes ulangnya | “Masih ada” dan “Ada, belum berjalan” sama-sama benar | “Langsung berjalan lagi”, “Terhapus dari HP”, “Harus dibuka lagi” |
| KOM-35, tanpa internet, dan tes ulangnya | Memperbesar huruf memang berubah di layar saja, tapi pilihan itu disalahkan | “Layar berubah, kiriman gagal” |
| NOL-05, kotak kosong | “Cek pemakaian” adalah bantuan di antara jawaban | “Minta petunjuk” berlampu. Sekarang tercatat sebagai petunjuk |
| WEB-01 dan WEB-03, Ingat lagi | “Ditulis di mana?” cuma menerima `src` atau `href` | “Ditulis sesudah kata apa?” |
| NOL-02 dan KOM-03, saklar lampu | “Kiri · mati” terbaca sebagai perintah mematikan | “Nyalakan lampu kiri” |
| NOL-01, tebakan Enter | “Obrolan mengirim” menjawab satu dari dua yang ditanya | “Catatan baris baru, obrolan mengirim” |
| NOL-02, membaca pola | “Siap dikirim” | “Ditunjukkan kedua lampu” |
| NOL-05 dan KOM-26 | “Simpan” terbaca sebagai tombol | “Penyimpanan” |
| KOM-27, nasib Catatan | “Berhenti juga”, tanpa menyebut bersama siapa | “Prosesnya dihentikan” |
| WEB-08 | “Buka tokonya” tidak bilang gunanya | “Cek hasilnya” |
| WEB-08 dan ujian | “Namanya nggak kelihatan”, padahal cuma kecil | “Kok sekecil tulisan biasa?” |

Kunci jawaban tidak berubah. Kalimat salah paham yang disimpan Catatanku tetap, kecuali di “Ingat lagi” WEB-01 dan WEB-03, karena pertanyaannya ikut disimpan.

CSS yang sengaja diubah: `.right` mengikuti warna jawabannya, aturan `.pair[data-main]` dihapus karena tidak dipakai lagi, `.help` dan `small[data-soon]` baru.

## Pemeriksaan

- `tsc` dan `bun test` lolos, 358 tes.
- `tests/penjawab.cjs` dan `tests/ramai.cjs` lolos di 320 sampai 1395 px. Diulang sesudah warna jawaban dipasang, lolos lagi.
- `tests/pohon.cjs` 29 dari 29. Putaran pertama gagal di 320 × 568 huruf besar karena labelnya tertutup tombol, jadi labelnya diturunkan ke bawah nama.
- Sesudah diterapkan ke soal lain: 48 komik, 8 materi WEB, tes ulang, `tests/ramai.cjs`, keadaan latihan dan papan latihan lolos, bersama 358 tes `bun test`. Tujuh harapan di `io`, `nurut`, `prosesor` dan `ulang.cjs` diganti karena menulis aturan lama, yaitu pertanyaan tanpa warna. `keadaan.cjs` sekarang membaca warna kotaknya dari `.todo`.
- Sesudah soal ambigu dibetulkan: `bun test` 358, tujuh komik yang berubah, `ulang.cjs`, dan `isi`, `alamat`, `bengkel` lolos. Soalnya dilihat di 360 × 740 dan 320 × 568 huruf besar.
- Belum: ujian, ganti tema, aturan CSS yang menang, `bun run cek --semua` dan HP fisik. Menunggu Bryan selesai mencoba.
