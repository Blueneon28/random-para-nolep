import type { Pack } from "../../lang";

const UNIT: Record<string, [string, string]> = {
  kue: ["cake", "cakes"],
  pengunjung: ["visitor", "visitors"],
  kelereng: ["marble", "marbles"],
  lompatan: ["jump", "jumps"],
};

const unitOf = (raw: string, n?: string) => {
  const pair = UNIT[raw];
  if (!pair) return raw;
  return n === "1" ? pair[0] : pair[1];
};

const translateLine = (line: string): string => {
  if (line === "Ada 5, terbaca 4") return "Actually 5, reads 4";
  if (line === "Ada 8, terbaca 0") return "Actually 8, reads 0";
  const maxMatch = line.match(/^Terbesar: (\d+)$/);
  if (maxMatch) return `Max: ${maxMatch[1]}`;
  const writeMatch = line.match(/^Tulis (\d+) kue$/);
  if (writeMatch) return `Write ${writeMatch[1]} cakes`;
  const sumMatch = line.match(/^Jumlahnya (.+) (kue|pengunjung|kelereng|lompatan)$/);
  if (sumMatch) {
    const [, expr, unit] = sumMatch;
    return `Total is ${expr} ${unitOf(unit!, expr)}`;
  }
  const countMatch = line.match(/^(.+) (kue|pengunjung|kelereng|lompatan)$/);
  if (countMatch) {
    const [, expr, unit] = countMatch;
    return `${expr} ${unitOf(unit!, expr)}`;
  }
  return line;
};

