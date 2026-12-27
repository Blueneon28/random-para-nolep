# Q09 — `cek` tetap murah waktu materi bertambah

**Izin Bryan** · 27 Desember 2026, dijawab langsung: terapkan yang hasilnya besar dan yang berguna untuk jangka panjang. Cakupannya alat tes di `apps/learn/tests`. Kode aplikasi tidak berubah.

## Yang ditemukan

Diukur dari catatan waktu yang disimpan `cek` sendiri di 58 materi, 26–27 Desember 2026.

- Memainkan satu komik butuh 2 sampai 3 detik. Itu bukan yang mahal.
- Tiket materi baru menambah satu baris di `lessons/index.ts` dan beberapa istilah di `lib/istilah.ts`. Untuk dua berkas itu `cek` merencanakan semua layar dan semua materi. Akibatnya tiket materi melewatkannya: dari K16 sampai K38 hanya K24, K25 dan K27 yang mencatat hasil `cek`, dan 16 tiket menulis bahwa `cek` belum dijalankan. Tesnya dipilih dengan tangan, tiap tiket sedikit berbeda.
- Tiap komik membuka browser sendiri dan memakai satu tempat di antrean. Dengan memori yang cuma muat satu atau dua pemeriksaan, 48 komik menunggu satu per satu.
- Pembanding aturan CSS adalah pemeriksaan terbesar, dan 223 dari 275 keadaannya adegan materi. Build lama selalu direkam ulang di rilis, karena nama rekamannya ikut berubah tiap `lessons/index.ts` berubah. Ia juga ditanya soal materi yang belum dimilikinya.

## Yang berubah

1. **Daftar materi dan kamus dibaca per entri.** `cek` membandingkan isinya dengan awal branch. Entri materi yang ditambah atau diubah memilih materi itu dan kelima layar. Istilah yang ditambah atau diubah memilih materi yang menamainya, ditambah materi, layar, ujian dan tes ulang yang menulis katanya. Perubahan lain di kedua berkas itu tetap memicu semuanya.
2. **Semua komik dimainkan dalam satu browser.** `tests/komik.cjs` memainkannya empat sekaligus, masing-masing di jendela sendiri. Tesnya pindah ke `tests/komik/<id>.cjs` supaya seluruh folder ikut tersegel bersama alatnya. Satu komik masih bisa dijalankan sendiri.
3. **Pemain komik sekarang dibuktikan bisa gagal.** Tiga kasus baru di `selftest.cjs`: halaman yang sehat, materi yang tercatat tamat sebelum gambar terakhir, dan tombol yang tidak bisa ditekan.
4. **Tiap build ditanya dengan daftar materinya sendiri.** Di build lama, pembanding CSS hanya membuka materi yang ada di sana, dan catatannya hanya menyebut materi itu tamat. Materi yang baru ada di build sekarang tidak dibandingkan, dan `cek` menyebut jumlahnya.
5. **Rekaman build lama terpakai lagi sesudah materi bertambah.** Namanya dibuat dari isi build, daftar materi build itu, alatnya dan versi Chromium, bukan dari daftar materi hari ini. Rekaman yang dipakai lagi disimpan dua minggu lagi.

Yang tidak ikut dimainkan ditulis di baris "Belum dijalankan" dan tetap jalan di `--semua` hasil gabungan. Gerbang rilis tidak berubah.

## Kenapa ini tidak melonggarkan

- Materi lain hanya mencari entrinya sendiri lewat id (`App.tsx`, `ReviewRound.tsx`, `Ujian.tsx`). Yang menghitung dari seluruh daftar adalah `progress.ts` dan `tree.ts`, dan keduanya tampil di layar yang tetap dites.
- Sebuah istilah hanya bisa muncul atau dilarang di layar yang menulis katanya. Katanya dicari di semua berkas yang dipakai materi itu, dengan batas kata yang sama seperti `tests/istilah.cjs`. Pencariannya sengaja kelebihan: kata yang juga nama fungsi, misalnya `get`, memilih hampir semua materi.
- `bun test` tetap memeriksa naskah, kunci dan progres semua materi di tiap tiket.
- Di pembanding CSS, layar yang ada di kedua build direkam sama seperti dengan cara lama (buktinya di bawah). Yang tidak lagi dibandingkan hanya materi yang memang tidak punya pembanding di build lama. Kalau daftar materi build lama tidak terbaca utuh, yang dipakai daftar hari ini, seperti sebelumnya.

## Bukti

Diukur 27 Desember 2026 di laptop Bryan, lewat antrean tes yang sama dengan `cek` dan batas memori 5 GB. Build dari branch ini.

| Cara | 48 komik | Puncak memori |
|---|---|---|
| Satu browser per komik, berurutan (cara lama saat memori hanya muat satu) | 131 detik | 557 MB per komik |
| `komik.cjs`, satu per satu | 103 detik | 689 MB |
| `komik.cjs`, empat sekaligus (yang dipakai) | 29 detik | 1.059 MB |
| `komik.cjs`, delapan sekaligus | 20 detik | 1.601 MB, melewati jatah satu pemeriksaan |

