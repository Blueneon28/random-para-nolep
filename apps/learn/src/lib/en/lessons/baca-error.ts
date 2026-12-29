import type { Pack } from "../../lang";

const PART_ROLE_EN: Record<string, string> = {
  jenisnya: "the error type",
  penjelasannya: "the explanation",
  letaknya: "the location",
  sebabnya: "the reason",
};

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "not defined artinya belum dipakai": "not defined means it hasn't been used yet",
    "not defined artinya belum dibuat": "not defined means it hasn't been created yet",
    "Nama pertama di baris itu yang salah": "The first name on that line is the wrong one",
    "Pesannya menyebut nama yang salah": "The message tells you which name is wrong",
    // Scene 1: WhatDoesItSay
    "Apa maunya?": "What does it mean?",
    "Program ini berhenti dengan pesan di bawahnya. is not defined artinya belum dibuat, dan angka di ujung pesan adalah nomor baris.":
      "This program stopped with the message below. is not defined means it hasn't been declared, and the number at the end is the line number.",
    "Pilih arti pesan itu.": "Pick what this message means.",
    "Kamu baru saja membaca pesan error.": "You just read an error message.",
    "Namanya teh, letaknya baris 3, sebabnya belum dibuat.":
      "The name is teh, the spot is line 3, and the reason is it wasn't declared.",
    "teh dibuat di baris 3, tapi belum dipakai": "teh is declared on line 3, but not used yet",
    "Terbalik. Baris 3 memakai teh, dan tidak ada let teh di program ini.":
      "Other way around. Line 3 uses teh, and there is no let teh in this program.",
    "teh dipakai di baris 3, tapi belum dibuat": "teh is used on line 3, but hasn't been declared",
    "es dipakai di baris 3, tapi belum dibuat": "es is used on line 3, but hasn't been declared",
    "es dibuat di baris 1. Nama yang disebut pesannya teh.":
      "es is declared on line 1. The name in the message is teh.",
    "Program dan pesannya": "Program and message",
    "Pilih artinya": "Pick the meaning",

    // Scene 2: TakeItApart
    "Bedah pesannya": "Break down the message",
    "Pesan error selalu berurutan: jenisnya, lalu penjelasannya, lalu letaknya.":
      "Error messages always follow the same order: type, then explanation, then location.",
    "Ketuk bagian yang menyebut letaknya.": "Tap the part that tells the location.",
    "Ketuk bagian yang menjelaskan sebabnya.": "Tap the part that explains the reason.",
    "Ketuk bagian yang menyebut jenisnya.": "Tap the part that names the type.",
    "Baris 3 di program bernama warung.js.": "Line 3 in the program named warung.js.",
    "Artinya “salam bukan fungsi”. Isinya teks “Halo”, jadi tidak bisa dipanggil dengan ( ).":
      "It means “salam is not a function”. It holds the text “Halo”, so it can't be called with ( ).",
    "Letak selalu diawali at dan diakhiri angka.":
      "The location always starts with at and ends with a number.",
    "Jenisnya satu kata, tepat sebelum titik dua.":
      "The type is one word, right before the colon.",
    "Lengkap.": "All labeled.",
    "TypeError artinya nilainya ada, tapi dipakai dengan cara yang tidak cocok.":
      "TypeError means the value exists, but was used in a way that doesn't fit.",
    "Pesan error": "Error message",
    "Bagian pesan": "Message parts",
    jenisnya: "type",
    penjelasannya: "explanation",
    letaknya: "location",

    // Scene 3: MessageTheory
    "Telusuri letaknya": "Trace the location",

    // Scene 4: FollowTheCalls
    "Dari mana datangnya?": "Where did it come from?",
    "Program ini berhenti di dalam fungsi yang dipanggil fungsi lain. Jalannya tercatat di pesan.":
      "This program stopped inside a function called by another function. The path is recorded in the message.",
    "Ketuk baris kode tempat program berhenti.": "Tap the line of code where the program stopped.",
    "Ketuk baris yang memanggil kali.": "Tap the line that calls kali.",
    "Ketuk baris yang memanggil kasir.": "Tap the line that calls kasir.",
    "Betul. Programnya berhenti di baris 3.": "Right. The program stopped on line 3.",
    "Betul. kali dipanggil dari baris 6.": "Right. kali was called from line 6.",
    "Lihat nomor di belakang toko.js. Yang paling atas tempat berhentinya.":
      "Check the number after toko.js. The top one is where it stopped.",
    "Lihat baris at yang kedua. Nomornya menunjuk tempat kali dipanggil.":
      "Check the second at line. Its number points to where kali was called.",
    "Lihat baris at yang ketiga. Nomornya menunjuk tempat kasir dipanggil.":
      "Check the third at line. Its number points to where kasir was called.",
    "Baca daftar at dari atas.": "Read the at list from the top.",
    "Baris at yang kedua menyebut tempat kali dipanggil.":
      "The second at line tells where kali was called.",
    "Jalurnya ketemu.": "Call path found.",
    "Baris 8 memanggil kasir, baris 6 memanggil kali, lalu berhenti di baris 3.":
      "Line 8 calls kasir, line 6 calls kali, then it stops on line 3.",
    "Di situ fungsinya dibuat. Yang dicari tempat fungsinya dipanggil.":
      "That's where the function is defined. We're looking for where it's called.",
    "berhenti di sini": "stopped here",
    "memanggil kali": "calls kali",
    "memanggil kasir": "calls kasir",

    // Scene 5: NotWhereItStops
    "Yang salah bukan di situ": "The bug isn't where it stopped",
    "Harga tiga kopi harusnya tampil 12000. Pesannya menunjuk baris 3, tapi belum tentu baris 3 yang salah.":
      "Three coffees should print 12000. The message points to line 3, but line 3 isn't necessarily where the mistake is.",
    "Jalankan dan baca pesannya, betulkan programnya, lalu jalankan lagi.":
      "Run it and read the message, fix the program, then run it again.",
    "Nama mana yang disebut pesannya?": "Which name does the error message mention?",
    "Cari let yang seharusnya membuat nama itu.":
      "Find the let that was supposed to declare that name.",
    "Baris 5: totl kurang satu huruf.": "Line 5: totl is missing a letter.",
    "Tidak ada error": "No errors",
    "Layar menampilkan 12000": "Screen prints 12000",
    "Harga 5000 jadi 15000": "Price 5000 gives 15000",
    "Nama total masih belum dibuat.": "total still hasn't been declared.",
    "Nama total masih belum dibuat. Cari baris let yang ejaannya mirip.":
      "total still hasn't been declared. Look for a let line with a similar spelling.",
    "Sekarang total dibuat sesudah tampil dipanggil. Taruh let total di atas tampil();":
      "Now total is declared after tampil is called. Put let total above tampil();",
    "Belum ada yang tampil. Layar harusnya menampilkan 12000.":
      "Nothing printed yet. The screen should print 12000.",
    "Ketemu.": "Found it.",
    "Programnya berhenti di baris 3, tapi salah ketiknya di baris 5.":
      "The program stopped on line 3, but the typo was on line 5.",
    "Kamu menyamakan namanya di baris 3. Mengubah totl di baris 5 lebih enak dibaca orang lain.":
      "You matched the name on line 3. Fixing totl on line 5 is easier for others to read.",
    "Hasilnya sudah benar tanpa total. Tadi programnya berhenti di baris 3, tapi salah ketiknya di baris 5.":
      "The output is right even without total. Earlier it stopped on line 3, while the typo was on line 5.",
    "Pesan error menunjukkan tempat berhenti, bukan selalu tempat salahnya.":
      "An error message shows where it stopped, not always where the mistake is.",

    // Scene 6: CopyTheMessage
    "Tiru pesannya": "Reproduce the message",
    "Dini mendapat pesan ini di HP-nya, tapi programnya sudah terhapus. Orang yang membetulkan program biasa meniru error-nya dulu, supaya bisa dilihat sendiri.":
      "Dini got this message on her phone, but the program was deleted. Developers often reproduce an error first so they can see it happen themselves.",
    "Tulis program yang menghasilkan pesan itu: jenis, nama, dan urutan panggilannya sama. Nomor barisnya bebas.":
      "Write a program that produces that message: same type, name, and call order. Line numbers don't matter.",
    "Ada dua fungsi: seduh dan pesan.": "There are two functions: seduh and pesan.",
    "Di dalam seduh, tampilkan gula tanpa membuatnya.":
      "Inside seduh, print gula without declaring it.",
    "Di dalam pesan, panggil seduh(); lalu di paling bawah, panggil pesan();":
      "Inside pesan, call seduh(); then at the very bottom, call pesan();",
    "Persis sama.": "Exact match.",
    "Dari pesannya saja kamu tahu ada dua fungsi, siapa memanggil siapa, dan nama yang hilang.":
      "Just from the message alone, you knew there are two functions, which calls which, and which name is missing.",
    "Berhenti di dalam seduh": "Stops inside seduh",
    "seduh dipanggil dari pesan": "seduh is called from pesan",
    "Di programmu gula sudah dibuat, jadi tidak ada yang hilang. Hapus baris yang membuatnya.":
      "In your program, gula was declared, so nothing is missing. Remove the line that declares it.",
    "Dengan tanda kutip itu teks, jadi tidak ada yang hilang. Tulis gula tanpa kutip.":
      "With quotes it's just text, so nothing is missing. Write gula without quotes.",
    "Fungsinya sudah dibuat, tapi belum ada yang memanggil pesan.":
      "The functions are created, but nothing calls pesan yet.",
    "pesan sudah dipanggil, tapi di dalamnya belum ada yang memanggil seduh.":
      "pesan was called, but nothing inside it calls seduh.",
    "Programnya jalan sampai akhir, jadi belum ada pesan. Pakai gula tanpa membuatnya.":
      "The program runs to the end, so there's no error yet. Use gula without declaring it.",

    // Theory cards (teori-baca-error.tsx)
    "Jenis, sebab, letak": "Type, reason, location",
    "Baris pertama berisi jenis error dan penjelasannya. Di bawahnya ada letaknya: nama program, titik dua, lalu nomor baris.":
      "The first line gives the error type and its explanation. Below it is the location: filename, a colon, then the line number.",
    "Baca penjelasannya, lihat nomornya, lalu buka baris itu.":
      "Read the explanation, check the line number, then open that line.",
    "Kalimat yang sama di HP lain": "Same message on another phone",
    "Kalimatnya bisa berbeda, jenisnya sama.":
      "The wording can differ, but the error type is the same.",

    "Tiga jenis yang paling sering": "Three most common types",
    ": tulisannya tidak bisa dibaca.": ": the code can't be parsed.",
    ": ada nama yang tidak dikenal.": ": a name isn't recognized.",
    ": nilainya ada, tapi dipakai dengan cara yang tidak cocok.":
      ": the value exists, but isn't used in a valid way.",
    "SyntaxError? Cek kurung dan kutip. ReferenceError? Cek ejaan dan let-nya. TypeError? Cek isi variabelnya.":
      "SyntaxError? Check parentheses and quotes. ReferenceError? Check spelling and let. TypeError? Check what the variable holds.",
    "Yang ditulis": "What was written",
    "TypeError: salam is not a function. Isi salam teks, bukan fungsi.":
      "TypeError: salam is not a function. salam holds text, not a function.",

    "Siapa yang memanggil": "Who called whom",
    "Kalau berhentinya di dalam fungsi, daftar at jadi lebih panjang. Yang paling atas tempat berhentinya. Di bawahnya tempat fungsi itu dipanggil, dan seterusnya.":
      "When it stops inside a function, the at list gets longer. The top line is where it stopped. Below it is where that function was called, and so on.",
    "Baca dari atas ke bawah. Kalau baris paling atas tidak salah, turun ke yang memanggilnya.":
      "Read from top to bottom. If the top line looks fine, step down to what called it.",
    Artinya: "What it means",
    "Berhenti di baris 3, di dalam hitung.": "Stopped on line 3, inside hitung.",
    "hitung dipanggil dari baris 6, di dalam pesan.":
      "hitung was called from line 6, inside pesan.",
    "pesan dipanggil dari baris 8, di luar fungsi.":
      "pesan was called from line 8, outside any function.",

    // Recall questions (teori-baca-error.tsx)
    "Program berhenti di baris berapa?": "On which line does the program stop?",
    empat: "four",
    baris4: "line4",
    "bariske-4": "4thline",
    "angka di belakang titik dua": "number after the colon",
    "Nama apa yang dipanggil, padahal bukan fungsi?":
      "Which name was called even though it isn't a function?",
    "is not a function: bukan fungsi": "is not a function",
    "Fungsi bayar dipanggil dari baris berapa?": "From which line is function bayar called?",
    tujuh: "seven",
    baris7: "line7",
    "bariske-7": "7thline",
    "baris at di bawahnya: yang memanggil": "the at line below: where it was called from",
    "Jenis error apa yang muncul kalau kurung tutupnya kurang?":
      "What type of error appears when a closing parenthesis is missing?",
    sintaks: "syntax",
    sintakserror: "syntaxerror",
    "tulisannya tidak bisa dibaca": "the code can't be parsed",
  },
  patterns: [
    [
      /^Itu (jenisnya|penjelasannya|letaknya)\. Yang dicari (letaknya|sebabnya|jenisnya)\.$/,
      (_, got, want) =>
        `That's ${PART_ROLE_EN[got] ?? got}. We're looking for ${PART_ROLE_EN[want] ?? want}.`,
    ],
    [/^Baris (\d+): (.+)$/, "Line $1: $2"],
    [
      /^Angkanya benar untuk harga 4000\. Kalau harganya 5000, yang tampil (.+), harusnya 15000\. Hitung dari harga\.$/,
      (_, shown) =>
        `The number works for price 4000. If price is 5000, it prints ${shown === "tidak ada" ? "nothing" : shown} instead of 15000. Calculate it from harga.`,
    ],
    [/^Layar menampilkan (.+), harusnya 12000\.$/, "Screen prints $1, should be 12000."],
    [
      /^Programnya jalan sampai akhir, jadi belum ada pesan\. Fungsi (.+) belum dibuat\.$/,
      (_, fns) =>
        `The program runs to the end, so there's no error yet. Function${fns.includes(" dan ") ? "s" : ""} ${fns.replace(" dan ", " and ")} ${fns.includes(" dan ") ? "haven't" : "hasn't"} been created yet.`,
    ],
    [/^Fungsi (.+) dipanggil, tapi belum dibuat\.$/, "Function $1 was called, but hasn't been created yet."],
    [/^Yang tidak dikenal (.+), harusnya gula\.$/, "The undefined name is $1, should be gula."],
    [
      /^Yang muncul (.+)\. Yang diminta ReferenceError: gula is not defined\.$/,
      "Got $1. Needed ReferenceError: gula is not defined.",
    ],
    [
      /^gula dipakai di (luar fungsi|dalam .+)\. Pindahkan ke dalam seduh\.$/,
      (_, place) =>
        `gula was used ${place === "luar fungsi" ? "outside any function" : `inside ${place.replace(/^dalam /, "")}`}. Move it inside seduh.`,
    ],
    [
      /^seduh dipanggil dari (luar fungsi|dalam .+)\. Di pesannya, yang memanggil seduh adalah pesan\.$/,
      (_, place) =>
        `seduh was called from ${place === "luar fungsi" ? "outside any function" : `inside ${place.replace(/^dalam /, "")}`}. In the message, pesan should call seduh.`,
    ],
    [
      /^pesan dipanggil dari dalam (.+)\. Di pesannya, pesan dipanggil dari luar fungsi\.$/,
      "pesan was called from inside $1. In the message, pesan is called from outside any function.",
    ],
  ],
};

export default pack;
