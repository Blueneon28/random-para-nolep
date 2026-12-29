# L05 — Simulasi, komik, ilustrasi dan video

**Status** · Implementasi lokal di `desain/L05` berdasarkan L04. Tinjauan komik ditunda.

## Empat contoh

- `#/library/internet/foto/2` · Kirim foto (`apps/learn/src/library/internet.tsx`, diganti di [L08](L08-buku-internet.md)) memperlihatkan dua tahap. Salinan sampai di server lebih dulu. Pembaca lalu mengambil foto sebagai Nala. Status teks dan ikon penyimpan diperbarui setelah setiap tahap selesai. Ulangi mengembalikan kondisi awal.
- `#/library/moci-digital/cuplikan/2` · [Panel Moci](../../../apps/learn/src/library/moci-digital.tsx) mengganti sampul sementara. Moci menoleh saat ujung ekornya menjadi empat kotak. Dialog dan hasil tetap tersedia sebagai teks. Animasi bisa diputar dari panel keempat.
- `#/library/tanpa-sinyal/cuplikan/2` · [Ilustrasi SVG](../../../apps/learn/src/library/tanpa-sinyal.tsx) menampilkan Raka di atap, kota gelap dan jendela yang masih menyala. Gambar memiliki deskripsi untuk pembaca layar.
- `#/library/bulan/cuplikan/3` · [Video opsional](../../../apps/learn/src/library/MoonVideo.tsx) memakai [EPIC View of Moon Transiting the Earth](https://www.youtube.com/watch?v=DMdhQsHbWTs) dari NASA Video, 2015, kredit NASA dan NOAA. Rangkaian foto menunjukkan lintasan yang tampak dari satelit. Penjelasan orbit tetap ada di halaman kedua. Pemutar YouTube baru dimuat setelah dipilih. Pemutar dilepas ketika tersembunyi, sehingga waktu putar tidak disimpan.

## Revisi komik

[Moci di Dunia Digital](../../../apps/learn/src/comic/library/moci-digital.tsx) dan [Detektif Algoritma](../../../apps/learn/src/comic/library/detektif.tsx) memakai enam gambar per cerita. Ilustrasi baru dibuat dengan ImageGen dan dikodekan sebagai AVIF. [Panel dan Recap](../../../apps/learn/src/library/Strip.tsx) menampilkan dialog HTML, efek suara tertulis dan deskripsi gambar. Rekap empat panel memakai tata letak pembaca Library tanpa navigasi pelajaran. Naskah didaftarkan di kamus Learn.

ID bab dan nomor halaman tetap. Tiga halaman pertama masing-masing berisi dua panel. Halaman keempat berisi rekap. Pada halaman kedua Detektif, pilih Dengarkan kaleng untuk memunculkan bunyi tertulis. Perubahan CSS mencakup bingkai, balon kata, tulisan efek suara, rekap dan ruang tepi khusus komik. Judul adegan tetap tersedia di daftar isi, penanda dan pembaca layar. Periksa juga `#/library/detektif/cuplikan/1`, pembesaran huruf dan posisi balon kata saat pemeriksaan akhir batch.

## Gerak dan tampilan

[Kontrol animasi](../../../apps/learn/src/library/playback.ts) memakai motionLoop Learn. Pembaca memulai gerak, bisa menjeda dan melanjutkan, atau mengulang sesudah selesai. Tab atau gambar yang tersembunyi menjeda gerak. Gerak Mati dan preferensi perangkat menampilkan hasil setelah tombol ditekan. Panel memakai Canvas 2D dengan resolusi piksel tetap. Dua ilustrasi dibuat untuk cerita ini dengan palet Learn. Foto simulasi memakai aset kota L01.

Perubahan CSS yang disengaja menggeser foto dengan transform, mengganti transisi lama, serta mengatur bingkai dan rasio media agar mengikuti lebar halaman.

## Pemeriksaan sebelum L07

Inspeksi kode dan pemilihan video dari keterangan penerbit. Sesuai permintaan Bryan, belum menjalankan tes unit, layar atau `bun run cek --semua`. Belum memutar video. Periksa empat alamat di atas, pratinjau rak, tombol jeda dan ulang, pindah halaman dan tab, pengguliran, Gerak Mati, keyboard, huruf besar, lebar 320 px, serta permintaan jaringan sebelum dan sesudah memilih video. Catat hasil dan tiap BEDA di sini.

## Hasil batch Library

Pada L07, 358 tes unit dan 31 pemeriksaan `bun run cek --semua` lulus tanpa BEDA CSS. [Laporan L07](L07-kesiapan-library.md) mencatat tes layar, hasil pemeriksaan gabungan, perubahan CSS dan batas pengujian.
