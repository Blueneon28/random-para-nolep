# L09 · Bagian 3 buku internet

**Status** · Tayang 29 Desember 2026, 20.36 WIB, app belajar dari `dc2d43b`. API tetap `60dfeb1`, halaman depan tetap `67d71af`. Bryan sudah membaca dan menyetujui naskahnya. Berikutnya: meringankan waktu buka buku, lalu Bagian 4, Bab 16 sampai 21.

Lanjutan [L08](L08-buku-internet.md). Kerangka, halaman, dan gaya bahasanya mengikuti tiket itu.

## Isinya

| Bab | Yang bisa ditekan |
|---|---|
| 11 Wi-Fi | Langkah untuk terhubung, pembagian giliran |
| 12 Switch dan alamat MAC | Cara switch mencatat letak perangkat |
| 13 Router dan modem rumah | Tujuan di dalam dan di luar rumah |
| 14 Jaringan seluler 4G dan 5G | Perpindahan antarmenara |
| 15 ISP | Satu kabel untuk 32 rumah |

- Nama Bab 12 di daftar isi berubah dari “Switch dan MAC address”, supaya sama dengan istilah di dalam babnya.
- Nilai 4G dan 5G dibaca dari PDF rekomendasi ITU-R M.2083, Gambar 3 dan bagian 5. Itu sasaran pada 2015, bukan hasil ukur, dan bab itu menyebutnya “sasaran”.
- Dihitung sendiri: 2.488 Mbps dibagi 4, 16, dan 32 rumah, dan pembagian giliran Wi-Fi.
- Pengetahuan umum tanpa nomor sumber: cara kartu SIM membuktikan pelanggan, transit, FUP, dan alasan router dinyalakan ulang.
- Tidak bisa dibuka waktu dicari: penjelasan CSMA/CA dari Meraki, peering dari Cloudflare, dan tanya jawab 5G dari WHO. Yang dipakai RFC 8325, Internet Society, dan National Cancer Institute.

## Pemeriksaan

- `tsc` dan `bun test` lolos, 429 tes.
- `tests/library.cjs` lolos untuk 15 bab di 320 × 568, 393 × 760, 820 × 1180, dan 1366 × 768. Bukunya jadi 367, 211, 105, dan 188 halaman.
- Waktu buka 15 bab, Chromium di laptop, 393 × 760: 0,8 detik, dan 1,6 detik dengan CPU 6× lebih lambat. Sebelum Bagian 4 selesai (21 bab) perlu diringankan, sesuai catatan di L08.

- `bun run cek --semua` lolos di `dc2d43b`, 32 pemeriksaan dalam 1.229 detik.
- Sepuluh jenis `BEDA`, semuanya satu tombol di `branch-6` dan `github-6`, layar 360 × 740. Arahnya kebalikan dari yang dicatat di L08: dulu terekam nonaktif, sekarang aktif. Berkasnya tidak berubah, jadi ini beda waktu perekaman.
- Di situs yang tayang, buku dibaca dari posisi lama di Bab 10 sampai halaman terakhir pada 1366 dan 393 px tanpa error.

Belum: HP fisik dan editor kedua.
