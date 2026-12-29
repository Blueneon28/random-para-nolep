# M11 · Link donasi

Bryan meminta link donasi ke [Saweria](https://saweria.co/randomparanolep) di halaman depan, di app belajar, dan di README, pada 29 Desember 2026. Donasinya untuk server dan pengembangan RPN.

## Letaknya

- **Halaman depan:** “Donasi” di kaki halaman, di sebelah tombol Discord. Muncul juga di halaman Tentang.
- **Tentang:** bagian “Donasi”, yang menyebut uangnya buat apa dan bahwa materinya sama buat semua orang.
- **App belajar:** satu baris di bawah pilihan menu utama. Tidak ada di materi, tes ulang, ujian, atau layar selesai, supaya orang tidak ditagih sesudah belajar.
- **README:** di daftar link paling atas.

Alamatnya satu, `donate` di `apps/landing/src/lib/links.ts`. App belajar mengambilnya dari sana.

Bentuknya link biasa, bukan tombol cyan, karena tombol utama tiap layar tetap untuk belajar. Semuanya membuka tab baru.

## CSS yang sengaja diubah

- `Menu.module.css`: `.fund` baru, dengan latar gelap karena dinding di belakangnya punya sel terang.
- `Footer.astro`: `.join` jadi flex, supaya Discord dan donasi sebaris dan turun baris di HP.
- `tentang/index.astro`: warna link di dalam kalimat.

## Pemeriksaan

- `bun run cek` lolos: `tsc`, `bun test`, build halaman depan, tata letak menu dan galeri, aksesibilitas menu, dan semua layar.
- Satu `BEDA`: `@keyframes put` hilang, dan 335 aturan disebut dihapus. Tidak ada yang dihapus. Rekaman build lama memuat CSS semua materi, sedangkan putaran ini hanya membuka menu, dan CSS itu baru diunduh saat materinya dibuka. Semua berkas CSS di hasil build `e1b4970` dan build ini dibandingkan: yang bertambah hanya `.fund`.
- Dilihat di 1366 × 768, 942 × 472, 393 × 760, dan 320 × 568 dengan huruf biasa dan besar. Tidak ada yang melebar. Di 320 × 568 semua pilihan menu tetap kelihatan, tapi baris donasinya ada di bawah layar: tinggi halaman dari 568 jadi 612 px, dan dengan huruf besar dari 598 jadi 676 px.
- Alamat Saweria menjawab 200.

`bun run cek --semua` dilewati atas persetujuan Bryan pada 29 Desember 2026. Di app belajar yang berubah cuma satu baris di menu, dan CSS yang bertambah cuma `.fund`.

Tayang 29 Desember 2026, 16.55 WIB, halaman depan dan app dari `5149606`. API tetap `60dfeb1`. Di situs yang tayang, link di ketiga halaman ditekan pada lebar 1366 dan 393 px, dan semuanya membuka Saweria tanpa error.

Belum: HP fisik.

## Kalimatnya diganti

Sesudah tayang, Bryan merasa “Bantu biaya server” terdengar seperti influencer. Sekarang menu menulis “Gratis dan non-profit. Donasi”, kaki halaman “Donasi”, dan Tentang menyebut uangnya dipakai buat apa tanpa mengajak. README dan catatan perubahan ikut.

`bun run cek` lolos, dan layarnya dilihat lagi di laptop dan HP. Tayang 29 Desember 2026, 17.01 WIB dari `67d71af`, lagi-lagi tanpa `--semua` atas persetujuan Bryan. Link di ketiga halaman ditekan lagi di situs yang tayang dan semuanya membuka Saweria.
