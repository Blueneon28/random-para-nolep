# M05 · Soal dan penjelasan yang lebih jelas

Bryan bingung di dua soal KOM-02: “Pilih bagiannya.” tanpa menyebut bagian apa, dan “corong speaker” yang tidak digambar maupun dijelaskan. Ia lalu meminta materi sesudahnya diperiksa dengan cara yang sama.

## Yang dibaca

Semua materi KOM, KOM-01 sampai KOM-42: pertanyaan, pilihan, balasan untuk jawaban salah, petunjuk, tes ulang pendek dan kalimat kesimpulan. Tiap jenis soal dan layar pembuka tiap bagian juga dilihat bersama gambarnya. Layar hasil sesudah menjawab dibaca teksnya saja. Gambar di empat panel kesimpulan belum dilihat. NOL, DASAR, WEB, ujian, skill tree dan kamus tidak ikut.

## Yang diganti

- Pertanyaan yang cuma bisa dipahami lewat balon Dini atau layar sebelumnya sekarang berdiri sendiri. “Apa sebabnya?” dan “Kenapa?” menyebut gejalanya.
- Pertanyaan kedua di tes ulang menyebut hasil yang ditanyakan. Dulu hampir semuanya “Kenapa begitu?”, “Apa buktinya?” atau “Apa petunjuknya?”. Pertanyaannya ada di `whys` tiap kasus, satu untuk tiap keadaan.
- Perintah tebal di layar yang tombolnya cuma “Lanjut” jadi penjelasan biasa.
- Kata yang tidak pernah dijelaskan diganti: kisi, pendatang baru, bahannya, tercoret.
- Soal yang dulu harus ditebak sekarang memberi bekalnya: arti tiap bit di KOM-04, dan besarnya nomor huruf dan emoji di KOM-05.
- Gambar: KOM-02 menyebut arti hurufnya dan tetap menggambar speaker saat corongnya ditanyakan. KOM-20 menggambar keempat ISP yang disebut teksnya.
- Label jawaban baru yang juga dipakai tesnya: grafis, izin, kode.

Kunci jawaban dan urutan soal tidak berubah. Kalimat salah paham yang disimpan Catatanku juga tetap, supaya catatan lama masih terkumpul di baris yang sama.

## Pemeriksaan

- `tsc` lolos, `bun test` 356 lolos.
- `tests/komik.cjs` 48 dari 48 lolos, termasuk NOL karena kerangka tes ulangnya dipakai bersama. `tests/ulang.cjs` lolos.
- 1.842 gambar KOM diperiksa: tidak ada tulisan yang bertabrakan atau keluar dari gambarnya. Pemeriksanya menangkap satu tabrakan yang sengaja dikembalikan.
- Delapan materi dimainkan di 320 × 568: tidak melebar dan semua tombol terlihat. Enam materi dilihat di 280 × 653.
- Belum: `bun run cek --semua` (menunggu akhir batch), HP fisik, pembaca layar sungguhan.

## Susulan: KOM-05

Bryan menunjuk soal “Berapa byte yang dipakai UTF-8?” untuk emoji kucing. Bekal yang tersedia waktu itu cuma “A = 65”, jadi jawabannya cuma bisa ditebak, dan petunjuk yang ditambahkan di tiket ini belum cukup.

- Aturan UTF-8 sekarang tampil sebagai tabel sebelum soalnya: sampai nomor 127 satu byte, 2.047 dua, 65.535 tiga, selebihnya empat. Soalnya menyebut nomor hurufnya, dan tabelnya tetap terlihat.
- Tes ulangnya menyebut byte huruf biasa, é dan emoji kucing. Yang diuji menghitungnya, termasuk spasi.
- `tsc`, `bun test` 356, `komik.cjs --only teks` dan `ulang.cjs` lolos. Dilihat di 320 × 568 dan 1280 × 800.
