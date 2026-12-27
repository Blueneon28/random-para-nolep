# L03 — Pembaca dan posisi terakhir

**Status** · Implementasi lokal di `desain/L03` setelah [L02](L02-library-rencana.md). Rute masih khusus pengembangan.

## Membaca tanpa akun

- Dari `#/library`, pilih sampul lalu buka buku. Contoh alamat halaman kedua adalah `#/library/internet/foto/2`. Tanpa nomor halaman, bab dibuka dari awal. Tanpa ID bab, buku dibuka dari posisi tersimpan atau awal buku.
- Saat berganti halaman, pembaca memperbarui alamat pada entri riwayat yang sama. Tombol Rak dan Kembali dari buku yang dibuka lewat rak mengembalikan pencarian, filter dan posisi gulir. Dari tautan langsung, gunakan Rak.
- Pita di samping nomor halaman menambah atau menghapus penanda. Buka Daftar isi dan pilih Hanya penanda untuk melihatnya. Di rak, Lanjut membaca membuka buku terakhir tanpa melewati pratinjau.
- Setelah mulai membaca, buka **Penanda Saya** di sebelah Lanjut membaca. Jumlahnya menghitung halaman dari semua buku, termasuk yang tersembunyi oleh filter rak. Sampul, judul buku dan **Baca dari awal** membuka halaman pertama. Setiap baris penanda, termasuk judul dan **Buka halaman**, membuka halaman yang ditandai. Daftar tetap terbuka saat kembali ke rak. Ketuk lagi pita di pembaca untuk menghapus penanda.
- Aa mengikuti pengaturan huruf Learn dan mengubahnya untuk seluruh aplikasi. Gerak tetap mengikuti Learn dan perangkat. Mode Halaman atau Gulir tersimpan khusus untuk pembaca.
- [Posisi dan penanda](../../../apps/learn/src/library/reading.ts) memakai ID buku, ID bab dan nomor halaman di dalam bab. Posisi L01 dan L02 masih dibaca. Versi lama tidak merekam urutan buku sehingga pintasan buku terakhir muncul setelah pertama kali membaca di L03. Posisi disimpan per halaman, tanpa koordinat piksel di dalam paragraf.
- Data berada di browser. Jika penyimpanan diblokir, data baru hanya tersedia selama aplikasi masih terbuka. Tidak ada perubahan API, kelulusan, atau jurnal.

## Usulan sinkronisasi untuk dibahas dengan pemilik progres Learn

Simpan posisi per akun dan buku dengan ID bab, nomor halaman dan revisi konten. Gunakan versi server untuk mendeteksi dua perangkat yang mengubah posisi sejak sinkronisasi terakhir. Saat konflik tawarkan pilihan posisi agar pembaca tetap bisa kembali ke halaman sebelumnya. Simpan penanda per halaman beserta status penghapusannya supaya sinkronisasi perangkat lama tidak mengembalikan penanda yang dihapus. Minta pilihan pembaca sebelum menggabungkan data tamu dengan akun. Belum ada sinkronisasi lintas perangkat.

## Rencana pemeriksaan sebelum L07

Inspeksi kode saja. Sesuai permintaan Bryan, belum menjalankan `bun test`, tes layar atau `bun run cek --semua`. Cek menu, rak, pratinjau, pengaturan dan pembaca. Ulangi lewat tautan langsung, alamat salah, muat ulang, Kembali dan Maju, tanpa akun dan saat penyimpanan diblokir. Bandingkan Baca dari awal dengan Buka halaman pada penanda “Catatan bacaan” di halaman 8. Periksa daftar lintas buku, penanda lama, penghapusan penanda terakhir, fokus saat kembali ke daftar, serta pintasan setelah berganti buku pada mode Gulir, satu halaman dan dua halaman.

Perubahan CSS yang disengaja meliputi baris Lanjut membaca bersama tombol Penanda Saya, tombol Baca dari awal berbingkai dan baris penanda dengan tautan aksi bergaris bawah yang tersusun vertikal di HP, pita di setiap halaman, petunjuk penanda di daftar isi, pembesaran huruf lewat pengaturan Learn dan tombol bawah yang bisa turun baris pada layar sempit. Catat hasil dan setiap BEDA di sini.

## Hasil batch Library

Pada L07, 358 tes unit dan 31 pemeriksaan `bun run cek --semua` lulus tanpa BEDA CSS. [Laporan L07](L07-kesiapan-library.md) mencatat tes layar, hasil pemeriksaan gabungan, perubahan CSS dan batas pengujian.
