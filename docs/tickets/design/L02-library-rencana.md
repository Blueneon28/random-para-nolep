# Library di RPN Learn — tiket setelah prototipe L01

Daftar ini mencatat pekerjaan Library setelah prototipe. L01 sudah menyediakan contoh antarmuka pembaca L03 dan interaksi L05 untuk ditinjau. Mulai dari [L01](L01-library.md) untuk melihat keputusan interaksi. Tiap tiket memakai ID sendiri ketika dikerjakan.

## L02 — Katalog dan struktur buku

**Status** · Implementasi lokal di `desain/L02` berdasarkan L01 yang sudah disetujui. Menunggu pemeriksaan akhir batch.

Pisahkan data contoh dari komponen. Simpan ID stabil, judul, sinopsis, sampul, jenis tunggal (Pengetahuan, Komik, Novel), daftar genre, topik dan bab. Turunkan kemampuan interaktif dari blok isi. Di pratinjau, tampilkan sampul, estimasi waktu baca, jumlah halaman dan jenis interaksi tanpa memuat isi bab. Praktikum, simulasi dan video bisa muncul pada ketiga jenis.

**Selesai ketika** pencarian dan filter membaca katalog yang sama, judul bisa berubah tanpa kehilangan progres, dan isi bab belum dimuat saat melihat rak.

### Hasil implementasi

- Katalog (`apps/learn/src/library/catalog.tsx`, diganti di [L08](L08-buku-internet.md)) memuat enam judul. Pencarian mencakup judul, topik, jenis dan genre. Satu buku punya satu jenis, serta daftar bab dengan ID dan blok per halaman.
- Pratinjau menghitung jumlah halaman dan jenis interaksi dari blok yang dipakai pembaca. Estimasi editorial awal untuk cuplikan internet tiga menit dan masing-masing cuplikan lain satu menit. Perbarui estimasi saat naskah berubah.
- Isi tiap buku diimpor saat pembaca memilih Mulai membaca atau Lanjut membaca. Saat ini setiap buku memiliki satu bab. Jika impor gagal, pratinjau menawarkan Coba lagi.
- Posisi baru disimpan berdasarkan ID buku. Jika belum ada, pembaca mencari posisi L01 dengan judul asli. Jangan mengganti ID atau judul di `legacyTitles` saat menyunting judul yang terlihat.
- Perubahan CSS yang disengaja hanya di pratinjau. Sampul di kiri judul, jumlah halaman dan waktu baca di bawah judul, lalu jenis interaksi memakai warna aksen. Ukuran judul dan pemenggalan kata disesuaikan untuk ruang di samping sampul.

### Pemeriksaan

Inspeksi kode saja. Sesuai arahan Bryan, tes ditunda sampai akhir batch. Belum menjalankan `bun test`, tes layar dan `bun run cek --semua` untuk L02. Cek menu, rak dan pratinjau pada layar pendek, pencarian dan filter, semua cuplikan, pemulihan posisi lama setelah judul berubah, kegagalan muat dan coba lagi. Periksa di jaringan browser bahwa isi bab baru diminta setelah tombol baca ditekan. Catat hasil dan setiap BEDA di sini.

## L03 — Pembaca dan posisi terakhir

**Status** · [Implementasi lokal L03](L03-library-pembaca.md) berdasarkan L02. Menunggu tinjauan dan pemeriksaan akhir batch.

Buka bab lewat hash Learn. Sediakan daftar isi, penanda, lanjut membaca, dan kembali ke posisi rak. Gunakan pengaturan huruf dan gerak Learn. Di rak, sediakan jalan langsung ke buku terakhir dengan judul dan progres, misalnya “Lanjut membaca · Halaman 4 dari 8”. Tampilkan hanya jika ada posisi tersimpan. Pisahkan catatan membaca dari kelulusan materi.

**Selesai ketika** muat ulang membuka posisi terakhir, navigasi kembali memulihkan rak, dan pengguna tanpa akun bisa membaca. Rancang sinkronisasi berikutnya bersama pemilik progres Learn.

## L04 — Satu buku pengetahuan dengan sumber yang bisa diperiksa

**Status** · [L04 — Buku internet dan tinjauan sumber](L04-library-internet.md) tersedia di cabang lokal. Menunggu pemeriksaan akhir batch.

Mulai dengan Bagaimana Internet Bekerja?. Hubungkan klaim penting ke bagian sumber primer yang mendukungnya. Catat organisasi, judul, tahun, URL atau DOI, bagian dan tanggal verifikasi. Bedakan analogi serta penyederhanaan simulasi dari fakta.

**Selesai ketika** pembaca bisa membuka sitasi, memeriksa sumber dan kembali ke paragraf semula. Editor sudah meninjau dukungan tiap sumber dan riwayat revisinya.

## L05 — Blok interaktif, komik dan video

**Status** · [Implementasi L05](L05-library-media.md) tersedia di cabang lokal berdasarkan L04. Menunggu tinjauan dan pemeriksaan akhir batch.

Sediakan satu simulasi kirim foto, satu panel komik bergerak dan satu ilustrasi novel. Gunakan aset JJ bila sesuai. Muat pemutar YouTube setelah pembaca memilih video. Pertahankan teks yang cukup untuk memahami materi tanpa video.

**Selesai ketika** animasi dapat dijeda, diulang, berhenti saat tersembunyi, dan tetap bisa dipahami saat gerak mati. Ikuti [panduan Canvas](../../canvas-2d.md) dan aturan Recap untuk komik lengkap.

## L06 — Ensiklopedia bersama

**Status** · [Implementasi lokal L06](L06-ensiklopedia.md) di cabang desain/L06. Menunggu tinjauan dan pemeriksaan akhir batch.

Gunakan kamus istilah Learn sebagai sumber bersama. Sediakan akses dari meja perpustakaan dan dari teks buku. Kaitkan entri dengan referensi, buku, dan materi Learn. Pertahankan aturan pengenalan istilah di materi Learn.

**Selesai ketika** pembaca bisa membuka definisi, menjelajahi entri terkait dan kembali ke bacaan semula. Ensiklopedia tetap fitur global di Learn.

## L07 — Kesiapan rilis dan aksesibilitas

[Laporan dan pengukuran L07](L07-kesiapan-library.md)

**Prasyarat** · L03–L06.

Periksa keyboard, fokus, sentuhan, pembesaran huruf, gerak mati, buku gagal dimuat dan pemulihan posisi. Bandingkan waktu buka rak, transfer aset, biaya gambar pertama dan awal gerak pada Hemat, Normal dan Tinggi. Bedakan simulasi CPU, pengukuran browser dan HP fisik.

**Selesai ketika** hasil beserta batas pengukuran tercatat, aset buku tidak ikut unduhan awal skill tree, dan materi publik sudah ditinjau sebelum membuka rute di produksi.
