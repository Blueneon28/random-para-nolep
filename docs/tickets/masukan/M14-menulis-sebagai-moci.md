# M14 · Admin menulis atas nama Moci

Fulvian meminta satu channel khusus supaya admin bisa mengirim pesan resmi yang muncul sebagai Moci, bukan akun pribadi, pada 30 Desember 2026. Menulis langsung di channel tetap memakai akun sendiri.

## Yang dibuat

- Tombol **Write as Moci** di channel admin. Isinya pilihan channel, teks, dan gambar atau berkas.
- Channel admin mencatat siapa yang menulis dan tautan pesannya. Anggota lain cuma melihat Moci.
- Izin diperiksa di setiap tekanan tombol. Kalau pesan gagal dikirim, teksnya dikembalikan ke penulisnya.
- Tombol pintu masuk berganti nama dari Verifikasi jadi **Verify**, mengikuti nama channel yang sekarang berbahasa Inggris. Teks Moci tetap dua bahasa.

Bot tetap nggak membaca chat dan nggak memakai privileged intent.

## Pemeriksaan

- `bun test` di `apps/bot`: 6 lolos, tiga di antaranya baru. `tsc` bersih.
- Di server RPN, dijalankan dari laptop, cuma bagian baru ini: form muncul, lalu teks tebal dan satu gambar terkirim sebagai Moci ke channel admin. Pesan ujinya sudah dihapus.

Belum: `src/index.ts` yang baru belum dijalankan utuh ke Discord, `@everyone` belum dicoba supaya anggota nggak terganggu, dan `bun run cek --semua` untuk koordinator.

## Untuk koordinator

- Tambahkan `ADMIN_CHANNEL_ID=1587558767686451343` di `.env` server, lalu pasang ulang bot. Tombolnya dikirim sendiri waktu bot menyala.
- Ganti `ASK_CHANNEL_ID` jadi `1587553347836186786`, supaya orang bingung diarahkan ke `ask-for-help`, bukan `general`.
- Bot nggak mengubah panel yang sudah terkirim, jadi nama tombol di panel lama diganti langsung lewat Discord.
- Channel dan izin bot di Discord sudah disiapkan: menulis di `rules` dan `donation`, dan `@everyone` di `announcements`.
