# Catatan perubahan

Yang berubah di [learn.randomparanolep.org](https://learn.randomparanolep.org), terbaru di atas. Hanya memuat yang sudah tayang.

## 30 Desember 2026, pukul 01.16

Halaman depan dan app belajar sekarang bisa dipakai dalam bahasa Inggris. Terjemahannya dikerjakan oleh [Blueneon28](https://github.com/Blueneon28) lewat pull request pertama di repo ini.

### Fitur baru

- Pilihan bahasa Indonesia dan Inggris. Tombolnya bertuliskan bahasa tujuannya, dan pilihannya diingat di browser.
- Dalam bahasa Inggris tersedia: semua layar, materi, komik, tes ulang, ujian, proyek, kamus, dan catatan. Isi buku di Library masih berbahasa Indonesia.
- Mengganti bahasa di tengah latihan tidak menghapus yang sudah diketik.
- Halaman depan bahasa Inggris ada di [randomparanolep.org/en](https://randomparanolep.org/en/).

### Peningkatan

- Email lupa kata sandi mengikuti bahasa layar saat diminta.

### Untuk yang ikut mengembangkan

- Teks baru ditulis dalam dua bahasa. Tempatnya ada di “Dua bahasa” di `docs/frontend-architecture.md`, dan `bun test` gagal kalau ada kalimat utuh di materi yang belum punya bahasa Inggris.
- Nama variabel dan potongan kode tidak diterjemahkan. Tandai dengan `data-no-tx`.
- `/api/forgot` menerima `lang`.

## 29 Desember 2026, pukul 22.19

### Materi baru

- Bagian 4 buku “Bagaimana Internet Bekerja?”, Alamat dan nama: IPv4, IPv6, DHCP, NAT, DNS, serta domain dan pemiliknya.
- Bagian 5, Perjalanan data: paket, routing, BGP, internet exchange, kabel laut, dan satelit. Sekarang 27 dari 48 bab sudah bisa dibaca.

### Peningkatan

- Buku lebih cepat dibuka, terutama di HP yang lambat, dan tidak bertambah berat ketika babnya bertambah. Pada kunjungan pertama, nomor halaman menyusul sesaat setelah buku terbuka.
- Bab 9: jarak alat penguat pada kabel laut diperbarui menjadi sekitar 70 kilometer, dengan sumber yang lebih kuat.

### Perbaikan bug

- Dalam cara baca Gulir, alamat halaman ditulis terlalu sering saat digulir cepat. Sekarang alamatnya ditulis setelah gulirannya berhenti.

### Untuk yang ikut mengembangkan

- Tiap bab menata halamannya sendiri di `library/Chapter.tsx`. Penjelasan dan hasil ukurnya ada di tiket L10.

## 29 Desember 2026, pukul 20.36

### Materi baru

- Bagian 3 buku “Bagaimana Internet Bekerja?”, Jaringan di sekitar kita: Wi-Fi, switch dan alamat MAC, router dan modem rumah, jaringan seluler 4G dan 5G, serta ISP. Sekarang 15 dari 48 bab sudah bisa dibaca.

## 29 Desember 2026, pukul 19.42

Buku “Bagaimana Internet Bekerja?” di Library ditulis ulang dari awal. Sepuluh dari 48 babnya sudah bisa dibaca.

### Materi baru

- Bagian 1, Mengenal internet: perjalanan sebuah foto, apa itu internet, sejarahnya, internet di Indonesia, dan lapisan-lapisan internet.
- Bagian 2, Dari data menjadi sinyal: bit dan byte, foto dan suara digital, kompresi, kabel tembaga dan serat optik, serta gelombang radio.
- Tiap bab berisi gambar yang bisa dicoba, satu percobaan, dua soal latihan, dan daftar sumbernya.

### Fitur baru

- Pencarian di dalam buku.

### Peningkatan

- Halaman buku berukuran seperti kertas A5: dua halaman berdampingan di laptop, dan satu halaman seukuran layar di HP. Semua bab menyambung, baik dibalik maupun digulir.
- Penanda dan posisi terakhir disimpan per paragraf, jadi tetap tepat walau ukuran huruf atau layarnya berganti. Penanda dan tautan lama tetap berlaku.
- Rak menampilkan daftar semua bab. Bab yang belum ada ditandai “Segera hadir”.
- Lima buku lain, termasuk dua komik pendek, ditutup dulu dan ditandai “Segera hadir”.

### Untuk yang ikut mengembangkan

- Kerangka buku ada di `apps/learn/src/library/contents.ts`, dan isi tiap bab di `apps/learn/src/library/internet`.
- Cara menulis bab baru dan gaya bahasanya ada di `docs/tickets/design/L08-buku-internet.md`.
- Panduan Canvas 2D untuk HP kelas bawah dan hasil pengukurannya ada di `docs/canvas-2d.md`.

## 29 Desember 2026, pukul 16.55

### Fitur baru

- Link donasi lewat Saweria di menu utama dan di [halaman depan](https://randomparanolep.org). Uangnya dipakai buat server dan pengembangan RPN. Materinya tetap gratis dan sama buat semua orang.

## 29 Desember 2026, pukul 00.04

Dasar Pemrograman dan Git lengkap: 30 materi baru, jadi 88 semuanya.

### Materi baru

- Dasar Pemrograman, 23 materi: variabel, tipe data, membandingkan, syarat, loop, fungsi, scope, array, objek, referensi, stack, heap, memecah masalah, mencari, mengurutkan, menghitung langkah, membaca error, dan menguji program.
- Git, 7 materi: commit, riwayat, branch, merge, konflik, GitHub, dan pull request.
- Program di materi itu benar-benar jalan, baris demi baris, dengan isi memorinya terlihat. Di HP kodenya bisa disusun dari tombol tanpa membuka keyboard.

### Fitur baru

- Tombol "Cari materi" di skill tree.
- Alamat tiap materi menyebut isinya, misalnya `/materi/algoritma-pencarian`. Alamat lama tetap membuka materi yang sama.

### Peningkatan

- Skill tree dibagi jadi Web Development Dasar, Dasar Pemrograman, dan Git. Waktu dilihat dari jauh gambarnya lebih sederhana, supaya gerakannya lebih lancar.
- Warna untuk tebakan, jawaban benar, dan jawaban salah sekarang sama di semua materi.
- Tombol Petunjuk dipisah dari pilihan jawaban, dan petunjuk yang dibuka selalu terlihat utuh.
- Soal di materi web yang bisa dibaca dua arti ditulis ulang.
- Frontend, Backend, dan Fullstack ditandai "Segera hadir".

### Untuk yang ikut mengembangkan

- Penerjemah JavaScript kecil untuk materi Pemrograman ada di `apps/learn/src/toys/run.ts`, dan simulasi Git di `apps/learn/src/toys/git`.
- Aturan menulis soal dan balasan ada di `docs/tickets/curriculum/PRO.md`.
- `VITE_BUKA` membuka materi terkunci di build lokal.
- Server harus mengembalikan `index.html` untuk alamat `/materi/...`.

## 27 Desember 2026, pukul 19.05

Perpustakaan Moci dibuka, dan soal di materi komputer ditulis ulang supaya lebih jelas.

### Fitur baru

- Library di menu utama: satu buku tentang cara kerja internet, dua komik pendek, dan tiga cuplikan. Bisa menandai halaman, membesarkan huruf, dan lanjut dari halaman terakhir.
- Ensiklopedia di Library: cari arti istilah, lalu buka istilah yang berkaitan, materi asalnya, atau sumbernya.
- Kamus istilah di Catatanku, berisi istilah dari materi yang sudah dikuasai.
- Tombol "Bagian ini bikin bingung" di tiap langkah materi. Bisa dipakai tanpa akun, dan kirimannya tidak menyimpan nama, akun, atau alamat.

### Peningkatan

- Soal, petunjuk, dan balasan salah di materi KOM ditulis ulang supaya jelas apa yang ditanyakan. Di materi byte emoji, aturan UTF-8 sekarang ditunjukkan dulu sebelum soalnya.
- Komik ikut membesar di layar besar, dari laptop 1420 piksel sampai 4K.
- Tiap lencana di profil menyebut syaratnya dengan kalimat biasa.

### Untuk yang ikut mengembangkan

- Admin bisa melihat di materi mana orang nyangkut, tanpa nama atau akun.
- `tests/library.cjs` membuka semua buku di hasil build.
- `bun run cek --semua` dijalankan sekali di akhir batch tiket, bukan di tiap tiket.

## 27 Desember 2026, pukul 01.15

Bagian Komputer & Internet lengkap: 50 dari 50.

### Materi baru

- Jaringan: Moci dimakan ikan? (paket), Satu angka meleset (alamat IP), Sinyal penuh, pesan diam (Wi-Fi), Kabel putus, tetap sampai (router), Internet itu di mana?, Sepuluh dan sepuluh (bandwidth), dan Moci telat melompat (latency).
- Sistem operasi: Foto Moci pindah (folder), 100%, tapi belum ada (memasang aplikasi), Senter minta kontak (izin), Sebelum layar utama (menyalakan HP), dan Moci jadi MO70 (memori tiap aplikasi).
- Bahasa web: 404 itu dari siapa? (HTTP), Paket tak kenal nama (DNS), Rahasia di kartu pos (HTTPS), Berhenti di 80% (mengirim file), dan Situsnya benar, halamannya lain (URL).
- Browser: Aplikasinya hidup, kok (tugas browser), Tombolnya pindah! (halaman digambar bertahap), Tombolnya diam saja (JavaScript), Halo, siapa? (cookie), dan Disuruh masuk lagi (sesi).
- Penutup: Setengah detik (semua yang terjadi dari satu ketukan), Empat keluhan (macam tugas di balik aplikasi), dan tiga misi: Game tersendat, Foto gagal terkirim, dan Video macet.

### Peningkatan

- Sesudah jalur NOL, tombol Lanjut meneruskan ke materi komputer dan internet, baru ke materi web.
- Peta skill lebih ringan digeser dan di-zoom waktu semua materi terlihat. Dari jauh, materi tampil sebagai titik.
- Di materi komputer, yang tebal di kotak instruksi hanya yang perlu dikerjakan.
- Di materi byte, delapan bit kedua ditulis di baris sendiri dan tiap byte diberi nama.

### Perbaikan bug

- Waktu peta skill dijauhkan, pembaca layar tidak lagi kehilangan nama materinya.

### Untuk yang ikut mengembangkan

- `lessons/instruksi.test.ts` menolak instruksi yang terlalu panjang dan soal yang tidak punya suruhan.
- Dua materi hanya boleh disambung sekali di peta. Kalau sudah jadi `needs`, hapus pasangannya dari `pairs`.
- Cara menulis misi dengan bukti dan beberapa sebab ada di `mission()`, di `comic/dasar/misi-video-kejadian.tsx`.

## 26 Desember 2026, pukul 19.35

Sepuluh materi pilihan baru tentang cara kerja komputer.

### Materi baru

- Moci kotak-kotak: gambar disimpan sebagai bilangan (piksel).
- Terangkan latarnya: kapan GPU membantu, dan kapan CPU sendiri sudah cukup.
- Meong jadi bilangan: bagaimana HP mencatat suara.
- Sama lama, beda ukuran: menghitung ukuran rekaman sampai byte terakhir.
- Koin salah kotak: alamat memori.
- Bolak-balik ke RAM: cache.
- Ikonnya hilang: beda ikon, file aplikasi, dan aplikasi yang sedang terbuka.
- Lagu yang tidak mau diam: proses yang tetap berjalan sesudah tampilannya ditutup.
- Main sambil dengar lagu: satu inti yang bergantian, dan dua inti yang bersamaan.
- Ikan untuk Moci: menyusun program pendek dan mencari di mana ia berhenti.

### Peningkatan

- Tombol back di tengah materi, tes ulang, atau ujian bertanya dulu sebelum keluar.
- Menu lebih cepat tampil di jaringan lambat, karena materi komputer baru diunduh saat dibuka.
- Materi komputer yang sudah terbuka tetap bisa diselesaikan walau internet putus. Kalau gagal diunduh, ada pesan dan tombol Coba lagi.

### Untuk yang ikut mengembangkan

- Tiap materi komputer punya satu berkas `comic/dasar/<id>.ts` yang diunduh lewat `load` di `lessons/index.ts`. Komiknya jangan diimpor langsung dari layar.
- Dua tes baru: `tests/kembali.cjs` untuk tombol back, dan `tests/muat.cjs` untuk materi yang diunduh saat dibuka.

## 26 Desember 2026, malam

Belajar komputer dari nol sudah bisa dimainkan.

### Materi baru

- Jalur utama, enam materi berurutan: HP juga komputer?, Pesan dua lampu, Siapa yang menghitung?, Foto setelah HP mati, Meja kerja di dalam HP, dan Misi: HP Dini penuh.
- Materi pilihan: Tuts yang tidak bunyi (input dan output), Yang bisa dipegang (hardware), Lima kue, empat lampu (biner), Delapan bit sekaligus (byte), dan Café jadi aneh (UTF-8).
- Lab HP bebas di akhir jalur utama, tempat mengutak-atik RAM dan penyimpanan tanpa dinilai.

### Fitur baru

- Tombol ‹ Tadi di materi komputer membuka lagi layar sebelumnya beserta jawabannya.
- Bar progres bisa ditekan di semua materi yang punya lebih dari satu langkah. Isinya daftar langkah, dan langkah yang sudah selesai bisa dibuka lagi.
- Garis antarmateri di skill tree punya penjelasan: kenapa keduanya berhubungan, dan apa akibatnya kalau salah satunya berubah.

### Peningkatan

- Tes ulang materi komputer cukup satu kasus pendek, bukan main materi dari awal.
- Tes ulang jadi harian, paling banyak tiga per hari, dan berhenti sesudah berhasil di dua hari berbeda. Sebelumnya mingguan.
- Catatanku menggabungkan tebakan yang sama, menaruh yang berulang di atas, dan menandai bagian yang sudah selesai lagi.
- Tampilan skill tree diperbarui.

### Perbaikan bug

- Materi yang sudah lulus lalu dimainkan lagi dan ditinggal di tengah tidak lagi ditawarkan sebagai “Lanjut” di depan materi baru.

### Untuk yang ikut mengembangkan

- Soal pilihan yang berulang gagal di tes kalau letak jawaban benarnya tidak pernah berpindah.
- Tes saran materi berikutnya tidak lagi menggandakan waktunya tiap ada materi baru: dari 27 detik jadi di bawah satu detik.
- Tes ujian lewat keyboard menunggu pratinjau selesai dimuat, jadi tidak lagi gagal sesekali.
- Standar menulis materi ada di [panduan tiket kurikulum](docs/tickets/curriculum/README.md).

## 26 Desember 2026, dini hari

### Fitur baru

- Masuk dengan Google.

### Peningkatan

- Tautan Bikin akun dan Masuk pindah ke bawah formulir.
- Zoom dua jari di skill tree lebih ringan di HP kelas bawah.
