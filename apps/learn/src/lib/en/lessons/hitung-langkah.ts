import { type Pack, tx } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Kartu dua kali lipat, langkah pasti dua kali lipat": "Twice the cards must mean twice the steps",
    "Tergantung caranya. Binary search cuma tambah 1": "It depends on the method. Binary search only adds 1",
    "Kartu tambahannya dilihat satu per satu": "The extra cards are checked one by one",
    "Satu langkah membuang setengah dari semuanya": "One step rules out half of everything",
    // Shared method name from cara-hitung.ts
    "Cari satu per satu": "One by one",

    // Scene 1: TwiceTheCards
    "Dari 1000 jadi 2000": "From 1000 to 2000",
    "Tiap langkah binary search membuang setengah kartu. Untuk 1000 kartu, paling banyak 10 langkah.":
      "Each step of binary search rules out half the cards. For 1000 cards, it takes at most 10 steps.",
    "Tebak: paling banyak berapa langkah untuk 2000 kartu?":
      "Guess: at most how many steps for 2000 cards?",
    "Cuma tambah 1.": "Just 1 more.",
    "Langkah pertama membuang setengahnya, dan sisanya paling banyak 1000 kartu.":
      "The first step rules out half, leaving at most 1000 cards.",
    "Kartunya dua kali lipat, tapi satu langkah sudah membuang setengahnya. Sisanya butuh paling banyak 10.":
      "The cards doubled, but a single step already drops half of them. The rest takes at most 10.",
    "Seribu kartu tambahannya tidak dilihat satu per satu. Satu langkah membuang setengah dari semuanya.":
      "The extra thousand cards aren't checked one by one. One step drops half of the whole pile.",
    "Dua tumpukan kartu": "Two piles of cards",
    "1000 kartu": "1000 cards",
    "2000 kartu": "2000 cards",
    "Binary search: paling banyak": "Binary search: at most",
    langkah: "steps",
    "Pilih tebakanmu": "Pick your guess",

    // Scene 2: TenTimes
    "Sepuluh kali lipat": "Ten times more",
    "Waktu kartunya jadi 10 kali lipat, langkah tiap cara bertambah dengan pola yang berbeda.":
      "When the number of cards grows 10×, each method's steps grow in a different pattern.",
    "Isi baris 10 dan 100, lalu pilih cara yang langkahnya jadi sekitar 100 kali lipat.":
      "Fill in the 10 and 100 rows, then pick the method whose steps grow about 100×.",
    "Bandingkan dua angka di kolom yang sama. Yang bawah berapa kali yang atas?":
      "Compare two numbers in the same column. How many times bigger is the bottom one?",
    "Pilih satu cara dan banyaknya kartu, lalu pencet Hitung. Ulangi sampai baris 10 dan 100 penuh.":
      "Pick a method and a card count, then tap Count. Repeat until rows 10 and 100 are full.",
    Hitung: "Count",
    "Sudah dihitung": "Already counted",
    "Baris 10 dan 100 terisi": "Rows 10 and 100 filled",
    "Yang jadi 100 kali lipat ketemu": "Found the one that grows 100×",
    "Kartunya 10 kali lipat, langkahnya sekitar 100 kali lipat.":
      "10× the cards, roughly 100× the steps.",
    "Tabel langkah": "Steps table",
    "Banyaknya langkah.": "Number of steps.",
    "Satu langkah itu satu kartu dilihat, atau satu perbandingan di selection sort.":
      "One step is one card checked, or one comparison in selection sort.",
    Kartu: "Cards",
    "Cara mana yang langkahnya jadi sekitar 100 kali lipat?":
      "Which method's steps grow by about 100×?",
    "Pilih caranya": "Pick the method",
    Caranya: "Method",
    Cara: "Method",
    "Banyaknya kartu": "Number of cards",

    // Scene 3: GrowthTheory
    "Pasangkan polanya": "Match the pattern",

    // Scene 4: MatchGrowth
    "Tambah 1": "Adds 1",
    "Jadi 2 kali lipat": "Doubles (2×)",
    "Jadi 4 kali lipat": "Quadruples (4×)",
    "Kalau n jadi dua kali lipat": "When n doubles",
    "n itu banyaknya data. Isi [loop] tiap program berbeda, jadi yang ditambahkan di tiap [iterasi] bisa berbeda juga.":
      "n is the amount of data. Each program's [loop] is different, so what gets added on each [iterasi] can differ too.",
    "Pasangkan tiap program dengan yang terjadi pada langkahnya kalau n dari 8 jadi 16.":
      "Match each program with what happens to its steps when n goes from 8 to 16.",
    "Loop-nya jalan n kali. Untuk n = 16, berapa kali langkah ditambah 1?":
      "The loop runs n times. For n = 16, how many times is 1 added to langkah?",
    "Untuk n = 16, layar menampilkan 16, karena iterasinya sebanyak n. Dari 8 jadi 16 itu 2 kali lipat.":
      "For n = 16, the screen prints 16 because there are n iterations. Going from 8 to 16 is 2×.",
    "Untuk n = 16: 16, 8, 4, 2, 1. Berapa kali dibagi dua?":
      "For n = 16: 16, 8, 4, 2, 1. How many times was it halved?",
    "n dibagi dua di tiap iterasi. 16 butuh satu pembagian lagi untuk jadi 8.":
      "n is halved on each iteration. 16 just needs one extra split to reach 8.",
    "Yang ditambahkan n, bukan 1. Untuk n = 16 ada 16 iterasi, dan tiap iterasi menambah 16.":
      "It adds n, not 1. For n = 16 there are 16 iterations, and each one adds 16.",
    "Untuk n = 16 ada 16 iterasi, dan tiap iterasi menambah 16, bukan 8. 16 × 16 itu 256, dan sebelumnya 64.":
      "For n = 16 there are 16 iterations, each adding 16 instead of 8. 16 × 16 is 256, up from 64.",
    "Cocok semua.": "All matched.",
    "Kamu bisa membaca polanya dari loop-nya, tanpa menunggu datanya banyak.":
      "You can read the growth pattern straight from the loop without waiting for huge data.",
    "Cocok untuk program": "Match for program",
    ": dari": ": from",
    jadi: "to",
    "Lanjut ke program": "Next up: program",
    ". Untuk n = 8, layar menampilkan": ". For n = 8, the screen prints",

    // Scene 5: AddCounter
    "Pasang penghitung": "Add a counter",
    "Fungsi lihat mencari satu per satu, tapi belum menghitung langkahnya. Satu kartu yang dilihat itu satu langkah.":
      "The lihat function searches one by one, but doesn't count its steps yet. Each card checked is one step.",
    "Tulis satu baris yang menghitung tiap kartu yang dilihat.":
      "Write one line that counts each card checked.",
    "Tiap iterasi melihat satu kartu.": "Each iteration checks one card.",
    "Empat langkah.": "Four steps.",
    "Sekarang programmu bisa bilang sendiri seberapa berat kerjanya.":
      "Now your program can report how hard it worked by itself.",
    "Mencari 9 butuh 4 langkah": "Finding 9 takes 4 steps",
    "Benar juga untuk kartu lain": "Works for other cards too",
    "Penghitungnya belum pernah naik.": "The counter never went up.",
    "Tiap iterasi langkah kembali jadi 1. Tambahkan ke isi yang lama.":
      "Every iteration resets langkah back to 1. Add to its previous value instead.",
    "Kurang satu, karena indeks mulai dari 0. Kartu di indeks 3 itu kartu keempat.":
      "Off by one, because indexes start at 0. The card at index 3 is the fourth card.",
    "Yang ditambahkan indeksnya. Satu kartu itu satu langkah.":
      "You added the index. One card is one step.",
    "Kartu yang ketemu belum ikut dihitung, karena return di if sudah jalan duluan. Taruh barismu di atas if.":
      "The matching card wasn't counted because the return inside if ran first. Put your line above the if.",

    // Scene 6: HalveUntilOne
    "Dibelah terus sampai satu": "Halve until one left",
    "Kakek membagi dua tumpukan kartunya, menyisihkan satu bagian, lalu melanjutkan dengan bagian yang lain sampai tinggal 1 kartu. Satu kali membagi dua itu satu langkah. Jumlah kartunya selalu bisa dibagi dua sampai 1.":
      "Grandpa splits his card pile in two, sets one half aside, and keeps going with the other half until 1 card is left. Each split counts as one step. The starting pile can always be halved down to 1.",
    "Buat fungsi belah(kartu) yang mengembalikan banyaknya langkah. Lalu tampilkan belah(1024).":
      "Write a function belah(kartu) that returns the number of steps. Then print belah(1024).",
    "Yang diulang ada dua: kartunya dibagi dua, langkahnya tambah 1.":
      "Two things repeat: halve the cards, and add 1 to the steps.",
    "Ulangi selama kartunya masih lebih dari 1.": "Repeat while the cards are still more than 1.",
    "while (kartu > 1) { … } dengan dua baris di dalamnya, lalu return langkah;":
      "while (kartu > 1) { … } with two lines inside, then return langkah;",
    "1024 kartu, cuma 10 langkah.": "1024 cards, only 10 steps.",
    "Untuk 1048576 kartu, langkahnya 20. Itu kenapa membuang setengah terasa cepat.":
      "For 1,048,576 cards, it takes 20 steps. That's why cutting in half feels so fast.",
    "Ada fungsi belah": "Has a belah function",
    "Layar menampilkan belah(1024), yaitu 10": "Screen prints belah(1024), which is 10",
    "Benar juga untuk jumlah kartu lain": "Works for other card counts too",
    "Hasil baginya belum disimpan, jadi kartunya tetap 1024.":
      "The division result wasn't saved, so kartu stays at 1024.",
    "Programnya tidak berhenti. Isi kartu belum pernah diganti.":
      "The program never stops. kartu was never updated.",
    "Programnya tidak berhenti. Lihat isi kartu di tiap iterasi.":
      "The program never stops. Check what kartu holds on each iteration.",
    "Buat fungsinya dulu, dengan nama belah.": "Create the function first, named belah.",
    "Fungsinya sudah benar. Tampilkan belah(1024).": "The function works! Now print belah(1024).",
    "Fungsinya belum mengembalikan apa-apa.": "The function doesn't return anything yet.",
    "Itu sisa kartunya. Yang diminta langkahnya.":
      "That's the remaining cards. Return the step count instead.",
    "Kelebihan satu. Kalau kartunya sudah tinggal 1, berhenti.":
      "One too many. Stop once only 1 card is left.",
    "Itu mengurangi satu kartu tiap kali. Yang diminta membagi dua.":
      "That subtracts one card each time. You need to divide by two.",
    "Itu mengurangi dua kartu tiap kali. Yang diminta membagi dua.":
      "That subtracts two cards each time. You need to divide by two.",
    "Layar masih kosong, karena programnya dihentikan. Sesudah kartunya tinggal 1, loop-nya masih jalan: 0.5 pun lebih dari 0.":
      "Screen is still blank because the program was stopped. After 1 card is left, the loop kept going: even 0.5 is greater than 0.",
    "Isi langkah belum pernah ditambah, jadi hasilnya tetap 0.":
      "langkah was never incremented, so the result stays 0.",
    "Kelebihan satu, karena langkah mulai dari 1. Sebelum ada yang dibagi, langkahnya 0.":
      "One too many, because langkah started at 1. Before any split, steps should be 0.",

    // Theory cards (teori-hitung-langkah.tsx)
    "Hitung langkah, bukan detik": "Count steps, not seconds",
    "Detiknya berbeda di tiap HP. Banyaknya langkah tidak, jadi itu yang dibandingkan.":
      "Seconds vary from phone to phone. The number of steps doesn't, so that's what we compare.",
    "Hitung keadaan yang paling banyak langkahnya, misalnya waktu yang dicari ada di paling belakang.":
      "Count the worst case, for example, when the item you want is at the very end.",
    "Mencari satu per satu di 100 kartu": "Searching one by one in 100 cards",
    "Ada di depan": "At the front",
    "1 langkah.": "1 step.",
    "Di tengah, kartu ke-50": "In the middle, 50th card",
    "50 langkah.": "50 steps.",
    "Paling belakang": "At the very end",
    "100 langkah. Ini yang dipakai untuk membandingkan.":
      "100 steps. This is the one we use to compare.",
    "Mencari satu per satu di 100 kartu:": "Searching one by one in 100 cards:",

    "Lihat pertumbuhannya": "Watch how it grows",
    "Tanyakan satu hal: kalau datanya dua kali lipat, langkahnya jadi berapa? Pola pertumbuhan ini disebut [kompleksitas].":
      "Ask one question: when the data doubles, what happens to the steps? This growth pattern is called [kompleksitas].",
    "Dari 100 jadi 200 kartu:\nBinary search: 7 jadi 8\nSatu per satu: 100 jadi 200\nSelection sort: 4950 jadi 19900":
      "From 100 to 200 cards:\nBinary search: 7 to 8\nOne by one: 100 to 200\nSelection sort: 4950 to 19900",
    "Dua kali data: tambah 1, dua kali lipat, atau empat kali lipat.":
      "Double the data: +1 step, 2× steps, or 4× steps.",
    "Skalanya sama untuk semua. Balok penuh itu": "Same scale for all three. A full bar is",
    "langkah.": "steps.",

    "Nama pendeknya": "The shorthand names",
    "Pola itu punya tulisan pendek. n berarti banyaknya data. O(n) berarti langkahnya bertambah sebanding dengan n. log n itu berapa kali n bisa dibagi dua sampai tinggal 1. Bacanya: O n, O log n, O n kuadrat.":
      "Those patterns have short names. n means the amount of data. O(n) means steps grow in line with n. log n is how many times n can be halved down to 1. Read them as: O of n, O of log n, O of n squared.",
    "n² itu n × n. Selection sort di 1000 kartu butuh 499500 langkah, sekitar setengah dari 1000 × 1000. Setengahnya tidak ditulis, karena polanya tetap sama.":
      "n² is n × n. Selection sort on 1000 cards takes 499500 steps, about half of 1000 × 1000. We drop the half because the growth pattern stays the same.",
    Tulisannya: "Notation",
    "Binary search. Data dua kali lipat, langkah tambah 1.":
      "Binary search. Data doubles, steps add 1.",
    "Satu per satu. Data dua kali lipat, langkah dua kali lipat.":
      "One by one. Data doubles, steps double.",
    "Selection sort. Data dua kali lipat, langkah sekitar empat kali lipat.":
      "Selection sort. Data doubles, steps roughly quadruple.",

    // Recall questions (teori-hitung-langkah.tsx)
    "Berapa isi langkah yang tampil di layar?": "What value of langkah prints on screen?",
    tujuh: "seven",
    "7langkah": "7steps",
    tujuhlangkah: "sevensteps",
    "satu langkah tiap iterasi": "one step per iteration",
    "Binary search di 1000 kartu butuh paling banyak 10 langkah. Kalau kartunya 2000, paling banyak berapa langkah?":
      "Binary search on 1000 cards takes at most 10 steps. With 2000 cards, at most how many steps?",
    sebelas: "eleven",
    "11langkah": "11steps",
    sebelaslangkah: "elevensteps",
    "data dua kali lipat, tambah 1 langkah": "data doubles, add 1 step",
    "n dari 10 jadi 20. Langkah program ini jadi berapa kali lipat?":
      "n goes from 10 to 20. By how many times do this program's steps grow?",
    empat: "four",
    "4kali": "4times",
    "4kalilipat": "4xfaster",
    empatkali: "fourtimes",
    empatkalilipat: "fourxfaster",
    "iterasinya dua kali, dan tiap iterasi juga dua kali":
      "twice as many iterations, and each iteration adds twice as much",
    "Mencari satu per satu di n kartu ditulis O(…). Isi titik-titiknya.":
      "Searching one by one in n cards is written O(…). Fill in the blank.",
    "langkahnya sebanding dengan banyaknya data": "steps grow in line with the amount of data",
  },
  patterns: [
    [/^Langkah (.+) jadi 100 kali lipat$/, (_, way) => `${tx(way)} takes 100 times as many steps`],
    [/^Program (.+): ([^]+)$/, (_, name, pattern) => `Program ${name}: ${tx(pattern)}`],
    [
      /^Dari 10 kartu ke 100 kartu, langkahnya dari (\d+) ke (\d+)\. Itu cuma tambah (\d+)\.$/,
      "From 10 cards to 100 cards, steps go from $1 to $2. That's only $3 more.",
    ],
    [
      /^Dari 10 kartu ke 100 kartu, langkahnya dari (\d+) ke (\d+)\. Itu (\d+) kali lipat\.$/,
      "From 10 cards to 100 cards, steps go from $1 to $2. That's $3× as many.",
    ],
    [/^Program (\d+) dari (\d+)$/, "Program $1 of $2"],
    [/^Program ([A-C]), kalau n jadi 16$/, "Program $1, when n becomes 16"],
    [
      /^Benar untuk mencari 9 saja\. Kalau yang dicari (\d+), hasilnya (.+), bukan (\d+)\.$/,
      "Works for finding 9 only. Looking for $1, it returns $2 instead of $3.",
    ],
    [
      /^Layar menampilkan (.+)\. Sampai ketemu 9, ada 4 kartu yang dilihat: 8, 3, 5, 9\.$/,
      "Screen shows $1. Until 9 is found, 4 cards are checked: 8, 3, 5, 9.",
    ],
    [
      /^Fungsinya sudah benar\. Layar menampilkan (.+), tapi bukan hasil belah\(1024\)\.$/,
      "The function works! Screen shows $1, though, not the result of belah(1024).",
    ],
    [
      /^Benar untuk 1024, tapi kalau kartunya (\d+), hasilnya (.+), bukan (\d+)\.$/,
      "Works for 1024, but for $1 cards it returns $2 instead of $3.",
    ],
    [
      /^Fungsinya selesai di tengah loop, jadi hasilnya (.+)\. Taruh return sesudah loop\.$/,
      "The function returns mid-loop, giving $1. Put return after the loop.",
    ],
    [
      /^Layar masih kosong, karena programnya dihentikan\. Iterasinya terlalu banyak\. Di percobaan lain, belah\(16\) menghasilkan (.+), harusnya 4\.$/,
      "Screen is still blank because the program was stopped: too many iterations. In a test run, belah(16) returned $1 instead of 4.",
    ],
    [
      /^Layar menampilkan (.+), harusnya 10\. Coba dulu dengan 16 kartu: 16, 8, 4, 2, 1\.$/,
      "Screen shows $1, should be 10. Try with 16 cards first: 16, 8, 4, 2, 1.",
    ],
    [
      /^Di percobaan lain, belah\(1024\) menghasilkan (.+), harusnya 10\. Coba dulu dengan 16 kartu: 16, 8, 4, 2, 1\.$/,
      "In a test run, belah(1024) returned $1 instead of 10. Try with 16 cards first: 16, 8, 4, 2, 1.",
    ],
    [/^(\d+) kartu$/, "$1 cards"],
  ],
};

export default pack;
