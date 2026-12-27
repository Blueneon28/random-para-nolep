# M03 · Kamus

**Prioritas 3 · Tayang 27 Desember 2026, 19.05** · [Aturan bersama](README.md#aturan-bersama)

## Masalah

Arti tiap istilah cuma bisa dibuka lewat kata di dalam materinya. Orang yang lupa arti cache harus memainkan materinya lagi.

## Hasil yang diminta

Halaman `#/kamus` berisi istilah dari materi yang sudah dikuasai: namanya, kata sehari-harinya kalau ada, artinya, dan link ke materi asalnya. Sumbernya cuma `lib/istilah.ts`. Dikelompokkan menurut kelompok skill di peta, dengan urutan yang sama.

## Aturan perilaku

- "Dikuasai" memakai `knownIn` di `lib/progress.ts`, bukan rumus baru.
- **Istilah yang materinya belum dikuasai tidak disebut namanya**, juga tidak di label untuk pembaca layar. Cukup jumlahnya, karena pelajar harus melihat bendanya dulu.
- Yang belum punya istilah mendapat layar kosong dengan jalan ke materi berikutnya.
- Pintunya dari Catatanku. Menu utama tidak mendapat baris baru.
- Materi komputer diunduh saat dibuka. Halaman ini tidak boleh ikut mengimpor komiknya.
- Tanpa kolom pencarian. Ditambah kalau ada yang memintanya.

## Kriteria selesai

- [x] Satu tes tanpa browser: istilah dari materi yang belum dikuasai tidak ikut, dan semua istilah di kamus punya materi yang masih ada.
- [x] Halamannya dilihat di HP dan laptop: kosong, sebagian, dan semua lulus.

## Bukti dan serah terima

- **Cabang** · `masukan/M03` dari `0d4641a`, kode di `11a7c81`.
- **Letak** · Rumusnya di `src/lib/glossary.ts`, layarnya `src/Glossary.tsx`, pintunya "Buka kamus" di Catatanku.
- **Tes** · `src/lib/glossary.test.ts`. Dirusak dua kali dan gagal dua-duanya: syarat dikuasai dibuang, dan satu istilah diarahkan ke materi yang tidak ada. `bun test` lolos.
- **Dilihat** · Chromium dengan progres buatan: kosong, sebagian (16 istilah) dan semua (57), di 320 × 568 huruf besar, 360 × 740 dan 1366 × 768. Tidak ada yang melebar atau error. Link materi, "Mulai main", "Catatanku" dan "Buka kamus" ditekan di 360 dan sampai.
- **Yang ketahuan waktu dilihat** · Di 360, "Catatanku" menimpa nama situs di bilah atas. Nama situsnya sekarang disembunyikan di sana, seperti di menu.
- **Unduhan pertama** · JavaScript 399,58 jadi 401,21 kB (gzip 132,92 jadi 133,37), CSS 132,30 jadi 133,14 kB (gzip 25,54 jadi 25,68). `#/kamus` hanya memuat dua berkas JavaScript yang sama dengan layar lain, tanpa komik.

### `bun run cek`

Dua putaran. Yang pertama, di `fa8400d`, gagal di tata letak: Catatanku di 320 × 568 bergeser (CLS 0,123, batasnya 0,1), karena kalimat menuju kamus turun baris selama font belum datang. Kalimatnya dipendekkan. Putaran kedua:

```
Lolos, 1 BEDA harus dijelaskan, 26 pemeriksaan dalam 953 detik di 11a7c81.
2500 tampilan, 448316 elemen, 44 media query: aturan yang menang sama semua
12 tampilan berubah isinya
11 aturan baru atau berubah nggak kena elemen mana pun di layar yang dibuka
Belum dijalankan:
  - Tata letak hasil akhirnya (teks turun baris, overflow, ukuran container): buka layar yang CSS-nya kamu ubah
  - Paket lengkap setelah digabung: bun run cek --semua
```

- `BEDA` 12 tampilan · Semuanya Catatanku yang mendapat `p.lead` dan link ke kamus. Tidak ada aturan lama yang berubah pemenangnya.
- 11 aturan tidak kena · Semuanya `.words` milik kamus. Pemeriksa kaskade belum membuka `#/kamus`, jadi buktinya layar yang dilihat dan dua keadaan kamus yang ditambahkan ke `semua-layar.cjs`.

### Sisa

- Artinya ditulis apa adanya dari `lib/istilah.ts`, dan empat istilah menyebut kata yang baru dinamai di materi yang belum tentu sudah dimainkan: cookie dan javascript menyebut browser, upload menyebut file, px disamakan dengan piksel. Teks yang sama sudah tampil di materinya.
- Catatanku di 320 dengan huruf besar bergeser 0,18 waktu font datang. Sebelum tiket ini juga begitu (0,177), sebabnya judul yang turun baris.
- Belum dicoba di HP fisik atau dengan pembaca layar sungguhan.
