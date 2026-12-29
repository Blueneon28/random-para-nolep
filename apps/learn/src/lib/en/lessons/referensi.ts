import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "let raka = dini; memindahkan isinya, jadi dini kosong": "let raka = dini; moves the contents, so dini ends up empty",
    "Tidak ada yang pindah. Dua nama menunjuk ke array yang sama": "Nothing moves. Both names point to the same array",
    "let raka = dini; membuat array baru": "let raka = dini; creates a new array",
    "Array-nya tetap satu, dan dua nama menunjuk ke sana": "There's still only one array, and both names point to it",
    "Mengisi ulang satu nama ikut mengubah nama lain": "Reassigning one name changes the other name too",
    "Mengisi ulang cuma memindahkan panah nama itu": "Reassigning only moves that name's arrow",
    "Tanda = membuat array atau objek baru": "= creates a new array or object",
    "Tanda = menyalin referensinya, jadi dua nama menunjuk ke tempat yang sama": "= copies the reference, so both names point to the same place",
    "Cukup menulis hasilnya di kode": "Just writing the result in the code is enough",
    "Kalau isinya berubah, program harus menyalin dari yang lama": "If the contents change, the program has to copy from the old one",
    // DiniSongs
    "Daftar lagu Dini": "Dini's playlist",
    "Gambar ini memori sesudah baris 2. Nama dini dan raka menunjuk ke array yang sama.": "This shows memory right after line 2. Both dini and raka point to the same array.",
    "Tebak angka yang ditampilkan baris 4.": "Guess the number line 4 prints.",
    "Tidak ada yang pindah. dini masih menunjuk ke array yang sama, dan isinya sekarang tiga.": "Nothing moved out. dini still points to the same array, and it now has three items.",
    "Raka tidak punya array sendiri. Dua nama itu menunjuk ke array yang sama, dan isinya sekarang tiga.": "Raka doesn't have his own array. Both names point to the same array, and it now has three items.",
    "Pas.": "Spot on.",
    "Array-nya cuma satu. Yang ditambah lewat raka kelihatan juga lewat dini.": "There's only one array. Anything added through raka shows up through dini too.",

    // TeamBoard
    "Papan skor tim": "Team scoreboard",
    "Dini dan Raka satu tim, jadi keduanya menunjuk ke satu papan skor.": "Dini and Raka are on the same team, so both point to one scoreboard.",
    "Pilih baris 3 yang membuat layar menampilkan 9, lalu jalankan.": "Pick the line 3 that makes the screen print 9, then run it.",
    "Isi baris 3": "Line 3 options",
    "Lihat panah raka sesudah baris 3. Masih ke objek yang sama?": "Follow raka's arrow after line 3. Does it still point to the same object?",
    "Titik dipakai untuk mengubah isi objek.": "Use a dot to change what's inside an object.",
    "Beres.": "Nice.",
    "Barisnya mengubah isi objek, dan dini menunjuk ke objek itu juga.": "That line changes the object itself, and dini points to that same object too.",
    "Layar menampilkan 9": "Screen shows 9",
    "raka sekarang menunjuk ke objek baru. Objek yang ditunjuk dini masih berisi 5.": "raka now points to a brand-new object. The object dini points to still holds 5.",
    "raka sekarang berisi angka 9 dan tidak menunjuk ke objek lagi. Skor di objeknya masih 5.": "raka now holds the number 9 and doesn't point to an object anymore. The score in the object is still 5.",

    // ReferenceTheory
    "Susun program": "Arrange the program",

    // WhoWasLast
    "Siapa yang terakhir mengganti?": "Who changed it last?",
    "Papan skornya satu. Dini dan Raka masing-masing mengganti skornya sekali.": "There is one scoreboard. Dini and Raka each update the score once.",
    "Ketuk keempat barisnya sampai layar menampilkan 2, lalu jalankan.": "Tap all four lines in order until the screen prints 2, then run it.",
    "Objeknya dibuat dulu, baru raka bisa menunjuk ke sana.": "Create the object first before raka can point to it.",
    "Angka mana yang harus ditulis paling akhir supaya layarnya 2?": "Which number needs to be written last so the screen prints 2?",
    "Dini mengganti lewat dini, dan hasilnya terbaca lewat raka. Objeknya satu, jadi yang terakhir menang.": "Dini updates it via dini, and the change shows up via raka. There's only one object, so the last write wins.",
    "Keempat baris terpakai": "All four lines used",
    "Layar menampilkan 2": "Screen shows 2",
    "Layar menampilkan 9. Baris yang berisi 9 jalan paling akhir, jadi ia yang tersisa.": "The screen prints 9. The line with 9 ran last, so that's what remained.",
    "Masih ada baris yang belum dipakai.": "There are still lines you haven't used.",

    // TryOutCard
    "Kartu percobaan": "Test card",
    "Dini mau mencoba-coba di salinan kartu Moci. Kartu aslinya tidak boleh ikut berubah.": "Dini wants to experiment on a copy of Moci's card. The original card must not change.",
    "Tulis satu baris di tengah yang membuat objek salinan, dengan nama dan umur dari asli.": "Write one line in the middle that creates a new salinan object with nama and umur from asli.",
    "let salinan = asli; cuma menyalin referensinya. Kamu butuh objek baru.": "let salinan = asli; only copies the reference. You need a brand-new object.",
    "Objek baru ditulis dengan { }. Isinya diambil dari asli.nama dan asli.umur.": "A new object is written with { }. Grab its values from asli.nama and asli.umur.",
    "Aslinya aman.": "The original is safe.",
    "Ada dua objek sekarang, jadi salinannya bebas diubah.": "There are two separate objects now, so the copy can be edited freely.",
    "Layar tetap menampilkan 3": "Screen still shows 3",
    "Nama dan umur di salinan diambil dari asli": "salinan's nama and umur come from asli",
    "Umur aslinya ikut jadi 10. Dua nama itu menunjuk ke objek yang sama.": "The original age became 10 too. Both names point to the same object.",
    "salinan masih menunjuk ke objek yang sama dengan asli. Buat objek baru dengan { }.": "salinan still points to the same object as asli. Create a new object with { }.",
    "Aslinya aman, tapi salinannya belum punya nama.": "The original is safe, but salinan doesn't have nama yet.",
    "Umurnya belum diambil dari asli.": "umur wasn't taken from asli yet.",
    "Salinannya sudah benar. Yang ditampilkan harus asli.umur, supaya kelihatan aslinya tidak berubah.": "The copy is right. Print asli.umur so we can see the original didn't change.",

    // RakaSongs
    "Daftar lagu Raka": "Raka's playlist",
    'Array dini berisi lagu "Kopi" dan "Hujan". Raka mau array sendiri dengan lagu yang sama, ditambah "Ombak".': 'The dini array holds "Kopi" and "Hujan". Raka wants his own array with the same songs, plus "Ombak".',
    "Buat array dini dan raka. Salin isinya dengan [loop], lalu tampilkan jumlah lagu Dini dan jumlah lagu Raka.": "Create the dini and raka arrays. Copy the songs with a [loop], then print Dini's song count and Raka's song count.",
    "Mulai dengan array kosong untuk Raka: let raka = [];": "Start with an empty array for Raka: let raka = [];",
    "Di dalam loop, push satu lagu dari dini ke raka tiap kali.": "Inside the loop, push one song from dini into raka each pass.",
    "Sekarang ada dua daftar.": "Now there are two lists.",
    "Raka bebas menambah lagu, dan daftar Dini tetap utuh.": "Raka is free to add songs, and Dini's playlist stays intact.",
    "Layar: 2, lalu 3": "Screen: 2, then 3",
    "Ikut benar kalau isi dini diganti": "Still works if dini changes",
    "Namanya harus dini dan raka, dan dua-duanya array.": "The names must be dini and raka, and both must be arrays.",
    "Ombak masuk ke daftar Dini juga. Dua nama itu menunjuk ke satu array.": "Ombak ended up in Dini's list too. Both names point to one array.",
    "dini dan raka menunjuk ke satu array yang sama. Buat array baru untuk Raka.": "dini and raka point to the exact same array. Create a new array for Raka.",
    "Yang masuk seluruh array dini, sebagai satu isi. Masukkan lagunya satu per satu.": "The whole dini array got added as a single nested item. Add the songs one by one.",
    "raka masih kosong. Harusnya Kopi, Hujan dan Ombak.": "raka is still empty. It should hold Kopi, Hujan, and Ombak.",
    "Dua daftarnya sudah benar. Tampilkan dini.length, lalu raka.length.": "Both lists are right. Print dini.length, then raka.length.",
    "Dua daftarnya sudah benar, tapi angka di layar ditulis sendiri. Tampilkan dini.length dan raka.length.": "Both lists are right, but the numbers on screen were hardcoded. Print dini.length and raka.length.",

    // Theory cards (teori-referensi.tsx)
    "Angka disalin": "Numbers are copied",
    "Kalau isinya angka, tanda = menyalin angkanya. Sesudah itu dua nama punya nilainya masing-masing, seperti dua kotak dengan dua alamat.": "When a variable holds a number, = copies the number itself. After that, the two names hold their own values, like two boxes at two addresses.",
    "Teks, true dan false juga begitu.": "Text, true, and false work the exact same way.",
    "Isi a dan b": "Values of a and b",
    "Array dan objek ditunjuk": "Arrays and objects are pointed to",
    "Kalau isinya array atau objek, yang disimpan di sebuah nama cuma penunjuknya. Penunjuk itu disebut [referensi]. Tanda = menyalin referensinya, jadi dua nama sampai ke tempat yang sama.": "When the value is an array or object, a variable only stores a pointer to it. That pointer is called a [referensi]. Using = copies the reference, so both names lead to the same place.",
    "Hitung berapa kali [ ] atau { } ditulis. Tanda = saja tidak membuat array atau objek baru.": "Count how many times [ ] or { } is written. An = by itself never creates a new array or object.",
    "Yang terjadi": "What happens",
    "Membuat salinan sungguhan": "Making a real copy",
    "Mau yang benar-benar terpisah? Buat objek atau array baru, lalu isi dari yang lama.": "Want two truly separate copies? Create a new object or array, then fill it from the old one.",
    "Yang disalin dini.skor, yaitu angkanya. Karena itu dua objeknya berdiri sendiri.": "What gets copied is dini.skor, just the number. That's why the two objects stay independent.",
    "Baris 2": "Line 2",
    "Sesudah raka.skor = 9; skor dini:": "After raka.skor = 9; dini's score:",

    // Recall questions (teori-referensi.tsx)
    "Angka berapa yang tampil di layar?": "What number appears on screen?",
    "empat": "four",
    "angka yang disalin berdiri sendiri": "a copied number stands on its own",
    "Berapa skor yang tampil di layar?": "What score appears on screen?",
    "delapan": "eight",
    "satu objek dengan dua nama": "one object with two names",
    "Berapa umur yang tampil di layar?": "What age appears on screen?",
    "tiga": "three",
    "objek baru yang diisi dari yang lama": "a new object filled from the old one",
    "Ada berapa array sesudah program ini jalan?": "How many arrays exist after this program runs?",
    "satu": "one",
    "tanda = tidak membuat array baru": "= doesn't create a new array",
  },
  patterns: [
    [/^Kartu aslinya ikut berubah jadi (.+) dan (.+)\. Yang boleh diubah cuma salinannya\.$/, "The original card changed to $1 and $2 too. Only the copy should change."],
    [/^Isi salinan sekarang (.+) dan (.+), sedangkan asli berisi Moci dan 3\.$/, "salinan now holds $1 and $2, while asli holds Moci and 3."],
    [/^Benar untuk Moci saja\. Kalau asli berisi Oyen dan 7, salinannya berisi (.+) dan (.+)\. Ambil dua-duanya dari asli\.$/, "Works only for Moci. When asli holds Oyen and 7, salinan holds $1 and $2. Grab both from asli."],
    [/^Salinannya sudah benar, tapi layarnya (.+), harusnya 3\.$/, "The copy is right, but the screen shows $1 instead of 3."],
    [/^(raka|dini) belum berupa array\. Tulis isinya di dalam \[ \]\.$/, "$1 isn't an array yet. Write its items inside [ ]."],
    [/^dini berisi (.+)\. Harusnya tetap Kopi dan Hujan\.$/, "dini holds $1. It should still be Kopi and Hujan."],
    [/^raka berisi (.+)\. Harusnya Kopi, Hujan dan Ombak\.$/, "raka holds $1. It should be Kopi, Hujan, and Ombak."],
    [/^Benar untuk dua lagu ini saja\. Kalau Dini punya Angin, Bulan dan Laut, raka berisi (.+?)\.(.*)$/, (_, items, tail) => {
      const map: Record<string, string> = {
        " Salin isinya dengan loop.": " Copy the items with a loop.",
        " Pakai dini.length.": " Use dini.length.",
      };
      return `Works only for these two songs. If Dini has Angin, Bulan, and Laut, raka holds ${items}.${map[tail] ?? tail}`;
    }],
  ],
};

export default pack;
