# M13 · Bot Discord untuk menyambut anggota baru

Fulvian meminta bot yang menyambut member baru, memberi role, dan mengarahkan ke channel yang pas, pada 30 Desember 2026. Tujuan utamanya menahan spam: channel baru terbuka setelah lolos verifikasi.

## Yang dibuat

- Orang baru menekan **Verifikasi** di satu channel, lalu memilih gambar kucing dari tiga emoji. Pertanyaannya cuma terlihat olehnya.
- Benar: dapat role Member, disapa di channel sambutan, dan ditunjukkan channel mulai dan channel tanya. Salah: menunggu 30 detik.
- Sapaan muncul setelah lolos, jadi akun spam nggak ikut meramaikan channel.
- Panel memuat bahasa Indonesia dan Inggris. Sapaan di channel berbahasa Inggris untuk semua orang, atas permintaan Fulvian. Balasan yang cuma dilihat orangnya mengikuti bahasa Discord-nya.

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

- Bot sudah dipasang di VPS. Bot di laptop dimatikan dulu, lalu tombolnya ditekan dan tetap dijawab.
- Izin dihitung ulang dengan discord.js sesudah channel dikunci: `@everyone` hanya melihat `#rules` dan `#verifikasi`, sedangkan Warga Nolep dan bot melihat semua 16 channel dan kategori.

Belum: orang yang benar-benar baru masuk setelah channel dikunci. `bun run cek --semua` juga belum, untuk koordinator.

## Di server RPN

- Role yang diberikan adalah Warga Nolep yang sudah ada. Role bot digeser ke atasnya.
- `#verifikasi` baru. Semua orang melihatnya, dan cuma bot dan admin yang bisa mengirim pesan.
- Onboarding Discord dimatikan 30 Desember 2026. Pertanyaannya masih tersimpan, jadi bisa dinyalakan lagi.
- Warga Nolep dan bot sudah diberi izin melihat di semua channel selain `#rules` dan `#verifikasi`.
- Channel dikunci 30 Desember 2026, saat 17 anggota selain bot sudah punya role Warga Nolep. `@everyone` tidak bisa melihat 14 channel dan kategori selain `#rules` dan `#verifikasi`. Untuk membatalkannya, kembalikan View Channel `@everyone` ke netral. Di `#feedback` dulu izinnya Allow.
- Di `#announcements` dan `#welcome-and-rules` hanya admin dan bot yang bisa menulis. Warga Nolep tetap bisa membacanya.

## Untuk koordinator

- `bun.lock` memakai format versi 2. Bun 1.3.14 nggak bisa membacanya, lalu menulis ulang semuanya dan menaikkan versi Astro dan Vite. Lockfile di tiket ini dibuat dengan Bun 1.5.0, dan versi paket situs nggak berubah.
- Yang perlu disiapkan di VPS ada di [README bot](../../../apps/bot/README.md).
- AutoMod: filter dugaan spam dinyalakan dan memblokir pesannya. Discord menulis filter ini baru mendukung bahasa Inggris.