const pack: Pack = {
  exact: {
    // soal.tsx
    "Oh, bukan itu.": "Oh, not that one.",
    "Coba yang lain": "Try another one",
    "Minta petunjuk": "Ask for a hint",
    "Cara mengerjakan soal berikutnya:": "How to work out the next question:",
    "Pelan-pelan.": "Take it slow.",

    // kasus-ulang.tsx
    "Di materi": "In the lesson",
    "Hari ini": "Today",
    "Di materi: Kue, 0101, 4 + 1 = 5. Hari ini: Kelereng, 8, 4, 2, 1, jumlahkan.":
      "In the lesson: Cakes, 0101, 4 + 1 = 5. Today: Marbles, 8, 4, 2, 1, add them up.",
    "Di materi: Pengunjung, 3 lampu: 7, 4 lampu: 15. Hari ini: Lompat tali, gandakan,, kurangi satu.":
      "In the lesson: Visitors, 3 lamps: 7, 4 lamps: 15. Today: Jump rope, double it, minus one.",

    // biner-kejadian.tsx
    "Ada 5, terbaca 4": "Actually 5, reads 4",
    "Dini membuat kue di dapur. Raka menjualnya di toko. Papan dengan empat lampu memberi tahu Raka jumlah kuenya.":
      "Dini bakes cakes in the kitchen. Raka sells them at the shop. A four-lamp board tells Raka how many cakes there are.",
    "Satu lampu nyala berarti 1 kue. Sekarang ada 3 kue.":
      "One lit lamp means 1 cake. Right now there are 3 cakes.",
    "Kuenya baru matang.": "Fresh out of the oven.",
    "Tambah 2 kue": "Add 2 cakes",
    "Sekarang ada 5 kue. Lampunya cuma empat, jadi Raka mengira ada 4 kue.":
      "Now there are 5 cakes. There are only four lamps, so Raka thinks there are 4.",
    "Papannya tetap empat lampu. Supaya bisa menulis 5, arti tiap lampunya yang diganti.":
      "The board still has four lamps. To show 5, we change what each lamp stands for.",
    "Yang satu nggak kelihatan.": "One of them isn't showing.",
    "Ganti arti lampunya": "Change what the lamps mean",

    // biner-coba.tsx beliefs & hints
    "Jumlahnya sama dengan banyaknya lampu yang nyala.": "The total equals the number of lit lamps.",
    "Tiap lampu berarti jumlah yang berbeda. Jumlahkan arti lampu yang nyala.":
      "Each lamp stands for a different amount. Add up what the lit lamps mean.",
    "0 dan 1 di papan dibaca seperti bilangan biasa.": "The 0s and 1s on the board are read like an ordinary number.",
    "Tiap letak punya arti sendiri: 8, 4, 2 dan 1.": "Each spot has its own value: 8, 4, 2, and 1.",
    "Letak lampu yang nyala tidak berpengaruh.": "Which spot a lit lamp is in doesn't matter.",
    "Lampu yang sama berarti lebih banyak kalau letaknya lebih kiri.":
      "A lamp counts for more the further left it sits.",
    "Membalik satu lampu selalu mengubah jumlahnya sebanyak satu.":
      "Flipping one lamp always changes the total by one.",
    "Perubahannya sebesar arti lampu yang dibalik.": "It changes by the value of the lamp you flipped.",
    "Lampu yang mati tetap ikut dihitung.": "Unlit lamps still count toward the total.",
    "Hanya lampu yang nyala yang dijumlahkan.": "Only the lit lamps are added up.",
    "Hanya lampu nyala yang paling kiri yang dihitung.": "Only the leftmost lit lamp counts.",
    "Semua lampu yang nyala dijumlahkan.": "All lit lamps are added together.",
    "Penghitung kembali ke nol karena rusak atau kosong.": "The counter reset to zero because it broke or emptied.",
    "Semua lampu sudah terpakai, jadi bilangan berikutnya tidak punya tempat.":
      "Every lamp is already used up, so the next number has nowhere to fit.",
    "Satu lampu tambahan hanya menambah satu hitungan.": "One extra lamp only adds one more count.",
    "Tiap lampu tambahan menggandakan banyaknya pola.": "Each extra lamp doubles the number of patterns.",
    "Satu lampu tambahan selalu cukup.": "One extra lamp is always enough.",
    "Hitung dulu bilangan terbesar yang bisa ditulis dengan lampu itu.":
      "First figure out the largest number those lamps can write.",

    // biner-coba.tsx section 1
    "Papan Raka masih empat lampu. Sekarang lampunya berarti 8, 4, 2 dan 1 kue.":
      "Raka's board still has four lamps. Now they stand for 8, 4, 2, and 1 cake.",
    "Lampu yang nyala dijumlahkan. Lampu yang mati tidak dihitung.":
      "Lit lamps get added up. Off lamps aren't counted.",
    "Artinya beda-beda.": "Each one means something different.",
    "Coba lampunya": "Try the lamps",
    "Lampu 4 dan lampu 1 nyala. 4 + 1 = 5 kue.": "Lamp 4 and lamp 1 are on. 4 + 1 = 5 cakes.",
    "Papannya menulis 0101. Menulis bilangan hanya dengan 0 dan 1 disebut [biner].":
      "The board writes 0101. Writing numbers using only 0 and 1 is called [biner].",
    "Lima kue, pas!": "Five cakes, spot on!",
    "Baca papan lain": "Read other boards",
    "Lihat angka di bawah tiap lampu. Jumlahkan hanya yang lampunya nyala.":
      "Check the number under each lamp. Add only the ones that are lit.",
    "Di dapur ada 5 kue.": "There are 5 cakes in the kitchen.",
    "Nyalakan lampu sampai jumlahnya 5.": "Turn on lamps until they add up to 5.",
    "Yang mana, ya?": "Which ones?",
    "Berapa kue yang ada?": "How many cakes are there?",
    "Raka tanya jumlahnya.": "Raka's asking how many.",
    "Lampu yang nyala memang 2, tapi artinya bukan 1 kue lagi.":
      "Two lamps are lit, sure, but they don't stand for 1 cake each anymore.",
    "0110 di sini bukan seratus sepuluh. Tiap letak berarti 8, 4, 2 dan 1.":
      "0110 here isn't one hundred ten. Each spot means 8, 4, 2, and 1.",
    "Yang ini?": "What about this one?",
    "15 itu kalau semua lampunya nyala. Lampu 4 dan lampu 2 mati.":
      "15 would need every lamp on. Lamps 4 and 2 are off.",
    "1001 di sini bukan seribu satu. Tiap letak berarti 8, 4, 2 dan 1.":
      "1001 here isn't one thousand one. Each spot means 8, 4, 2, and 1.",
    "Banyak yang nyala.": "Lots of them lit.",
    "Lampu yang nyala memang 3, tapi artinya bukan 1 kue lagi.":
      "Three lamps are lit, sure, but they don't stand for 1 cake each anymore.",
    "Lampu 4 memang nyala. Lampu 2 dan lampu 1 juga.":
      "Lamp 4 is on, yes, and so are lamp 2 and lamp 1.",
    "Kamu menjumlahkan arti lampu yang nyala saja.": "You added only the values of the lit lamps.",
    "Raka jadi tahu.": "Now Raka knows.",

    // biner-coba.tsx section 2
    "Tulis jumlah tiap papan dulu, baru bandingkan.": "Work out each board's total first, then compare.",
    "Papan pagi": "Morning board",
    "Papan sore": "Afternoon board",
    "Sore": "PM",
    "Pagi": "AM",
    "Sama banyak": "The same",
    "Kapan kuenya lebih banyak?": "When were there more cakes?",
    "Lampunya sama-sama dua.": "Both have two lamps lit.",
    "Pagi yang nyala lampu 2 dan 1. Sore lampu 8 dan 4.":
      "In the morning, lamps 2 and 1 are lit. In the afternoon, lamps 8 and 4.",
    "Lampu yang nyala sama-sama dua, tapi letaknya berbeda.":
      "Both have two lit lamps, but in different spots.",
    "Satu lawan dua.": "One versus two.",
    "Sore memang dua lampu, tapi artinya cuma 2 dan 1.":
      "The afternoon has two lamps, yes, but they only stand for 2 and 1.",
    "Pagi lampu 4. Sore lampu 2 dan 1, jumlahnya 3.":
      "Morning has lamp 4. Afternoon has lamps 2 and 1, making 3.",
    "Tiga lawan satu.": "Three versus one.",
    "Pagi tiga lampu, jumlahnya 4 + 2 + 1 = 7.":
      "Morning has three lamps, adding up to 4 + 2 + 1 = 7.",
    "Pagi 7, sore 8. Bedanya satu.": "Morning is 7, afternoon is 8. Off by one.",
    "Jumlah lampu yang nyala saja belum cukup untuk tahu mana yang lebih banyak.":
      "Counting lit lamps alone isn't enough to tell which has more.",
    "Tepat!": "Spot on!",
    "Cari sebabnya": "Find out why",
    "Bukan itu.": "Not that.",
    "Apa yang membuat jumlahnya berbeda?": "What makes the totals different?",
    "Kenapa, ya?": "Why is that?",
    "Banyaknya lampu": "Number of lit lamps",
    "0011 dan 1100 punya lampu nyala yang sama banyak, tapi jumlah kuenya 3 dan 12.":
      "0011 and 1100 have the same number of lit lamps, yet their totals are 3 and 12.",
    "Letak lampunya": "Where the lamps sit",
    "Tiap letak berarti dua kali letak di sebelah kanannya: 1, 2, 4, 8.":
      "Each spot is worth twice the spot to its right: 1, 2, 4, 8.",
    "Jadi 0011 dan 1100 tidak sama. Lampu yang lebih kiri berarti lebih banyak kue.":
      "So 0011 and 1100 aren't equal. A lamp further left means more cakes.",
    "Letaknya penting!": "Position matters!",
    "Pagi atau sorenya": "Morning or afternoon",
    "Waktu tidak mengubah arti lampu. Papan yang sama selalu berarti jumlah yang sama.":
      "The time of day doesn't change what a lamp means. The same board always gives the same total.",

    // biner-coba.tsx section 3
    "Mulai dari jumlah yang tadi. Tambah arti lampu yang jadi nyala, atau kurangi yang jadi mati.":
      "Start from the earlier total. Add the value of a lamp that turned on, or subtract one that turned off.",
    "Berapa kue yang terbaca sekarang?": "How many cakes does it read now?",
    "Kepencet!": "Bumped it!",
    "Yang ini mati.": "This one went off.",
    "Yang paling kiri.": "The leftmost one.",
    "Satu lampu yang salah bisa mengubah jumlahnya banyak, tergantung letaknya.":
      "One wrong lamp can shift the total a lot, depending on where it sits.",
    "Untung ketahuan.": "Good thing we caught it.",
    "Tulis jumlah baru": "Write a new total",
    "Mulai dari lampu 8. Kalau masih kurang, tambah lampu yang lebih kecil.":
      "Start from lamp 8. If you still need more, add smaller lamps.",
    "Papan mana yang harus ditulis Dini?": "Which board should Dini write?",
    "Papan kosong": "Blank board",
    "Oven kedua matang.": "Second batch is done.",
    "Tambah satu lagi.": "Add one more.",
    "Dua gosong.": "Two got burnt.",
    "Raka membaca papan yang sama dan mendapat jumlah yang sama.":
      "Raka reads the same board and gets the same total.",
    "Sampai ke Raka!": "Got it to Raka!",

    // biner-coba.tsx section 4
    "Kasus baru. Pintu perpustakaan punya penghitung pengunjung dengan tiga lampu: 4, 2 dan 1.":
      "New case. The library door has a visitor counter with three lamps: 4, 2, and 1.",
    "Sudah 7 pengunjung masuk. Semua lampunya nyala.":
      "7 visitors have entered. Every lamp is on.",
    "Ramai hari ini.": "Busy day today.",
    "Satu pengunjung masuk": "One more visitor enters",
    "Ada 8, terbaca 0": "Actually 8, reads 0",
    "Pengunjung kedelapan masuk. Penghitungnya malah menulis 000.":
      "The eighth visitor walks in. Instead, the counter shows 000.",
    "Kenapa jadi 000?": "Why did it become 000?",
    "Kok nol?": "Why zero?",
    "Semua orang pulang": "Everyone went home",
    "Tidak ada yang keluar. Pengunjungnya sekarang 8.":
      "Nobody walked out. There are 8 visitors inside now.",
    "Lampu 8 tidak ada": "There is no 8 lamp",
    "8 ditulis 1000, dan itu perlu empat lampu. Penghitung ini cuma punya tiga, jadi angka 1 paling kiri tidak muat.":
      "8 is written 1000, which needs four lamps. This counter only has three, so that leftmost 1 doesn't fit.",
    "Tiga lampu punya 8 pola, dari 0 sampai 7.":
      "Three lamps make 8 patterns, from 0 up to 7.",
    "Tempatnya habis!": "Out of room!",
    "Tambah lampu": "Add lamps",
    "Tiap lampu baru berarti dua kali lampu terbesar yang ada. Jumlahkan semuanya.":
      "Each new lamp is worth twice the biggest one you have. Add them all up.",
    "Penghitungnya rusak": "The counter broke",
    "Lampunya masih berfungsi semua. Coba tulis 8 dengan lampu 4, 2 dan 1.":
      "Every lamp still works fine. Try writing 8 using just 4, 2, and 1.",
    "Paling sedikit tambah berapa lampu?": "What's the fewest lamps to add?",
    "Bisa, tapi 1 lampu saja sudah cukup sampai 15.":
      "That works, but just 1 lamp already reaches 15.",
    "Butuh berapa lagi?": "How many more do we need?",
    "Lebih ramai.": "Getting busier.",
    "Ada acara besar.": "Big event today.",
    "Bilangan terbesarnya selalu satu di bawah banyaknya pola, karena 0 juga memakai satu pola.":
      "The largest number is always one less than the pattern count, because 0 uses one pattern too.",
    "Sekarang cukup.": "Now it fits.",

    // biner-kesimpulan.tsx
    "Tiap letak punya artinya.": "Every spot has its own value.",
    "dua kali lipat": "doubles each step",
    "0101 berarti 5.": "0101 means 5.",
    "1100 berarti 12.": "1100 means 12.",
    "Tiga lampu cuma sampai 7.": "Three lamps only go up to 7.",
    "Menulis bilangan dengan 0 dan 1 disebut [biner]. Tiap letak berarti dua kali letak di kanannya. Kalau bilangannya tidak muat, tambah satu lampu.":
      "Writing numbers with 0 and 1 is called [biner]. Each spot is worth twice the one to its right. When a number won't fit, add another lamp.",

    // biner-ulang.tsx
    "Banyaknya pola sama dengan bilangan terbesarnya.":
      "The number of patterns equals the largest number.",
    "Bilangan terbesarnya satu di bawah banyaknya pola, karena 0 ikut memakai pola.":
      "The largest number is one below the pattern count, because 0 uses up a pattern too.",
    "Kue dan kelereng dihitung dengan cara yang sama.":
      "Cakes and marbles are counted the exact same way.",
    "Tiap letak punya arti sendiri. Jumlahkan arti lampu yang nyala.":
      "Each spot has its own value. Add up the values of the lit lamps.",
    "Kue": "Cakes",
    "Kelereng": "Marbles",
    "jumlahkan": "add them up",
    "Dari mana 9 itu?": "Where does 9 come from?",
    "Dari mana 6 itu?": "Where does 6 come from?",
    "Dari mana 10 itu?": "Where does 10 come from?",
    "Tutup stoples": "Jar lid",
    "Berapa kelereng di dalamnya?": "How many marbles are inside?",
    "Berapa isinya?": "How many inside?",
    "Yang nyala memang dua lampu, tapi artinya 8 dan 1.":
      "Two lamps are lit, yes, but they mean 8 and 1.",
    "1001 di sini bukan seribu satu. Tiap letak punya arti sendiri.":
      "1001 here isn't one thousand one. Each spot has its own value.",
    "Lampu yang nyala dua": "Two lamps are lit",
    "Itu banyaknya lampu, bukan jumlah kelerengnya.":
      "That's the number of lamps, not the marble count.",
    "Angka paling kiri 1": "Leftmost digit is 1",
    "Angka kiri saja belum cukup. Lampu 1 juga nyala.":
      "The leftmost digit alone isn't enough. Lamp 1 is lit too.",
    "Tadi ada yang diambil.": "Took a few out earlier.",
    "15 itu kalau semua lampunya nyala. Lampu 8 dan lampu 1 mati.":
      "15 would need every lamp on. Lamps 8 and 1 are off.",
    "0110 di sini bukan seratus sepuluh. Tiap letak punya arti sendiri.":
      "0110 here isn't one hundred ten. Each spot has its own value.",
    "Lampu yang mati dua": "Two lamps are off",
    "Lampu yang mati tidak dihitung.": "Off lamps don't count.",
    "Diisi lagi.": "Topped it back up.",
    "Yang nyala memang dua lampu, tapi artinya 8 dan 2.":
      "Two lamps are lit, yes, but they mean 8 and 2.",
    "Lampu 8 memang nyala. Lampu 2 juga.": "Lamp 8 is on, yes, and so is lamp 2.",
    "Dua angka terakhir 10": "Last two digits say 10",
    "Kebetulan mirip. Yang dihitung lampu 8 dan lampu 2.":
      "Just a coincidence. What counts are lamp 8 and lamp 2.",
    "Tiap lampu baru berarti dua kali lampu terbesar yang ada. Jumlahkan arti semua lampu.":
      "Each new lamp is worth twice the biggest lamp so far. Add all lamp values together.",
    "Penghitung pengunjung dan lompat tali sama-sama bisa kehabisan tempat.":
      "Both the visitor counter and the jump-rope counter can run out of room.",
    "Tiap lampu tambahan menggandakan banyaknya pola. Bilangan terbesarnya satu di bawah itu.":
      "Each extra lamp doubles the number of patterns. The largest number is one below that.",
    "Pengunjung": "Visitors",
    "3 lampu: 7": "3 lamps: 7",
    "4 lampu: 15": "4 lamps: 15",
    "Lompat tali": "Jump rope",
    "gandakan,": "double it,",
    "kurangi satu": "minus one",
    "Penghitung lompat tali": "Jump-rope counter",
    "Kenapa 5 lampu cukup untuk 20 lompatan?": "Why are 5 lamps enough for 20 jumps?",
    "Kenapa 6 lampu cukup untuk 60 lompatan?": "Why are 6 lamps enough for 60 jumps?",
    "Kenapa 7 lampu cukup untuk 100 lompatan?": "Why are 7 lamps enough for 100 jumps?",
    "Hari ini targetnya 20.": "Today's goal is 20.",
    "Lampunya tidak perlu digandakan. Satu lampu sudah menggandakan polanya.":
      "You don't need to double the lamps. One lamp already doubles the patterns.",
    "20 memang 5 lebih banyak dari 15, tapi satu lampu baru berarti 16.":
      "20 is 5 more than 15, sure, but one new lamp already stands for 16.",
    "Selisihnya bukan banyaknya lampu.": "The difference isn't the number of lamps.",
    "5 lampu punya 5 pola": "5 lamps have 5 patterns",
    "Lima lampu punya 32 pola.": "Five lamps have 32 patterns.",
    "Mau coba 60!": "Going for 60!",
    "Lima lampu baru sampai 31.": "Five lamps only reach 31.",
    "60 memang 45 lebih banyak dari 15, tapi lampu baru berarti 16, lalu 32.":
      "60 is 45 more than 15, sure, but new lamps add 16, then 32.",
    "Polanya 64, tapi satu dipakai 0. Terbesarnya 63.":
      "There are 64 patterns, but one is used for 0. Max is 63.",
    "Rekor kelas 100.": "Class record is 100.",
    "Enam lampu baru sampai 63.": "Six lamps only reach 63.",
    "Polanya 128, tapi satu dipakai 0. Terbesarnya 127.":
      "There are 128 patterns, but one is used for 0. Max is 127.",
  },
  patterns: [
    // lamps SVG aria-label
    [
      /^Papan ([01]+)\. Lampu dari kiri berarti ([0-9, ]+) (kue|pengunjung|kelereng|lompatan)\. (.+)\.$/,
      (_, code, weights, unit, tail) =>
        `Board ${code}. Lamps from left stand for ${weights} ${unitOf(unit!)}. ${translateLine(tail!)}.`,
    ],
    // pair SVG aria-label (two boards)
    [
      /^Papan pagi ([01]+)(?:, (.+) kue)?\. Papan sore ([01]+)(?:, (.+) kue)?\.$/,
      (_, a, aSum, b, bSum) =>
        `Morning board ${a}${aSum ? `, ${aSum} ${unitOf("kue", aSum)}` : ""}. Afternoon board ${b}${bSum ? `, ${bSum} ${unitOf("kue", bSum)}` : ""}.`,
    ],
    // legends
    [/^Papan ([01]+)$/, "Board $1"],
    [/^Penghitung ([01]+)$/, "Counter $1"],

    // lamp button & moves
    [/^(Matikan|Nyalakan) lampu (\d+)$/, (_, act, n) => `${act === "Matikan" ? "Turn off" : "Turn on"} lamp ${n}`],

    // round asks & founds
    [/^Papan Raka menulis ([01]+)\.$/, "Raka's board reads $1."],
    [/^Pagi papannya ([01]+)\. Sore papannya ([01]+)\.$/, "Morning board is $1. Afternoon board is $2."],
    [/^Pagi (\d+) kue, sore (\d+) kue\.$/, "Morning $1 cakes, afternoon $2 cakes."],
    [
      /^Papannya ([01]+), jadi ada (\d+) kue\. Lampu (\d+) kepencet, jadi sekarang (nyala|mati)\.$/,
      (_, code, from, bit, state) =>
        `The board reads ${code}, so there are ${from} cakes. Lamp ${bit} got bumped, so now it's ${state === "nyala" ? "on" : "off"}.`,
    ],
    [/^Yang berubah lampu (\d+), jadi jumlahnya berubah (\d+), bukan 1\.$/, "Lamp $1 changed, so the total changes by $2, not 1."],
    [/^Lampu lain yang nyala tetap dihitung: (.+)\.$/, "Other lit lamps still count: $1."],
    [
      /^Papannya jadi ([01]+)\. (.+) kue\.$/,
      (_, code, expr) => `The board becomes ${code}. ${expr} cakes.`,
    ],
    [/^Sekarang ada (\d+) kue di dapur\.$/, "Now there are $1 cakes in the kitchen."],
    [/^(\d+) kue ditulis ([01]+), yaitu (.+)\.$/, "$1 cakes is written $2, which is $3."],
    [
      /^([01]+) berarti (\d+) kue\. Bilangan (\d+) tidak bisa disalin begitu saja ke lampu\.$/,
      "$1 means $2 cakes. You can't just copy the digits $3 straight onto the lamps.",
    ],
    [/^([01]+) berarti (.+) kue\.$/, "$1 means $2 cakes."],
    [
      /^Tiga lampu cuma sampai 7\. Perpustakaan perlu sampai (\d+) pengunjung\.$/,
      "Three lamps only reach 7. The library needs up to $1 visitors.",
    ],
    [/^Dengan (\d+) lampu, terbesarnya baru (\d+)\.$/, "With $1 lamps, the max is only $2."],
    [
      /^(\d+) memang (\d+) lebih banyak dari 7, tapi satu lampu baru bukan cuma menambah 1\.$/,
      "$1 is $2 more than 7, sure, but one new lamp adds more than just 1.",
    ],
    [/^(\d+) lampu bisa menulis sampai (\d+)\.$/, "$1 lamps can write up to $2."],

    // biner-ulang patterns
    [
      /^Tutup stoples ini menghitung kelereng dengan empat lampu\. Sekarang menulis ([01]+)\.$/,
      "This jar lid counts marbles with four lamps. Right now it reads $1.",
    ],
    [/^Ada (\d+) kelereng\.$/, (_, n) => `There ${n === "1" ? "is 1 marble" : `are ${n} marbles`}.`],
    [
      /^Penghitung lompat tali punya (\d+) lampu, cuma sampai (\d+)\. Dini perlu sampai (\d+) lompatan\.$/,
      "The jump-rope counter has $1 lamps, only going up to $2. Dini needs up to $3 jumps.",
    ],
    [/^(\d+) lampu sampai (\d+)$/, "$1 lamps go up to $2"],

    // generic lines / choices / counts (must come after specific sentence patterns)
    [/^Tulis (\d+) kue$/, "Write $1 cakes"],
    [/^Terbesar: (\d+)$/, "Max: $1"],
    [/^(\d+) lampu$/, (_, n) => `${n} ${n === "1" ? "lamp" : "lamps"}`],
    [/^(.+) kue\.$/, (_, expr) => `${expr} ${unitOf("kue", expr)}.`],
    [/^(.+) kue$/, (_, expr) => `${expr} ${unitOf("kue", expr)}`],
    [/^(.+) kelereng$/, (_, expr) => `${expr} ${unitOf("kelereng", expr)}`],
    [/^(.+) pengunjung$/, (_, expr) => `${expr} ${unitOf("pengunjung", expr)}`],
    [/^(.+) lompatan$/, (_, expr) => `${expr} ${unitOf("lompatan", expr)}`],
  ],
};

export default pack;
