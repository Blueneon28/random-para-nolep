import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    ">= artinya kurang dari atau sama dengan": ">= means less than or equal to",
    ">= menanyakan apakah yang kiri lebih dari atau sama dengan yang kanan": ">= asks whether the left is greater than or equal to the right",
    "Perbandingan ditampilkan apa adanya": "A comparison is shown as written",
    "Perbandingan dihitung dulu. Hasilnya true atau false": "A comparison is worked out first. The result is true or false",
    "cukup ikut berubah waktu uang bertambah": "cukup changes along when uang goes up",
    "cukup menyimpan jawaban waktu barisnya jalan": "cukup keeps the answer from when its line ran",
    "Satu = menanyakan apakah sama": "A single = asks whether things are equal",
    "Satu = mengisi. Untuk menanyakan, pakai ===": "A single = assigns. To ask, use ===",
    "Cukup menulis hasilnya di kode": "Just writing the result in the code is enough",
    "Kalau nilai awalnya berubah, program harus mengecek lagi sendiri": "If the starting value changes, the program has to check again by itself",
    // Enough
    "Es buah 12000": "Fruit punch for 12000",
    "Tanda >= artinya lebih dari atau sama dengan. Baris 3 menanyakan apakah uang >= harga. Kalau benar hasilnya true, kalau salah hasilnya false.":
      ">= means greater than or equal to. Line 3 asks whether uang >= harga. If true, the result is true; if false, the result is false.",
    "Tebak yang muncul di layar.": "Guess what appears on screen.",
    "Itu benar kalau uangnya 12000 atau lebih. Uang Dini baru 10000.":
      "That's true if the money is 12000 or more. Dini only has 10000.",
    "Pertanyaannya dijawab dulu, dan yang tampil jawabannya.":
      "The question is evaluated first, and only the answer is shown.",
    "Pas.": "Spot on.",
    "10000 kurang dari 12000, jadi jawabannya false.":
      "10000 is less than 12000, so the answer is false.",

    // SIGNS & ExactlyEnough
    "kurang dari": "less than",
    "Terbalik. Yang dapat true malah uang yang kurang.":
      "Flipped. The amounts that aren't enough got true instead.",
    "kurang dari atau sama dengan": "less than or equal to",
    "12000 sudah benar, tapi 10000 dapat true dan 15000 dapat false. Arah tandanya terbalik.":
      "12000 is right, but 10000 gets true and 15000 gets false. The sign is pointing the wrong way.",
    "lebih dari": "greater than",
    "12000 masih false, padahal uangnya pas. Tanda > tidak menghitung yang sama.":
      "12000 is still false, even though it's the exact amount. > doesn't include equal values.",
    "lebih dari atau sama dengan": "greater than or equal to",
    "sama dengan": "equal to",
    "Cuma uang yang pas yang dapat true. 15000 juga cukup.":
      "Only the exact amount gets true. 15000 is enough too.",
    "10000 jadi false": "10000 gives false",
    "12000 jadi true": "12000 gives true",
    "15000 jadi true": "15000 gives true",
    "Uang pas juga cukup": "Exact change is enough too",
    "Tanda di ketiga baris": "Sign on all three lines",
    "Pakai": "Use",
    "Tiga orang mau membeli es buah. Uangnya 10000, 12000 dan 15000. Uang yang pas juga cukup.":
      "Three people want to buy fruit punch. They have 10000, 12000, and 15000. Exact change is enough too.",
    "Pilih tanda yang menampilkan true untuk semua uang yang cukup, dan false untuk yang kurang. Lalu jalankan.":
      "Pick the sign that prints true for every amount that's enough, and false when it's short. Then press Run.",
    "Yang harus true ada dua: 12000 dan 15000.":
      "Two amounts should be true: 12000 and 15000.",
    "15000 lebih dari harga, dan 12000 sama dengan harga. Cari tanda yang artinya mencakup keduanya.":
      "15000 is greater than harga, and 12000 is equal to harga. Find the sign that covers both.",
    "12000 itu true, karena yang sama juga dihitung.":
      "12000 is true, because equal values count too.",

    // CompareTheory
    "Susun program": "Build the program",

    // FromGrandma
    "Keempat baris terpakai": "All four lines used",
    "Layar menampilkan true": "Screen prints true",
    "Masih ada baris yang belum dipakai.": "There are still unused lines.",
    "Uangnya dicek waktu masih 10000. Hasil yang sudah disimpan di cukup tidak berubah lagi.":
      "The money was checked while it was still 10000. The result already stored in cukup doesn't update.",
    "Tambahan dari Nenek": "Extra from Grandma",
    "Uang Dini 10000, lalu Nenek menambah 5000. Es buahnya 12000.":
      "Dini has 10000, then Grandma adds 5000. The fruit punch costs 12000.",
    "Ketuk barisnya sampai layar menampilkan true, lalu jalankan.":
      "Tap the lines in order until the screen prints true, then press Run.",
    "cukup diisi sekali, waktu barisnya jalan.":
      "cukup is filled once, when its line runs.",
    "Tambah uangnya dulu, baru cek.": "Add the money first, then check.",
    "Waktu dicek, uangnya sudah 15000.":
      "When it was checked, she already had 15000.",

    // LockedBox
    "Ketikan yang benar jadi true": "Correct entry gives true",
    "Ketikan yang salah jadi false": "Wrong entry gives false",
    "Tetap benar kalau pin diganti": "Still works if pin changes",
    "Belum ada yang ditampilkan. Tambahkan console.log.":
      "Nothing printed yet. Add console.log.",
    "Karena ada tanda kutipnya, itu jadi teks. Lepas kutipnya.":
      "With quotes around it, that's text. Remove the quotes.",
    "Yang tampil isi variabelnya. Tulis pertanyaannya: apakah keduanya sama?":
      "That prints the variable's value. Write the question: are they equal?",
    "Ketikan 1111 juga dapat true. Bandingkan ketikan dengan pin.":
      "Entry 1111 also gets true. Compare ketikan with pin.",
    "Ketikan 9999 juga dapat true, karena lebih besar dari pin. Pakai tanda yang cuma menerima nilai yang sama.":
      "Entry 9999 also gets true because it's greater than pin. Use the sign that only accepts equal values.",
    "Ketikan 1111 juga dapat true, karena lebih kecil dari pin. Pakai tanda yang cuma menerima nilai yang sama.":
      "Entry 1111 also gets true because it's less than pin. Use the sign that only accepts equal values.",
    "Benar untuk pin ini. Kalau pin diganti 1111, kotaknya tidak bisa dibuka. Pakai variabel pin.":
      "Works for this pin. If pin changes to 1111, the box won't open. Use the variable pin.",
    "PIN kotak Raka": "Raka's box PIN",
    "Kotak Raka cuma boleh dibuka kalau ketikan sama dengan pin.":
      "Raka's box should only open if ketikan equals pin.",
    "Tulis satu baris yang menampilkan true kalau keduanya sama, dan false kalau berbeda.":
      "Write one line that prints true if they match, and false if they don't.",
    "Yang ditanyakan sama atau tidak, bukan lebih besar atau lebih kecil.":
      "Ask whether they're equal, not greater or less.",
    "Tandanya tiga: ===.": "Three signs: ===.",
    "Terkunci dengan benar.": "Locked properly.",
    "Cuma ketikan yang sama persis yang dapat true.":
      "Only an exact match gets true.",

    // LevelUp
    "Layar: true": "Screen: true",
    "1 bintang: false": "1 star: false",
    "5 bintang: true": "5 stars: true",
    "Skor awal 50: false": "Starting skor 50: false",
    "Namanya harus skor dan bintang, dibuat dengan let.":
      "The variables must be named skor and bintang, declared with let.",
    "bintang itu banyaknya bintang, jadi isinya 2. Biarkan program yang mengalikan dengan 10.":
      "bintang is the number of stars, so set it to 2. Let the program multiply by 10.",
    "Moci mengambil 2 bintang, jadi isi bintang 2.":
      "Moci collected 2 stars, so set bintang to 2.",
    "Skor awalnya 80. Biarkan program yang menambahkan bintangnya.":
      "The starting score is 80. Let the program add the stars.",
    "Skor awal Moci 80, jadi isi skor 80.":
      "Moci's starting score is 80, so set skor to 80.",
    "Itu skornya. Yang ditanya, apakah sudah paling sedikit 100?":
      "That's the score. The question is whether it's at least 100.",
    "Skornya pas 100, dan itu sudah cukup. Cek tanda >=.":
      "The score is exactly 100, and that's enough. Check the >= sign.",
    "Skornya pas 100, dan itu sudah cukup, tapi hasilnya masih false. Batasnya 100.":
      "The score is exactly 100, and that's enough, yet the result is still false. The threshold is 100.",
    "Terbalik. Kalau bintangnya 1, skornya baru 90, tapi hasilnya malah true.":
      "Flipped. With 1 star, the score is only 90, yet the result is true.",
    "Tambahan dari bintangnya belum terhitung. Tiap bintang menambah 10.":
      "The bonus from stars isn't added yet. Each star adds 10.",
    "Kalau bintangnya 5, hasilnya masih false. Cek tambahannya: tiap bintang menambah 10.":
      "With 5 stars, the result is still false. Check the bonus: each star adds 10.",
    "Kalau skornya kurang dari 100, layarnya kosong. Harusnya false.":
      "When the score is under 100, the screen is blank. It should print false.",
    "Kalau skornya 130, hasilnya malah false. Lebih dari 100 juga naik level.":
      "When the score is 130, it gives false instead. Over 100 levels up too.",
    "Kalau skor awalnya 50, skornya baru 70, tapi hasilnya tetap true. Hitung juga dari skor.":
      "When starting skor is 50, the total is only 70, yet the result is still true. Use skor in your calculation too.",
    "Moci naik level": "Moci levels up",
    "Skor Moci 80, lalu ia mengambil 2 bintang. Tiap bintang menambah 10.":
      "Moci's score is 80, then she grabs 2 stars. Each star adds 10.",
    "Simpan di variabel skor dan bintang. Tampilkan true kalau skornya paling sedikit 100, false kalau belum.":
      "Store them in skor and bintang. Print true if the score is at least 100, and false if not.",
    "Mulai dari dua baris let, untuk skor dan bintang.":
      "Start with two let lines, for skor and bintang.",
    "Skor barunya skor + bintang * 10.":
      "The new score is skor + bintang * 10.",
    "“Paling sedikit 100” berarti 100 juga boleh, jadi tandanya >=.":
      "“At least 100” means 100 counts too, so use >=.",
    "Naik level.": "Level up!",
    "Skornya dihitung dulu, baru dibandingkan dengan 100.":
      "The score is calculated first, then compared to 100.",

    // teori-banding.tsx
    "true atau false": "true or false",
    "Hasil perbandingan selalu true atau false. Tipe untuk dua nilai itu disebut":
      "A comparison always gives true or false. The type for those two values is called",
    "true dan false ditulis tanpa tanda kutip, huruf kecil semua. Hasilnya bisa disimpan di variabel, seperti angka.":
      "Write true and false without quotes, all lowercase. You can store the result in a variable, just like a number.",
    "Isi cukup, kalau uangnya": "Value of cukup when money is",
    "uang 10000": "money is 10000",
    "uang 12000": "money is 12000",
    "uang 15000": "money is 15000",
    "Yang pas dihitung atau tidak": "Does equal count?",
    "artinya kurang dari, dan": "means less than, and",
    "artinya lebih dari. Tambahkan = di belakangnya kalau nilai yang sama juga dihitung.":
      "means greater than. Add = at the end if equal values should count too.",
    "Urutannya >= dan <=, dengan = di belakang. Hitungan di kedua sisi dikerjakan dulu, baru dibandingkan.":
      "Write >= and <= with = at the end. Math on both sides runs first, then they're compared.",
    "Kalau nilainya sama": "When values are equal",
    "Mengisi atau menanyakan": "Assigning or asking",
    "Satu tanda = mengisi variabel. Tiga tanda,":
      "A single = assigns a variable. Three signs,",
    ", menanyakan apakah dua nilai sama, termasuk tipenya.":
      ", ask whether two values are equal, including their type.",
    "Menanyakan tidak mengubah isi variabelnya. Teks juga bisa dibandingkan, dan huruf besar kecilnya dibedakan.":
      "Asking doesn't change the variable's value. Text can be compared too, and uppercase vs. lowercase matters.",
    "Artinya": "Meaning",
    "Isi skor diganti jadi 10.": "Updates skor to 10.",
    "Apakah isi skor 10? Hasilnya true atau false.":
      "Is skor equal to 10? Gives true or false.",
    "false. Yang kiri teks, yang kanan angka.":
      "false. The left side is text, the right side is a number.",
    "true. Teksnya sama persis.": "true. The text matches exactly.",

    // compareQuestions
    "Apa yang tampil di layar?": "What prints on screen?",
    "yang sama juga dihitung": "equal values count too",
    "Tulis yang ditampilkan program ini.": "Write what this program prints.",
    "teks dan angka beda tipe": "text and numbers are different types",
    "Berapa isi x di akhir program?": "What is x at the end of the program?",
    "tiga": "three",
    "menanyakan tidak mengubah isinya": "asking doesn't change its value",
    "Apa nama tipe untuk true dan false?":
      "What is the type name for true and false?",
    "tipe untuk true dan false": "the type for true and false",
  },
  patterns: [
    [/^Layar menampilkan (.+), harusnya true\.$/, "The screen prints $1, should be true."],
    [/^Cara menghitungnya sudah benar, tapi (.+)$/, "Your calculation is right, except $1"],
    [/^Kalau bintangnya 1, skornya baru 90, tapi hasilnya tetap true\. (.+)$/, (_, tail) => {
      const map: Record<string, string> = {
        "Cek arah tandanya.": "Check which way the sign points.",
        "Hitung juga dari bintang.": "Include bintang in your calculation too.",
        "Cek hitungannya: tiap bintang menambah 10, dan batasnya 100.":
          "Check your math: each star adds 10, and the threshold is 100.",
      };
      return `With 1 star, the score is only 90, yet the result is still true. ${map[tail] ?? tail}`;
    }],
  ],
};

export default pack;
