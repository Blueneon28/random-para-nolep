# L11 · Bagian 5 buku internet

**Status** · Bab 22 sampai 27 selesai di `desain/L11`, di atas `desain/L10`. Bryan sudah menyetujuinya. Tayang 29 Desember 2026, 22.19 WIB, app belajar dari `1258208`. API tetap `60dfeb1`, halaman depan tetap `67d71af`.

Lanjutan [L10](L10-buku-bagian-4.md). Kerangka dan gaya bahasanya mengikuti [L08](L08-buku-internet.md).

## Isinya

| Bab | Yang bisa ditekan |
|---|---|
| 22 Paket | Batas ukuran di tiga jaringan, TTL yang berkurang di tiap router |
| 23 Routing | Baris tabel yang cocok, jalur yang dihitung ulang saat kabel putus |
| 24 BGP | Pengumuman yang diteruskan dari satu jaringan ke jaringan lain |
| 25 Internet exchange | Jalur lewat luar negeri atau dalam kota, jumlah sambungan |
| 26 Kabel laut | Lima langkah perbaikan |
| 27 Satelit | Latensi satelit geostasioner dan orbit rendah |

- Gambar jalur Jakarta ke Makassar ada di `Drawings.tsx` (`Roads`).
- Ukuran, penanaman, penguat, dan penyambungan kabel laut dibaca dari laporan ICPC dan UNEP-WCMC (2009). Laporannya sudah lama, tetapi ini sumber paling kuat yang bisa dibuka.
- Bab 9 diubah: jarak penguat kabel laut dari 50 menjadi sekitar 70 kilometer. Sumber lamanya satu contoh di naskah arXiv, yang sejak L08 sudah dicatat perlu diganti.
- Angka yang akan berubah: 63 IX di Indonesia, sekitar 80.000 AS, dan lebih dari satu juta kelompok alamat (semuanya Desember 2026), serta panjang kabel laut (awal 2026).
- Dihitung sendiri: latensi satelit, jumlah penguat, jumlah sambungan antarjaringan, keliling bumi, dan waktu kejadian YouTube dalam WIB.
- Gangguan di Papua: detikINET menulis tanggal keterangan Telkom sebagai “25/6/2025”, padahal kabelnya putus 16 Agustus. Bab 26 memakai 25 Agustus, karena beritanya membahas perbaikan sesudah putusnya kabel.
- Pengetahuan umum tanpa nomor sumber: subnet dan jalur bawaan, kebijakan pemilihan jalur antar-ISP, listrik untuk penguat, survei sebelum pemasangan, cara menemukan titik putus, dan satelit sebagai cadangan.
- Tidak ditulis karena tidak bisa dibaca atau dipastikan: ketinggian satelit Starlink (550 km hanya disebut sebagai contoh), gangguan kabel Tonga 2022, dan rekor lalu lintas IX.

## Tinjauan bahasa

Atas permintaan Bryan, Bab 22 sampai 27 dibaca ulang kalimat demi kalimat dan sekitar 40 kalimat diubah. Bab 16 sampai 21 hanya diperiksa untuk pola yang sama, dan dua kalimatnya diubah. Yang sering muncul, supaya bab berikutnya langsung menghindarinya:

- Router dan jaringan yang “menganggap”, “hadir”, atau punya “tetangga”. Sebut isi tabelnya, keanggotaannya, atau sambungannya.
- “Penyebabnya”, “contohnya”, atau “hal ini” di awal paragraf, tanpa jelas menunjuk ke mana.
- Istilah yang sudah dijelaskan tetapi diuraikan lagi dengan kata lain, misalnya peering.
- Pernyataan tentang semua orang, misalnya “tidak ada yang memperkirakan”.
- Cerita kejadian yang berhenti sebelum menjelaskan penyelesaiannya. Bab 24 sekarang menjelaskan bagaimana YouTube pulih.

## Pemeriksaan

- `tsc` dan `bun test` lolos, 429 tes. `tsc` menemukan nama sumber `longest` yang sudah dipakai Bab 10. Yang baru dinamai `mostExact`.
- `tests/library.cjs` lolos untuk 27 bab di 320 × 568, 393 × 760, 820 × 1180, dan 1366 × 768. Bukunya jadi 654, 370, 187, dan 333 halaman.
- Halaman Bagian 5 dilihat satu per satu di 1366 × 768, dan gambarnya di 393 × 760.

`bun run cek --semua` lolos di `1258208`, 32 pemeriksaan dalam 1.286 detik, tanpa `BEDA`. Di situs yang tayang, buku dibaca dari posisi lama di Bab 10 sampai halaman terakhir pada 1366 dan 393 px tanpa error.

Belum: HP fisik, Safari, Firefox, dan editor kedua.
