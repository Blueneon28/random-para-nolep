import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Isi memori dan layar": "Memory and screen contents",
    "Program jalan sampai baris yang salah tulis": "The program runs until it reaches the mistyped line",
    "Program yang salah tulis tidak pernah mulai": "A mistyped program never starts",
    "Baris yang salah dilewati": "The wrong line is skipped",
    "Komputer tidak melewati baris yang tidak bisa dibaca": "The computer doesn't skip a line it can't read",
    // Scene 1: MissingBracket
    "Kurang satu kurung": "Missing one parenthesis",
    "Baris 2 kurang tanda ). Sebelum menjalankan baris 1, komputer membaca dulu seluruh program. Kalau ada yang tidak bisa dibaca, ia tidak mulai.":
      "Line 2 is missing a ). Before running line 1, the computer reads the entire program first. If anything can't be parsed, it won't start.",
    "Tebak tulisan mana yang sempat tampil sebelum pesan error.":
      "Guess what manages to print before the error message.",
    "Baris 1 memang benar, tapi programnya belum sempat mulai. Komputer berhenti waktu membaca baris 2.":
      "Line 1 is valid, but the program never got to start. The computer stopped while reading line 2.",
    "Buka toko, lalu Tutup toko": "Buka toko, then Tutup toko",
    "Baris yang salah tidak dilewati. Seluruh programnya tidak jalan.":
      "Broken lines aren't skipped. The whole program doesn't run.",
    "Tidak ada yang sempat tampil": "Nothing had a chance to print",
    "Pas.": "Spot on.",
    "Satu kurung yang kurang membuat seluruh program tidak bisa dibaca, jadi baris 1 pun tidak jalan.":
      "One missing parenthesis makes the whole program unreadable, so even line 1 never runs.",

    // Scene 2: StopsAfterOpening
    "Berhenti setelah buka": "Stopped after opening",
    "Ada tiga versi baris 2, dan ketiganya salah dengan cara yang berbeda. Variabel tamu belum pernah dibuat.":
      "Here are three versions of line 2, each broken in a different way. The variable tamu was never declared.",
    "Pilih versi yang membuat “Buka toko” tampil, tapi “Tutup toko” tidak. Lalu jalankan.":
      "Pick the version that prints “Buka toko” but not “Tutup toko”. Then run it.",
    "Yang kamu cari bisa dibaca komputer, tapi tidak bisa dikerjakan.":
      "The one you're looking for can be read by the computer, but can't be carried out.",
    "Versi mana yang memakai nama yang belum dibuat?":
      "Which version uses a name that hasn't been created yet?",
    "Isi baris 2": "Line 2 content",
    "Yang ini tidak pernah mulai, jadi “Buka toko” tidak tampil.":
      "This one never starts, so “Buka toko” doesn't print.",
    "Yang ini jalan sampai akhir. Komputer menampilkan tmau apa adanya, karena isi teks tidak diperiksa.":
      "This one runs all the way to the end. The computer prints tmau as-is, because it doesn't spell-check text.",
    "Buka toko tampil": "Buka toko prints",
    "Tutup toko tidak tampil": "Tutup toko does not print",
    "Berhenti di tengah.": "Stopped halfway.",
    "Tulisannya bisa dibaca, jadi programnya mulai. Di baris 2 baru ketahuan bahwa tamu tidak ada.":
      "The syntax is valid, so the program starts. Only at line 2 does it find out tamu doesn't exist.",

    // Scene 3: ErrorTheory
    "Kenali salahnya": "Spot the mistake",

    // Scene 4: WhichMistake
    "Yang mana salahnya?": "Which kind of mistake?",
    "Program ini harusnya menampilkan “Total:”, lalu 12000. Ada satu yang salah di dalamnya.":
      "This program should print “Total:”, then 12000. There is one mistake inside.",
    "Pilih apa yang terjadi waktu program ini dijalankan.":
      "Pick what happens when this program runs.",
    "Cek dulu kurung dan tanda kutipnya, apakah semuanya berpasangan.":
      "First check the parentheses and quotes: do they all have pairs?",
    "Kalau lengkap, cek apakah tiap nama sudah dibuat dengan ejaan yang sama.":
      "If those match up, check whether every name was declared with the exact same spelling.",
    "Kalau semuanya cocok, hitung sendiri hasilnya.":
      "If everything looks fine, work out the result by hand.",
    "Yang terjadi": "What happens",
    "Tidak ada yang tampil": "Nothing prints",
    "Tampil sebagian, lalu berhenti": "Prints partway, then stops",
    "Jalan sampai akhir, hasilnya salah": "Runs to the end, wrong result",
    "Baris 3 kurang tanda ). Program tidak mulai, jadi “Total:” pun tidak tampil.":
      "Line 3 is missing a ). The program doesn't start, so even “Total:” never prints.",
    "Yang dibuat harga, yang dipakai Harga. “Total:” sempat tampil, lalu program berhenti.":
      "harga was declared, but Harga was used. “Total:” prints first, then the program stops.",
    "Tandanya + padahal harusnya *. Program jalan sampai akhir dan menampilkan 4003.":
      "The sign is + when it should be *. The program runs to the end and prints 4003.",

    // Scene 5: OneByOne
    "Satu per satu": "One by one",
    "tutup kurung": "closing parenthesis",
    "Tiga gelas jus, masing-masing 5000. Program ini salah di tiga tempat, dan salahnya baru muncul satu per satu.":
      "Three glasses of juice, 5000 each. This program has three mistakes, and they show up one at a time.",
    "Jalankan, betulkan yang ketahuan, lalu ulangi sampai layarnya “Total:” dan 15000.":
      "Run it, fix whatever shows up, and repeat until the screen prints “Total:” and 15000.",
    "Baris 4: hitung tanda ( dan ).": "Line 4: count the ( and ) parentheses.",
    "Baris 5: bandingkan ejaannya dengan baris 3.": "Line 5: compare the spelling with line 3.",
    "Baris 3: harga tiga gelas itu dikali, bukan ditambah.":
      "Line 3: the price of three glasses is multiplied, not added.",
    "Tiga-tiganya beres.": "All three fixed.",
    "Yang terakhir paling licik, karena tidak ada pesan error-nya.":
      "The last one is the sneakiest, because there's no error message for it.",
    "Program bisa dibaca": "Program can be parsed",
    "Jalan sampai akhir": "Runs to the end",
    "Hasilnya 15000": "Result is 15000",
    "Harga 7000 dan jumlah 2 jadi 14000": "Price 7000 and quantity 2 give 14000",
    Baris: "Line",
    "Satu beres. Sekarang programnya sudah mulai.": "One down. Now the program actually starts.",
    "Program belum mulai, jadi layarnya masih kosong.":
      "The program didn't start yet, so the screen is still blank.",
    "Tidak ada pesan error, tapi 3 gelas harusnya 15000. Lihat cara menghitungnya di baris 3.":
      "No error message, but 3 glasses should be 15000. Check the math on line 3.",
    "Angkanya benar, tapi cuma untuk belanjaan ini. Hitung dari harga dan jumlah.":
      "The number is right, but only for this one order. Calculate it from harga and jumlah.",

    // Scene 6: BreakIt
    "Rusak dengan sengaja": "Break it on purpose",
    "Raka mau memberi teka-teki ke Dini: program yang bisa dibaca, tapi berhenti di tengah.":
      "Raka wants to give Dini a puzzle: a program that can be parsed, yet stops halfway.",
    "Tulis program yang menampilkan “Mulai”, lalu error, sehingga baris yang menampilkan “Selesai” tidak sempat jalan.":
      "Write a program that prints “Mulai”, then hits an error, so the line printing “Selesai” never gets to run.",
    "Tiga baris cukup: Mulai, yang error, lalu Selesai.":
      "Three lines are enough: Mulai, the error line, then Selesai.",
    "Yang di tengah memakai nama yang belum dibuat.":
      "The middle line uses a name that hasn't been declared.",
    "Misalnya console.log(kosong); tanpa tanda kutip.":
      "For example, console.log(kosong); without quotes.",
    "Rusak persis seperti yang diminta.": "Broken exactly as asked.",
    "Kalau bisa membuatnya, kamu juga bisa mengenalinya di program orang lain.":
      "If you can build one on purpose, you can spot it in other people's code too.",
    "Mulai tampil": "Mulai prints",
    "Berhenti karena error": "Stops with an error",
    "Ada baris yang menampilkan Selesai di bawahnya":
      "There's a line below it that prints Selesai",
    "Itu tidak bisa dibaca, jadi “Mulai” pun tidak tampil. Pakai tulisan yang benar, tapi tidak bisa dikerjakan.":
      "That can't be parsed, so even “Mulai” doesn't print. Use valid syntax that fails while running.",
    "Programnya malah jalan sampai akhir. Taruh baris yang tidak bisa dikerjakan di tengah.":
      "The program ran all the way to the end. Put a line that can't execute in the middle.",
    "Error-nya terlalu awal. “Mulai” harus sudah tampil sebelum programnya berhenti.":
      "The error happened too early. “Mulai” needs to print before the program stops.",
    "Berhentinya sudah benar. Sekarang tambahkan baris yang menampilkan “Selesai” di bawahnya.":
      "The stop is right. Now add a line below it that prints “Selesai”.",

    // Theory cards (teori-jenis-error.tsx)
    "Tidak bisa dibaca": "Can't be parsed",
    "Kurung, tanda kutip atau kata yang salah tulis membuat program tidak bisa dibaca. Tidak ada satu baris pun yang jalan. Namanya syntax error.":
      "A missing parenthesis, quote, or misspelled keyword makes the program unreadable. Not a single line runs. That's a syntax error.",
    "Yang tampil cuma pesan error? Cek kurung dan tanda kutip dulu.":
      "Only seeing an error message? Check parentheses and quotes first.",
    "Baris 2": "Line 2",
    "Programnya tidak jalan sama sekali. Yang tampil cuma pesan errornya.":
      "The program doesn't run at all. Only its error message shows up.",
    "Buka toko, Layani tamu, Tutup toko.": "Buka toko, Layani tamu, Tutup toko.",

    "Berhenti di tengah": "Stops halfway",
    "Tulisannya benar, tapi ada langkah yang tidak bisa dikerjakan, misalnya memakai nama yang belum dibuat. Baris di atasnya sudah jalan, dan baris di bawahnya tidak sempat. Namanya runtime error.":
      "The syntax is valid, but one step can't be carried out, like using an undeclared name. Lines above it already ran, and lines below never get to. That's a runtime error.",
    "Sebagian tampil, lalu ada pesan error? Lihat baris tempat berhentinya.":
      "Some output printed, then an error appeared? Check the line where it stopped.",
    "Yang jalan": "What runs",
    "Baris 1": "Line 1",
    "Jalan. Buka toko tampil.": "Runs. Buka toko prints.",
    "Berhenti di sini, karena tamu belum dibuat.": "Stops here, because tamu hasn't been declared.",
    "Baris 3": "Line 3",
    "Tidak sempat jalan.": "Never gets to run.",

    "Jalan, tapi hasilnya salah": "Runs, but wrong result",
    "Semua baris jalan dan tidak ada pesan error, tapi hasilnya bukan yang kamu mau. Komputer mengerjakan yang tertulis, dan tidak tahu maksudmu. Namanya logic error.":
      "Every line runs with no error message, yet the result isn't what you wanted. The computer does exactly what's written. It can't guess what you meant. That's a logic error.",
    "Tidak ada pesan error belum tentu benar. Hitung sendiri dulu, lalu bandingkan.":
      "No error message doesn't guarantee it's right. Work it out yourself first, then compare.",
    "Harga 3 teh, masing-masing 4000": "Price of 3 teas, 4000 each",
    "4003. Tidak ada pesan apa pun.": "4003. No error message at all.",
    "12000. Ini yang dimaksud.": "12000. This is what you meant.",

    // Recall questions (teori-jenis-error.tsx)
    "Berapa kata yang sempat tampil sebelum pesan error?":
      "How many words manage to print before the error message?",
    nol: "zero",
    tidakada: "none",
    kosong: "nothing",
    "syntax error: program tidak mulai": "syntax error: the program never starts",
    "Kata apa yang tampil tepat sebelum pesan error?":
      "Which word prints right before the error message?",
    "berhenti di baris yang memakai nama tak dikenal": "stops on the line using an unknown name",
    "Maunya 4 tambah 3. Apakah muncul pesan error, ya atau tidak?":
      "We want 4 plus 3. Does an error message appear, yes or no?",
    tidak: "no",
    nggak: "nope",
    enggak: "n",
    gak: "nope",
    ga: "n",
    ngga: "nope",
    engga: "n",
    tak: "n",
    "logic error tidak memberi pesan": "logic errors don't show a message",
    "Umurnya 9, tahun depan harusnya 10. Angka berapa yang malah tampil?":
      "Age is 9, so next year should be 10. What number prints instead?",
    "teks ditambah angka jadi disambung": "text plus a number joins them together",
  },
  patterns: [
    [/^Program (\d+) dari (\d+)$/, "Program $1 of $2"],
    [
      /^Yang tampil (.+), harusnya “Total:”, lalu “15000”\.$/,
      (_, s) => `Screen printed ${s.replace(/, lalu /g, ", then ")}, should be “Total:”, then “15000”.`,
    ],
    [
      /^Tidak ada yang tampil, harusnya “Total:”, lalu “15000”\.$/,
      "Nothing printed, should be “Total:”, then “15000”.",
    ],
    [
      /^Yang tampil (.+)\. Sebelum berhenti, yang tampil harus “Mulai” saja\.$/,
      (_, s) =>
        `Screen printed ${s.replace(/, lalu /g, ", then ")}. Before stopping, only “Mulai” should print.`,
    ],
    [
      /^Tidak ada yang tampil\. Sebelum berhenti, yang tampil harus “Mulai” saja\.$/,
      "Nothing printed. Before stopping, only “Mulai” should print.",
    ],
    [
      /^Yang tampil (.+)$/,
      (_, s) => `Screen printed ${s.replace(/, lalu /g, ", then ")}`,
    ],
  ],
};

export default pack;
