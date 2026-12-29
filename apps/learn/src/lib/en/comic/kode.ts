import type { Pack } from "../../lang";

function translateTold(s: string): string {
  return s
    .replace(/ulangi (\d+) kali ke kanan/g, "repeat $1× right")
    .replace(/ulangi (\d+) kali ke bawah/g, "repeat $1× down")
    .replace(/ke kanan/g, "right")
    .replace(/ke bawah/g, "down");
}

function translateThing(t: string): string {
  return t === "Ikan" ? "Fish" : t === "Debu" ? "Dust" : t;
}

const pack: Pack = {
  exact: {
    // Shared quiz / review strings (soal.tsx & kasus-ulang.tsx)
    "Oh, bukan itu.": "Oh, not that one.",
    "Coba yang lain": "Try another",
    "Minta petunjuk": "Get a hint",
    "Cara mengerjakan soal berikutnya:": "How to tackle the next question:",
    "Pelan-pelan.": "Take your time.",
    "Keadaan sekarang": "Current state",
    "Di materi": "In the lesson",
    "Hari ini": "Today",

    // kode-kejadian.tsx SVG & scene
    "Petak": "Square",
    "Ikan": "Fish",
    "Debu": "Dust",
    "dari": "of",
    "Moci adalah tokoh di game Dini. Ia di petak 1, dan ikannya di petak 7.": "Moci is the character in Dini's game. She's on square 1, and her fish is on square 7.",
    "Game sudah menulis tiga instruksi untuk Moci.": "The game already wrote three instructions for Moci.",
    "Jalankan yang pertama.": "Run the first one.",
    "Satu instruksi saja tidak cukup.": "One instruction isn't enough.",
    "Lanjut untuk mencoba urutan lain.": "Continue to try another sequence.",
    "Jalankan instruksi berikutnya.": "Run the next instruction.",
    "Ikan!": "Fish!",
    "Dapat!": "Got it!",
    "Terus, Moci.": "Keep going, Moci.",

    // kode-coba.tsx beliefs
    "Arah instruksi tidak penting, yang penting banyaknya.": "The direction of instructions doesn't matter, only how many there are.",
    "Tiap instruksi punya arah. Ke kanan pindah satu petak, ke bawah pindah satu baris.": "Each instruction has a direction. Right moves one square across; down moves one row down.",
    "Instruksi yang sama cukup dihitung sekali.": "Repeated identical instructions only count once.",
    "Tiap instruksi dijalankan, juga kalau sama dengan yang sebelumnya.": "Every instruction runs, even if it's the same as the one before.",
    "Urutan instruksi tidak mengubah jalannya.": "Instruction order doesn't change the path.",
    "Instruksi dijalankan satu per satu dari depan, masing-masing dari tempat Moci saat itu.": "Instructions run one by one from the front, each starting from wherever Moci is right then.",
    "Menambah instruksi selalu membawa Moci lebih dekat.": "Adding instructions always brings Moci closer.",
    "Instruksi tambahan dijalankan dari tempat Moci berhenti. Di tepi kisi ia tidak mengubah apa-apa.": "Extra instructions run from where Moci stopped. At the grid's edge, they don't change anything.",
    "Banyaknya putaran bisa dikira-kira saja.": "You can just eyeball the number of loops.",
    "Hitung petak yang harus dilewati. Tiap putaran memindahkan Moci satu petak.": "Count the squares to cross. Each loop turn moves Moci one square.",

    // kode-coba.tsx quiz 1 (reads)
    "Di petak mana Moci berhenti?": "Which square does Moci stop on?",
    "Turun dulu?": "Down first?",
    "Lurus saja.": "Straight ahead.",
    "Pendek, nih.": "A short one.",
    "Instruksi pertama ke bawah, jadi Moci turun ke petak 5 dulu.": "The first instruction is down, so Moci drops to square 5 first.",
    "Sesudah turun ke petak 5 masih ada dua instruksi ke kanan.": "After dropping to square 5, there are still two right instructions.",
    "Ada tiga instruksi ke kanan. Dari petak 1, itu sampai petak 4.": "There are three right instructions. From square 1, that reaches square 4.",
    "Tidak ada instruksi ke bawah, jadi Moci tetap di baris atas.": "There's no down instruction, so Moci stays on the top row.",
    "Instruksi pertama ke kanan dulu, baru sesudah itu ke bawah.": "The first instruction goes right first, then down after that.",
    "Sesudah ke kanan masih ada satu instruksi ke bawah.": "After going right, there's still one down instruction.",

    // kode-coba.tsx build & shifted
    "Programmu sudah 4 instruksi, itu batasnya.": "Your program already has 4 instructions. That's the limit.",
    "Jalankan.": "Run it.",
    "Tambah instruksi lagi, atau jalankan.": "Add another instruction, or run it.",
    "Paling banyak 4 instruksi.": "At most 4 instructions.",
    "Tambah instruksi pertama.": "Add the first instruction.",
    "Terus?": "What next?",
    "Mulai dari mana?": "Where to start?",
    "+ Kanan": "+ Right",
    "+ Bawah": "+ Down",
    "Jalankan": "Run",
    "Susun ulang programnya, dan hitung dari petak awal Moci.": "Rebuild the program, and count from Moci's starting square.",
    "Belum dapat.": "Didn't get it yet.",
    "Susun ulang": "Rebuild",
    "Moci sekarang mulai di petak 2. Ikannya tetap di petak 7, programnya masih ke kanan, ke kanan, ke bawah.": "Moci now starts on square 2. The fish is still on square 7, and the program is still right, right, down.",
    "Jalankan program itu, lalu lihat di mana Moci berhenti.": "Run that program, then see where Moci stops.",
    "Mulainya geser.": "Shifted start.",
    "Moci berhenti di petak 8. Jejaknya 2, 3, 4, 8. Ikan di petak 7 tidak terambil.": "Moci stopped on square 8. Her trail is 2, 3, 4, 8. The fish on square 7 wasn't collected.",
    "Program itu benar untuk petak 1.": "That program worked from square 1.",
    "Susun program baru untuk petak 2.": "Build a new program for square 2.",
    "Kelewatan!": "Overshot it!",
    "Susun program baru": "Build new program",
    "Yang dinilai hasilnya. Program lain yang juga sampai ke petak 7 sama benarnya.": "What counts is the result. Any other program that reaches square 7 is just as right.",

    // kode-coba.tsx repeat / loop
    "Atur banyaknya putaran, paling banyak 5, lalu jalankan.": "Set how many times to repeat, up to 5, then run it.",
    "Kanan terus.": "Keep going right.",
    "Tambah putaran": "Add repeat",
    "Kurangi putaran": "Fewer repeats",
    "Hitung petak yang harus dilewati Moci, lalu atur ulang banyaknya putaran.": "Count the squares Moci needs to cross, then adjust the repeat count.",
    "Masih ada ikan.": "Still fish left.",
    "Atur ulang": "Reset",
    "Mengulang instruksi seperti ini disebut [loop]. Yang ini ada batasnya.": "Repeating an instruction like this is called a [loop]. This one has a set limit.",
    "Tiga ikan!": "Three fish!",
    "Lanjutkan ke putaran berikutnya, atau hentikan programnya di sini.": "Go to the next repeat, or stop the program here.",
    "Lagi?": "Again?",
    "Putaran berikutnya": "Next repeat",
    "Hentikan": "Stop",

    // kode-coba.tsx quiz 2 (fixes) & fixed
    "Perubahan mana yang membuat ikannya terambil?": "Which change collects the fish?",
    "Kurang satu petak.": "One square short.",
    "Kelewatan.": "Overshot it.",
    "Kejauhan.": "Too far.",
    "Ulangi 3 kali, bukan 2": "Repeat 3 times, not 2",
    "Bawah dulu, baru ulangi": "Down first, then repeat",
    "Tambah kanan di akhir": "Add right at the end",
    "Ulangi 4 kali, bukan 3": "Repeat 4 times, not 3",
    "Hapus instruksi ke bawah": "Remove the down instruction",
    "Ulangi 2 kali, bukan 3": "Repeat 2 times, not 3",
    "Ulangi 1 kali, bukan 2": "Repeat 1 time, not 2",
    "Yang berhasil: “Ulangi 3 kali, bukan 2” atau “Tambah kanan di akhir”.": "What works: “Repeat 3 times, not 2” or “Add right at the end”.",
    "Yang berhasil: “Ulangi 2 kali, bukan 3”.": "What works: “Repeat 2 times, not 3”.",
    "Yang berhasil: “Ulangi 1 kali, bukan 2”.": "What works: “Repeat 1 time, not 2”.",
    "Berikutnya papan petaknya lain, dan kamu menyusun programnya sendiri.": "Next is a different grid, and you'll build the program yourself.",
    "Tekan “Papan baru”.": "Press “New board”.",
    "Sampai!": "Made it!",
    "Papan baru": "New board",
    "Papannya lain, aturannya tetap: instruksi dijalankan berurutan dari petak awal. Program lain yang hasilnya sama juga benar.": "Different board, same rule: instructions run in order from the starting square. Any other program with the same result is also right.",
    "Kenyang!": "Full belly!",

    // kode-coba.tsx wrapper
    "Mulai dari petak 1. Jalankan instruksinya satu per satu dengan jarimu di gambar.": "Start at square 1. Trace the instructions one by one with your finger on the grid.",
    "Instruksi yang disusun berurutan seperti ini disebut [program]. HP menjalankannya satu per satu dari depan.": "Instructions lined up in order like this are called a [program]. A phone runs them one by one from the top.",
    "Satu per satu.": "One by one.",
    "Jalankan dulu programnya di kepalamu: tiap putaran satu petak ke kanan, lalu satu baris ke bawah.": "Run the program in your head first: each repeat moves one square right, then one row down.",

    // kode-kesimpulan.tsx
    "Dijalankan berurutan.": "Run in order.",
    "Awal lain, akhir lain.": "Different start, different end.",
    "Yang sama cukup diulang.": "Repeats can share one line.",
    "Jalan lain, hasil sama.": "Different path, same result.",
    "Dari instruksi ke program": "From instructions to a program",
    "Selesai": "Done",
    "Instruksi yang disusun berurutan disebut [program]. Yang diulang disebut [loop]. Yang dinilai hasilnya.": "Instructions lined up in order are called a [program]. Repeated ones are called a [loop]. What matters is the result.",

    // kode-ulang.tsx shared beliefs & hints
    "Instruksi dijalankan satu per satu dari depan, masing-masing dari tempat robot saat itu.": "Instructions run one by one from the front, each starting from wherever the robot is right then.",
    "Program yang sama selalu berakhir di petak yang sama.": "The same program always ends on the same square.",
    "Program dijalankan dari petak awal. Kalau petak awalnya lain, akhirnya juga lain.": "A program runs from its starting square. If the starting square changes, the ending square changes too.",
    "Di tepi lantai robot tetap maju.": "At the edge of the floor, the robot keeps moving.",
    "Di tepi lantai instruksi itu tidak mengubah apa-apa. Robot diam di tempat.": "At the edge of the floor, that instruction changes nothing. The robot stays put.",
    "Tiap putaran memindahkan robot satu petak. Hitung satu per satu.": "Each repeat moves the robot one square. Count them one by one.",
    "Taruh jarimu di petak awal robot. Jalankan instruksinya satu per satu, sesuai urutannya.": "Put your finger on the robot's starting square. Follow the instructions one by one, in order.",
    "Tiap putaran memindahkan robot satu petak. Di tepi lantai, putaran berikutnya tidak mengubah apa-apa.": "Each repeat moves the robot one square. At the edge of the floor, extra repeats change nothing.",

    // kode-ulang.tsx case 1
    "Moci dan robot penyapu menjalankan program dengan cara yang sama.": "Moci and the robot vacuum run programs the exact same way.",
    "Kalau petak awal atau urutan instruksinya berubah, akhirnya ikut berubah.": "If the starting square or instruction order changes, where they end up changes too.",
    "Moci": "Moci",
    "kanan, bawah": "right, down",
    "dari petak awal": "from start square",
    "Robot penyapu": "Robot vacuum",
    "Di materi: Moci, kanan, bawah, dari petak awal. Hari ini: Robot penyapu, kanan, bawah, dari petak awal.": "In the lesson: Moci, right, down, from start square. Today: Robot vacuum, right, down, from start square.",
    "Robot penyapu di petak 1. Programnya: ke kanan, ke kanan, ke bawah.": "The robot vacuum is on square 1. Its program: right, right, down.",
    "Di petak mana robot berhenti?": "Which square does the robot stop on?",
    "Nyapu, yuk.": "Time to sweep.",
    "Sesudah dua kali ke kanan masih ada satu instruksi ke bawah.": "After going right twice, there's still one down instruction.",
    "Instruksi ketiga ke bawah, bukan ke kanan.": "The third instruction is down, not right.",
    "Robot berhenti di petak 7. Jejaknya 1, 2, 3, 7.": "The robot stops on square 7. Its trail is 1, 2, 3, 7.",
    "Apa yang menentukan petak akhirnya?": "What decides the final square?",
    "Urutan dan petak awal": "Order and starting square",
    "Banyaknya instruksi": "Number of instructions",
    "Tiga instruksi lain bisa berakhir di petak lain. Arah dan urutannya ikut menentukan.": "Three different instructions could end on a different square. Direction and order matter too.",
    "Petak nomor terbesar": "Highest square number",
    "Robot tidak mencari nomor besar. Ia hanya menjalankan instruksinya.": "The robot doesn't look for big numbers. It just follows its instructions.",
    "Robot penyapu di petak 2. Programnya sama: ke kanan, ke kanan, ke bawah.": "The robot vacuum is on square 2. Same program: right, right, down.",
    "Itu akhirnya kalau robot mulai di petak 1. Sekarang ia mulai di petak 2.": "That's where it ends if it starts on square 1. Now it starts on square 2.",
    "Sesudah sampai di petak 4 masih ada instruksi ke bawah.": "After reaching square 4, there's still a down instruction.",
    "Robot berhenti di petak 8. Jejaknya 2, 3, 4, 8.": "The robot stops on square 8. Its trail is 2, 3, 4, 8.",
    "Kenapa tidak berhenti di petak 7 seperti tadi?": "Why didn't it stop on square 7 like before?",
    "Programnya berubah": "The program changed",
    "Programnya sama persis. Yang berubah petak awalnya.": "The program is identical. Only the starting square changed.",
    "Robotnya salah hitung": "The robot miscounted",
    "Robot menjalankan tiga instruksi itu dengan benar, dari petak 2.": "The robot ran those three instructions properly, starting from square 2.",
    "Petak awalnya lain": "Different starting square",
    "Robot penyapu di petak 1. Programnya: ke kanan, ke bawah.": "The robot vacuum is on square 1. Its program: right, down.",
    "Pendek saja.": "Nice and short.",
    "Robot berhenti di petak 6. Jejaknya 1, 2, 6.": "The robot stops on square 6. Its trail is 1, 2, 6.",
    "Kenapa bukan petak 5?": "Why not square 5?",
    "Ke bawah dijalankan dulu": "Down ran first",
    "Instruksi dijalankan dari depan. Yang pertama ke kanan.": "Instructions run from the front. The first one is right.",
    "Ke kanan dijalankan dulu": "Right ran first",
    "Petak 5 tidak bisa diinjak": "Square 5 can't be entered",
    "Petak 5 bisa diinjak. Programnya saja yang tidak lewat sana.": "Square 5 is open. The program just doesn't pass through it.",

    // kode-ulang.tsx case 2
    "Instruksi yang sama diulang dengan satu baris.": "The same instruction is repeated on a single line.",
    "Banyaknya putaran menentukan seberapa jauh robot pergi. Batasnya membuat program pasti berhenti.": "The repeat count sets how far the robot goes. The limit guarantees the program stops.",
    "ulangi 3 kali": "repeat 3 times",
    "3 ikan": "3 fish",
    "ulangi berapa kali": "repeat how many times",
    "sampai mana": "how far it goes",
    "Di materi: Moci, ulangi 3 kali, 3 ikan. Hari ini: Robot penyapu, ulangi berapa kali, sampai mana.": "In the lesson: Moci, repeat 3 times, 3 fish. Today: Robot vacuum, repeat how many times, how far it goes.",
    "Robot penyapu di petak 1. Programnya: ulangi 2 kali ke kanan.": "The robot vacuum is on square 1. Its program: repeat 2 times right.",
    "Dua putaran.": "Two repeats.",
    "Putarannya dua. Tiap putaran satu petak ke kanan.": "There are two repeats. Each repeat moves one square right.",
    "Dari petak 1, dua putaran baru sampai petak 3.": "From square 1, two repeats reach square 3.",
    "Robot berhenti di petak 3. Jejaknya 1, 2, 3.": "The robot stops on square 3. Its trail is 1, 2, 3.",
    "Kenapa tidak sampai petak 4?": "Why didn't it reach square 4?",
    "Petak 4 tepi lantai": "Square 4 is the floor edge",
    "Petak 4 masih bisa diinjak. Putarannya yang habis.": "Square 4 is still open. It just ran out of repeats.",
    "Robotnya berhenti sendiri": "The robot stopped on its own",
    "Robot berhenti karena programnya selesai, bukan karena maunya sendiri.": "The robot stopped because the program finished, not by its own choice.",
    "Putarannya cuma dua": "Only two repeats",
    "Robot penyapu di petak 1. Programnya: ulangi 3 kali ke kanan.": "The robot vacuum is on square 1. Its program: repeat 3 times right.",
    "Tiga putaran.": "Three repeats.",
    "Putarannya tiga. Dari petak 1 itu sampai petak 4.": "There are three repeats. From square 1, that reaches square 4.",
    "Tidak ada instruksi ke bawah di program ini.": "There's no down instruction in this program.",
    "Robot berhenti di petak 4. Jejaknya 1, 2, 3, 4.": "The robot stops on square 4. Its trail is 1, 2, 3, 4.",
    "Berapa instruksi yang dijalankan robot?": "How many instructions did the robot run?",
    "Tiga kali ke kanan": "Right three times",
    "Satu, karena satu baris": "One, because it's one line",
    "Satu baris itu dijalankan tiga kali.": "That single line ran three times.",
    "Empat, sampai petak 4": "Four, up to square 4",
    "Dari petak 1 ke petak 4 hanya perlu tiga langkah.": "From square 1 to square 4 only takes three steps.",
    "Robot penyapu di petak 1. Programnya: ulangi 2 kali ke bawah.": "The robot vacuum is on square 1. Its program: repeat 2 times down.",
    "Ke bawah terus.": "Straight down.",
    "Instruksinya ke bawah, bukan ke kanan.": "The instruction is down, not right.",
    "Lantainya hanya dua baris. Sesudah petak 5 robot sudah di tepi.": "The floor only has two rows. After square 5, the robot is already at the edge.",
    "Robot berhenti di petak 5. Di putaran kedua ia sudah di tepi lantai dan diam di tempat.": "The robot stops on square 5. On the second repeat, it's already at the floor's edge and stays put.",
    "Apa yang terjadi di putaran kedua?": "What happens on the second repeat?",
    "Robot keluar dari lantai": "The robot leaves the floor",
    "Robot tidak bisa keluar. Di tepi, instruksinya tidak mengubah apa-apa.": "The robot can't leave the floor. At the edge, the instruction changes nothing.",
    "Robot diam di petak 5": "The robot stays on square 5",
    "Program berhenti lebih awal": "The program stops early",
    "Putaran kedua tetap dijalankan. Hasilnya saja yang tidak ada.": "The second repeat still runs. It just doesn't change anything.",
  },
  patterns: [
    [
      /^Papan (\d+) petak, (\d+) ke samping\. (Moci|Robot) di petak (\d+)\. (?:(Ikan|Debu) di petak ([\d, ]+)\. (?:Ikan|Debu) terambil (\d+) dari (\d+)\. )?(?:Instruksinya: ([^.]+)\. Sudah dijalankan (\d+) dari (\d+) langkah\. |Belum ada instruksi\. )Jejak: ([\d, ]+)\.$/,
      (_, total, cols, who, at, thing, spots, got, target, instr, ran, stepsCount, trail) => {
        const whoEn = who === "Robot" ? "Robot" : "Moci";
        const thingsPart = thing
          ? `${translateThing(thing)} on square${spots.includes(",") ? "s" : ""} ${spots}. Collected ${got} of ${target}. `
          : "";
        const instrPart = instr
          ? `Instructions: ${translateTold(instr)}. Ran ${ran} of ${stepsCount} steps. `
          : "No instructions yet. ";
        return `Board of ${total} squares, ${cols} across. ${whoEn} on square ${at}. ${thingsPart}${instrPart}Trail: ${trail}.`;
      },
    ],
    [/^Jejak ([\d ]+)$/, "Trail $1"],
    [/^Ikan (\d+)$/, "Fish $1"],
    [/^Debu (\d+)$/, "Dust $1"],
    [/^Petak (\d+)$/, "Square $1"],
    [
      /^Instruksi (\d+): (ke kanan|ke bawah)\. Moci pindah dari petak (\d+) ke petak (\d+)( dan mengambil ikannya\.|\.)$/,
      (_, n, dir, from, to, tail) =>
        `Instruction ${n}: ${translateTold(dir)}. Moci moves from square ${from} to square ${to}${tail === "." ? "." : " and grabs the fish."}`,
    ],
    [/^Jalankan instruksi (\d+)$/, "Run instruction $1"],
    [/^Moci di petak 1\. Programnya: (.+)\.$/, (_, p) => `Moci is on square 1. The program: ${translateTold(p)}.`],
    [
      /^Moci berhenti di petak (\d+)\. Jejaknya ([\d, ]+)\.( Di tepi papan ia diam di tempat\.)? Ikannya belum terambil semua\.$/,
      (_, at, tr, edge) =>
        `Moci stopped on square ${at}. Her trail is ${tr}.${edge ? " At the board's edge she stays put." : ""} Not all fish were collected yet.`,
    ],
    [
      /^Moci berhenti di petak (\d+)\. Jejaknya ([\d, ]+)\.( Di tepi papan ia diam di tempat\.)?$/,
      (_, at, tr, edge) =>
        `Moci stopped on square ${at}. Her trail is ${tr}.${edge ? " At the board's edge she stays put." : ""}`,
    ],
    [/^Programmu: (.+)\.$/, (_, p) => `Your program: ${translateTold(p)}.`],
    [
      /^Programmu masih kosong\. Moci di petak (\d+), ikan di petak ([\d dan ]+)\.$/,
      (_, start, spots) => `Your program is empty. Moci is on square ${start}, fish on square${spots.includes("dan") ? "s" : ""} ${spots.replace(/ dan /g, " and ")}.`,
    ],
    [/^Moci mengambil ikannya\. Jejaknya ([\d, ]+)\.$/, "Moci got the fish. Her trail is $1."],
    [
      /^Moci di petak 1, ikan di petak 2, 3 dan 4\. Instruksinya ditulis satu baris: (.+)\.$/,
      (_, p) => `Moci is on square 1, fish on squares 2, 3, and 4. The instruction is written on one line: ${translateTold(p)}.`,
    ],
    [
      /^Program berhenti sesudah (\d+) putaran\. Ikan di petak ([\d dan ]+) belum terambil\.$/,
      (_, at, left) => `Program stopped after ${at} ${at === "1" ? "repeat" : "repeats"}. Fish on square${left.includes("dan") ? "s" : ""} ${left.replace(/ dan /g, " and ")} still left.`,
    ],
    [
      /^Putaran (\d+) dari (\d+): (.+?)( Semua ikan terambil\.)?$/,
      (_, at, times, what, allDone) => {
        const whatEn = what
          .replace(/^Moci sudah di tepi papan dan diam di petak (\d+)\.$/, "Moci is already at the board's edge and stays on square $1.")
          .replace(/^Moci pindah ke petak (\d+) dan mengambil ikan\. Ikan (\d+)\.$/, "Moci moves to square $1 and grabs a fish. Fish $2.")
          .replace(/^Moci pindah ke petak (\d+)\.$/, "Moci moves to square $1.");
        return `Repeat ${at} of ${times}: ${whatEn}${allDone ? " All fish collected." : ""}`;
      },
    ],
    [/^Program dihentikan sesudah (\d+) putaran\. Semua ikan sudah terambil\.$/, "Program stopped after $1 repeats. All fish were already collected."],
    [
      /^Moci di petak (\d+), ikan di petak (\d+)\. Programnya: (.+?)\. Moci berhenti di petak (\d+)\.$/,
      (_, start, fish, prog, end) =>
        `Moci is on square ${start}, fish on square ${fish}. The program: ${translateTold(prog)}. Moci stops on square ${end}.`,
    ],
    [/^Dengan perubahanmu jejaknya ([\d, ]+), jadi Moci berhenti di petak (\d+)\.$/, "With your change, the trail is $1, so Moci stops on square $2."],
    [/^Dua ikan terambil\. Jejaknya ([\d, ]+)\.$/, "Both fish collected. Her trail is $1."],
  ],
};

export default pack;
