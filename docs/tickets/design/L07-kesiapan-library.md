# L07 — Kesiapan rilis dan aksesibilitas Library

**Status** · Pemeriksaan lokal batch [L01–L06](L02-library-rencana.md), 27 Desember 2026. Rute Library dibuka untuk umum di [M08](../masukan/M08-library-tayang.md). Tinjauan editor kedua untuk L04 dan keputusan tentang komik L05 masih tertunda.

## Perbaikan dari pemeriksaan browser

- Setelah unduhan bab diputus sekali, Chromium menyimpan kegagalan impor modul. Tombol Coba lagi kini memuat ulang tab pada alamat yang sama. Setelah koneksi pulih, halaman 3 terbuka kembali.
- Dua ketukan cepat pada istilah berbeda bisa menumpuk dua dialog selama modul ensiklopedia dimuat. Dialog kini langsung terbuka dan menahan interaksi dengan halaman di belakangnya. Saat ditutup, fokus kembali ke tombol asal.
- Di 320 × 568 dengan huruf besar, judul rak menutupi Moci dan huruf terakhir judul Ensiklopedia turun baris. Perubahan CSS yang disengaja memberi ruang setinggi ilustrasi di atas judul rak, menjaga tinggi gradasi saat teks membungkus, dan membatasi ukuran judul dialog sesuai lebar layar.

## Pengukuran rak

Chromium 152.0.7977.82 tanpa jendela, area sentuh 390 × 820 piksel CSS, DPR 1, ukuran huruf normal, Vite lokal dan API tamu tiruan. Setiap percobaan memakai konteks baru. Setelah jaringan tenang di Skill Tree, waktu dihitung dari perubahan hash ke Library. Urutan profil diputar. Angka berikut median tiga percobaan dalam milidetik. Rentang minimum–maksimum ada dalam kurung. [Data 18 percobaan](L07-pengukuran.csv).

| CPU | Profil | Rak siap | Gambar pertama | Durasi PaintImage | Total Paint | Awal gerak |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Tanpa pelambatan | Hemat | 376 (370–377) | 317,395 | 0,025 | 1,376 | mati |
| Tanpa pelambatan | Normal | 379 (362–386) | 316,944 | 0,024 | 1,393 | 363 |
| Tanpa pelambatan | Tinggi | 376 (373–431) | 319,728 | 0,027 | 1,404 | 359 |
| Simulasi 4× lebih lambat | Hemat | 428 (419–429) | 367,071 | 0,029 | 5,732 | mati |
| Simulasi 4× lebih lambat | Normal | 427 (424–427) | 362,644 | 0,028 | 6,112 | 410 |
| Simulasi 4× lebih lambat | Tinggi | 424 (421–428) | 362,577 | 0,028 | 5,993 | 405 |

Hemat memakai tekstur dan gerak mati. Normal memakai tekstur ringan, Tinggi memakai tekstur penuh, keduanya dengan gerak aktif. Nama profil ini dipakai untuk pengukuran. Rak siap setelah enam sampul selesai didekode dan dua panggilan requestAnimationFrame. Gambar pertama mengacu pada awal PaintImage pertama untuk aset Library. Durasinya hanya mencakup peristiwa tersebut. Total Paint menjumlahkan waktu Paint tanpa menghitung interval bertumpuk dua kali pada utas utama sampai rak siap. Biaya dekode lengkap dan GPU belum diukur. Awal gerak mengikuti animationstart untuk napas Moci.

Dalam 18 percobaan, tidak ada permintaan Library pada pemuatan awal Skill Tree. Rak mengambil 10 gambar dengan jumlah transferSize 269.472 byte per percobaan, tanpa modul isi buku. Angka transfer hanya mencakup gambar Library. Rentang waktu buka saling tumpang tindih. Sampel kecil ini belum cukup untuk mengurutkan profil berdasarkan kecepatan. HP fisik dan jaringan produksi belum diukur.

## Pemeriksaan akhir batch

**Hasil** · Semua 31 pemeriksaan `bun run cek --semua` lulus dalam 4.771 detik, termasuk performa. Satu hasil tata letak dipakai kembali untuk build dan tes yang identik. Pemeriksaan visual akhir dilakukan terpisah pada layar yang disebut di bawah. Kombinasi lain belum ditinjau satu per satu.

- `bun run cek --rencana` mencakup semua layar. `bun test` lulus 358 dari 358.
- Pemeriksaan tambahan pada Vite lokal memakai Chromium dengan simulasi sentuhan. Di 320 × 568 dengan huruf besar serta 390 × 820 dan 1366 × 820 dengan huruf normal, 30 pemeriksaan rak, pratinjau, pembaca enam buku dan ensiklopedia tidak menemukan luapan horizontal atau pelanggaran axe untuk tag wcag2a, wcag2aa dan wcag21aa. Tangkapan layar rak dan dialog 320 px juga diperiksa secara visual.
- Alur yang lulus mencakup pencarian dan filter rak, Enter dan panah, penanda dan penghapusan, daftar isi, Gulir, pemulihan halaman serta huruf besar setelah muat ulang, penyimpanan diblokir, pemulihan unduhan gagal, istilah terkait, fokus kembali, sitasi dan Escape.
- Jeda, lanjut, ulang dan preferensi kurangi gerak diperiksa pada simulasi foto dan adegan ekor. Di buku Bulan, iframe baru muncul setelah tombol video dipilih dan dilepas saat berpindah halaman. Permintaan YouTube diblokir selama tes. Pemutaran video asli dan pembaca layar fisik belum diuji.
- Kamus kosong dan berisi, penghapusan pencarian tanpa hasil, dua ketukan saat modul ensiklopedia ditunda 900 ms, fokus setelah Escape dan kembali dari alamat buku yang salah lulus di lebar 1366 px.
- Dengan penanda tersimpan dari dua buku, Baca dari awal membuka halaman 1 dan Buka halaman membuka Catatan bacaan di halaman 8. Kembali dan Maju lulus. Tujuh sitasi di halaman 2–5 cocok dengan enam alamat bagian RFC di halaman 8, termasuk satu rujukan berulang. Escape mengembalikan fokus ke tiap nomor. Kedua jawaban kuis diuji. Halaman RFC eksternal tidak dibuka ulang.
- Pembanding CSS resmi terhadap `ed797b3` lulus tanpa BEDA pada 2.500 tampilan dari 275 layar, 455.960 elemen dan 52 media query. Sepuluh token warna Library baru hanya ada pada satu versi. Pembanding tidak menjangkau 18 aturan baru atau berubah, termasuk dialog ensiklopedia. Sebanyak 69 langkah tidak mengubah tampilan. Pemeriksaan visual terpisah di Chromium tidak membuktikan seluruh kombinasi aturan tersebut.
- Proses pertama `bun run cek --semua` terhenti dengan sinyal TERM. Pemeriksaan dilanjutkan sekali dengan hasil tata letak tersimpan. Proxy Vite melaporkan dua koneksi ke `/api/sync` ditolak. Tes akun dan dua tab dengan server tiruan lulus. Alur akun dengan server API tes dan `bun run api:tes` tidak dijalankan. Tidak ada perubahan di `apps/api`.
