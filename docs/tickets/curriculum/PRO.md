# Panduan Dasar Pemrograman dan Git

Berlaku untuk K42 sampai K53. Ditugaskan Bryan pada 28 Desember 2026: tuntaskan Dasar Pemrograman dan Git. Frontend, Backend dan Fullstack nanti.

Baca dulu, berurutan: [AGENTS.md](../../../AGENTS.md), [Tiga induk teknikal](../../learn-plan.md#tiga-induk-teknikal), [K40](K40.md), lalu mainkan contohnya di `lessons/variabel.tsx`. “Putting a screen together” di [DESIGN.md](../../../DESIGN.md) sebelum menulis layar.

## Alur tiap tiket

1. **Naskah.** Tulis di berkas tiketnya (`K43.md` dan seterusnya), commit di branch tiket, lalu kirim pesan ke koordinator. **Jangan menulis layar materi sebelum naskahnya disetujui.**
2. **Review naskah.** Koordinator memeriksa soal, pilihan dan teori. Perbaiki, lalu kirim lagi.
3. **Bangun.** Satu commit per materi. Jalankan hanya tes yang tersentuh, lihat [Tes](#tes).
4. **Serahkan.** Kirim hash, yang dijalankan beserta hasilnya, dan yang belum. Koordinator mereview layarnya, lalu menggabungkan ke `update/materi-baru`.
5. Ambil tiket berikutnya dari koordinator. Buat worktree-nya dari `update/materi-baru` yang terbaru, di `.worktrees/<tiket>`.

Jangan merge, push, menyentuh `main`, server, atau port 4500 dan 4600. **`bun run cek` tidak dijalankan siapa pun selain koordinator**, juga tanpa `--semua`, dan itu pun sekali di akhir. Permintaan Bryan. Jangan membuat sub agent.

## Pembagian

| Tiket | Isi | Menunggu |
|---|---|---|
| K42 | Mesin program untuk seluruh bahasa yang dipakai, dan materi yang diunduh saat dibuka | K41 |
| K43 | Logika: PRO-02 sampai PRO-05 | K42 |
| K44 | Alur program: PRO-06 sampai PRO-08 | K42 |
| K45 | Fungsi: PRO-09 sampai PRO-11 | K42 |
| K46 | Kumpulan data: PRO-12, PRO-13 | K42 |
| K47 | Memori program: PRO-14 sampai PRO-16 | K42 |
| K48 | Algoritma: PRO-17 sampai PRO-20 | K42 |
| K49 | Bug: PRO-21 sampai PRO-23 | K42 |
| K50 | Simulasi Git, dan Riwayat: GIT-01, GIT-02 | K41 |
| K51 | Cabang: GIT-03 sampai GIT-05 | K50 |
| K52 | Kerja bareng: GIT-06, GIT-07 | K50 |
| K53 | Balasan yang menebak sebab, di delapan materi Pemrograman | K43, K46 sampai K49 |

“Menunggu” berlaku untuk membangun. Naskahnya boleh ditulis sekarang.

## Daftar materi

ID, kode, syarat dan alamat ini sudah tetap, supaya cabang yang berjalan bersamaan cocok waktu digabung.

| Kode | `id` | `needs` | Alamat | Isinya |
|---|---|---|---|---|
| PRO-02 | `tipe` | `variabel` | `angka-dan-teks` | Angka dan teks. `2 + 2`, `"2" + "2"`, `Number` dan `String` |
| PRO-03 | `banding` | `tipe` | `boolean` | `true` dan `false`, `===`, `<`, `>=`. Beda `=` dan `===` |
| PRO-04 | `gabung-syarat` | `banding` | `operator-logika` | `&&`, `\|\|`, `!` |
| PRO-05 | `percabangan` | `banding` | `percabangan` | `if`, `else`, `else if`. Cuma satu cabang yang jalan |
| PRO-06 | `ulang-syarat` | `percabangan` | `loop` | `while`, lalu `for`. Loop yang tidak pernah berhenti |
| PRO-07 | `ulang-dalam` | `ulang-syarat` | `loop-bersarang` | Loop di dalam loop |
| PRO-08 | `telusur` | `ulang-syarat` | `menelusuri-program` | Tabel jejak: isi tiap variabel di tiap baris |
| PRO-09 | `buat-fungsi` | `percabangan` | `fungsi` | Membuat dan memanggil. Dibuat belum berarti jalan |
| PRO-10 | `masukan-hasil` | `buat-fungsi` | `parameter-dan-return` | Parameter dan `return`. Beda `return` dan `console.log` |
| PRO-11 | `lingkup` | `masukan-hasil` | `scope` | Variabel di dalam dan di luar fungsi |
| PRO-12 | `array` | `ulang-syarat` | `array` | Nomor mulai dari 0, `length`, `push`, memakai loop |
| PRO-13 | `objek` | `array` | `objek` | Nama dan nilai, array berisi objek |
| PRO-14 | `referensi` | `objek`, `lokasi` | `referensi` | Angka disalin, array dan objek ditunjuk bersama |
| PRO-15 | `stack` | `lingkup`, `lokasi` | `stack` | Tumpukan panggilan fungsi, kembali ke mana, stack overflow |
| PRO-16 | `heap` | `referensi`, `stack` | `heap` | Data yang tetap ada sesudah fungsinya selesai, dan kapan dibuang |
| PRO-17 | `pecah-masalah` | `masukan-hasil`, `array` | `memecah-masalah` | Masukan, hasil, contoh kecil, lalu langkahnya |
| PRO-18 | `mencari` | `pecah-masalah` | `algoritma-pencarian` | Satu per satu, lalu belah dua di daftar yang urut |
| PRO-19 | `mengurutkan` | `mencari` | `algoritma-pengurutan` | Satu cara mengurutkan sampai paham |
| PRO-20 | `hitung-langkah` | `mengurutkan` | `kompleksitas` | Langkahnya bertambah bagaimana waktu datanya bertambah |
| PRO-21 | `jenis-error` | `buat-fungsi` | `jenis-error` | Salah tulis, berhenti di tengah, jalan tapi hasilnya salah |
| PRO-22 | `baca-error` | `jenis-error` | `membaca-error` | Nama error, baris, dan urutan panggilan. Teks aslinya berbahasa Inggris |
| PRO-23 | `uji-pinggir` | `array`, `masukan-hasil` | `menguji-program` | Kosong, satu, nol, paling besar |
| GIT-01 | `commit` | `folder-hp` | `git-commit` | Menyimpan versi. `status`, `add`, `commit` |
| GIT-02 | `riwayat` | `commit` | `git-log` | `log`, `diff`, dan mengembalikan versi lama |
| GIT-03 | `branch` | `riwayat` | `git-branch` | Mencoba tanpa merusak yang jalan |
| GIT-04 | `merge` | `branch` | `git-merge` | Menyatukan dua cabang |
| GIT-05 | `konflik` | `merge` | `git-konflik` | Baris yang sama diubah berbeda, dan memilih isinya |
| GIT-06 | `github` | `riwayat` | `github` | Repo di laptop dan di GitHub. `clone`, `push`, `pull` |
| GIT-07 | `pull-request` | `merge`, `github` | `pull-request` | Mengusulkan perubahan, direview, lalu digabung |

Nama lucunya (`name`) kamu yang menentukan di naskah, dari cerita materinya. Labelnya di peta sudah ada di `lib/tree.ts`.

## Bentuk satu materi

Sama dengan PRO-01: Tebak dulu, Utak-atik, Teori, Susun, Tulis, Buat sendiri, Ingat lagi. Boleh berbeda kalau materinya memang butuh, dengan alasannya di naskah. Yang menentukan lulus adalah hasil buatan pelajar.

- Satu materi satu ide. Teorinya tiga kartu, paling banyak empat.
- Satu layar paling banyak sekitar delapan baris kode.
- “Buat sendiri” dinilai dari perilaku programnya, dan dicoba lagi dengan nilai lain. Menulis hasil jadi tidak lulus.
- Semua bisa dikerjakan di HP. Kode ditap dari potongan, yang diketik cuma nama, angka dan teks. Halaman boleh menggulir.
- Ceritanya dari dunia yang sudah ada: Dini, Raka, Moci, Bu Sri, Kakek, Nenek. Nadanya santai, sama dengan PRO-01.

## Naskah

Satu tabel untuk tiap bagian yang bertanya:

| Kolom | Isinya |
|---|---|
| `ask`, `todo` | Persis seperti yang akan tampil |
| Kode | Persis, dan hasilnya kalau dijalankan di JavaScript asli |
| Pilihan | Semua tombol atau bentuk jawaban yang diterima |
| Benar, dan **kenapa yang lain pasti salah** | Satu kalimat untuk tiap pengecoh |
| Balasan | Untuk benar, dan untuk tiap jawaban yang salah |
| **Bekalnya di mana** | Kalimat atau gambar yang memberi jawabannya: di layar ini, atau di bagian mana sebelumnya |
| Petunjuk | Dari samar ke jelas |

### Balasan hanya menyebut yang terbukti

Pembacaan 12 materi sebagai murid baru (2026-12-28) menemukan balasan yang menebak sebab dari hasil program saja. Murid yang menulis `return harga[1]` dibalas "Taruh return sesudah loop", padahal kodenya tidak punya loop.

- Balasan yang menyebut sebab harus memeriksa sebab itu di kode, bukan cuma di hasilnya. Kalau dua kesalahan memberi hasil yang sama, bedakan dulu.
- Kalau sebabnya tidak diketahui, sebut apa yang tampil dan apa yang diminta. Jangan menebak.
- Kalau balasan memakai nilai percobaan lain, sebut bahwa itu percobaan lain: "Kalau skornya 130, hasilnya false." Murid tidak melihat angka itu di layarnya.
- Jawaban benar yang tidak lewat cara yang diharapkan diterima dengan balasan yang cocok untuk kodenya.
- Untuk tiap soal menulis, coba sedikitnya: angka langsung tanpa cara yang diminta, tanda kurung yang terlupa, `return` di dalam loop, dan hasil yang benar karena kebetulan.
- Nama fungsi dan variabel jangan kata sambung sehari-hari. "Buat fungsi buat yang..." terbaca dua arti.

Tulis juga teks teori lengkap, pertanyaan “Ingat lagi”, istilah baru beserta artinya, dan salah paham yang disasar.

## Aturan soal

Ini yang diperiksa koordinator. Semuanya berasal dari soal yang pernah membingungkan orang.

1. **Jawabannya bisa ditemukan** dari yang tampil di layar atau diajarkan sebelumnya. Kalau tidak ada kalimat atau gambar yang memberi jawabannya, tampilkan dulu aturannya.
2. **Cuma satu pilihan yang benar.** Coba bela tiap pengecoh. Kalau bisa dibela, ganti. Contoh yang pernah lolos: “Masih ada” dan “Ada, belum berjalan”.
3. **Pertanyaannya menyebut bendanya.** Bukan “Kenapa begitu?”, tapi “Kenapa layarnya menampilkan 22?”.
4. **Soal kode menampilkan kodenya.** Jangan menceritakan kode dengan kalimat, juga di “Ingat lagi”.
5. **Kalau yang ditanya dua hal, tiap pilihan menjawab dua-duanya.**
6. **Bantuan tidak berjejer dengan jawaban.** Pakai `hints`.
7. **Tombol menyebut akibatnya:** “Nyalakan lampu kiri”, bukan “Kiri · mati”. Namanya sama dengan yang tertulis di gambar.
8. **Jawaban yang diketik** cuma untuk pertanyaan dengan satu jawaban pendek. Daftar semua ejaan yang wajar di `also`. Hindari “di mana” dan “apa” yang bisa dijawab dengan benda lain.
9. **Istilah muncul sesudah bendanya kelihatan,** lewat `[istilah]` sekali, dan sesudah itu cuma nama aslinya.
10. **Benar secara teknis.** Yang disederhanakan ditulis di naskah, beserta apa yang sebenarnya. Isi stack dan heap berbeda antar bahasa dan mesin, jadi jangan menjanjikan letak pastinya.
11. **Angka ribuan tanpa titik** di kode dan di kalimat yang membahas kode.
12. **Warna punya arti tetap.** Sisi kiri dan kanan tanda = lewat `Sides`. Ungu, merah dan hijau untuk penilaian.

## Berkas yang disentuh semua orang

Tambahkan barismu saja dan jangan merapikan baris orang lain. Koordinator yang menyelesaikan bentroknya.

`lessons/index.ts`, `lib/slugs.ts`, `lib/tree.ts` (ganti `{ id, name, mark, ask }` jadi `"id"`, dan tambah labelnya), `lib/istilah.ts`, `istilah.test.ts` (`ALSO`), `lessons/briefing.ts`, `dev/MenuExample.tsx` (`made`), `tests/lessons/run.cjs` (`stages`), `tests/semua-layar.cjs` (`WEB`), dan kunci jawabannya di `tests/lessons/kunci/<id>.cjs`.

Komponen bersama, yaitu `toys/`, `learning/` dan `lessons/Jalankan.tsx`, diubah lewat pemiliknya. Mesin program milik K42, simulasi Git milik K50. Butuh sesuatu di sana? Kirim pesan ke koordinator.

## Tes

Per materi: `bunx tsc --noEmit`, `bun test`, lalu dengan build di port sendiri:

```sh
node ~/.local/share/rpn-bukti/alat/turn.cjs node tests/lessons/main.cjs --url http://127.0.0.1:<port> --only <id>
node ~/.local/share/rpn-bukti/alat/turn.cjs node tests/lessons/papan.cjs --url http://127.0.0.1:<port>
```

`turn.cjs` membuat tes browser antre bergiliran, karena memori laptop terbatas. `papan.cjs` cukup sekali per tiket, sesudah semua materinya jadi. Lihat juga tiap layar di 393 × 760, 320 × 568 huruf besar, dan 1395 × 800, dan perbaiki yang tidak nyaman sebelum menyerahkan.

Untuk membuka materi yang masih terkunci di build sendiri: `VITE_BUKA=<id>,<id> bunx vite build`.
