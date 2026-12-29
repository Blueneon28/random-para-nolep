import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Isi if selalu jalan": "The body of an if always runs",
    "Isi if cuma jalan kalau syaratnya true": "The body of an if only runs when its condition is true",
    "Semua baris dijalankan dari atas ke bawah": "Every line runs from top to bottom",
    "Cuma satu cabang yang jalan, dan yang lain dilewati": "Only one branch runs, and the others are skipped",
    "Dua if yang berurutan cuma jalan salah satu": "Of two ifs in a row, only one runs",
    "Tiap if diperiksa sendiri. else if yang membuatnya memilih satu": "Each if is checked on its own. else if is what makes it pick one",
    // WhichIce
    "Beli yang mana?": "Which one to buy?",
    "if memeriksa syarat di dalam ( ). Kalau true, isi { } di bawahnya jalan. Kalau false, isi { } milik else yang jalan. Sesudah itu program lanjut ke baris 7.":
      "if checks the condition inside ( ). If true, the code in its { } runs. If false, the code in else's { } runs. After that, the program continues to line 7.",
    "Tebak yang muncul di layar.": "Guess what appears on screen.",
    "Beli es buah, lalu Pulang": "Beli es buah, then Pulang",
    "10000 >= 12000 itu false, jadi baris 3 dilewati.":
      "10000 >= 12000 is false, so line 3 is skipped.",
    "Beli es teh, lalu Pulang": "Beli es teh, then Pulang",
    "Beli es buah, Beli es teh, lalu Pulang":
      "Beli es buah, Beli es teh, then Pulang",
    "if dan else tidak pernah jalan dua-duanya. Yang jalan cuma satu.":
      "if and else never both run. Only one branch runs.",
    "Pas.": "Spot on.",
    "Syaratnya false, jadi isi else yang jalan. Sesudah itu program lanjut ke Pulang.":
      "The condition is false, so else runs. After that, the program continues to Pulang.",

    // Medal
    "Layar menampilkan perak": "Screen prints perak",
    "Medali Moci": "Moci's medal",
    "Syarat di else if baru diperiksa kalau syarat di atasnya false.":
      "The condition in else if is only checked if the one above it is false.",
    "Ubah poinnya sampai layar menampilkan perak, lalu jalankan.":
      "Adjust the points until the screen prints perak, then press Run.",
    "Syarat di baris 2 harus false, dan syarat di baris 4 harus true.":
      "Line 2's condition must be false, and line 4's condition must be true.",
    "Cari angka yang kurang dari 100, tapi paling sedikit 50.":
      "Find a number under 100, but at least 50.",
    "Perak.": "Silver!",
    "100 itu false, lalu": "100 is false, then",
    "50 itu true.": "50 is true.",

    // BranchTheory
    "Susun program": "Build the program",

    // RideOrWalk
    "Keenam baris terpakai": "All six lines used",
    "Uang 8000: cuma Naik angkot": "Money 8000: only Naik angkot",
    "Uang 2000: cuma Jalan kaki": "Money 2000: only Jalan kaki",
    "Masih ada baris yang belum dipakai.": "There are still unused lines.",
    "Tidak ada yang tampil, karena { } yang jalan masih kosong.":
      "Nothing prints, because the { } that ran is empty.",
    "Dua-duanya tampil. Tiap console.log harus ada di dalam { } miliknya sendiri.":
      "Both printed. Each console.log must go inside its own { }.",
    "Terbalik. Isi if jalan waktu uangnya cukup.":
      "Flipped. The if body runs when there's enough money.",
    "Angkot atau jalan kaki": "Minibus or walk",
    "Angkotnya 5000. Kalau uangnya cukup, Raka naik angkot. Kalau tidak, ia jalan kaki.":
      "The ride costs 5000. If Raka has enough money, he rides the minibus. Otherwise, he walks.",
    "Ketuk barisnya sampai programnya memilih dengan benar, lalu jalankan.":
      "Tap the lines in order until the program picks the right path, then press Run.",
    "uang harus dibuat dulu sebelum diperiksa.":
      "uang must be created before it's checked.",
    "Yang jalan waktu true ditaruh tepat di bawah if.":
      "What runs when true goes right below if.",
    "else menutup isi if, lalu membuka isinya sendiri. Tanda } paling akhir.":
      "else closes the if block, then opens its own. Put the final } last.",
    "Satu program, dua kemungkinan. Uangnya yang menentukan.":
      "One program, two possibilities. The money decides.",

    // GrandpaFan
    "Terbalik. Kipasnya mati waktu panas. Isi { } milik if dan milik else tertukar.":
      "Flipped. The fan turns off when it's hot. The { } bodies of if and else are swapped.",
    "Terbalik. Kipasnya mati waktu panas. Cek arah tandanya.":
      "Flipped. The fan turns off when it's hot. Check which way the sign points.",
    "Di suhu 25 kipasnya tetap menyala. Pakai variabel suhu di syaratnya.":
      "At temp 25 the fan still turns on. Use the suhu variable in the condition.",
    "Di suhu 25 kipasnya tetap menyala. Harusnya baru menyala di atas 30.":
      "At temp 25 the fan still turns on. It should only turn on above 30.",
    "Di suhu 30 kipasnya sudah menyala. Lebih dari 30 berarti 30 belum termasuk.":
      "At temp 30 the fan already turns on. Greater than 30 doesn't include 30.",
    "Di suhu 40 kipasnya malah mati. Yang ditanyakan lebih dari 30, bukan sama dengan 32.":
      "At temp 40 the fan turns off instead. Check if it's over 30, not equal to 32.",
    "Di suhu 40 kipasnya malah mati. Yang ditanyakan lebih dari 30, berapa pun panasnya.":
      "At temp 40 the fan turns off instead. Check if it's over 30, no matter how hot.",
    "Kipas Kakek": "Grandpa's fan",
    "Kipas Kakek menyala kalau suhunya lebih dari 30. Pas 30 masih mati.":
      "Grandpa's fan turns on when the temperature is over 30. At 30 it stays off.",
    "Tulis baris 2 supaya kipasnya menyala di suhu yang benar.":
      "Write line 2 so the fan turns on at the right temperature.",
    "Baris ini membuka cabang pertama. Bentuknya sama dengan baris 2 di “Beli yang mana?”: if, syarat di dalam ( ), lalu {.":
      "This line opens the first branch. Same shape as line 2 in “Which one to buy?”: if, condition inside ( ), then {.",
    "Syaratnya suhu > 30.": "The condition is suhu > 30.",
    "Adem.": "Nice and cool.",
    "Ganti suhunya, dan programnya memilih sendiri.":
      "Change the temperature, and the program chooses on its own.",

    // ZooTicket
    "Ada variabel umur": "Has variable umur",
    "Umur 10: 10000": "Age 10: 10000",
    "Umur 4: Gratis, umur 5: 10000": "Age 4: Gratis, age 5: 10000",
    "Umur 12: 10000, umur 13: 20000": "Age 12: 10000, age 13: 20000",
    "Umur 2, 8 dan 40 juga benar": "Ages 2, 8, and 40 also right",
    "Umurnya harus disimpan di variabel bernama umur, dibuat dengan let.":
      "Store the age in a variable named umur, declared with let.",
    "Benar untuk Dini, tapi semua umur jadi bayar 10000. Pilih dengan if.":
      "Works for Dini, but every age pays 10000. Use if to choose.",
    "Umur 4 dapat dua hasil, karena dua if diperiksa sendiri-sendiri. Sambung dengan else if.":
      "Age 4 gets two outputs because two separate ifs are both checked. Chain them with else if.",
    "Umur 5 jadi gratis, padahal yang gratis di bawah 5. Cek tanda <=.":
      "Age 5 gets in free, even though free is under 5. Check <=.",
    "Umur 12 masih bayar 10000. Cek tanda di umur < 12.":
      "Age 12 should still pay 10000. Check the sign in umur < 12.",
    "Umur 13 masih dapat harga anak. Tambahkan cabang untuk yang di atas 12.":
      "Age 13 still gets the child price. Add a branch for over 12.",
    "Tiket kebun binatang": "Zoo ticket",
    "Umur di bawah 5 gratis. Umur 5 sampai 12 bayar 10000. Di atas 12 bayar 20000.":
      "Under 5 is free. Ages 5 to 12 pay 10000. Over 12 pays 20000.",
    "Simpan umur Dini, 10, di variabel umur. Tampilkan Gratis, 10000 atau 20000 sesuai umurnya.":
      "Store Dini's age, 10, in umur. Print Gratis, 10000, or 20000 depending on the age.",
    "Ada tiga kemungkinan, jadi butuh if, else if, dan else.":
      "There are three possibilities, so you need if, else if, and else.",
    "Mulai dari umur < 5.": "Start with umur < 5.",
    "Berikutnya umur <= 12. Yang di bawah 5 sudah tertangkap di atas, jadi tidak perlu diperiksa lagi.":
      "Next is umur <= 12. Anyone under 5 was already caught above, so no need to check it again.",
    "Sisanya masuk ke else.": "Everyone else goes to else.",
    "Loketnya buka.": "Ticket booth's open!",
    "Satu program untuk semua umur, dan tiap umur cuma dapat satu harga.":
      "One program for every age, and each age gets just one price.",

    // teori-percabangan.tsx
    "if dan else": "if and else",
    "memeriksa syarat di dalam ( ). Kalau true, isi":
      "checks the condition inside ( ). If true, its",
    "miliknya jalan. Kalau false, isi": "body runs. If false, the",
    "milik": "body of",
    "yang jalan. Memilih seperti ini disebut":
      "runs. Choosing like this is called",
    "else tidak punya syarat. Ia menangkap semua yang tersisa.":
      "else has no condition. It catches everything else.",
    "Isi uang": "Value of uang",
    "10000 >= 12000 itu false. Yang jalan isi else.":
      "10000 >= 12000 is false. The else body runs.",
    "12000 >= 12000 itu true. Yang jalan isi if.":
      "12000 >= 12000 is true. The if body runs.",
    "Cabang pertama yang true": "First branch that's true",
    "menambah syarat lain. Program memeriksa dari atas, menjalankan cabang pertama yang syaratnya true, lalu melewati sisanya.":
      "adds another condition. The program checks from top to bottom, runs the first branch whose condition is true, and skips the rest.",
    "Taruh syarat yang paling ketat di atas. Kalau poin >= 50 diperiksa duluan, poin 120 dapat perak.":
      "Put the strictest condition at the top. If poin >= 50 is checked first, 120 points gets perak.",
    "Isi poin": "Value of poin",
    "emas. Syarat berikutnya tidak diperiksa.":
      "emas. The next condition isn't checked.",
    "perak. Syarat pertama false, yang kedua true.":
      "perak. First condition is false, second is true.",
    "coba lagi. Dua-duanya false.": "coba lagi. Both are false.",
    "Boleh tanpa else": "else is optional",
    "Tanpa": "Without",
    ", syarat yang false membuat isi": ", a false condition skips the",
    "dilewati, lalu program lanjut ke bawahnya.":
      "body, and the program continues below it.",
    "Isinya boleh beberapa baris, juga yang mengganti isi variabel. Dua if yang terpisah diperiksa dua-duanya.":
      "The body can have several lines, including updating variables. Two separate ifs are both checked.",
    "Di layar: Hemat, ya": "On screen: Hemat, ya",
    "Tidak ada yang tampil dari baris ini.":
      "Nothing prints from this line.",

    // branchQuestions
    "Huruf apa yang tampil di layar?": "Which letter prints on screen?",
    "syaratnya false, jadi isi else yang jalan":
      "the condition is false, so else runs",
    "Tulis huruf yang ditampilkan program ini.":
      "Write the letter this program prints.",
    "cabang pertama yang true, sisanya dilewati":
      "first true branch wins, the rest is skipped",
    "Berapa huruf yang tampil di layar?": "How many letters print on screen?",
    "dua": "two",
    "2huruf": "2letters",
    "duahuruf": "twoletters",
    "isi if dilewati, b dan c tetap tampil":
      "the if body is skipped, b and c still print",
    "Angka berapa yang tampil di layar?": "What number prints on screen?",
    "empat": "four",
    "dua if terpisah diperiksa dua-duanya":
      "two separate ifs are both checked",
  },
  patterns: [
    [/^(\d+) >= 100 sudah true, jadi baris 4 tidak diperiksa lagi\. Kurangi poinnya\.$/, "$1 >= 100 is already true, so line 4 isn't checked. Lower the points."],
    [/^(\d+) >= 50 masih false, jadi yang jalan isi else\. Tambah poinnya\.$/, "$1 >= 50 is still false, so else runs. Raise the points."],
    [/^Benar untuk 8000\. Dengan uang 2000, yang tampil (.+)\. Cek isi \{ \} milik if dan milik else\.$/, (_, shown) => {
      const out = shown === "tidak ada" ? "nothing" : shown.replace(/, lalu /g, ", then ");
      return `Right for 8000. With 2000, it shows ${out}. Check what's inside if's { } and else's { }.`;
    }],
    [/^Suhu (\d+): (.+)$/, "Temp $1: $2"],
    [/^Di suhu (\d+) layar (menampilkan .+|tidak menampilkan apa-apa)\. Harusnya (cuma )?(.+)\.$/, (_, temp, what, only, want) => {
      const shown = what === "tidak menampilkan apa-apa" ? "prints nothing" : `prints ${what.slice("menampilkan ".length).replace(/, lalu /g, ", then ")}`;
      return `At temp ${temp}, the screen ${shown}. It should be ${only ? "only " : ""}${want}.`;
    }],
    [/^Belum ada yang ditampilkan untuk umur (\d+)\.$/, "Nothing is printed for age $1 yet."],
    [/^Umur 4 disuruh bayar\. (.+) diperiksa duluan, dan umur 4 sudah masuk ke situ\. Periksa yang di bawah 5 dulu\.$/, "Age 4 is charged. $1 is checked first, and age 4 matches it. Check under 5 first."],
    [/^Umur 13 masih dapat harga anak, karena (.+) juga true untuk 13\.$/, "Age 13 still gets the child price because $1 is also true for 13."],
    [/^Umur (\d+) (menampilkan .+|tidak menampilkan apa-apa), harusnya (.+)\.$/, (_, age, what, want) => {
      const shown = what === "tidak menampilkan apa-apa" ? "prints nothing" : `prints ${what.slice("menampilkan ".length).replace(/, lalu /g, ", then ")}`;
      return `Age ${age} ${shown}; it should be ${want}.`;
    }],
    [/^Pilihannya sudah benar\. Tapi umur Dini 10, dan isi umur di programmu (.+)\.$/, "Your branches are right. But Dini is 10, and umur in your code is $1."],
  ],
};

export default pack;
