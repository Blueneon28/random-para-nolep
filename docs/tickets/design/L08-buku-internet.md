# L08 · Rak baru, halaman A5, dan Bab 1 buku internet

**Status** · Tayang 29 Desember 2026, 19.42 WIB, app belajar dari `01c3bbb`: rak, halaman, Bagian 1, dan Bagian 2. API tetap `60dfeb1`, halaman depan tetap `67d71af`. Lanjutannya di [L09](L09-buku-bagian-3.md).

Bryan meminta buku “Bagaimana Internet Bekerja?” jadi lengkap, padat, seukuran kertas, dan lima buku lain bertuliskan “Segera hadir”. Kerangkanya 48 bab dalam 9 bagian, ada di [contents.ts](../../../apps/learn/src/library/contents.ts).

## Rak

- Buku internet ada di depan, di sebelah Moci. Tombolnya “Mulai membaca”, lalu “Lanjut Bab 1” dengan nama bagian yang terakhir dibaca.
- Daftar isi menampilkan semua bab. Yang belum ditulis bertuliskan “Segera hadir”.
- Lima buku lain redup dan bertuliskan “Segera hadir”. Menekannya hanya membuka sinopsis.
- “Pilihkan buku”, filter, dan pencarian rak dihapus, karena baru satu buku yang bisa dibaca.
- Naskah dan gambar buku lain tidak dihapus: `bulan.ts`, `perpustakaan.ts`, `tanpa-sinyal.tsx`, `moci-digital.tsx`, `MoonVideo.tsx`, dan `comic/library`. Tidak ada yang memuatnya sekarang. Pembungkus cuplikan (`Excerpt.tsx`) dihapus karena memakai pembaca yang lama.

## Halaman

- [sheet.ts](../../../apps/learn/src/library/sheet.ts) menentukan ukuran kertas: dua halaman A5 di laptop, satu di tablet tegak, dan di HP satu halaman seukuran layar. Layar yang tingginya kurang dari 480 px mulai dari mode Gulir.
- Semua bab yang sudah jadi disatukan jadi satu buku, atas permintaan Bryan. Nomor halamannya satu urutan, dan membalik halaman atau menggulir langsung masuk ke bab berikutnya. Tiap bab mulai di halaman baru.
- Teksnya satu aliran yang dibagi browser jadi kolom selebar halaman. Paragraf baru menjorok, tanpa baris kosong.
- Gambar yang tidak muat turun ke halaman berikutnya, dan paling banyak dua paragraf sesudahnya maju mengisi tempatnya. Karena itu teks harus menyebut gambar dengan nomornya, bukan “di bawah ini”.
- Posisi dan penanda disimpan per paragraf, jadi tetap benar walau huruf atau layarnya berganti. Alamat, posisi, dan penanda versi delapan halaman diarahkan ke bagian yang menceritakan hal yang sama.
- Nomor sumber membuka keterangannya, dan daftar lengkap ada di akhir bab. Catatan kaki di dasar halaman tidak dipakai, karena kolom browser tidak bisa menaruhnya di sana.
- Yang berubah setelah ditekan sudah mendapat ruang untuk keadaan terbesarnya sejak awal (`Changing` di `Kit.tsx`). Tanpa itu, gambar yang membesar pindah ke halaman berikutnya dan hilang dari pembaca.
- “Cari di buku” mencari di semua bab yang sudah jadi.

## Bab 1

Lima gambar, dua di antaranya bisa dicoba, satu percobaan dengan mode pesawat, dua pertanyaan, dan 17 sumber. Tiap bagian sumber dibaca lagi pada 27 atau 29 Desember 2026. Halaman ITU dibaca lewat alat pengambil halaman, yang lain dari teks RFC-nya. Belum ada editor kedua.

Yang dihitung sendiri, bukan dari sumber: jarak lurus Jakarta ke Makassar 1.397 km, 7 milidetik, 2.143 paket, dan 2,4 detik. Ukuran foto dan kecepatan sambungan adalah contoh, dan bab itu menyebutnya.

## Bab 2 sampai 5

Lebih pendek dari Bab 1, 12 sampai 15 halaman di laptop. Tiap bab punya dua gambar, satu di antaranya bisa ditekan, satu percobaan, dan dua pertanyaan.

- Sumber sejarah yang berselisih tidak dipilih diam-diam. Bab 4 menjelaskan kenapa tahun masuknya internet ke Indonesia berbeda-beda, dan menyebut tiap tanggal bersama kejadiannya.
- Yang sandarannya paling lemah: ping 7 Juni 1994 (artikel VOI), Indonet sebagai ISP komersial pertama (keterangan perusahaannya sendiri), dan jaringan kampus (salindia pelakunya). Catatan sumbernya mengatakan begitu.
- Tidak dipakai karena halamannya tidak bisa dibuka: tanggal pendaftaran .id, halaman CERN, dan panjang kabel Palapa Ring, yang angkanya juga berbeda-beda di berita.
- Dihitung sendiri: lama pengiriman di Gambar 4.1, dan 52 juta orang yang belum memakai internet.

## Bab 6 sampai 10

