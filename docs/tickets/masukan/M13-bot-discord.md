# M13 · Bot Discord untuk menyambut anggota baru

Fulvian meminta bot yang menyambut member baru, memberi role, dan mengarahkan ke channel yang pas, pada 30 Desember 2026. Tujuan utamanya menahan spam: channel baru terbuka setelah lolos verifikasi.

## Yang dibuat

- Orang baru menekan **Verifikasi** di satu channel, lalu memilih gambar kucing dari tiga emoji. Pertanyaannya cuma terlihat olehnya.
- Benar: dapat role Member, disapa di channel sambutan, dan ditunjukkan channel mulai dan channel tanya. Salah: menunggu 30 detik.
- Sapaan muncul setelah lolos, jadi akun spam nggak ikut meramaikan channel.
- Panel memuat bahasa Indonesia dan Inggris. Sapaan di channel awalnya berbahasa Inggris saja, atas permintaan Fulvian. Sesudah direview jadi dua bahasa juga, karena kebanyakan anggotanya orang Indonesia. Balasan yang cuma dilihat orangnya mengikuti bahasa Discord-nya.

Nggak ada pilihan role, perintah, database, atau pembacaan chat. Akun Discord baru nggak ditolak, karena pemula mungkin baru membuat akun demi RPN.

## Cara yang dipertimbangkan

- **Fitur bawaan Discord saja:** tanpa kode, tapi sambutannya umum dan bukan dari Moci.
- **Onboarding Discord ditambah sapaan bot:** cocok untuk memilih role. Batal, karena pilihan role nggak dipakai.
- **Bot kecil di `apps/bot`, dipilih:** satu alur dari verifikasi sampai sapaan. Kekurangannya, orang baru tertahan selama bot mati.

## Pemeriksaan

- `bun test` di `apps/bot`: 3 lolos, di Bun 1.3.14 dan 1.5.0. Isinya jawaban benar, salah, pencetan ganda, role gagal diberikan, dan sapaan gagal dikirim.
- Pemeriksaan tipe dengan TypeScript 7.1.2 lolos.
- `.env` kosong dan token salah: bot berhenti dengan pesan yang jelas.
- `bun test` di `apps/learn`: 419 lolos dan 10 gagal. Sepuluh yang sama juga gagal di `bf32200` tanpa perubahan ini, dijalankan di macOS. Isinya tes simulasi Git dan tes program JavaScript. Penyebabnya belum dicari. Sesudah `577f277` digabungkan: 427 lolos dan 10 yang sama gagal.

- Di server RPN, 30 Desember 2026, dijalankan dari laptop: bot menyala, panel terkirim ke `#verifikasi`, dan tombolnya menjawab anggota yang sudah punya role.

- Alur penuh di server RPN dengan satu akun yang role-nya dicabut dulu: jawaban salah ditolak, menekan lagi sebelum 30 detik diminta menunggu, jawaban benar memberi role dan mengirim satu sapaan ke `#welcome-and-rules`.

Belum: pemasangan di VPS, dan orang yang benar-benar baru masuk setelah channel dikunci. `bun run cek --semua` juga belum, untuk koordinator.

## Sesudah direview

Dari pull request #2, dibawa ke `desain/M13`.

- **Bot yang diputus Discord untuk seterusnya sekarang berhenti** dan menulis sebabnya. Sebelumnya prosesnya bisa tetap hidup tanpa menjawab tombol.
- **Jeda sebelum mencoba lagi**, lewat `RETRY_AFTER`. Contoh systemd-nya mengulang tiap 10 detik, padahal tiap nyala adalah satu login dan jatahnya sekitar seribu per hari.
- **Tanda hidup**, lewat `ALIVE_FILE`, supaya Docker tahu bot tersambung ke Discord atau tidak.
- **Dipasang sebagai layanan Docker**, seperti layanan RPN yang lain. Isinya satu berkas di image 43 MB, tanpa root, dan terpisah dari jaringan database.
- `bun run cek` menjalankan `tsc` dan tes bot saat `apps/bot` berubah, dan tidak lagi memainkan semua materi karenanya.

Diperiksa: `tsc` dan 3 tes bot di Bun 1.4.2. Dengan Discord tiruan: panel terkirim sekali, panel lama tidak digandakan, izin kurang, urutan role salah, role berizin pengurus, ditolak saat masuk, dan token diganti saat bot jalan. Di kontainer sungguhan: setelan kosong, token salah, berhenti dalam 0,2 detik, dan tanda sehat dari dua arah. Kedua puluh lima paket baru di lockfile cocok dengan npm dan tidak punya skrip pemasangan.

`bun run cek --semua` tidak dijalankan: build app belajar (278 berkas) dan halaman depan (28 berkas) sama persis dengan sebelum tiket ini.

**Dipasang di VPS 30 Desember 2026, 02.17 WIB**, image `1bf02df`. Bot tersambung ke Discord RPN, dan panel lama di `#verifikasi` dipakai lagi tanpa menambah yang baru.

Verifikasi lewat bot di VPS sudah dicoba Bryan di Discord RPN dan berhasil.

Belum: mengunci channel.

## Di server RPN

- Role yang diberikan adalah Warga Nolep yang sudah ada. Role bot digeser ke atasnya.
- `#verifikasi` baru. Semua orang melihatnya, dan cuma bot dan admin yang bisa mengirim pesan.
- Onboarding Discord dimatikan 30 Desember 2026. Pertanyaannya masih tersimpan, jadi bisa dinyalakan lagi.
- Warga Nolep dan bot sudah diberi izin melihat di semua channel selain `#rules` dan `#verifikasi`.
- Channel belum dikunci. Sisanya mencabut izin melihat dari `@everyone` di channel yang sama, setelah bot dipasang di VPS. `#feedback` memberi izin itu langsung ke `@everyone`, jadi harus ikut diganti.

## Untuk koordinator

- `bun.lock` memakai format versi 2. Bun 1.3.14 nggak bisa membacanya, lalu menulis ulang semuanya dan menaikkan versi Astro dan Vite. Lockfile di tiket ini dibuat dengan Bun 1.5.0, dan versi paket situs nggak berubah.
- Langkah memasangnya di VPS ada di `deploy/README.md`, yang tidak ikut ke repo publik. Versi umumnya di [README bot](../../../apps/bot/README.md).
- AutoMod: filter dugaan spam dinyalakan dan memblokir pesannya. Discord menulis filter ini baru mendukung bahasa Inggris.
