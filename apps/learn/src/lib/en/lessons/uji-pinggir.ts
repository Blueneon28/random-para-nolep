import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Fungsi ingat nilai dari panggilan sebelumnya": "A function remembers the value from the last call",
    "Tiap panggilan memakai nilai yang dikirim saat itu": "Each call uses the value passed in that time",
    "Array kosong menghasilkan 0": "An empty array gives 0",
    "Mengambil isi yang tidak ada menghasilkan undefined": "Taking an item that isn't there gives undefined",
    "Satu isi sama saja dengan kosong": "One item is the same as empty",
    "Kosong dan satu isi itu dua pinggir yang berbeda": "Empty and one item are two different edges",
    "Nilai awal 0 selalu aman": "Starting from 0 is always safe",
    "Kalau semua isinya di bawah nol, 0 menang padahal tidak ada": "If every item is below zero, 0 wins even though it isn't there",
    "28000. Benar.": "28000. Correct.",
    // LastOrder
    "Pesanan terakhir": "Last order",
    "terakhir mengambil isi paling belakang dari sebuah [array]. Baris 5 mengirim array kosong: tidak ada isinya di [indeks] mana pun.":
      "terakhir grabs the last item from an [array]. Line 5 passes an empty array: there's nothing at any [indeks].",
    "Tebak yang ditampilkan baris 5.": "Guess what line 5 prints.",
    "Tiap panggilan mendapat array-nya sendiri. Yang di baris 5 kosong.":
      "Each call gets its own array. The one on line 5 is empty.",
    "Length-nya memang 0, tapi yang dikembalikan isi di indeks length - 1.":
      "Its length is 0, sure, but it returns the item at index length - 1.",
    "Pas.": "Spot on.",
    "Length-nya 0, jadi yang diambil indeks -1. Di sana tidak ada isinya, dan hasilnya undefined.":
      "The length is 0, so it grabs index -1. Nothing is there, and the result is undefined.",

    // RightOnTheLine
    "Hasilnya 15000, dan itu benar: belum sampai 20000. Salahnya belum kelihatan.":
      "The result is 15000, which is right: it hasn't reached 20000 yet. The bug isn't visible yet.",
    "Hasilnya 28000, dan itu benar. Nilai yang jauh dari batas tidak membongkar apa-apa.":
      "The result is 28000, which is right. Values far from the boundary don't uncover anything.",
    "Hasilnya berbeda dari aturan": "The result differs from the rule",
    "Potongan belanja": "Shopping discount",
    "Nilai yang dicoba": "Values to try",
    "Aturan Bu Sri: belanja 20000 atau lebih dipotong 2000. Ada satu nilai di bawah ini yang hasilnya melanggar aturan itu.":
      "Bu Sri's rule: spend 20000 or more and get 2000 off. One of the values below gives a result that breaks that rule.",
    "Pilih nilai yang membongkar salahnya, lalu jalankan.":
      "Pick the value that exposes the bug, then run it.",
    "Hitung dulu hasil yang benar untuk tiap nilai, dari aturannya.":
      "First calculate the right result for each value based on the rule.",
    "Lihat tanda di baris 2. Nilai mana yang diperlakukan berbeda oleh > dan >=?":
      "Look at the sign on line 2. Which value do > and >= treat differently?",
    "Ketahuan.": "Caught it.",
    "20000 harusnya dipotong jadi 18000. Kodenya memakai":
      "20000 should be discounted to 18000. The code uses",
    ", jadi yang pas di batas tidak ikut. Harusnya":
      ", so the exact boundary value is left out. It should be",

    // EdgeTheory
    "Pilih ujinya": "Pick the test",

    // ThreeTests
    "Harusnya >= 3.": "Should be >= 3.",
    "0 barang ikut sampai ke sini, karena tidak ada if yang memeriksa 0.":
      "0 items reaches this line, because no if checks for 0.",
    "Tiga program Raka": "Raka's three programs",
    "Aturan ongkos kirim: 0 barang gratis karena tidak ada yang dikirim, 1 atau 2 barang 5000, dan 3 barang atau lebih gratis.":
      "Shipping rule: 0 items is free because nothing is shipped, 1 or 2 items cost 5000, and 3 or more items are free.",
    "Pilih tiga jumlah barang yang membongkar bug di ketiga program, lalu pencet “Uji ketiganya”.":
      "Pick three item counts that expose the bugs in all three programs, then tap “Test all three”.",
    "Uji ketiganya": "Test all three",
    "Di mana ongkosnya berubah? Itu batasnya.":
      "Where does the shipping fee change? That's the boundary.",
    "Ongkosnya berubah antara 2 dan 3. Coba dua-duanya.":
      "The fee changes between 2 and 3. Try both.",
    "Yang ketiga: nilai yang paling sering dilupakan.":
      "For the third one: the value people forget most often.",
    "Bug di program A ketahuan": "Bug in program A caught",
    "Bug di program B ketahuan": "Bug in program B caught",
    "Bug di program C ketahuan": "Bug in program C caught",
    "Tiga uji, tiga bug.": "Three tests, three bugs.",
    "0 menangkap yang lupa kosong. 2 dan 3 menangkap yang salah di batas.":
      "0 catches the one that forgot empty. 2 and 3 catch the ones wrong at the boundary.",
    "Program": "Program",
    "lolos, padahal ada bug-nya. Di": "slipped past with a bug still inside. At",
    "barang ketiga program benar.": "item(s), all three programs pass.",
    "Batasnya ada di antara 2 dan 3.": "The boundary is between 2 and 3.",
    "Nilai yang paling sering dilupakan belum kamu coba.":
      "You haven't tried the most commonly forgotten value yet.",
    "Lepas satu dulu untuk mengganti.": "Deselect one first to swap.",
    "Hasil uji": "Test results",
    "Barang": "Items",
    "sesuai": "matches",
    "Baris yang salah": "Buggy lines",
    "Jumlah barang yang diuji": "Item counts to test",
    "0 barang": "0 items",
    "1 barang": "1 item",
    "2 barang": "2 items",
    "3 barang": "3 items",
    "10 barang": "10 items",

    // NoOrders
    "Array kosong jadi kosong": "Empty array gives kosong",
    'Satu isi, ["teh"], jadi teh': 'One item, ["teh"], gives teh',
    'Dua isi, ["teh", "kopi"], jadi kopi': 'Two items, ["teh", "kopi"], gives kopi',
    "Sekarang semuanya jadi “kosong”, juga yang ada isinya. Pakai if.":
      "Now everything returns “kosong”, even non-empty arrays. Use an if.",
    "Sekarang semuanya jadi “kosong”, juga yang ada isinya. Syaratnya harus false kalau ada isinya.":
      "Now everything returns “kosong”, even non-empty arrays. The condition must be false when the array has items.",
    "Array yang isinya cuma teh ikut dianggap kosong. Yang kosong length-nya 0.":
      "An array with only teh in it is being treated as empty too. An empty array has length 0.",
    "Masih undefined. daftar dan [] itu dua array yang berbeda, walaupun sama-sama kosong. Periksa length-nya.":
      "Still undefined. daftar and [] are two different arrays, even though both are empty. Check its length.",
    "if-nya jalan, tapi fungsinya belum mengembalikan apa-apa di sana.":
      "The if ran, but the function didn't return anything there yet.",
    "Kalau belum ada pesanan": "When there are no orders yet",
    "Kalau belum ada pesanan, layar Bu Sri menampilkan undefined. Harusnya “kosong”.":
      "When there are no orders yet, Bu Sri's screen shows undefined. It should show “kosong”.",
    'Tulis di baris 2 supaya array kosong menghasilkan teks "kosong".':
      'Write on line 2 so an empty array returns the string "kosong".',
    "Array kosong length-nya berapa?": "What is the length of an empty array?",
    'Kalau daftar.length === 0, langsung return "kosong".':
      'If daftar.length === 0, immediately return "kosong".',
    "Aman.": "All good.",
    "Array kosong sekarang punya jawabannya sendiri, dan yang ada isinya jalan seperti biasa.":
      "Empty arrays now have their own answer, and non-empty ones work as usual.",

    // Fridge
    "Fungsinya harus bernama tertinggi, dibuat dengan function.":
      "The function must be named tertinggi, created with function.",
    "Fungsinya menampilkan, belum mengembalikan. Pakai return.":
      "The function is printing instead of returning. Use return.",
    "Yang kembali malah yang paling rendah.":
      "It's returning the lowest one instead.",
    "Yang kembali malah yang paling rendah. Cek arah tanda di if.":
      "It's returning the lowest one instead. Check the direction of the sign in your if.",
    "Yang kembali selalu isi pertama.": "It always returns the first item.",
    "return-nya ada di dalam": "The return is inside the",
    ", jadi fungsinya selesai sebelum semua isi diperiksa. Pindahkan ke bawah":
      ", so the function finishes before checking all items. Move it below",
    "Isi yang lain belum diperiksa.": "The other items haven't been checked yet.",
    "Untuk [-8, -20, -12] hasilnya 0, padahal 0 tidak ada di array-nya. Mulai dari isi pertama, bukan dari 0.":
      "For [-8, -20, -12] the result is 0, even though 0 isn't in the array. Start from the first item, not 0.",
    ", dan untuk satu isi loop itu tidak pernah jalan. Pindahkan ke bawah":
      ", and for a single item that loop never runs. Move it below",
    "Untuk array kosong hasilnya undefined. if-nya jalan, tapi belum mengembalikan apa-apa di sana.":
      "For an empty array the result is undefined. The if ran, but didn't return anything there yet.",
    "Untuk array kosong hasilnya undefined. Periksa length-nya di awal fungsi.":
      "For an empty array the result is undefined. Check its length at the start of the function.",
    "Kulkas Nenek": "Grandma's fridge",
    "Nenek mencatat suhu kulkasnya di sebuah array. Suhu di bawah nol ditulis dengan minus, misalnya -8, dan -8 lebih tinggi daripada -12.":
      "Grandma logs her fridge temperatures in an array. Below-zero temperatures are written with a minus, like -8, and -8 is higher than -12.",
    'Buat fungsi tertinggi yang menerima array itu dan mengembalikan suhu paling tinggi. Kalau array-nya kosong, kembalikan teks "kosong".':
      'Write a function tertinggi that takes that array and returns the highest temperature. If the array is empty, return the string "kosong".',
    "Tangani dulu array kosong, seperti di “Kalau belum ada pesanan”.":
      "Handle the empty array first, just like in “When there are no orders yet”.",
    "Simpan isi pertama: let tinggi = suhu[0];":
      "Save the first item: let tinggi = suhu[0];",
    "Di dalam loop, kalau suhu[i] > tinggi, ganti tinggi dengan suhu[i].":
      "Inside the loop, if suhu[i] > tinggi, replace tinggi with suhu[i].",
    "Sesudah loop, return tinggi;": "After the loop, return tinggi;",
    "Tahan di semua pinggir.": "Rock solid on every edge.",
    "Biasa, minus, satu isi, dan kosong. Fungsi seperti ini yang berani dipakai orang lain.":
      "Normal, negative, one item, and empty. That's the kind of function people can actually trust.",

    // Theory cards
    "Coba pinggirnya": "Test the edges",
    "Bug sering bersembunyi di nilai paling pinggir: kosong, cuma satu, nol, atau pas di batas. Nilai seperti ini namanya edge case.":
      "Bugs love to hide at the extreme values: empty, just one, zero, or right on the boundary. Values like these are called edge cases.",
    "Ada batas di aturannya? Coba tepat di batas, satu sebelum, dan satu sesudahnya.":
      "Is there a boundary in the rule? Test right on the boundary, one below, and one above.",
    "Aturan: 20000 atau lebih dipotong 2000. Kodenya memakai >":
      "Rule: 20000 or more gets 2000 off. The code uses >",
    "15000. Benar.": "15000. Correct.",
    "20000. Harusnya 18000.": "20000. Should be 18000.",
    "30000. Benar.": "30000. Correct.",

    "Tentukan jawabannya dulu": "Decide the answer first",
    "Sebelum menjalankan, tulis dulu hasil yang benar menurut aturannya. Kalau tidak, hasil yang salah gampang dianggap wajar.":
      "Before running the code, write down what the right answer should be based on the rule. Otherwise, a wrong result is easy to accept as normal.",
    "Hasil yang benar datang dari aturan, bukan dari programnya.":
      "The right result comes from the rule, not from the program.",
    "Pesanan terakhir dari array kosong": "Last order from an empty array",
    "Tanpa rencana": "Without a plan",
    "undefined. Hmm, mungkin memang begitu?":
      "undefined. Hmm, maybe that's just how it works?",
    "Dengan rencana": "With a plan",
    "Harusnya “kosong”, tapi tampil undefined. Berarti salah.":
      "Should be “kosong”, but it printed undefined. So it's a bug.",

    "Yang perlu dicoba": "What to test",
    "Untuk array: kosong, satu isi, lalu beberapa isi. Untuk angka: 0, pas di batas, dan yang paling besar yang mungkin dikirim.":
      "For arrays: empty, one item, then multiple items. For numbers: 0, right on the boundary, and the largest value likely to be passed.",
    "Satu contoh biasa ditambah semua pinggirnya lebih berguna daripada sepuluh contoh biasa.":
      "One normal example plus all the edges is way more useful than ten normal examples.",
    "Yang dikirim": "Input passed",
    "Biasa.": "Normal.",
    "Pinggir: cuma satu.": "Edge: just one.",
    "Pinggir: kosong.": "Edge: empty.",

    // Recall questions
    "Aturannya umur 12 atau lebih bayar 5000. Umur berapa yang hasilnya salah?":
      "The rule says age 12 or older pays 5000. Which age gives the wrong result?",
    duabelas: "twelve",
    "12tahun": "12years",
    umur12: "age12",
    umurduabelas: "agetwelve",
    "pas di batas": "right on the boundary",
    "Apa yang tampil di layar?": "What prints on the screen?",
    "array kosong tidak punya isi": "empty array has no items",
    "Berapa kali hai tampil di layar?": "How many times does hai print on the screen?",
    nol: "zero",
    "0kali": "0times",
    nolkali: "zerotimes",
    tidakpernah: "never",
    "loop di array kosong tidak pernah jalan": "loop on an empty array never runs",
  },
  patterns: [
    [/^Coba (\d+)$/, "Try $1"],
    [/^Bug di program ([A-C]) ketahuan$/, "Bug in program $1 caught"],
    [/^([A-C]) dan ([A-C])$/, "$1 and $2"],
    [/^([A-C]) dan ([A-C]) dan ([A-C])$/, "$1, $2, and $3"],
    [/^1 dan 10$/, "1 and 10"],
    [/^harusnya (\d+)$/, "should be $1"],
    [/^Sudah (\d+)\. Lepas satu dulu untuk mengganti\.$/, "$1 selected. Deselect one first to swap."],
    [/^Dipilih (\d+) dari (\d+)\. Hasil ujinya muncul di sini\.$/, "Picked $1 of $2. Test results will appear here."],
    [/^(\d+) barang$/, "$1 items"],
    [/^Untuk (.+) hasilnya (.+), harusnya (.+)\.$/, "For $1 the result is $2, expected $3."],
  ],
};

export default pack;
