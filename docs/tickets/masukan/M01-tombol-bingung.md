# M01 · Bagian ini bikin bingung

**Prioritas 1 · Selesai di `masukan/M01`, menunggu review** · [Aturan bersama](README.md#aturan-bersama)

## Masalah

Pelajar yang bingung cuma bisa lapor di Discord, dan harus menjelaskan sendiri ia sedang di mana. Kebanyakan akan diam.

## Hasil yang diminta

Di tiap langkah materi ada tombol kecil "Bagian ini bikin bingung". Tombol itu membuka dialog berisi satu kolom isian yang boleh kosong dan tombol Kirim. Kode materi dan langkahnya ikut terkirim sendiri. Tamu tanpa akun juga bisa mengirim.

## Kontrak

`POST /api/stuck`, tanpa perlu masuk, dibalas 204.

| Isi | Aturan |
|---|---|
| `id` | UUID dari browser. Kiriman ulang dengan id sama tidak menambah baris |
| `lesson` | 1 sampai 64 huruf |
| `part` | Langkah, mulai dari 0, paling besar 1000 |
| `stage` | Nama langkah, boleh kosong, paling panjang 64 huruf |
| `note` | Boleh kosong, paling panjang 300 huruf. Isi yang cuma spasi dianggap kosong |

Tabel `stuck` di migrasi baru `0004`, dengan waktu dari server. **Tidak menyimpan akun, IP, atau perangkat.** Batas per alamat 30 kali sejam, dan 1.000 sehari untuk semuanya, memakai `limits` yang ada. Migrasi lama tidak diubah.

## Aturan perilaku

- Tidak dihitung sebagai bantuan atau tebakan, tidak menulis jurnal, dan tidak mengulang langkah yang sedang dikerjakan. Jawaban yang sedang diisi tetap ada sesudah dialog ditutup.
- Kalau gagal terkirim, tulisannya tetap ada dan ada pesan yang jelas. Coba lagi memakai `id` yang sama. Pencetan ganda mengirim sekali.
- Dialog menyebut bahwa kiriman tidak memakai nama, dan meminta pelajar tidak menulis data pribadi.
- Sesudah terkirim, langkah itu menunjukkan sudah terkirim selama kunjungan ini.
- Tombolnya terlihat tanpa menutupi soal di 280 × 568 huruf besar, 320 × 568, 568 × 320, 360 × 740 dan 1366 × 768. Letaknya dipilih sesudah melihat layarnya. Bilah atas sudah penuh, jadi mulai dari bawah isi materi.
- Fokus kembali ke tombol sesudah dialog ditutup, dan semuanya bisa dipakai dengan keyboard dan pembaca layar.

Tidak termasuk: ujian, putaran tes ulang, dan langkah lama yang dibuka lagi dari bilah progres.

## Kriteria selesai

- [x] Tes API: tamu bisa mengirim, id yang sama tidak menggandakan, isi yang melanggar batas ditolak, dan batas kiriman bekerja.
- [x] Alur kirim, gagal lalu coba lagi, dan pencetan ganda dilihat di browser.
- [x] `apps/api/README.md` menyebut tabel ini dan bahwa isinya tanpa identitas.

## Bukti dan serah terima

### Letak tombolnya

Tombolnya di bilah atas, sesudah "Teori". Baris 44 px di bawah isi materi dicoba dulu di layar pertama dari tiga langkah awal tiap materi:

| Ukuran | Muat tanpa scroll sebelumnya | Tidak muat lagi dengan baris itu |
|---|---|---|
| 280 × 568 huruf besar | 150 | 7 |
| 320 × 568 | 174 | 2 |
| 568 × 320 | 149 | 13 |
| 360 × 740 | 174 | 0 |
| 1366 × 768 | 174 | 0 |

Di layar pendek baris itu mendorong tombol jawaban keluar layar. Bilah atas tidak mengambil tinggi, selalu terlihat, dan tetap di sana waktu materi web di-scroll. Yang memberi tempat di bilah:

- Tulisannya "Bagian ini bikin bingung" mulai lebar 1100 px, dan "Bingung?" di bawahnya. Di HP paling lebar 304 px yang juga punya tombol "Teori", tinggal "?". Nama untuk pembaca layar selalu utuh.
- Di HP sampai 390 px, "Cara main" hilang dari bilah selama ada "Teori". Isinya tetap ada di daftar langkah. Sebelumnya ini terjadi sampai 359 px.
- Jarak antartombol di HP merapat, dan panah di kotak langkah hilang sampai 304 px.

### Yang diperiksa

- `bun run api:tes`: 26 tes integrasi lolos, tiga di antaranya baru untuk `/api/stuck`, ditambah 10 pembuat tipe.
- Browser ke API sungguhan di database sendiri, yang sudah dihapus lagi: tamu mengirim, server mati lalu coba lagi, balasan hilang sesudah tersimpan lalu coba lagi (satu baris, `id` sama), tiga pencetan sekaligus (satu request), 429, kirim kosong dari keyboard saja, fokus kembali ke tombol, isian soal dan jurnal tidak berubah, dan tetap "Terkirim" sesudah keluar lalu masuk lagi ke materi. Skripnya sekali pakai dan tidak masuk repo.
- Tombol dan dialog dilihat di lima ukuran, di satu materi web dan satu komik: tidak tertutup, minimal 44 px, dialognya muat tanpa scroll, axe bersih.
- Bilahnya diukur di 17 ukuran dan tujuh langkah: tidak ada yang bertumpuk atau keluar layar.

### Hasil `bun run cek`

`Lolos, 1 BEDA harus dijelaskan, 24 pemeriksaan dalam 876 detik di 0d4641a ditambah perubahan yang belum di-commit. Dari itu 202 detik antre giliran.`

`BEDA` di aturan CSS, 15 jenis, semuanya di bilah materi dan disengaja:

| Yang berubah | Sebabnya |
|---|---|
| `header.bar`: `row-gap`, `column-gap`, `padding-left`, `padding-right` (10 jenis) | Jarak merapat sampai 479 px, dan lebih rapat lagi sampai 304 px |
| `div.steps::after`: `display:none` | Panah kotak langkah hilang sampai 304 px |
| `button.help`: `white-space` (2 jenis) dan `flex-shrink:0` | "Cara main" dan "Teori" tidak lagi turun jadi dua baris di 700 sampai 800 px |
| `button.help`: `display:none` di 360 sampai 390 px | "Cara main" memberi tempat selama ada "Teori" |

Tujuh aturan disebut tidak terbukti, karena pemeriksanya tidak membuka dialog ini atau keadaan terkirim. Keduanya dilihat sendiri di browser.

Belum dijalankan, menurut `cek`:

- Tata letak hasil akhirnya (teks turun baris, overflow, ukuran container): buka layar yang CSS-nya kamu ubah. Ini sudah dilakukan untuk bilah dan dialog, lihat di atas.
- Alur akun, butuh API tes: tests/account/README.md
- Tes API: bun run api:tes. Ini sudah dijalankan terpisah.
- Paket lengkap setelah digabung: bun run cek --semua

### Catatan

- HP sungguhan, keyboard di layar HP, dan pembaca layar sungguhan belum dicoba. Safari dan Firefox juga belum.
- `id` tetap sama selama langkah itu belum terkirim. Kalau kiriman pertama sebenarnya sudah masuk tapi balasannya hilang, lalu tulisannya diubah sebelum mencoba lagi, yang tersimpan tulisan pertama.
- Kalau dialog ditutup selagi mengirim lalu gagal, pesannya baru terlihat waktu dialog dibuka lagi. Tombolnya tetap "Bingung?", bukan "Terkirim".
- Pesan untuk batas kiriman memakai kalimat yang sama dengan formulir lain, "Tunggu beberapa menit". Untuk batas 1.000 sehari, tunggunya bisa lebih lama.
