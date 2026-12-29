import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Satu syarat yang terpenuhi sudah cukup": "One condition being met is enough",
    "Untuk &&, semua syarat harus true": "For &&, every condition has to be true",
    "Kedua nilainya ditampilkan": "Both values are shown",
    "&& menggabungkannya jadi satu true atau false": "&& combines them into a single true or false",
    "Benar untuk satu keadaan berarti aturannya benar": "Right in one situation means the rule is right",
    "Coba semua keadaan, juga waktu salah satu syaratnya gagal": "Try every situation, including when one of the conditions fails",
    "“110 sampai 150” bisa ditulis dengan ||, atau disingkat 110 <= tinggi <= 150": "“110 to 150” can be written with ||, or shortened to 110 <= tinggi <= 150",
    "Dua perbandingan lengkap, digabung dengan &&": "Two complete comparisons, joined with &&",
    "Perbandingannya cukup ditulis sekali": "The comparison only needs to be written once",
    "Tiap sisi || butuh perbandingan yang lengkap": "Each side of || needs a complete comparison",
    "&& dan || dikerjakan sesuai maksud kalimatnya": "&& and || run the way the sentence means them",
    "( ) menentukan mana yang digabung dulu": "( ) decides which ones are combined first",
    // MayPlay
    "PR sudah, kamar belum": "Homework done, room messy",
    "PR Raka sudah selesai, tapi kamarnya belum rapi. Tanda && artinya “dan”. Hasilnya true cuma kalau kedua sisinya true.":
      "Raka's homework is done, but his room isn't tidy yet. && means “and”. The result is true only when both sides are true.",
    "Tebak yang muncul di layar.": "Guess what appears on screen.",
    "PR-nya memang selesai, tapi rapi masih false. Untuk &&, dua-duanya harus true.":
      "Homework is done, yes, but rapi is still false. For &&, both must be true.",
    "Dua nilai itu digabung jadi satu jawaban.":
      "Those two values combine into a single answer.",
    "Pas.": "Spot on.",
    "Satu syarat belum terpenuhi, jadi hasilnya false.":
      "One condition isn't met, so the result is false.",

    // CashOrCoupon
    "Layar menampilkan false": "Screen prints false",
    "Masih true. Punya dua-duanya juga boleh.":
      "Still true. Having both works too.",
    "Tunai atau kupon": "Cash or coupon",
    "Isi variabel": "Variable values",
    "Es teh bisa dibayar dengan uang tunai atau kupon. Tanda || artinya “atau”. Hasilnya true kalau paling sedikit satu sisinya true.":
      "Iced tea can be paid for with cash or a coupon. || means “or”. The result is true if at least one side is true.",
    "Ubah isinya sampai layar menampilkan false, lalu jalankan.":
      "Change the values until the screen prints false, then press Run.",
    "Selama masih ada satu sisi yang true, hasilnya true.":
      "As long as at least one side is true, the result is true.",
    "Tidak bisa bayar.": "Can't pay.",
    "Hasilnya false cuma kalau dua-duanya false.":
      "The result is false only when both are false.",

    // JoinTheory
    "Pilih barisnya": "Pick the line",

    // IntoTheKitchen
    "Ini mengizinkan Moci justru waktu lantainya basah. Yang diminta kebalikan dari basah.":
      "This lets Moci in specifically when the floor is wet. You want the opposite of basah.",
    "Hasil yang ini true, tapi waktu lantainya basah Moci juga boleh masuk. Aturannya memakai “dan”.":
      "This gives true, but Moci would also be allowed in when the floor is wet. The rule uses “and”.",
    "!nenek berarti Nenek tidak ada. Padahal Nenek harus ada.":
      "!nenek means Grandma isn't there. But Grandma has to be there.",
    "Nenek ada, lantai kering: true": "Grandma there, floor dry: true",
    "Nenek ada, lantai basah: false": "Grandma there, floor wet: false",
    "Nenek pergi: false": "Grandma away: false",
    "Moci ke dapur": "Moci in the kitchen",
    "Isi baris 3": "Line 3 option",
    "Moci boleh masuk dapur kalau Nenek ada dan lantainya tidak basah. nenek berisi true kalau Nenek ada, dan basah berisi true kalau lantainya basah.":
      "Moci can enter the kitchen if Grandma is there and the floor isn't wet. nenek is true when Grandma is there, and basah is true when the floor is wet.",
    "Pilih baris 3 yang cocok dengan aturan itu, lalu jalankan.":
      "Pick the line 3 that matches that rule, then press Run.",
    "Aturannya memakai kata “dan”, jadi dua-duanya harus terpenuhi.":
      "The rule uses “and”, so both conditions must hold.",
    "Isi basah harus dibalik dulu.":
      "The value of basah needs to be flipped first.",
    "Cocok.": "Nice match.",
    "!basah berarti lantainya tidak basah, dan && meminta Nenek juga ada.":
      "!basah means the floor isn't wet, and && requires Grandma to be there too.",

    // LittleTrain
    "110, 120 dan 150 boleh naik": "110, 120, and 150 can ride",
    "100 tidak boleh": "100 can't",
    "170 tidak boleh": "170 can't",
    "Belum ada yang ditampilkan. Tambahkan console.log.":
      "Nothing printed yet. Add console.log.",
    "Hasilnya selalu true, karena tinggi belum dipakai. Bandingkan tinggi dengan 110 dan dengan 150.":
      "The result is always true because tinggi isn't used yet. Compare tinggi with 110 and with 150.",
    "100 dan 170 ikut boleh naik. Dua syaratnya harus terpenuhi bersamaan, jadi pakai &&, dan tulis tinggi di kedua perbandingannya.":
      "100 and 170 get to ride too. Both conditions must hold at the same time, so use && and write tinggi in both comparisons.",
    "170 ikut boleh naik. Batas atasnya belum dicek dengan benar.":
      "170 gets to ride too. The upper limit isn't checked properly yet.",
    "100 ikut boleh naik. Batas bawahnya belum dicek dengan benar.":
      "100 gets to ride too. The lower limit isn't checked properly yet.",
    "Yang tingginya pas di batas belum boleh naik. Cek tanda >= dan <=.":
      "Someone right on the boundary can't ride yet. Check >= and <=.",
    "Kereta mini": "Mini train",
    "Kereta mini cuma untuk tinggi 110 sampai 150. Yang tingginya pas 110 atau pas 150 juga boleh naik.":
      "The mini train is only for heights 110 to 150. Exactly 110 or 150 can ride too.",
    "Tulis satu baris yang menampilkan true kalau tingginya boleh naik, dan false kalau tidak.":
      "Write one line that prints true if that height can ride, and false if not.",
    "Ada dua syarat: paling sedikit 110, dan paling banyak 150.":
      "There are two conditions: at least 110, and at most 150.",
    "Tulis tinggi dua kali, satu untuk tiap syarat.":
      "Write tinggi twice, once for each condition.",
    "Aman.": "All set.",
    "Dua batas, dan dua-duanya harus terpenuhi.":
      "Two limits, and both have to be met.",

    // MovieNight
    "PR belum selesai: false": "Homework unfinished: false",
    "Namanya harus hari dan pr, dibuat dengan let.":
      "The variables must be named hari and pr, declared with let.",
    "Kalau harinya Senin, layar menampilkan Senin. Bandingkan hari dengan Sabtu dan Minggu, pakai ===.":
      "When hari is Senin, the screen prints Senin. Compare hari with Sabtu and Minggu using ===.",
    "Kalau harinya Senin, layar malah menampilkan Minggu. Tulis perbandingan yang lengkap di kedua sisi ||.":
      "When hari is Senin, the screen prints Minggu instead. Write a full comparison on both sides of ||.",
    "Variabel hari belum dipakai. Bandingkan isinya dengan Sabtu dan Minggu.":
      "The variable hari isn't used yet. Compare it with Sabtu and Minggu.",
    "Harinya tidak bisa Sabtu dan Minggu sekaligus. Untuk harinya pakai ||.":
      "The day can't be Sabtu and Minggu at the same time. Use || for the day.",
    "Di program ini pr dibandingkan dengan teks. Isi pr itu true tanpa tanda kutip, jadi cukup tulis pr.":
      "Your code compares pr to text. pr holds true without quotes, so just write pr.",
    "Hari Sabtu dengan PR selesai hasilnya masih false. Harusnya true.":
      "Sabtu with homework done still gives false. It should be true.",
    "Hari Sabtu dengan PR selesai hasilnya masih false. Cek tulisan harinya, termasuk huruf besarnya.":
      "Sabtu with homework done still gives false. Check how the day is spelled, including capitalization.",
    "Hari Senin ikut boleh. Bandingkan hari dengan Sabtu dan Minggu, pakai ===.":
      "Senin gets through too. Compare hari with Sabtu and Minggu using ===.",
    "Hari Senin ikut boleh. Harinya wajib dicek juga, jadi gabungkan dengan &&.":
      "Senin gets through too. The day must be checked too, so combine them with &&.",
    "Hari Senin ikut boleh. Yang boleh cuma Sabtu dan Minggu.":
      "Senin gets through too. Only Sabtu and Minggu are allowed.",
    "Hari Minggu belum boleh. Tulis perbandingan yang lengkap di kedua sisi ||, masing-masing dengan hari ===.":
      "Minggu isn't allowed yet. Write a full comparison on both sides of ||, each with hari ===.",
    "Hari Minggu dengan PR selesai hasilnya masih false. Harusnya true.":
      "Minggu with homework done still gives false. It should be true.",
    "Hari Minggu belum boleh. Tulisannya harus Minggu, dengan M besar.":
      "Minggu isn't allowed yet. It must be spelled Minggu with a capital M.",
    "Hari Minggu belum dihitung. Tambahkan dengan ||.":
      "Minggu isn't included yet. Add it with ||.",
    "Tanpa PR pun masih boleh. PR-nya wajib, jadi gabungkan dengan &&.":
      "It still passes without homework. Homework is required, so combine with &&.",
    "Dini mau nonton": "Dini wants to watch a movie",
    "Dini boleh nonton Sabtu atau Minggu, asal PR-nya sudah selesai.":
      "Dini can watch a movie on Sabtu or Minggu, as long as her homework is done.",
    'Buat hari berisi "Sabtu" dan pr berisi true. Tampilkan true kalau Dini boleh nonton, false kalau tidak.':
      'Set hari to "Sabtu" and pr to true. Print true if Dini can watch a movie, and false if not.',
    'Harinya punya dua pilihan: hari === "Sabtu" || hari === "Minggu".':
      'The day has two options: hari === "Sabtu" || hari === "Minggu".',
    "Bungkus dua pilihan hari itu dengan ( ).":
      "Wrap both day options in ( ).",
    "PR-nya wajib, jadi pr && di depan kurungnya.":
      "Homework is required, so put pr && before the parentheses.",
    "Aturannya lengkap.": "Complete rule!",
    "Harinya boleh salah satu, tapi PR-nya wajib.":
      "Either day works, but homework is a must.",

    // teori-gabung-syarat.tsx
    "&& artinya dan": "&& means and",
    "Tiap hal yang harus dipenuhi disebut syarat.":
      "Each rule that must be met is called a condition.",
    "menggabungkan dua syarat, dan hasilnya true cuma kalau dua-duanya true.":
      "combines two conditions, and gives true only when both are true.",
    "Tulis perbandingan yang lengkap di kedua sisi. Nama variabelnya ditulis lagi.":
      "Write a full comparison on both sides. Write the variable name again.",
    "Hasil &&": "&& results",
    "|| artinya atau": "|| means or",
    "Hasil": "The result of",
    "true kalau paling sedikit satu sisinya true. Kalau dua-duanya true, hasilnya juga true.":
      "is true if at least one side is true. If both are true, it's true too.",
    "Kalau && dan || dicampur, bungkus yang harus digabung dulu dengan ( ).":
      "When mixing && and ||, wrap the part to evaluate first in ( ).",
    "Hasil ||": "|| results",
    "! artinya bukan": "! means not",
    "membalik jawaban. true jadi false, dan false jadi true.":
      "flips the answer. true becomes false, and false becomes true.",
    "! ditulis tepat di depan yang dibalik. Untuk membalik perbandingan, bungkus dulu dengan ( ).":
      "Put ! right before what you want to flip. To flip a comparison, wrap it in ( ) first.",
    "Hasil !": "! results",

    // joinQuestions
    "Apa yang tampil di layar?": "What prints on screen?",
    "dua-duanya true juga boleh": "both being true works too",
    "Tulis yang ditampilkan program ini.": "Write what this program prints.",
    "true yang dibalik": "true flipped",
    "n diisi bilangan bulat. Berapa isi n paling besar yang masih menampilkan true?":
      "n is a whole number. What is the largest value of n that still prints true?",
    "lima": "five",
    "kedua syarat harus true, dan 6 < 6 itu false":
      "both conditions must be true, and 6 < 6 is false",
    "Tulis tanda untuk “dan” di antara dua syarat.":
      "Write the symbol for “and” between two conditions.",
    "menggabungkan dua syarat yang wajib": "combines two required conditions",
  },
  patterns: [
    [/^Masih true, karena (.+) masih true\. Satu sisi sudah cukup\.$/, "Still true, because $1 is still true. One side is enough."],
    [/^Ganti (.+) jadi (true|false)$/, "Set $1 to $2"],
    [/^Layar menampilkan (.+), harusnya true\.$/, "The screen prints $1, should be true."],
    [/^Kalau tingginya (\d+), layarnya kosong\. Harusnya false\.$/, "When height is $1, the screen is blank. It should print false."],
    [/^Yang tingginya (\d+) belum boleh naik\. Batasnya 110 sampai 150, dan dua-duanya ikut boleh\.$/, "Height $1 can't ride yet. The range is 110 to 150, both inclusive."],
    [/^Tanpa PR pun masih boleh di hari (.+)\. Bungkus dua pilihan harinya dengan \( \), supaya && berlaku untuk keduanya\.$/, "Even without homework, $1 still passes. Wrap both day choices in ( ) so && applies to both."],
    [/^Hari Senin ikut boleh, karena "(.+)" belum dibandingkan dengan apa pun\. Tulis hari === lagi di depannya\.$/, 'Senin gets through too, because "$1" isn\'t compared to anything yet. Write hari === before it too.'],
    [/^Untuk hari (\S+) dengan PR (selesai|belum selesai), hasilnya (.+)\. Harusnya (.+)\.$/, (_, day, hw, got, want) =>
      `For ${day} with homework ${hw === "selesai" ? "done" : "not done"}, the result is ${got === "kosong" ? "blank" : got}. It should be ${want}.`],
    [/^Aturannya sudah benar, tapi (.+)$/, "Your rule is right, except $1"],
  ],
};

export default pack;
