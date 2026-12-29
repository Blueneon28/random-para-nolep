# L10 · Buku lebih cepat dibuka, dan Bagian 4

**Status** · Waktu buka dan Bab 16 sampai 21 selesai di `desain/L10`, 29 Desember 2026. Bryan sudah menyetujuinya. Tayang 29 Desember 2026, 22.19 WIB, app belajar dari `1258208`. API tetap `60dfeb1`, halaman depan tetap `67d71af`. Lanjutannya di [L11](L11-buku-bagian-5.md).

Lanjutan [L09](L09-buku-bagian-3.md). Kerangka dan gaya bahasanya mengikuti [L08](L08-buku-internet.md).

## Waktu buka

Penyebabnya: tiap ada gambar yang digeser supaya halaman penuh, seluruh buku dirender dan ditata ulang, sampai beberapa putaran. Biayanya naik setiap ada bab baru.

Sekarang tiap bab menata dirinya sendiri di `library/Chapter.tsx`. Bab yang dibuka dikerjakan lebih dulu, lalu tetangganya, lalu sisanya satu per satu saat browser senggang. Browser juga melewati bab yang tidak terlihat (`content-visibility`). Nomor halaman menunggu semua bab selesai, dan sebelum itu tampil “…”. Jumlah halaman disimpan di browser untuk empat ukuran kertas terakhir, jadi pada kunjungan berikutnya nomornya langsung ada.

Diukur di Chromium laptop dengan CPU 6× lebih lambat, nilai tengah dari tiga sampai lima kali. Ini simulasi, bukan HP fisik.

| Sampai bab terbuka | Sebelum | Sesudah | Sesudah, 48 bab simulasi |
|---|---|---|---|
| 393 × 760, kunjungan pertama | 1,56 detik | 0,52 detik | 0,55 detik |
| 393 × 760, kunjungan berikutnya | 1,19 detik | 0,25 detik | 0,23 detik |
| 1366 × 768, kunjungan pertama | 1,58 detik | 0,46 detik | 0,45 detik |
| 1366 × 768, kunjungan berikutnya | 1,18 detik | 0,23 detik | 0,23 detik |

Nomor halaman pada kunjungan pertama muncul sesudah 1,6 detik untuk 15 bab, dan sekitar 5 detik untuk 48 bab. Buku bisa dibaca selama itu.

Jumlah halaman dan awal tiap bab sama persis dengan sebelumnya di keempat ukuran tes. Dicek juga: tautan langsung ke Bab 15 di browser yang masih kosong, cara gulir, huruf besar, dan lompat ke bab yang belum ditata. Paragraf yang dibuka tetap di tempatnya.

### Tinjauan ulang, buku 21 bab dan simulasi 48 bab

Layar 393 × 760, CPU 6× lebih lambat, Chromium di laptop.

| | 21 bab | 48 bab simulasi |
|---|---|---|
| Elemen di halaman | 7.381 | 16.632 |
| Memori JavaScript | 8,5 MB | 12,3 MB |
| Balik halaman, nilai tengah dan terlama | 27 dan 48 ms | 27 dan 30 ms |
| Satu frame saat menggulir, nilai tengah dan terlama | 16 dan 25 ms | 26 dan 39 ms |
| Kerja di belakang pada kunjungan pertama, jumlah tugas panjang | 1,3 detik | 2,7 detik |

- Balik halaman tidak bergantung pada panjang buku. Cara gulir melambat sedikit, karena di sana bab yang tidak terlihat tetap ditata.
- Unduhan semua bab di awal dibiarkan. Di situs yang tayang (15 bab, 64 KB, dibatasi 1,6 Mbps), bab pertama dan semua bab tiba bersamaan di dua dari tiga percobaan. Tiap bab menambah sekitar 3 sampai 4 KB. Diukur lagi menjelang 48 bab.
- Pada kunjungan berikutnya semua bab tetap ditata ulang di belakang, supaya jumlah halamannya benar setelah ada rilis baru.

Dua kesalahan yang ditemukan dan dibetulkan:

- Dari Gulir kembali ke Halaman, paragrafnya bisa berada satu halaman di luar layar. Di 393 px terjadi pada 22 dari 66 paragraf yang dicoba, sekarang 0. Berasal dari percepatan di tiket ini, jadi belum pernah tayang. Ada tesnya di `library.cjs`.
- Saat digulir cepat, alamat halaman ditulis 156 kali dalam 5 detik. Safari membatasi jumlahnya. Sekarang ditulis setelah gulirannya berhenti, dan posisi tetap tersimpan kalau buku ditutup sebelum itu. Ini juga ada di versi yang tayang.

## Bab 16 sampai 21

| Bab | Yang bisa ditekan |
|---|---|
| 16 IPv4 | Bit di tiap angka alamat, ukuran jaringan |
| 17 IPv6 | Memendekkan alamat, protokol yang dipakai HP |
| 18 DHCP | Empat pesan sampai HP mendapat alamat |
| 19 NAT | Tabel alamat dan port, NAT di rumah dan di ISP |
| 20 DNS | Pencarian dari server akar sampai jawabannya |
| 21 Domain dan pemiliknya | Bagian nama domain, mengenali domain yang menipu |

- Jenis domain .id dan masa berlakunya dibaca langsung dari PDF kebijakan PANDI versi 9.0, bagian 8 dan 10. Kalau PANDI menerbitkan versi baru, Bab 21 perlu dicek lagi.
- Angka yang akan berubah: 26% pemakaian IPv6 di Indonesia (Internet Society, 2026) dan 2.060 server akar (29 Desember 2026). Tanggalnya disebut di bab atau di daftar sumbernya.
- Dihitung sendiri: jumlah alamat IPv4 dan IPv6, dan waktu perpanjangan untuk masa sewa 24 jam.
- Pengetahuan umum tanpa nomor sumber: nomor versi IPv5, jual beli alamat IPv4, DHCP reservation, port forwarding, anycast, dan firewall.
- Tidak ditulis karena tidak bisa dipastikan: tanggal APNIC mencapai persediaan terakhirnya, dan persentase IPv6 dari Google.

## Pemeriksaan

- `tsc` dan `bun test` lolos, 429 tes.
- `tests/library.cjs` lolos untuk 21 bab di 320 × 568, 393 × 760, 820 × 1180, dan 1366 × 768. Bukunya jadi 510, 290, 145, dan 260 halaman.
- Tes itu menemukan satu kesalahan saat pembaca dipercepat: fokus di jendela kamus dibaca sebagai fokus di halaman buku. Dibetulkan.
- Dari gambar halaman ketahuan bayangan lipatan buku sempat tertutup kertas bab. Dibetulkan. Tes tidak memeriksa ini.

CSS yang sengaja diubah: `LibraryReader.module.css` (tiap bab punya barisan kolomnya sendiri) dan `Kit.module.css` (`.address` baru).

`bun run cek --semua` lolos di `1258208`, 32 pemeriksaan dalam 1.286 detik, tanpa `BEDA`. Di situs yang tayang, buku dibaca dari posisi lama di Bab 10 sampai halaman terakhir pada 1366 dan 393 px tanpa error.

Belum: HP fisik, Safari, Firefox, dan editor kedua.