- Tiap bab 10 sampai 11 halaman di laptop. Gambarnya digambar kode di `Drawings.tsx`, memakai warna kertas yang sudah ada.
- Yang bisa ditekan: delapan bit, jumlah piksel, jumlah pengukuran suara, pola kompresi, sinyal tiap huruf, dan panjang gelombang.
- Tidak ditulis karena sumbernya tidak bisa dibuka: pasal izin frekuensi di UU 36/1999. Bab 10 hanya menyebut bahwa pemerintah mengatur pembagiannya.
- Pengetahuan umum tanpa nomor sumber: pilinan pada kabel Ethernet, ukuran Full HD, dan beberapa warna cahaya dalam satu serat.
- Jarak penguat kabel laut berasal dari satu contoh dalam naskah arXiv. Bab 26 membutuhkan sumber yang lebih baik.

## Gaya bahasa

Setelah membaca, Bryan merasa sebagian kalimat terlalu gaul atau tidak jelas maksudnya, misalnya judul “Pinggang yang sempit”. Kelima bab ditulis ulang. Faktanya tidak berubah. Aturannya untuk bab berikutnya:

- Bahasa Indonesia yang lugas, seperti buku pelajaran yang ramah. Sapaannya “kamu”. Pakai “tidak”, “setelah”, “jika”, dan “menjadi”.
- Judul menyebut isi bagiannya. “Peran IP sebagai penghubung”, bukan “Pinggang yang sempit”.
- Jelaskan bendanya dulu dengan kalimat biasa. Perumpamaan hanya dipakai jika membantu, cukup satu untuk satu gagasan, dan tidak dijadikan istilah.
- Hubungkan kalimat dengan “karena”, “sehingga”, atau “namun”. Jangan memotongnya menjadi deretan kalimat pendek.
- Benda tidak diperlakukan seperti orang. Router tidak berjanji, dan jaringan tidak saling kenal.
- Tiap paragraf punya satu tujuan yang jelas.

## Menulis bab berikutnya

1. Tambah entri di `written` di `contents.ts`: pertanyaan pembuka, lama baca, dan bagian-bagiannya. Id bagian dipakai penanda dan alamat, jadi tidak diganti sesudah tayang.
2. Tulis `library/internet/<id>.tsx`. Pakai `Figure`, `Pick`, `Stages`, `Years`, `Myth`, `Question`, dan `Reveal` dari `Kit.tsx`. Beri teks di antara dua gambar, supaya ada yang bisa mengisi halaman. Tiap blok satu elemen.
3. Tambah sumber di `sources.ts`, sesudah bagiannya benar-benar dibaca.
4. `library.test.ts` memeriksa urutan nomor sumber, istilah, isi tiap bagian, dan lama baca.

## Pemeriksaan

- `tsc` dan `bun test` lolos, 429 tes, delapan di antaranya baru.
- `tests/library.cjs` ditulis ulang dan lolos di 320 × 568, 393 × 760, 820 × 1180, dan 1366 × 768: rak, lima buku lain, tiap halaman semua bab yang sudah jadi, gambar yang bisa ditekan di tiap keadaannya, sumber, ensiklopedia, penanda, huruf besar, muat ulang, pencarian, daftar isi, soal, Tab ke halaman lain, Gulir, alamat dan data lama, dan axe.
- Buku dengan sepuluh bab jadi 256, 143, 73, dan 130 halaman di keempat ukuran itu, dan terisi rata-rata 92, 93, 95, dan 93 persen di luar halaman terakhir tiap bab. Keempat ukuran dites bersamaan, 54 detik.
- Biaya satu buku utuh, Chromium di laptop, layar 393 × 760, lima bab lalu bab yang sama diulang jadi 50. Membuka 5 bab dengan CPU diperlambat 6×: 0,9 detik. Membuka 50 bab: 0,8 detik tanpa perlambatan, dan 5,2 detik dengan 6×. Membalik halaman paling lama 63 milidetik. Ini simulasi, belum HP fisik. Diukur lagi dengan sepuluh bab yang sebenarnya: 0,8 detik, dan 1,3 detik dengan CPU 6× lebih lambat. **Sebelum buku melewati sekitar 20 bab, waktu bukanya harus diringankan**, misalnya dengan menyimpan hasil pengaturan halaman.
- Dilihat juga di 1920 × 1080, 844 × 390, dan 320 × 568 huruf besar, dan lembar yang sedang dibalik di laptop dan HP.

CSS yang sengaja diubah: `Library.module.css`, `LibraryReader.module.css`, dan `Lookup.module.css`. `InternetSources.module.css` jadi `Citation.module.css`. Semuanya hanya dipakai Library, kecuali `Lookup.module.css` yang juga dipakai tombol di Kamus.

`bun run cek --semua` lolos di `01c3bbb`, 43 pemeriksaan. Putaran pertama di `d449d01` menemukan dua hal:

- Tautan di empat tiket lama menunjuk ke berkas yang sudah diganti. Dibetulkan.
- Pembanding CSS tidak bisa membuat build lama, karena sejak M11 app belajar mengambil alamat donasi dari `apps/landing/src/lib`. Folder itu sekarang ikut diambil `cek.cjs`.

Main materi juga gagal sekali: tulisan “Dapet!” di permainan `jarak` muncul tepat saat layarnya dibandingkan. Lolos waktu diulang tanpa perubahan.

Sepuluh jenis `BEDA`, semuanya satu tombol di `branch-6`, layar 360 × 740: di rekaman baru tombolnya masih nonaktif. Tidak ada berkas materi Git atau gaya bersama yang berubah, jadi ini beda waktu perekaman.

Di situs yang tayang, buku dibaca dari posisi lama sampai halaman terakhir pada 1366 dan 393 px tanpa error, dan penanda serta alamat lama menuju tempat yang benar.

Belum: HP fisik, pembaca layar, dan editor kedua.
