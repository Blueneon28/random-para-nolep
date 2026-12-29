# L04 — Bagaimana Internet Bekerja?

**Status** · Naskah dan tinjauan sumber di `desain/L04`. Belum ditinjau editor kedua. Khusus pengembangan.

## Riwayat naskah

- L03 (`e4009f5`) memuat cerita, simulasi dan kuis. Dua tautan HTTP ada di halaman akhir. Penjelasan server menyebut komputer tanpa membedakan peran program pada sebuah sambungan.
- 27 Desember 2026, L04. Naskah (`apps/learn/src/library/internet.tsx`, diganti di [L08](L08-buku-internet.md)) mempertahankan urutan delapan halaman agar penanda tetap cocok. Halaman 2 dan 5 membedakan peran program, halaman 3 mengikuti data foto melalui jaringan, halaman 4 membahas pengambilan dan kemungkinan penolakan, halaman 6 menyebut syarat kuis dan halaman 8 mencatat batas contoh. Estimasi editorial naik dari tiga menjadi empat menit.
- Rujukan (`apps/learn/src/library/InternetSources.tsx`, diganti di [L08](L08-buku-internet.md)) dipakai oleh tombol Sumber maupun daftar akhir. Setiap tombol membuka ringkasan, identitas dokumen, tanggal pemeriksaan dan tautan ke bagian asli di tab baru. Kembali ke bacaan dan Escape menutup ringkasan serta mengembalikan fokus ke pemicu.

- Revisi setelah tinjauan visual halaman 3–4. Nomor sitasi mengikuti urutan kemunculan pertama. Bagian yang sama memakai nomor yang sama, termasuk [1] di halaman 2 dan 5. Halaman 8 mencantumkan keenam bagian sesuai nomor.

## Tinjauan dukungan sumber

Semua bagian di bawah diperiksa pada 27 Desember 2026 terhadap terbitan Internet Engineering Task Force (IETF) di RFC Editor. Ini tinjauan penulis, belum persetujuan editor independen.

| Halaman | Dokumen dan bagian | Hasil dan batas dukungan |
|---|---|---|
| 2, 5 | [HTTP Semantics, 2022, §3.3](https://www.rfc-editor.org/rfc/rfc9110.html#section-3.3) | Klien dan server adalah peran program untuk suatu sambungan. Loket hanya analogi. |
| 3 | [Transmission Control Protocol (TCP), 2022, §2.2](https://www.rfc-editor.org/rfc/rfc9293.html#section-2.2) | Aliran data aplikasi dikirim dalam segmen yang dibawa paket IP. Cerita mengasumsikan foto cukup besar dan memakai TCP. |
| 3 | [Internet Protocol, Version 6 (IPv6) Specification, 2017, §2](https://www.rfc-editor.org/rfc/rfc8200.html#section-2) | Definisi paket dan tugas router. Diagram hanya menunjukkan lokasi salinan. |
| 3 | [IPv6, 2017, §3](https://www.rfc-editor.org/rfc/rfc8200.html#section-3) | Bagian awal paket memuat alamat tujuan. Ringkasan menyebut kemungkinan tujuan perantara. |
| 4 | [HTTP Semantics, 2022, §9.3.1](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.3.1) | GET meminta representasi sumber daya. Keberhasilan memperoleh foto bergantung pada layanan. |
| 4 | [HTTP Semantics, 2022, §15.5.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.4) | 403 berarti permintaan dipahami dan ditolak. Penyebab spesifik tidak bisa disimpulkan dari kode saja. |

Penyimpanan salinan, izin penerima, ketersediaan server dan ponsel yang mati adalah kondisi cerita. Jawaban kuis mengikuti kondisi tersebut. Halaman 1 dan 7 merupakan adegan fiksi.

## Rencana pemeriksaan sebelum L07

Sesuai arahan Bryan, `bun test`, tes layar dan `bun run cek --semua` ditunda. Periksa nomor sitasi di halaman 2–5, tautan bagian asli, fokus dan posisi paragraf sesudah menutup dialog, serta daftar rujukan di halaman 8. Cek dua halaman, satu halaman, Gulir, huruf besar, keyboard, layar pendek, simulasi, kuis dan penanda lama. CSS baru mengatur nomor sitasi kecil di ujung kalimat, garis bawah saat disorot atau difokuskan, urutan daftar akhir dan dialog rujukan memakai warna Learn. Catat hasil dan tiap BEDA di sini.

## Hasil batch Library

Pada L07, 358 tes unit dan 31 pemeriksaan `bun run cek --semua` lulus tanpa BEDA CSS. [Laporan L07](L07-kesiapan-library.md) mencatat tes layar, hasil pemeriksaan gabungan, perubahan CSS dan batas pengujian.
