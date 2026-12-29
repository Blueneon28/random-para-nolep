# M12 · Bahasa Inggris

Halaman depan dan app belajar sekarang bisa dibaca dalam bahasa Inggris. Bahasa Indonesia tetap jadi bahasa awalnya.

## Yang berubah

- **Halaman depan:** `/en/` dan `/en/about/`, dengan tautan ke bahasa satunya di atas. Link ke app belajar membawa pilihan bahasanya.
- **App belajar:** satu tombol bertuliskan bahasa tujuannya, “English” atau “Indonesia”, di bilah atas dan bilah materi. Di layar sampai 699 px tombolnya ada di bawah daftar menu utama, dan di semua layar pilihannya ada di paling atas pengaturan. Saat ujian tidak ada tombolnya di bilah.
- **Isinya:** layar, semua materi dan komik, tes ulang, ujian, proyek, kamus, catatan, dan rak Library. Pilihannya disimpan di browser.
- **Mengganti bahasa di tengah latihan** tidak menghapus yang sudah diketik. Catatan lama ikut berganti bahasa.
- **Tetap Indonesia:** isi buku internet, sampul buku, dan nama di dalam contoh kode. Rak Library mengatakan bahwa bukunya baru ada dalam bahasa Indonesia.

Cara menulis konten baru ada di "Dua bahasa" di [frontend-architecture.md](../../frontend-architecture.md).

## CSS yang sengaja diubah

- `Top.module.css`: `.lang` baru, untuk tombol bahasa. Disembunyikan sampai 699 px, karena di 480 px bilahnya sempat melebar dan mendorong tombol pengaturan keluar layar.
- `Menu.module.css`: `.lang` baru, tombol yang sama di menu utama, hanya sampai 699 px.
- `Machine.module.css`: `.calls h3 b` baru. Nama fungsinya sekarang punya elemen sendiri, dan hurufnya tetap seperti semula.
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

## Sesudah direview

Dikerjakan di `desain/M12`, di atas `main` yang sudah memuat Bagian 4 dan 5 buku internet.

- **Nama di dalam kode tidak diterjemahkan lagi.** Di mode Inggris, `kiri` dan `kanan` tampil sebagai `left` dan `right` di kotak memori, padahal di editor tetap `kiri`. `Js`, nama di kotak memori, dan tombol potongan kode sekarang bertanda `data-no-tx`.
- **Terjemahan tidak bergantung pada materi yang dibuka sebelumnya.** Yang dicari cuma paket materi yang sedang terbuka, lalu yang umum. Dulu paket lain ikut dicari, padahal 311 kalimat punya terjemahan berbeda di paket yang berbeda.
- **`?lang` dibaca sekali**, lalu dihapus dari alamat. Dulu ia membatalkan pilihan baru tiap halaman dimuat ulang.
- **Pilihan Indonesia di halaman depan** ikut terbawa ke app, hanya pada kunjungan saat tombolnya ditekan.
- **`/masuk/<apa saja>`** memeriksa pesannya dengan `Object.hasOwn` lagi, seperti sebelumnya.
- **Catatan "Ingat lagi"** yang lama dan baru dihitung sebagai kesalahan yang sama, walaupun pemisahnya sekarang baris baru.
- Lencana "Nempel" jadi "Locked in". "Stuck" berarti macet.
- **Teks Inggris dirapikan.** Tanda "—" di 316 baris diganti titik, koma, titik dua atau kurung, dipilih per kalimat. Nama keluarga sekarang satu bentuk di semua materi: Mom, Grandma, Grandpa, Uncle, Auntie, Big Sis. Nama di dalam kode program tetap, seperti `sapa("Nenek")`.
- **Email lupa kata sandi** mengikuti bahasa layar saat diminta, dan tautannya membuka app dalam bahasa itu. App mengirim `lang` ke `/api/forgot`. Database tidak berubah, dan app lama tetap mendapat email Indonesia.

Diperiksa: `tsc`, `bun test` (437 lolos), build kedua app, dan di Chromium: tombol bahasa di 320 sampai 1366 px, `?lang` lalu ganti bahasa lalu muat ulang, link dari halaman depan, halaman masuk, serta nama variabel di `mencari` dan `hitung-langkah`. Tes API: 28 lolos, dengan satu tes baru untuk bahasa email. Tautan email Inggris dibuka di Chromium.

**Pindaian mode Inggris, 30 Desember 2026.** Semua materi web, komik, ujian dan tes ulang dimainkan di salinan sementara yang mencatat tiap teks tanpa pasangan Inggris. Yang ketemu sudah diperbaiki: satu kalimat di `data-digital`, label di `penjawab` dan `ramai`, dua contoh ukuran di `layar`, satu sebab di `bengkel` dan `periksa-ai`, kalimat "belum dikenal", ekspresi kucing dan nama tombol simbol untuk pembaca layar, serta isi dialog Teori yang baru diterjemahkan sejak dialognya dibuka.

**Cek akhir batch**, `bun run cek --semua` di `81c2562`, 1.896 detik: 28 dari 32 lolos. Empat yang gagal diulang sendiri-sendiri, dan semuanya lolos:

- **Semua layar** dan **aturan CSS yang menang** mencari tombol pengaturan dengan nama lamanya. Namanya sekarang "Pengaturan tampilan dan bahasa". Tesnya diperbaiki, lalu yang diulang semua layar, dan pembanding CSS untuk layar pengaturan saja.
- **Main materi web** gagal di `jarak`, yang teksnya terus berganti karena kucingnya bergerak. Diulang per kelompok.
- **Aksesibilitas** habis waktu saat mengambil gambar layar. Diulang sendirian.
- **`BEDA`:** `margin-left` tombol pengaturan dari `auto` jadi 0, di semua layar, karena tombol bahasa ada di sebelahnya. Di dalam pengaturan, tombol pertama tiap baris sekarang dibandingkan dengan baris di atasnya, karena baris Bahasa baru ditambahkan paling atas. Aturannya sendiri tidak berubah.

API dirilis bersama app, karena `/api/forgot` berubah. Urutannya bebas.

## Belum

- Pilihan bahasa belum ikut akun, jadi tiap perangkat memilih sendiri. Karena itu email keputusan proyek masih berbahasa Indonesia: yang memicunya admin, bukan penerimanya.
- Belum ada tawaran bahasa Inggris untuk browser yang berbahasa Inggris.
- HP fisik.
- Belum ada penutur asli yang membaca bahasa Inggrisnya.
- Jawaban API sungguhan dalam mode Inggris.
- Langkah yang sudah selesai dan dibuka lagi tetap dalam bahasa saat dikerjakan.
