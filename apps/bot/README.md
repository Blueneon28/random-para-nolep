# Bot Discord

Moci menjaga pintu Discord RPN. Orang baru cuma melihat channel verifikasi. Setelah menjawab satu pertanyaan ringan, ia dapat role Member, lalu disapa dan diarahkan ke channel awal.

Bot nggak membaca chat, nggak memakai privileged intent, dan nggak punya database. Role-nya disimpan Discord.

## Menyiapkan Discord

Coba dulu di server percobaan.

1. Di [Developer Portal](https://discord.com/developers/applications), buat aplikasi, buka **Bot**, lalu ambil token. Jangan menaruhnya di chat, tiket, atau repo.
2. Di **OAuth2**, buat link undangan dengan scope `bot` dan izin **View Channels**, **Send Messages**, **Read Message History**, dan **Manage Roles**. Buka link itu untuk memasukkan bot.
3. Buat role **Member** tanpa izin pengurus. Geser role bot ke atas Member dan ke bawah role admin.
4. Buat `#verifikasi`: `@everyone` boleh melihat tapi nggak boleh mengirim pesan. Role bot boleh melihat dan mengirim.
5. Pastikan role bot juga boleh melihat dan mengirim di channel sambutan.
6. Salin `.env.example` ke `.env` dan isi ID-nya.

Bot memeriksa izin ini waktu dinyalakan, dan berhenti dengan penjelasan kalau ada yang kurang.

## Menjalankan

```sh
bun run bot       # dari akar repo
bun run bot:tes
```

Panel verifikasi dikirim sekali. Menyalakan ulang bot nggak menambah panel baru.

## Menulis atas nama Moci

Boleh dilewati. Isi `ADMIN_CHANNEL_ID` dengan channel yang cuma terlihat admin dan bot. Moci mengirim satu tombol ke sana. Admin menekannya, memilih channel, lalu menulis pesan atau melampirkan gambar. Yang muncul di channel tujuan adalah Moci, dan channel admin mencatat siapa yang menulis.

- Cuma yang punya izin **Manage Server** yang bisa memakainya, walau orang lain sampai melihat tombolnya.
- Bot butuh izin **Send Messages** di channel tujuan, dan **Mention Everyone** di channel yang memakai `@everyone`.
- Satu pesan paling panjang 2.000 huruf dan 10 berkas. Channel forum nggak bisa dipilih.
- Kalau `ADMIN_CHANNEL_ID` salah, verifikasi tetap jalan dan sebabnya ada di log.

## Mengunci server

Urutannya penting, supaya anggota lama nggak kehilangan akses tiba-tiba.

1. Nyalakan bot dan coba verifikasi dengan akun biasa.
2. Beri role Member ke anggota lama, atau umumkan supaya mereka menekan tombol Verifikasi.
3. Beri Member izin **View Channel** di channel yang mau dikunci, lalu cabut izin itu dari `@everyone`.
4. Lihat hasilnya dengan akun yang belum punya role.

Matikan Onboarding bawaan Discord. AutoMod dan syarat email terverifikasi tetap dinyalakan, karena pertanyaan ini cuma menahan bot spam sederhana.

## Di server

Satu proses, tanpa port, domain, atau database. RPN memasangnya sebagai layanan Docker, dari satu berkas hasil `bun build`. Untuk memasang sendiri tanpa Docker:

1. Pasang Bun yang bisa membaca `bun.lock` repo ini. 1.4.2 dan 1.5.0 sudah dicoba, 1.3.14 nggak bisa.
2. Di akar repo, jalankan `bun install --frozen-lockfile --filter @rpn/bot`.
3. Salin `.env.example` ke `apps/bot/.env`, isi token dan ID-nya, lalu `chmod 600 apps/bot/.env`. Isi token langsung di server, bukan lewat chat.
4. Daftarkan sebagai layanan, misalnya `/etc/systemd/system/rpn-bot.service`:

```ini
[Unit]
Description=Bot Discord RPN
After=network-online.target
Wants=network-online.target

[Service]
User=user-tanpa-hak-root
WorkingDirectory=/path/ke/repo/apps/bot
Environment=RETRY_AFTER=300
ExecStart=/path/ke/bun src/index.ts
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

5. Nyalakan dengan `systemctl enable --now rpn-bot`, lalu lihat `journalctl -u rpn-bot`. Kalau berhasil, muncul “Moci siap di …”.

Dua setelan yang cuma dipakai di server:

- `RETRY_AFTER`: detik menunggu sebelum bot berhenti karena gagal. Tiap nyala adalah satu login, dan Discord membatasinya sekitar seribu per hari. Tanpa jeda, setelan yang salah menghabiskan jatah itu dalam beberapa jam.
- `ALIVE_FILE`: berkas yang diperbarui tiap 20 detik selama bot tersambung ke Discord. Kalau umurnya lebih dari 90 detik, bot nggak bisa menjawab tombol.

Matikan bot di laptop begitu yang di server menyala. Dua bot dengan token yang sama akan berebut menjawab tombol. Cara paling pasti: reset token di Developer Portal, lalu isi yang baru cuma di server.

Bot yang diputus Discord dan nggak bisa disambung lagi, misalnya karena tokennya diganti, berhenti dengan sebabnya di log. Selama bot mati, orang baru tertahan di `#verifikasi`. Admin bisa memberi role Member dengan tangan.
