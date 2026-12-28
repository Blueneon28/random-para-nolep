/** What a player should know before the first scene. Kept short: it is read standing at the door. */
export type Briefing = {
  /** The story and why it matters. */
  why: string;
  /** Finishes the sentence "Habis ini kamu bisa". */
  can: string;
  how: string[];
  /** Said plainly: which part tends to confuse, and what helps. */
  note: string;
  /** One case worked through from start to finish. Never a case from the lesson itself. */
  example?: [who: string, what: string][];
};

export const briefings: Record<string, Briefing> = {
  isi: {
    why: "Halaman web itu tulisan yang diberi tanda. Di sini kamu merebut halaman orang dan menjadikannya milikmu.",
    can: "mengganti isi halaman lewat kodenya.",
    how: ["Ikuti kotak biru. Isinya selalu satu hal yang harus kamu lakukan.", "Tebak dulu, baca teorinya, kerjakan satu contoh bareng, baru quiz.", "Kalau lupa, buka lagi tombol Teori di atas."],
    note: "Kodenya kelihatan asing di awal. Nggak usah dihafal, cukup perhatikan baris mana mengubah bagian mana.",
  },
  struktur: {
    why: "Tulisan yang numpuk bikin orang malas baca. Kamu akan memecahnya jadi judul dan daftar.",
    can: "menyusun halaman yang enak dibaca.",
    how: ["Tebak satu soal dulu. Salah pun nggak apa-apa.", "Baca teorinya sambil pencet contohnya, lalu kerjakan satu soal bareng.", "Lanjut quiz. Kalau lupa, buka lagi tombol Teori di atas."],
    note: "Nama [tag]-nya pendek dan mirip, jadi wajar ketuker. Lihat bentuknya di halaman, nanti ingat sendiri.",
  },
  alamat: {
    why: "Foto yang hilang di web sering cuma gara-gara alamatnya salah. Kamu yang akan menemukannya.",
    can: "membaca alamat file, lalu membetulkan foto dan link yang rusak.",
    how: ["Baca alamatnya dari kiri ke kanan.", "Nama sebelum garis miring itu [folder]. Buka satu-satu.", "Kalau filenya memang nggak ada, bilang nggak ada."],
    note: "Di quiz pertama kamu berperan jadi [browser], dan itu agak bikin mikir. Pelan-pelan saja, ikuti alamatnya.",
  },
  jarak: {
    why: "Halaman yang dempet susah dibaca, dan tombolnya susah dipencet. Kamu akan melonggarkannya.",
    can: "mengatur jarak di dalam dan di antara kotak.",
    how: ["Tebak dulu, baru lihat hasilnya.", "Tarik jaraknya di halaman, atau ubah angkanya di kode.", "Di bagian kucing, ubah angkanya sambil mereka memencet."],
    note: "Ada beberapa jenis jarak dan gampang ketuker. Perhatikan bagian mana yang bergerak waktu angkanya berubah.",
  },
  layar: {
    why: "Halaman yang rapi di laptop bisa berantakan di HP teman. Kamu akan mencari penyebabnya.",
    can: "membuat halaman yang muat di HP dan laptop.",
    how: ["Tarik pegangan cyan buat mengecilkan layar.", "Cari bagian yang keluar dari layar.", "Ubah kodenya, lalu tarik lagi buat ngecek."],
    note: "Beres di HP belum tentu beres di laptop. Kalau bingung kenapa belum lolos, cek ukuran yang satunya.",
  },
  "periksa-ai": {
    why: "Bu Sri punya web warung dan dibantu AI. AI terdengar yakin, padahal kadang salah. Kamu yang menentukan usulan mana yang dipakai.",
    can: "mengecek hasil AI sebelum memakainya.",
    how: ["Baca permintaan Bu Sri. Itu patokanmu.", "Cek usulan AI pakai tombol yang ada.", "Sesuai permintaan? Terima. Nggak sesuai? Tolak."],
    note: "Awalnya sedikit membingungkan, karena ada cerita, kode, dan tombol sekaligus. Polanya selalu sama: baca, cek, putuskan. Coba saja dulu, salah bisa diulang.",
    example: [["Bu Sri", "Nama warung jangan diubah."], ["AI", "Judulnya sudah saya rapikan."], ["Kamu cek", "Warung Bu Sri jadi Warung Bu Siti."], ["Keputusan", "Tolak"]],
  },
  online: {
    why: "Di laptopmu halamannya jalan, tapi waktu link-nya dibuka teman malah kosong. Kamu akan mengikuti perjalanannya sampai ketemu sebabnya.",
    can: "mencari tahu kenapa sebuah web nggak kebuka.",
    how: ["Kirim [request], lalu lihat berhenti di mana.", "Perbaiki bagian yang berhenti itu.", "Kirim lagi buat membuktikan. Belum terbukti berarti belum beres."],
    note: "Ada dua nama baru: domain dan DNS. Nggak usah dihafal duluan. Ikuti urutan jalannya, nanti namanya nempel sendiri.",
  },
  variabel: {
    why: "Program harus mengingat banyak hal: uang, skor, nama. Di sini kamu membuat program kecil yang benar-benar jalan.",
    can: "membuat program yang menyimpan nilai dan menghitungnya.",
    how: ["Tebak dulu, lalu lihat programnya jalan baris demi baris.", "Kode bisa disusun dari tombol di atasnya. Kotak kodenya diketuk kalau mau mengetik.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau hasilnya aneh, pencet Selangkah. Lihat isi yang diingat program sesudah tiap baris.",
  },
  commit: {
    why: "Resep Nenek sering diubah. Kalau tiap perubahan menimpa yang lama, versi yang enak bisa hilang. Git mencatat versi yang kamu pilih, untuk resep maupun kode.",
    can: "menyimpan versi proyekmu dengan Git.",
    how: ["Tebak dulu, lalu lihat perintahnya jalan.", "Susun perintah dari potongannya. Mengetik juga boleh.", "Perintah yang salah tetap dijawab. Baca penjelasan di bawahnya."],
    note: "Jawaban Git memang berbahasa Inggris, sama seperti di laptop. Cari nama file-nya dulu, baru baca kalimatnya.",
  },
  riwayat: {
    why: "Minggu lalu supnya enak, hari ini asin sekali. Resepnya diubah beberapa kali oleh dua orang. Riwayatnya bisa menunjukkan perubahan yang mana.",
    can: "menemukan perubahan yang salah dan mengambil versi lamanya.",
    how: ["Baca daftar commit dari yang terbaru di atas.", "Bandingkan dua commit untuk melihat baris yang berubah.", "Salah ambil versi tidak apa-apa. Commit lamanya tetap ada."],
    note: "Pesan commit cuma ditulis orang, dan bisa kurang lengkap. Yang pasti itu barisnya.",
  },
  branch: {
    why: "Dini mau mencoba sup pedas, tapi resep yang enak jangan sampai berubah. Dengan Git, percobaannya punya tempat sendiri.",
    can: "mencoba perubahan di [branch] sendiri.",
    how: ["Perhatikan isi folder tiap kali pindah.", "Tanda * menunjukkan tempatmu sekarang.", "Boleh pindah bolak-balik sebanyak yang kamu mau."],
    note: "Sebelum pindah, commit dulu perubahanmu. Yang belum di-commit bisa ikut terbawa.",
  },
  merge: {
    why: "Nenek suka sup pedasnya. Sementara itu resep utama juga sudah diubah. Dua pekerjaan itu perlu disatukan.",
    can: "menyatukan dua [branch] dengan [merge].",
    how: ["Lihat dulu kamu sedang di branch mana.", "Tebak branch mana yang berubah, lalu jalankan.", "Gambar garis commit-nya ikut berubah sesudah merge."],
    note: "Kalau hasilnya terbalik, biasanya karena kamu berada di branch yang salah waktu merge.",
  },
  konflik: {
    why: "Dini dan Raka mengubah baris garam yang sama dengan angka berbeda. Git tidak tahu mana yang diinginkan Nenek, jadi ia bertanya.",
    can: "menyelesaikan [konflik] sampai jadi commit.",
    how: ["Cari tiga tanda di dalam file.", "Buang baris yang tidak dipakai, termasuk tandanya.", "Salah buang? Ketuk lagi untuk mengembalikan."],
    note: "Konflik itu kejadian biasa, dan pekerjaan dua-duanya masih ada. Tidak ada yang rusak.",
  },
  tipe: {
    why: "Program Raka menghitung 2 stiker ditambah 2 stiker, dan hasilnya 22. Programnya tidak rusak. Yang ia jumlahkan ternyata bukan angka.",
    can: "membedakan angka dan teks, lalu mengubah yang satu jadi yang lain.",
    how: ["Tebak dulu, lalu lihat programnya jalan.", "Perhatikan tanda kutipnya, di kode dan di Yang diingat.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau hasil hitunganmu kepanjangan, misalnya 80003000, cari nilai yang masih teks.",
  },
  banding: {
    why: "Sebelum membayar, kasir mengecek uangnya cukup atau tidak. Program juga bisa mengecek, asal kamu tahu cara menanyakannya.",
    can: "menulis pertanyaan yang hasilnya true atau false.",
    how: ["Baca perbandingannya seperti pertanyaan.", "Coba juga nilai yang pas di batasnya.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Hasilnya terbalik? Cek arah tandanya, lalu cek nilai yang pas sama.",
  },
  "gabung-syarat": {
    why: "Raka baru boleh main kalau PR-nya selesai dan kamarnya rapi. Aturan sehari-hari sering punya lebih dari satu syarat, dan program juga harus bisa mengeceknya.",
    can: "menggabungkan beberapa syarat dengan dan, atau, dan bukan.",
    how: ["Baca kodenya seperti kalimat: ini dan itu, ini atau itu.", "Programmu dicoba dengan beberapa keadaan, bukan cuma satu.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau hasilnya benar untuk satu keadaan saja, coba keadaan lain. Tanda yang salah sering kebetulan benar sekali.",
  },
  percabangan: {
    why: "Kalau uangnya cukup, Dini beli es buah. Kalau tidak, es teh. Program juga harus bisa memilih, bukan menjalankan semuanya.",
    can: "membuat program yang memilih langkahnya sendiri.",
    how: ["Cari syaratnya dulu, lalu tentukan hasilnya true atau false.", "Pencet Selangkah untuk melihat baris yang dilewati.", "Programmu dicoba dengan beberapa nilai, termasuk yang pas di batas."],
    note: "Kalau yang jalan cabang yang salah, periksa syaratnya dari atas. Cabang pertama yang true yang dipakai.",
  },
  "buat-fungsi": {
    why: "Langkah yang sama sering dibutuhkan di beberapa tempat. Kalau ditulis ulang terus, mengubah satu kata berarti mencarinya di semua tempat.",
    can: "menyimpan beberapa langkah dengan satu nama, lalu memanggilnya.",
    how: ["Tebak dulu, lalu lihat baris mana yang benar-benar jalan.", "Kode bisa disusun dari tombol di atasnya.", "Pencet Selangkah untuk melihat program masuk ke sebuah nama, lalu kembali."],
    note: "Kalau tidak ada yang tampil, cek dulu: sudah dipanggil belum?",
  },
  "masukan-hasil": {
    why: "Bu Sri menghitung belanjaan yang berbeda-beda dengan cara yang sama. Satu fungsi cukup, asal angkanya bisa dikirim dan hasilnya bisa dipakai.",
    can: "membuat fungsi yang menerima nilai dan mengembalikan hasil.",
    how: ["Perhatikan nilai mana masuk ke nama mana.", "Fungsimu dicoba dengan beberapa angka, bukan cuma satu.", "Pencet Selangkah untuk melihat hasilnya kembali."],
    note: "Kalau layarnya menampilkan undefined, fungsinya belum mengembalikan apa-apa.",
  },
  lingkup: {
    why: "Dua orang bisa memakai nama variabel yang sama di program yang sama. Supaya tidak saling mengganggu, tiap fungsi punya tempat sendiri.",
    can: "menentukan variabel mana yang dikenal di tiap bagian program.",
    how: ["Tebak dulu, lalu lihat kotak mana yang berubah.", "Perhatikan ada let atau tidak. Bedanya besar.", "Isi yang diingat dipisah: milik program, dan milik fungsi yang sedang jalan."],
    note: "Kalau sebuah nama belum dikenal, cari di mana let-nya ditulis.",
  },
  array: {
    why: "Nenek belanja banyak barang. Membuat satu variabel untuk tiap barang bikin capek, apalagi kalau daftarnya bertambah.",
    can: "menyimpan banyak nilai di satu nama dan mengolah semuanya dengan loop.",
    how: ["Tebak dulu, lalu lihat programnya jalan.", "Perhatikan nomor di bawah tiap isi.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau layarnya menampilkan undefined, nomor yang kamu minta tidak ada isinya.",
  },
  objek: {
    why: "Moci punya nama, umur dan berat. Kalau disimpan sebagai angka berjejer, kamu harus ingat sendiri angka mana artinya apa.",
    can: "menyimpan beberapa keterangan dalam satu objek, dan mengolah array yang berisi objek.",
    how: ["Baca nama di sebelah kiri titik dua.", "Titik memilih satu keterangan.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau layarnya menampilkan undefined, cek ejaan nama di belakang titik.",
  },
  "jenis-error": {
    why: "Semua orang yang menulis program sering salah, termasuk yang sudah bertahun-tahun. Bedanya, mereka cepat tahu salahnya jenis apa.",
    can: "membedakan tiga jenis salah dan membetulkannya satu per satu.",
    how: ["Tebak dulu apa yang sempat tampil.", "Betulkan satu, jalankan lagi, baru cari yang berikutnya.", "Pencet Jalankan sesering yang kamu mau."],
    note: "Di sini programnya memang sengaja rusak. Kamu juga akan merusak satu.",
  },
  "ulang-syarat": {
    why: "Dini menabung sampai uangnya cukup, dan belum tahu butuh berapa hari. Program bisa mengulang langkah yang sama sampai saat itu tiba.",
    can: "membuat [loop] yang berhenti di waktu yang tepat.",
    how: ["Tebak dulu, lalu lihat programnya naik lagi ke syarat.", "Kalau loop-nya tidak berhenti, programnya dihentikan. HP-mu aman.", "Pencet Selangkah untuk melihat syaratnya diperiksa satu per satu."],
    note: "Kalau hasilnya kurang atau lebih satu, lihat syaratnya. Hampir selalu di situ.",
  },
  "pecah-masalah": {
    why: "Bagian tersulit sering bukan kodenya, tapi mulai dari mana. Permintaan yang besar bisa dipecah sampai tiap langkahnya gampang ditulis.",
    can: "mengubah permintaan jadi fungsi, dengan contoh yang sudah kamu hitung sendiri.",
    how: ["Baca permintaannya pelan-pelan.", "Hitung contohnya dengan tangan dulu.", "Baru tulis kodenya, satu langkah satu baris."],
    note: "Kalau hasil program berbeda dengan hitungan tanganmu, salah satunya keliru. Cek dua-duanya.",
  },
  referensi: {
    why: "Raka menambah lagu ke daftarnya, dan daftar Dini ikut berubah. Bug seperti ini sering bikin bingung, juga orang yang sudah lama menulis program.",
    can: "membedakan salinan dari dua nama untuk satu array atau objek.",
    how: ["Ikuti panah dari tiap nama.", "Tebak dulu, lalu lihat programnya jalan.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Kalau ada yang berubah padahal tidak kamu sentuh, lihat nama lain yang panahnya ke tempat yang sama.",
  },
  stack: {
    why: "Fungsi bisa memanggil fungsi lain, dan yang dipanggil bisa memanggil lagi. Program harus ingat ke mana kembali sesudah tiap fungsi selesai.",
    can: "menebak urutan jalannya fungsi yang saling memanggil, dan menghentikan fungsi yang memanggil dirinya sendiri.",
    how: ["Lihat tumpukannya. Yang paling atas yang sedang jalan.", "Pakai Selangkah kalau urutannya bikin bingung.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "Fungsi yang dipanggil harus selesai dulu, baru pemanggilnya lanjut.",
  },
  heap: {
    why: "Variabel di dalam fungsi dibuang waktu fungsinya selesai. Tapi kartu yang dibuat di sana kadang masih bisa dipakai.",
    can: "menentukan data mana yang masih ada dan data mana yang boleh dibuang.",
    how: ["Lihat panahnya. Siapa yang masih menunjuk?", "Pakai Selangkah untuk melihat fungsinya dibuang dari stack.", "Pencet Jalankan sesering yang kamu mau. Salah pun tetap dijalankan."],
    note: "null artinya sengaja dikosongkan. Nama yang berisi null tidak menunjuk ke apa-apa.",
  },
  github: {
    why: "Dini dan Raka mengurus resep yang sama dari laptop masing-masing. Mengirim file lewat chat bikin bingung mana yang terbaru. Mereka butuh satu tempat bersama.",
    can: "berbagi commit dengan temanmu lewat [GitHub].",
    how: ["Lihat tiga tempatnya: laptop Dini, GitHub, dan laptop Raka.", "Perhatikan commit mana yang sudah sampai ke mana.", "GitHub di sini cuma latihan. Tidak ada yang benar-benar terkirim."],
    note: "Commit di laptopmu belum kelihatan siapa-siapa sampai kamu mengirimnya.",
  },
  "pull-request": {
    why: "Resep di main dipakai semua orang. Satu angka yang salah bisa merusak sup sepanci. Usulmu sebaiknya dilihat orang lain dulu.",
    can: "mengusulkan perubahan lewat pull request dan memperbaikinya sesudah [review].",
    how: ["Kirim [branch]-mu, lalu buka pull request.", "Baca baris yang berubah, bukan cuma judulnya.", "Ada tanggapan? Commit lagi di branch yang sama."],
    note: "Diminta memperbaiki itu bagian biasa dari review. Yang diperiksa perubahannya, bukan orangnya.",
  },
  "ulang-dalam": {
    why: "Kursi pentas ditata dalam beberapa deret, dan tiap deret berisi beberapa kursi. Satu [loop] mengurus deretnya, satu lagi mengurus kursi di deret itu.",
    can: "mengisi satu tabel penuh dengan loop di dalam loop.",
    how: ["Tebak urutannya dulu, lalu lihat loop mana yang jalan.", "Ubah satu angka, dan lihat huruf o mana di Layar yang ikut berubah.", "Kotak kodenya boleh digulir."],
    note: "Bingung ada di mana? Pencet Selangkah dan lihat isi kedua penghitungnya.",
  },
  telusur: {
    why: "Hasil program kadang tidak sesuai harapan, dan layarnya cuma menunjukkan akhirnya. Kamu perlu tahu apa yang terjadi di tengah.",
    can: "menelusuri program dan menemukan baris yang membuat hasilnya salah.",
    how: ["Baca satu baris, catat yang berubah, baru lanjut ke baris berikutnya.", "Angkanya diketik, barisnya ditap.", "Boleh sambil dicoret di kertas."],
    note: "Jangan lompat ke hasil akhir. Yang salah biasanya ada di satu baris yang kelihatannya sepele. Program yang memakai [loop] juga dibaca begitu.",
  },
  "baca-error": {
    why: "Pesan error kelihatannya galak, padahal isinya petunjuk. Yang bisa membacanya sering menemukan salahnya dalam hitungan detik.",
    can: "menemukan letak dan sebab salahnya dari pesan error.",
    how: ["Pesannya berbahasa Inggris. Artinya selalu ada di layar.", "Cocokkan nomor di pesan dengan nomor baris di kodenya.", "Baca dari baris paling atas."],
    note: "Kalimatnya pendek dan itu-itu saja. Sesudah tiga atau empat kali, kamu hafal sendiri.",
  },
  "uji-pinggir": {
    why: "Program yang benar untuk contohmu bisa salah di tangan orang lain: daftarnya kosong, isinya cuma satu, atau angkanya pas di batas.",
    can: "memilih nilai yang membongkar bug, lalu membuat fungsi yang tahan terhadap nilai itu.",
    how: ["Tentukan dulu hasil yang benar, baru jalankan.", "Pilih nilai di pinggir, bukan yang aman.", "Fungsimu dicoba dengan beberapa nilai sekaligus."],
    note: "Bug artinya kesalahan di program. Menemukannya sendiri jauh lebih enak daripada ditemukan orang lain.",
  },
  mencari: {
    why: "Mencari satu nama di antara seribu bisa butuh seribu kali melihat. Kalau daftarnya sudah urut, sepuluh kali cukup.",
    can: "mencari isi array satu per satu, dan dengan membuang setengahnya tiap kali.",
    how: ["Lihat kartu mana yang masih mungkin.", "Tebak dulu, lalu buka kartunya.", "Pakai Selangkah untuk melihat kiri dan kanan bergerak."],
    note: "Kalau programnya tidak berhenti, ada bagian yang tidak pernah dibuang.",
  },
  mengurutkan: {
    why: "Mencari jadi cepat kalau kartunya urut. Mengurutkan sendiri gampang kalau kartunya lima, tapi program harus punya langkah yang pasti.",
    can: "mengurutkan array dengan menaruh yang paling kecil di depan, berulang-ulang.",
    how: ["Perhatikan bagian yang sudah beres di kiri.", "Coba dengan tangan dulu, lalu dengan kode.", "Pakai Selangkah untuk melihat dua isi bertukar."],
    note: "Kalau ada angka yang hilang dan angka lain jadi dobel, cek langkah menukarnya.",
  },
  "hitung-langkah": {
    why: "Program yang benar tetap bisa bikin orang menunggu lama. Sebabnya sering baru kelihatan waktu datanya banyak.",
    can: "menghitung langkah sebuah program, dan memperkirakan langkahnya kalau datanya bertambah.",
    how: ["Bandingkan langkahnya, bukan detiknya.", "Naikkan jumlah kartunya, lalu lihat berapa kali lipat langkahnya.", "Tebak dulu, lalu biarkan programnya menghitung."],
    note: "Untuk data yang sedikit, semua cara terasa cepat.",
  },
  bengkel: {
    why: "Ini ujiannya. Halaman toko dirusak di tiga tempat, dan kamu yang membetulkan.",
    can: "mencari penyebab halaman rusak tanpa dituntun.",
    how: ["Cari bagian halaman yang terasa aneh.", "Temukan kodenya, lalu benerin. Ukurannya dalam [px].", "Pencet Cek hasilnya. Boleh berkali-kali."],
    note: "Mentok itu biasa. Pencet Tanya pelanggan buat dapat petunjuk. Ronde itu belum dihitung lulus, tapi kamu jadi tahu polanya.",
  },
};
