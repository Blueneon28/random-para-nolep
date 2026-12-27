# L01 — Pilih buku di Perpustakaan Moci

**Status** · Ditutup pada 27 Desember 2026. Bryan menyetujui tampilan rak dan pembaca di prototipe `desain/L01`. Hasil pemeriksaan akhir batch dicatat di L07.

## Tujuan

Pembaca membuka Library dari menu RPN Learn, memilih sampul di rak, membaca sinopsis, lalu mencoba cuplikan tanpa membuat akun atau menyelesaikan skill. Tetap gunakan aplikasi, header, pengaturan tampilan dan navigasi hash Learn.

## Cara melihat

Dari akar worktree jalankan `cd apps/learn` lalu `bun run dev --host 127.0.0.1 --port 5199`. Buka [Library](http://127.0.0.1:5199/#/library) atau pilih Library di menu. Rute dan pintu masuk hanya aktif dalam mode pengembangan. [App](../../../apps/learn/src/App.tsx) memuat [Library](../../../apps/learn/src/Library.tsx) saat dibuka.

## Keputusan tampilan depan

- Ruang baca malam dengan Moci, enam sampul pada satu rak lebar atau dua rak di HP. Skia menggambar enam sampul serta lapisan kota, rak, meja dan Moci. Browser memakai AVIF. Pergeseran perspektif mengikuti pointer. Gerak Moci, lampu, uap, sampul dan foto mengikuti pengaturan Learn dan perangkat.
- Dua buku pengetahuan, dua komik, dua novel. Filter menurut jenis dan cari judul atau topik. Pilihkan buku memilih acak dari hasil yang tampil, atau dari seluruh koleksi saat hasil kosong.
- Saat buku dipilih, redupkan ruangan. Dialog di tengah pada desktop dan dari bawah pada HP. Isinya hanya judul, sinopsis, keterangan interaksi bila ada, dan Mulai membaca. Tutup dengan tombol, Escape, sentuhan di luar atau usapan ke bawah dari atas lembar.
- Buka cuplikan lalu kembali ke rak tanpa kehilangan pencarian dan filter. Contoh kirim foto hanya menggambarkan alur sederhana. Komik masih memakai sampul sebagai ilustrasi sementara.
- Teks cuplikan masih draf. Belum ada klaim bahwa sumber sudah diverifikasi, buku lengkap, sinkronisasi akun, atau pengukuran performa HP.

## Revisi pembaca dan ilustrasi

- [Sumber ilustrasi](../../../apps/learn/scripts/library.py) menggambar bentuk, tekstur dan huruf dengan Skia. Dari akar worktree jalankan Python di lingkungan JJ dengan argumen `apps/learn/scripts/library.py`. Gunakan skia-python 144.1, avifenc serta berkas Noto Sans Black, Noto Serif Bold dan Noto Sans Mono Bold di `/usr/share/fonts/noto`. Tidak ada pemanggilan generator gambar. Enam sampul berukuran 480 × 720 piksel.
- [Pembaca layar penuh](../../../apps/learn/src/LibraryReader.tsx) memakai HTML. Coba Bagaimana Internet Bekerja? untuk delapan halaman dengan contoh kirim foto, kuis dan rujukan. Lima buku lain hanya cuplikan empat halaman.
- Mode Halaman menampilkan satu halaman atau dua halaman pada lebar minimal 920 piksel dengan huruf biasa. Geser mendatar, tekan panah, atau gunakan daftar isi. Mode Gulir menyusun isi yang sama secara vertikal. Layar pendek tetap bisa digulir jika teks melampaui ruang.
- Posisi tersimpan per bagian bacaan di browser bersama preferensi mode dan ukuran huruf. Ini masih nomor bagian tetap per judul. Belum ada pemenggalan paragraf otomatis, penanda per kata, data lintas perangkat atau pengaitan ke jurnal.

## Kriteria tinjauan

1. Semua judul bisa dipilih dengan sentuhan dan keyboard. Fokus kembali ke pemicu setelah menutup buku.
2. Ketiga filter menampilkan masing-masing dua buku. Pencarian kosong bisa dipulihkan tanpa memuat ulang.
3. Tidak ada gulir mendatar pada lebar 320, 390, 768 dan 1366 piksel. Tombol baca dapat dicapai pada layar pendek.
4. Konten Library dimuat terpisah. Pengunjung tetap bisa kembali ke menu Learn.

## Pemeriksaan sebelum L07

Chromium lokal menampilkan rak tanpa gulir mendatar pada lebar 320, 390, 768 dan 1366 piksel. Pencarian, reset, tiga filter, pilihan acak, kirim foto, kembali ke menu dan usap untuk menutup berhasil. Satu pemeriksaan keyboard sempat kehabisan waktu menunggu dialog. Pengulangan dengan pencatatan fokus berhasil membuka keenam buku dengan Enter dan mengembalikan fokus setelah Escape. Tidak ada simulasi performa atau uji HP fisik. Revisi pembaca diuji di Chromium pada 1366 × 820, 768 × 820, 390 × 820 dan 320 × 568 dengan navigasi halaman, pengiriman foto, mode gulir, daftar isi, kuis dan buka ulang. Pemeriksaan ini tidak mengukur FPS atau perangkat fisik.

### Revisi sesudah tinjauan

- Untuk lebar sampai 480 px dan tinggi sampai 670 px, tinggi minimum bagian atas turun dari 300 ke 202 px. Ilustrasi mengecil secara proporsional. Jarak ke pencarian ikut merapat. Di luar ukuran itu tata letak rak tetap.
- Panah halaman memakai huruf 1,5 rem dan area tekan minimal 44 × 44 px, termasuk pada lebar 320 px. Sepuluh warna rak dan pembaca pindah ke token tema Original dengan nilai yang sama. Tidak ada perubahan warna yang disengaja.
- Setelah pemeriksaan warna D09 dan kelengkapan palet gagal, keduanya diulang terpisah dan lulus setelah token didaftarkan. `bun test` lulus 356 dari 356 tes.
- Chromium lokal dengan gerak dikurangi dan simulasi sentuh pada 320 × 568, 390 × 640, 390 × 820, 768 × 820 dan 1366 × 820 menampilkan baris pertama utuh tanpa gulir mendatar. Pada 320 × 568, sampul pertama menempati y 403–534 px. Tombol maju dan mundur berukuran minimal 44 × 44 px. Uji membuka buku, maju, mundur, beralih ke Gulir dan kembali ke rak lulus di kelima ukuran.
- Pada 320 × 568, masuk dari menu, semua filter, pemulihan hasil kosong, Enter dan Escape pada enam buku beserta pengembalian fokus, huruf besar, lanjut halaman kedua dan kembali ke menu lulus. Belum diuji di HP fisik.

- `bun run cek` dihentikan atas permintaan Bryan setelah 26 pemeriksaan lulus, termasuk tata letak, aksesibilitas, 48 komik, pergantian tema dan variasi layar. Tes ujian belum selesai. Perbandingan aturan CSS, pengukuran performa dan `bun run cek --semua` ditunda sampai akhir batch.

## Setelah tinjauan

Prasyarat [L02](L02-library-rencana.md) sudah terpenuhi. Rute tetap khusus pengembangan sampai konten dan pembaca siap.

## Hasil batch Library

Pada L07, 358 tes unit dan 31 pemeriksaan `bun run cek --semua` lulus tanpa BEDA CSS. [Laporan L07](L07-kesiapan-library.md) mencatat tes layar, hasil pemeriksaan gabungan, perubahan CSS dan batas pengujian.
