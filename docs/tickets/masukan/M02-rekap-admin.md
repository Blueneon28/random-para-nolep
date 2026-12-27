# M02 · Orang nyangkut di mana

**Prioritas 2 · Tayang 27 Desember 2026, 19.05** · [Aturan bersama](README.md#aturan-bersama)

## Masalah

Tebakan yang meleset, petunjuk yang dibuka dan posisi berhenti sudah ada di server, tapi `lihat.sh` cuma membuka satu akun. Tidak ada yang bisa menjawab materi mana yang perlu dibenahi dulu.

## Hasil yang diminta

Halaman admin yang mengurutkan materi dari yang paling banyak membuat orang nyangkut. Tiap materi menampilkan kiriman bingung beserta tulisannya, langkah tempat orang berhenti, tebakan meleset yang paling sering, dan petunjuk yang paling sering dibuka.

## Kontrak

`GET /api/admin/stuck`, dijaga `Admin` seperti endpoint admin lain. Jawabannya per materi:

- jumlah orang yang mulai dan yang lulus;
- `stopped`: orang yang berhenti, per langkah;
- `missed`: paling banyak lima pasangan `thought` dan `truth`, dengan bagian dan jumlah **orang**;
- `hints`: bagian dan jumlah orang;
- `reports`: jumlah kiriman per langkah;
- `notes`: paling banyak 20 tulisan terbaru dengan langkah dan waktunya.

Hitungannya orang, bukan kejadian, supaya satu orang yang menekan sepuluh kali tidak terlihat seperti sepuluh orang. Kiriman bingung tidak punya identitas, jadi itu dihitung per kiriman dan disebut begitu. Hanya kejadian sampai kelulusan pertama yang dihitung. Akun admin tidak ikut.

**Tidak ada username, email atau id akun di jawaban maupun di halaman.**

## Aturan perilaku

- Halaman menyebut batasnya: tebakan dan posisi hanya dari orang yang punya akun, dan angka kecil belum membuktikan apa-apa.
- Nama materi dan langkah memakai daftar materi yang ada. Materi atau langkah yang sudah tidak ada tetap ditampilkan tanpa membuat halaman gagal.
- Tulisan dari pelajar ditampilkan sebagai teks biasa.
- Keadaan memuat, kosong, gagal, sesi habis dan bukan admin mengikuti `Admin.tsx`.
- Ada jalan dari dan ke halaman periksa proyek.

## Kriteria selesai

- [x] Tes API: bukan admin ditolak, satu orang dengan banyak kejadian dihitung sekali, kejadian sesudah lulus dan akun admin tidak ikut, dan jawabannya tidak memuat identitas.
- [x] Halamannya dilihat di HP dan laptop dengan data contoh, juga saat kosong.

## Bukti dan serah terima

Halamannya di `#/admin/nyangkut` (`StuckList.tsx`), hitungannya di `overview` dalam `apps/api/src/stuck.rs`.

### Yang diputuskan sambil jalan

- Urutannya kiriman bingung ditambah orang yang berhenti, lalu tebakan meleset yang paling banyak orangnya.
- Orang baru disebut berhenti kalau sudah sehari tidak melanjutkan. Kalau tidak, yang sedang bermain ikut terhitung.
- Ujian dan proyek tidak ikut, karena tidak punya langkah.
- Siapa pun bisa mengirim nama materi karangan ke `/api/stuck`. Yang tidak dikenal ditaruh paling bawah, dan jawabannya paling banyak 200 materi.
- Dari halaman Periksa proyek, link ke rekap hanya muncul saat antreannya kosong. Di atas atau di bawah antrean, link itu menggeser tombolnya, dan dua kali membuat tes ketuk dua kali di `akun.cjs` gagal. Dari halaman Akun link-nya selalu ada.

### Yang diperiksa

- `bun run api:tes`: 27 tes integrasi dan 16 pembuat tipe lolos. Tes barunya gagal di keempat kerusakan yang dicoba: admin ikut dihitung, kejadian sesudah lulus ikut, kejadian dihitung alih-alih orang, dan yang masih bermain dianggap berhenti.
- API sungguhan di database sendiri, yang sudah dihapus: tamu mengirim dari HP, admin masuk lalu membaca tulisannya, dan link dua arah bekerja.
- Kosong, gagal dan terisi masuk daftar `semua-layar.cjs`. Dilihat sendiri di 360 × 740, laptop di-zoom, dan 1366 × 768.
- `akun.cjs` 43 dari 43, dan alur akun (`tests/account/run.cjs`) 17 PASS, 0 FAIL, 2 SKIP.

### Cek akhir batch M01, M02 dan M03

`bun run cek --semua --dari 0d4641a`: Lolos, 1 BEDA harus dijelaskan, 31 pemeriksaan dalam 660 detik di `e328bf8`. Dua putaran sebelumnya gagal di kelompok akun dan admin, karena link yang disebut di atas.

`BEDA`: 15 jenis, semuanya di bilah materi dan sudah dijelaskan di [M01](M01-tombol-bingung.md). 32 aturan disebut tidak terbukti: gaya dialog bingung, Kamus dan rekap ini, yang tidak dibuka pembanding CSS. Ketiganya dilihat sendiri di browser.

Belum dijalankan menurut `cek`: tata letak hasil akhir, alur akun dan tes API. Ketiganya dijalankan terpisah, lihat di atas.

Belum dicoba: HP sungguhan, pembaca layar sungguhan, Safari dan Firefox.

### Waktu ditayangkan

API dulu, baru halamannya. Migrasi `0004` hanya menambah tabel. Halaman baru dengan server lama membuat tombol bingung menjawab gagal terkirim.