Membuka browser ternyata hanya sekitar 0,6 detik per komik. Sisanya datang dari empat jendela yang jalan bersama dalam satu jatah memori.

- **Perencana, simulasi.** Aturan baru diputar ulang di 41 merge materi sejak 25 Desember. Untuk 27 merge yang menulis entrinya dengan `load`, ia memilih 1 materi (median) dari yang dulu 32 sampai 58. Dua merge memilih 43 dan 46 materi, karena istilahnya `get` dan `post` juga nama fungsi. Empat belas merge lama tetap memilih semuanya, karena menambah baris `import` di luar entri.
- **Bisa gagal.** `node tests/selftest.cjs --alat komik.cjs`: 3 dari 3 dalam 8 detik. Halaman sehat lolos, dan dua kerusakan tertangkap.
- **`bun test`** 355 lolos. Tujuh tes baru: lima di `cek.test.ts` untuk aturan per entri dan jalan mundurnya ke "semua", satu untuk nama rekaman, dan satu di `cascade.test.ts` untuk daftar materi build lama.
- **`bun run cek`** di keadaan akhir branch ini, dua pemeriksaan browser sekaligus: semua lolos, 41 pemeriksaan dalam 161 detik, 35 di antaranya sudah lolos untuk build dan tes yang sama persis. Kode aplikasinya tidak berubah, jadi build-nya sama dengan `main` di `d7ce1f6`. Belum dijalankan: paket lengkap setelah digabung.
- "main komik: 48 materi" di dalam `cek`: 30,5 detik di putaran pertama. Di dua putaran sesudahnya 61 detik, waktu laptop sibuk dan ia jalan di samping pemeriksaan lain.

## Bukti pembanding CSS

Build lama di sini `7b4f3fd`, versi tayang sebelumnya dengan 31 materi. Build baru punya 58.

**Menambah halaman tidak dipakai.** Merekam build baru, 275 keadaan:

| | Lama | Puncak memori |
|---|---|---|
| 3 halaman (tetap) | 162 detik | 2.830 MB |
| 6 halaman | 106 detik | 5.286 MB |

**Build lama, dua cara, satu sesi:**

| Cara | Keadaan | Lama |
|---|---|---|
| Daftar materi hari ini (cara lama) | 275 | 262 detik |
| Daftar materinya sendiri | 194 | 205 detik |

Dari 194 layar yang ada di kedua daftar, 164 berbeda isi catatannya, karena catatan itu menyebut semua materi tamat. Semuanya terekam sama. Selisihnya 3 jenis, di dua layar peta yang definisinya sama persis di kedua daftar (`pohon-jalan` dan `pohon-lewat-ujian` di 360 × 740). Dua layar itu lalu direkam empat kali dengan cara yang sama: dari enam pasangan, satu sama, empat berselisih 3 jenis dan satu 6 jenis. Jadi selisih itu milik build `7b4f3fd` sendiri, bukan akibat daftar materinya. Build sekarang direkam dua kali memberi rekaman yang sama.

**Lewat `cek --dari 7b4f3fd --tanpa-performa`, dua putaran, dua pemeriksaan browser sekaligus:**

| | Pembanding CSS | Seluruh `cek` |
|---|---|---|
| Putaran 1, build lama direkam | 470 detik | 1.075 detik, 42 pemeriksaan |
| Putaran 2, rekamannya dipakai lagi | 258 detik | 265 detik |

Kedua putaran memberi hasil yang sama: 81 layar dari 27 materi baru tidak dibandingkan, dan `BEDA` 100 jenis. Dengan cara lama K24 mencatat 407 jenis untuk pasangan build yang hampir sama.

## Sesudah digabung

Digabung ke `main` di `df5050f`, 27 Desember 2026, atas izin Bryan. `bun run cek --semua` di sana, dua pemeriksaan browser sekaligus: semua lolos, 30 pemeriksaan dalam 378 detik. Lima belas di antaranya sudah lolos untuk build dan tes yang sama persis, jadi 277 detik tidak diulang. "main komik: 48 materi" 51,9 detik, "alatnya masih bisa gagal" 93,1 detik, dan performa 54,0 detik.

Belum dijalankan: alur akun dengan API tes, dan tes API. Kode API tidak berubah.

## Belum

- Tiket materi sungguhan belum pernah lewat aturan baru. Angkanya dari memutar ulang riwayat.
- Rekaman build lama baru terpakai di rilis berikutnya kalau alat pembandingnya tidak berubah sejak itu dan rekamannya dipakai paling tidak sekali tiap dua minggu. Tiket ini sendiri mengubah alatnya, jadi rilis berikutnya masih merekam sekali.
- Yang dicoba: rekaman build lama yang dibuat di satu putaran lalu dipakai di putaran berikutnya. Yang belum dicoba: rekaman build baru yang disimpan `--semua`, lalu dipakai sebagai build lama di rilis sesudahnya. Namanya dibuat dengan rumus yang sama, dan itu dijaga tes.
- Dua layar peta di build `7b4f3fd` tidak selalu terekam sama. Sebabnya tidak dicari, karena build itu segera tidak dipakai sebagai pembanding lagi.
- Entri materi web yang menambah baris `import` masih memicu semuanya.
