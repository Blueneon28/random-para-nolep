import type { Pack } from "../../lang";

const PLACES_EN: Record<string, string> = {
  pertama: "first",
  kedua: "second",
  ketiga: "third",
  keempat: "fourth",
};

const CARD_DEMO_LABEL_EN: Record<string, string> = {
  Awal: "Start",
  "Sesudah ditukar": "After swap",
  "1. Simpan": "1. Save",
  "2. Timpa": "2. Overwrite",
  "3. Taruh": "3. Place",
};

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Satu iterasi langsung mengurutkan semuanya": "One iteration sorts everything at once",
    "Satu iterasi cuma membereskan satu tempat": "One iteration settles only one spot",
    "Yang paling kecil disisipkan, dan yang lain bergeser": "The smallest is inserted and the others shift over",
    "Yang paling kecil bertukar tempat dengan yang di depan": "The smallest swaps places with the one in front",
    "Menukar cukup dua baris": "Two lines are enough to swap",
    "Isi yang ditimpa harus disimpan dulu": "The value being overwritten has to be saved first",
    // Scene 1: OneRound
    "Kartu Raka berantakan": "Raka's cards are mixed up",
    "Satu [iterasi] melakukan satu hal: kartu paling kecil bertukar tempat dengan kartu paling depan. Kartu lain diam.":
      "One [iterasi] does one thing: the smallest card swaps places with the front card. Every other card stays put.",
    "Tebak susunan kartunya sesudah satu iterasi.": "Guess the card order after one iteration.",
    "Pas.": "Spot on.",
    "Baru satu tempat yang beres, yaitu yang paling depan.": "Only one spot is settled so far: the very front one.",
    "Itu sudah urut semua. Satu iterasi cuma menukar 1 dan 7, jadi 9 masih di tempat ketiga.":
      "That's already all sorted. One iteration only swaps 1 and 7, so 9 is still in third place.",
    "Itu menyisipkan 1 dan menggeser yang lain. Yang terjadi 1 dan 7 bertukar tempat.":
      "That inserts 1 and shifts the others over. What actually happens is 1 and 7 swap places.",
    "Kartu Raka": "Raka's cards",
    Awal: "Start",
    "Empat kartu di awal": "Four cards at the start",
    "Sesudah satu iterasi": "After one iteration",
    "Empat kartu sesudah satu iterasi": "Four cards after one iteration",
    "Pilih susunannya": "Pick the order",

    // Scene 2: SortByHand
    "Bereskan dari depan": "Sort from the front",
    "Isi tempat yang ditandai dengan kartu paling kecil yang belum beres.":
      "Fill the highlighted spot with the smallest card that isn't settled yet.",
    "Ketuk kartu yang harus masuk ke tempat itu. Ulangi sampai semuanya urut.":
      "Tap the card that belongs in that spot. Repeat until all cards are in order.",
    "Lihat cuma kartu yang belum beres. Mana yang paling kecil?":
      "Look only at the cards that aren't settled yet. Which one is smallest?",
    "Kelima kartu urut dari kecil ke besar": "All five cards sorted from smallest to largest",
    "Urut.": "Sorted.",
    "Empat giliran, dan tiap kali satu tempat beres.": "Four turns, and one spot gets settled each time.",
    "Tempat yang diisi": "Spot being filled",
    "Kelima tempat sudah beres.": "All five spots are settled.",
    "Sekarang mengisi tempat": "Now filling the",
    pertama: "first",
    kedua: "second",
    ketiga: "third",
    keempat: "fourth",
    ", dari depan.": " spot, from the front.",
    "Lima kartu": "Five cards",
    beres: "done",
    diisi: "next",

    // Scene 3: SortTheory
    "Tukar dua kartu": "Swap two cards",

    // Scene 4: SwapTwo
    "tempat kosong": "empty slot",
    "Baris yang bisa dipakai": "Available lines",
    "Kartu 7 dan 3 harus bertukar tempat.": "Cards 7 and 3 need to swap places.",
    "Pilih tiga baris dan urutannya supaya layar menampilkan 3, lalu 7.":
      "Pick three lines in the right order so the screen prints 3, then 7.",
    "Isi mana yang akan hilang duluan? Simpan yang itu.":
      "Which value gets overwritten first? Save that one.",
    "Simpan 7, isi tempatnya dengan 3, lalu taruh 7 di tempat 3.":
      "Save 7, put 3 in its spot, then put 7 in 3's spot.",
    "Bertukar.": "Swapped.",
    "7 disimpan dulu, jadi tidak hilang waktu tempatnya diisi 3.":
      "7 was saved first, so it wasn't lost when its spot got filled with 3.",
    "Layar menampilkan 3, lalu 7": "Screen shows 3, then 7",
    "Masih ada tempat yang kosong.": "There's still an empty slot.",
    "7 hilang. 7 sudah disimpan, tapi kartu[1] diisi dari kartu[0], bukan dari simpan.":
      "7 was lost. You saved 7, but kartu[1] copied from kartu[0] instead of from simpan.",
    "7 hilang. Waktu kartu[0] ditimpa, isinya belum disimpan.":
      "7 was lost. When kartu[0] was overwritten, its value hadn't been saved yet.",
    "3 hilang. kartu[1] ditimpa sebelum isinya dipindah ke kartu[0].":
      "3 was lost. kartu[1] was overwritten before its value was moved to kartu[0].",

    // Scene 5: SmallestPlace
    "Di mana yang paling kecil?": "Where is the smallest?",
    "letak menyimpan indeks isi paling kecil sejauh ini. Pencariannya mulai dari indeks mulai.":
      "letak holds the index of the smallest value seen so far. The search starts from index mulai.",
    "Tulis satu baris di dalam loop: kalau ada isi yang lebih kecil, ingat indeksnya.":
      "Write one line inside the loop: if an item is smaller, remember its index.",
    "Bandingkan nilai[i] dengan isi yang ada di letak.":
      "Compare nilai[i] with the value at letak.",
    "Kalau lebih kecil, letak diisi i.": "If it's smaller, set letak to i.",
    "Ketemu di indeks 3.": "Found at index 3.",
    "Yang diingat letaknya, bukan isinya, supaya nanti bisa ditukar.":
      "We track its position, not its value, so we can swap it later.",
    "Layar menampilkan 3": "Screen shows 3",
    "Benar juga untuk array dan mulai yang lain": "Works for other arrays and starting indexes too",
    "Kebetulan sama. Yang kamu ingat isinya, padahal yang diminta indeksnya.":
      "Same number by coincidence. You stored the value, when the goal asks for its index.",
    "Yang kamu ingat isinya, padahal yang diminta indeksnya.":
      "You stored the value, when the goal asks for its index.",
    "Isi dibandingkan dengan indeks. Isi paling kecil sejauh ini ada di nilai[letak].":
      "You're comparing a value against an index. The smallest value so far is at nilai[letak].",
    "Benar untuk contoh ini saja. Bandingkan dengan yang paling kecil sejauh ini, bukan dengan yang pertama.":
      "Works for this example only. Compare with the smallest value so far, not the first one.",
    "Benar untuk contoh ini saja. Bandingkan dengan yang paling kecil sejauh ini, bukan dengan yang persis sebelumnya.":
      "Works for this example only. Compare with the smallest value so far, not just the previous one.",
    "letak belum pernah diganti, jadi masih menunjuk ke yang pertama.":
      "letak was never updated, so it still points to the first item.",
    "Itu letak yang paling besar.": "That's the position of the largest item.",

    // Scene 6: SortThem
    "terkecil(nilai, mulai) mengembalikan indeks isi paling kecil, dicari dari indeks mulai sampai belakang.":
      "terkecil(nilai, mulai) returns the index of the smallest value, searching from index mulai to the end.",
    "Urutkan kartu Raka": "Sort Raka's cards",
    "Di tiap iterasi [loop] ini, depan menunjuk tempat yang harus diisi. Fungsi terkecil sudah jadi.":
      "On each iteration of this [loop], depan points to the spot to fill next. The terkecil function is already provided.",
    "Lengkapi isi loop-nya: cari letak yang paling kecil mulai dari indeks depan, lalu tukar isinya dengan yang di depan.":
      "Fill in the loop body: find the smallest index starting from depan, then swap its value with the front spot.",
    "Ada dua pekerjaan: cari letaknya, lalu tukar.":
      "There are two jobs: find the position, then swap.",
    "Menukarnya tiga baris: simpan nilai[depan], isi nilai[depan] dengan nilai[letak], lalu taruh simpan di nilai[letak].":
      "Swapping takes three lines: save nilai[depan], put nilai[letak] into nilai[depan], then put simpan into nilai[letak].",
    "Yang kamu tulis cuma isi loop-nya. Loop-nya yang mengulang sampai semuanya beres.":
      "You only wrote the loop body. The loop repeats it until everything is in place.",
    "Layar menampilkan 1, 3, 7, 9": "Screen shows 1, 3, 7, 9",
    "Array lain juga jadi urut": "Other arrays get sorted too",
    Baris: "Line",
    "letak belum dibuat. Isi dengan hasil terkecil.":
      "letak hasn't been declared yet. Assign the result of terkecil to it.",
    "Belum ada yang ditukar.": "Nothing has been swapped yet.",
    "Yang sudah beres ikut dicari lagi. Mulai mencarinya dari indeks depan.":
      "Already-settled items are being searched again. Start searching from index depan.",
    "Yang paling kecil sudah ke depan, tapi isi yang lama di depan hilang.":
      "The smallest moved to the front, but the old front value was lost.",
    "Ada angka yang hilang. Simpan dulu isi yang mau ditimpa.":
      "A number went missing. Save the value before overwriting it.",

    // Theory cards (teori-mengurutkan.tsx)
    "Yang paling kecil ke depan": "Smallest to the front",
    "Cari isi yang paling kecil, lalu tukar dengan yang paling depan. Yang di depan sekarang sudah beres. terkecil itu fungsi yang nanti kamu tulis sendiri.":
      "Find the smallest item, then swap it with the front one. The front is now settled. terkecil is a function you'll write yourself soon.",
    "Yang dicari letaknya, yaitu indeksnya. Untuk menukar, kita harus tahu dua tempat.":
      "What we look for is its position (its index). To swap, we need to know both spots.",
    "Isi nilai": "Values in nilai",
    "Sesudah ditukar": "After swap",
    "1 yang paling kecil, di indeks 3.": "1 is the smallest, at index 3.",
    "1 dan 7 bertukar. 1 sudah beres.": "1 and 7 swapped. 1 is settled.",

    "Menukar dua isi": "Swapping two values",
    "Begitu sebuah tempat diisi, isi lamanya hilang. Simpan dulu isi yang mau ditimpa.":
      "As soon as a spot gets a new value, the old one is gone. Save the value you're about to overwrite first.",
    "Menukar butuh tiga baris: simpan, timpa, lalu taruh yang disimpan.":
      "Swapping takes three lines: save, overwrite, then place the saved value.",
    "Isi dan simpan": "Values and simpan",
    "1. Simpan": "1. Save",
    "2. Timpa": "2. Overwrite",
    "3. Taruh": "3. Place",
    "simpan berisi 7.": "simpan holds 7.",
    "Tempat depan ditimpa 3. simpan masih berisi 7.": "The front spot is overwritten with 3. simpan still holds 7.",
    "7 dari simpan ditaruh di belakang.": "7 from simpan is placed in the back spot.",

    "Ulangi untuk sisanya": "Repeat for the rest",
    "Geser depan satu tempat, lalu lakukan lagi untuk yang belum beres. Cara mengurutkan ini namanya":
      "Move depan forward by one spot, then repeat for what's left. This sorting method is called",
    "Sesudah iterasi ke-3, tiga isi paling depan sudah pasti beres.":
      "After iteration 3, the first three items are guaranteed to be settled.",
    "Sesudah iterasi ke": "After iteration",
    "1 dan 7 bertukar.": "1 and 7 swapped.",
    "3 sudah di tempatnya.": "3 is already in place.",
    "7 dan 9 bertukar.": "7 and 9 swapped.",

    // Recall questions (teori-mengurutkan.tsx)
    "Selection sort mengurutkan array ini dari kecil ke besar. Angka berapa yang ada di paling depan sesudah satu iterasi?":
      "Selection sort sorts this array from smallest to largest. Which number is at the very front after one iteration?",
    satu: "one",
    angka1: "number1",
    "yang paling kecil ke depan": "smallest moves to the front",
    "Selection sort mengurutkan array ini dari kecil ke besar. Angka berapa yang ada di paling belakang sesudah satu iterasi?":
      "Selection sort sorts this array from smallest to largest. Which number is at the very end after one iteration?",
    lima: "five",
    angka5: "number5",
    "bertukar tempat dengan yang paling kecil": "swaps places with the smallest one",
    "Selection sort mengurutkan 6 kartu. Sesudah iterasi ke-4, berapa kartu yang sudah pasti beres?":
      "Selection sort is sorting 6 cards. After iteration 4, how many cards are guaranteed to be settled?",
    empat: "four",
    "4kartu": "4cards",
    empatkartu: "fourcards",
    "satu tempat beres tiap iterasi": "one spot settled per iteration",
    "Berapa isi b yang tampil di layar?": "What value of b prints on screen?",
    enam: "six",
    "isi a ditimpa sebelum disimpan": "a was overwritten before being saved",
  },
  patterns: [
    [/^Dari ([-\d, ]+), yang paling kecil (-?\d+)$/, "Out of $1, the smallest is $2"],
    [/^Yang paling kecil (-?\d+)$/, "The smallest is $1"],
    [
      /^Masih ada yang lebih kecil dari (\d+) di antara yang belum beres\. Kartunya tidak dipindah\.$/,
      "There's still a smaller card than $1 among the unsorted ones. Card wasn't moved.",
    ],
    [
      /^(\d+) sudah di tempatnya\. Tempat (pertama|kedua|ketiga|keempat) beres\.$/,
      (_, val, place) => `${val} is already in place. The ${PLACES_EN[place] ?? place} spot is settled.`,
    ],
    [
      /^(\d+) dan (\d+) bertukar\. Tempat (pertama|kedua|ketiga|keempat) beres\.$/,
      (_, a, b, place) => `${a} and ${b} swapped. The ${PLACES_EN[place] ?? place} spot is settled.`,
    ],
    [/^(\d+) sudah beres$/, "$1 is already settled"],
    [/^Pilih (\d+)$/, "Pick $1"],
    [/^Layar menampilkan (.+), lalu (.+)\.$/, "Screen shows $1, then $2."],
    [
      /^Benar untuk contoh ini saja\. Kalau dipanggil (.+), hasilnya (.+), bukan (.+)\.$/,
      "Works for this example only. Called as $1, it gives $2 instead of $3.",
    ],
    [
      /^Layar menampilkan (.+)\. Fungsinya berhenti di tengah loop, sebelum semua isi dilihat\.$/,
      "Screen shows $1. The function stopped mid-loop before checking every item.",
    ],
    [/^Yang paling kecil 1, di indeks 3\. Layar menampilkan (.+)\.$/, "The smallest is 1, at index 3. Screen shows $1."],
    [
      /^Benar untuk array ini saja\. Kalau isinya (.+), jadinya (.+)\.$/,
      (_, input, output) =>
        `Works for this array only. For ${input}, it ends up ${output === "berhenti di tengah" ? "stopping halfway" : output}.`,
    ],
    [
      /^Layar menampilkan (.+)\. Ada angka dari 7, 3, 9, 1 yang hilang\.$/,
      "Screen shows $1. A number from 7, 3, 9, 1 is missing.",
    ],
    [
      /^Layar menampilkan (.+)\. Lihat isi nilai sesudah iterasi pertama\. Harusnya 1, 3, 9, 7\.$/,
      "Screen shows $1. Check nilai after the first iteration. It should be 1, 3, 9, 7.",
    ],
    [
      /^Isi nilai: (Awal|Sesudah ditukar)$/,
      (_, name) => `Values in nilai: ${CARD_DEMO_LABEL_EN[name] ?? name}`,
    ],
    [
      /^Isi dan simpan: (1\. Simpan|2\. Timpa|3\. Taruh)$/,
      (_, name) => `Values and simpan: ${CARD_DEMO_LABEL_EN[name] ?? name}`,
    ],
    [/^Sesudah iterasi ke: (\d+)$/, "After iteration: $1"],
  ],
};

export default pack;
