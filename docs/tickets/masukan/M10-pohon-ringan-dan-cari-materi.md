# M10 — Pohon yang ringan dari jauh, dan cari materi

**Asal** · Bryan, 28 Desember 2026: peta mulai lag waktu di-zoom out dan banyak node kelihatan, jadi efeknya lebih baik muncul waktu dekat saja. Sekalian minta cara mencari materi: menu di kiri atas, induk → sub-induk → node.

## Peta dari jauh

Lanjutan [P07](../performance/P07-far-map.md). Di sana huruf dan garis dilepas di dua jarak paling jauh. Yang tersisa berat adalah jarak tengah: semua node kelihatan, dan semuanya masih digambar lengkap.

Diukur dengan mematikan satu bagian tiap kali, layar 1920 × 1000, zoom di skala 0,45, kerja render per frame: lengkap 44 ms, tanpa garis 10 ms, tanpa tombol 26 ms, tanpa canvas 35 ms. Jadi yang paling mahal garis SVG putus-putusnya, bukan robekannya.

| Jarak | Yang digambar |
|---|---|
| Skala 0,6 ke atas (`NEAR` di `lib/glitch.ts`) | Seperti sebelumnya: robek, debu, manik dan cahaya di garis |
| Di bawah 0,6 | Garis dan segi enam jadi satu gambar polos di canvas. Jam animasinya berhenti |
| Di bawah 0,5 untuk skill, 0,31 untuk sub-induk | Huruf dan tanda statusnya ikut digambar canvas. Di bawah 26 px keduanya dilepas |

- Tombolnya tetap di tempat, jadi masih bisa ditekan, dipilih dari keyboard, dan dibacakan dengan namanya.
- Robekan yang cuma disembunyikan (`visibility`) masih ikut dihitung di tiap gerakan peta. Sekarang `display:none`.
- Gambar kota di belakang peta punya lapisan sendiri, jadi tidak dilukis ulang waktu peta bergeser.
- `data-dots` dan `data-bare` dari P07 diganti `data-still`.

### Ukuran

Chromium di laptop, build lama (`946155e`) dan baru bergantian dalam satu putaran, 11 materi lulus. Angka: fps, lalu kerja per frame. **Bukan HP fisik.**

| Kartu grafis menyala, 1920 × 1000 | Lama | Baru |
|---|---|---|
| Zoom, skala 0,07 | 59 fps, GPU 4,8 ms | 60 fps, GPU 3,6 ms |
| Geser, skala 0,2 | 56 fps, GPU 10,4 ms | 60 fps, GPU 3,3 ms |
| Zoom, skala 0,45 | 51 fps, GPU 15 ms | 60 fps, GPU 6 ms |

| Tanpa kartu grafis, 393 × 851, dpr 2, CPU 6 kali lebih lambat | Lama | Baru |
|---|---|---|
| Geser, skala 0,07 | 50 fps, 19,7 ms | 55 fps, 17,8 ms |
| Geser, skala 0,2 | 41 fps, 24,4 ms | 60 fps, 15,6 ms |
| Zoom, skala 0,45 | 52 fps, 19 ms | 60 fps, 13,4 ms |
| Zoom, skala 0,8 | 60 fps, 14,7 ms | 59 fps, 15,4 ms |

Tabel pertama diukur sebelum robekan yang tersembunyi dibuang. Dari dekat tidak ada perbaikan, dan memang tidak diubah. Layar tes 60 Hz, jadi yang di atas itu tidak kelihatan bedanya di sini.

## Cari materi

Tombol **Cari materi** di kiri atas peta (`Finder.tsx`, pencariannya di `lib/find.ts`).

- Tanpa mengetik: induk, lalu sub-induk, lalu materinya. Satu induk dan satu sub-induk terbuka sekaligus, mulai dari tempat yang sedang dipilih di peta.
- Mengetik mencari di nama, istilah yang diajarkan, sub-induk, induk, lalu pertanyaannya. “cookie” menemukan Ingatan situs, dan istilahnya ditulis di barisnya. Enter membuka yang pertama.
- Memilih materi menutup daftarnya, membawa peta ke sana, dan memindahkan fokus ke judul panel. Escape mengembalikan fokus ke tombolnya.
- Di HP daftarnya memenuhi layar, dan keyboard baru muncul kalau kotaknya ditekan. Di peta yang pendek tombolnya tinggal kaca pembesar.
- “Versi teks” tetap ada. Itu seluruh pohon sebagai satu halaman dengan link langsung ke materi, dan ini jalan cepat ke satu tempat di peta.

## Perubahan CSS yang disengaja

`SkillTree.module.css`: `.hex i` dan lapisannya dari `visibility:hidden` jadi `display:none` untuk node yang digambar canvas; isi skill dan sub-induk hilang dari skala 0,5 dan 0,31, bukan dari ukuran titik; garis SVG hilang di bawah 0,6 kecuali yang tersambung ke pilihan; `.map main` jadi `position:relative` untuk daftar materi.

## Bukti

- `bun test` 368 lolos, `tests/pohon.cjs` 31 lolos. Dua di antaranya baru: dari jauh canvas benar-benar diam dan tetap ada gambarnya, dan mencari materi di 1395 dan 360 px.
- Dilihat di 393 × 760, 320 × 568 huruf besar, 942 × 472 dan 1395 × 800.

Belum: HP fisik, delapan skenario performa, dan `cek --semua` di akhir update.
