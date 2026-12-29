import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Langkahnya jalan waktu dibuat": "The steps run when they're created",
    "Dibuat cuma menyimpan. Jalannya waktu dipanggil": "Creating only stores them. They run when called",
    "Langkah yang disimpan jalan di akhir program": "Stored steps run at the end of the program",
    "Tanpa dipanggil, ia tidak jalan sama sekali": "If it's never called, it never runs",
    "Menulis ulang isinya sama saja dengan memanggil": "Rewriting the body is the same as calling it",
    "Memanggil membuat semuanya ikut berubah waktu fungsinya diganti": "With calls, everything updates when the function changes",
    "Namanya ada, tapi belum dipanggil. Tambahkan ( ) sesudah bintang.": "The name is there, but it isn't called yet. Add ( ) after bintang.",
    // NotCalled
    "Halo, Moci!": "Hello, Moci!",
    "Baris 1 sampai 3 membuat [fungsi] sapa, yaitu satu langkah yang disimpan dengan nama itu. Langkahnya baru jalan kalau namanya dipanggil dengan menulis sapa();":
      "Lines 1 to 3 create the [fungsi] sapa: a step saved under that name. It only runs when called by writing sapa();",
    "Tebak yang muncul di layar.": "Guess what appears on screen.",
    "Halo, Moci!, lalu Selesai": "Halo, Moci!, then Selesai",
    "Baris 1 sampai 3 cuma menyimpan langkahnya. Cari baris sapa(); di program ini. Tidak ada.":
      "Lines 1 to 3 only save the step. Look for a sapa(); line in this program. There isn't one.",
    "Selesai, lalu Halo, Moci!": "Selesai, then Halo, Moci!",
    "Langkah yang disimpan tidak jalan sendiri di akhir. Ia menunggu dipanggil.":
      "Saved steps don't run automatically at the end. They wait to be called.",
    "Pas.": "Spot on.",
    "sapa sudah dibuat, tapi belum pernah dipanggil.":
      "sapa has been created, but never called.",

    // ThreeGreetings
    "Yang disapa Nenek": "Greets Nenek",
    "Tampil 3 kali": "Prints 3 times",
    "Tambah satu": "Add one",
    "Hapus satu": "Remove one",
    "Tiga salam": "Three greetings",
    "Yang bisa diubah": "What you can change",
    "Tiap salam(); menjalankan isi fungsi salam.":
      "Each salam(); runs the body of function salam.",
    "Buat layar menampilkan “Halo, Nenek!” tiga kali, lalu jalankan.":
      "Make the screen print “Halo, Nenek!” three times, then press Run.",
    "Satu salam(); sama dengan satu salam di layar.":
      "One salam(); equals one greeting on screen.",
    "Tiga salam, satu perubahan.": "Three greetings, one edit.",
    "Namanya cuma kamu ganti di satu tempat, dan ketiganya ikut.":
      "You only changed the name in one spot, and all three updated.",

    // MakeFunctionTheory
    "Susun program": "Build the program",

    // Birthday
    "Keenam baris terpakai": "All six lines used",
    "Layar: Selamat ulang tahun, Tiup lilinnya, Selamat ulang tahun":
      "Screen: Selamat ulang tahun, Tiup lilinnya, Selamat ulang tahun",
    "Masih ada baris yang belum dipakai.": "There are still unused lines.",
    "lagu memanggil dirinya sendiri terus. Taruh lagu(); di luar { }.":
      "lagu keeps calling itself forever. Put lagu(); outside { }.",
    "Tiup lilinnya ikut masuk ke dalam { }, jadi ikut jalan tiap lagu(); dipanggil.":
      "Tiup lilinnya ended up inside { }, so it runs every time lagu(); is called.",
    "Yang tampil belum berurutan nyanyi, tiup lilin, nyanyi. Lihat letak kedua lagu();":
      "The output isn't in sing, blow candles, sing order yet. Check where both lagu(); lines are.",
    "Ulang tahun Nenek": "Grandma's birthday",
    "Nyanyi dulu, tiup lilin, lalu nyanyi sekali lagi. Lagunya disimpan di fungsi lagu.":
      "Sing first, blow out the candles, then sing once more. The song is saved in function lagu.",
    "Ketuk barisnya sampai urutannya benar, lalu jalankan.":
      "Tap the lines in the right order, then press Run.",
    "Buat fungsinya dulu: tiga baris, dari function sampai }.":
      "Create the function first: three lines, from function to }.",
    "Di dalam { } cuma ada lagunya.": "Only the song goes inside { }.",
    "Sesudah itu: lagu(); lalu tiup lilin, lalu lagu(); lagi.":
      "After that: lagu();, then blow out the candles, then lagu(); again.",
    "Selamat ulang tahun, Nek.": "Happy birthday, Grandma.",
    "Lagunya ditulis sekali dan dipanggil dua kali. Fungsi boleh juga ditulis di bawah baris yang memanggilnya.":
      "The song is written once and called twice. Functions can even be written below the lines that call them.",

    // RingTwice
    "Ting tong tampil 2 kali": "Ting tong prints twice",
    "Bunyinya dari fungsi bel": "The sound comes from function bel",
    "Tampilnya benar, tapi bunyinya ditulis ulang. Kalau bunyi bel diganti, yang ini tidak ikut. Panggil bel.":
      "The output is right, but you rewrote the sound. If bel's sound changes, this won't update. Call bel.",
    "Tampilnya benar, tapi isi bel yang kamu ubah. Biarkan isinya satu bunyi, lalu panggil bel dua kali.":
      "The output is right, but you edited bel itself. Keep one sound inside bel and call bel twice.",
    "Salah satunya belum dipanggil. Tambahkan ( ) sesudah bel.":
      "One of them wasn't called yet. Add ( ) after bel.",
    "Namanya ada, tapi belum dipanggil. Tambahkan ( ) sesudah bel.":
      "The name is there, but it wasn't called yet. Add ( ) after bel.",
    "console.log(bel) menampilkan fungsinya, bukan memanggilnya. Tulis bel(); saja.":
      "console.log(bel) prints the function itself instead of calling it. Just write bel();.",
    "bel sudah menampilkan bunyinya sendiri, jadi console.log di luarnya menambah undefined. Tulis bel(); saja.":
      "bel already prints its own sound, so wrapping it in console.log adds undefined. Just write bel();.",
    "Baru satu kali. Panggil sekali lagi.":
      "Only once so far. Call it one more time.",
    "Bunyi itu ditulis sendiri, bukan dari bel. Panggil bel dua kali.":
      "That sound was written directly, not from bel. Call bel twice.",
    "Bel dua kali": "Ring the bell twice",
    "Raka memencet bel dua kali. Fungsi bel sudah dibuat.":
      "Raka rings the doorbell twice. Function bel is already created.",
    "Tulis di bawahnya supaya “Ting tong” tampil dua kali, dengan memanggil bel.":
      "Write below it so “Ting tong” prints twice by calling bel.",
    "Cara memanggilnya ada di kartu “Dibuat belum berarti jalan”.":
      "How to call it is on the “Created doesn't mean it runs” card.",
    "Ting tong, ting tong.": "Ting tong, ting tong.",
    "Bunyinya ditulis sekali, dipakai dua kali.": "Written once, used twice.",

    // ThreeStars
    "Ada variabel skor": "Has variable skor",
    "bintang(); menambah skor 10": "bintang(); adds 10 to skor",
    "bintang dipanggil 3 kali": "bintang called 3 times",
    "Layar menampilkan 30, sekali saja": "Screen prints 30, once only",
    "Skornya dibuat di dalam fungsi, jadi di luar tidak dikenal. Buat skor di atas fungsinya, sekali saja.":
      "skor was created inside the function, so it's unknown outside. Declare skor above the function, once.",
    "Skornya dibuat di dalam fungsi, jadi yang di luar tidak berubah. Buat skor di atas fungsinya, sekali saja.":
      "skor was created inside the function, so the outer one doesn't change. Declare skor above the function, once.",
    "Skornya harus disimpan di variabel bernama skor, dibuat dengan let.":
      "Store the score in a variable named skor, declared with let.",
    "Fungsinya harus bernama bintang, dibuat dengan function.":
      "The function must be named bintang, declared with function.",
    "Belum ada yang ditampilkan. Tambahkan console.log(skor);":
      "Nothing printed yet. Add console.log(skor);",
    "bintang menambah 10 tanpa dikirimi angka. Tulis 10-nya di dalam fungsi, dan biarkan ( ) kosong.":
      "bintang adds 10 without taking any number. Put 10 inside the function and leave ( ) empty.",
    "Angkanya benar, tapi bintang belum pernah dipanggil. Satu bintang, satu panggilan.":
      "The number is right, but bintang was never called. One star, one call.",
    "Fungsinya sudah ada, tapi belum dipanggil.":
      "The function exists, but it hasn't been called yet.",
    "Yang tampil tulisan skor. Tanpa tanda kutip, yang tampil isinya.":
      "That prints the word skor. Without quotes, it prints its value.",
    "Skor ditampilkan sebelum bintang dipanggil. Pindahkan console.log(skor); ke bawahnya.":
      "skor is printed before bintang is called. Move console.log(skor); below the calls.",
    "Angka 30 itu ditulis sendiri, jadi tidak ikut kalau skornya lain. Tampilkan isi skor.":
      "You wrote 30 directly, so it won't update if skor starts differently. Print skor instead.",
    "Tiga bintang": "Three stars",
    "Moci mengambil 3 bintang. Tiap bintang menambah skor 10, dan skornya mulai dari 0.":
      "Moci grabs 3 stars. Each star adds 10 to skor, starting from 0.",
    "Buat fungsi bintang yang menambahkan 10 ke variabel skor. Panggil tiga kali, lalu tampilkan skor sekali.":
      "Create a function bintang that adds 10 to skor. Call it three times, then print skor once.",
    "Mulai dari let skor = 0; di paling atas.":
      "Start with let skor = 0; at the very top.",
    "Isi fungsinya sama dengan yang di “Moci dapat bintang”: skor = skor + 10;":
      "The function body is just like in “Moci gets a star”: skor = skor + 10;",
    "Sesudah }, tulis bintang(); tiga kali, lalu console.log(skor);":
      "After }, write bintang(); three times, then console.log(skor);",
    "Fungsi pertamamu jadi.": "Your first function works!",
    "Bintang keempat tinggal dipanggil sekali lagi.":
      "A fourth star is just one more call away.",

    // teori-buat-fungsi.tsx
    "Satu nama untuk beberapa langkah": "One name for several steps",
    "Fungsi itu langkah-langkah yang disimpan dengan satu nama. Dibuatnya dengan":
      "A function is a set of steps saved under one name. Create one with",
    ", lalu namanya, ( ), dan isinya di dalam":
      ", then its name, ( ), and its body inside",
    "Isinya boleh baris apa pun yang sudah kamu kenal, juga yang mengganti isi variabel di atasnya.":
      "The body can use any lines you already know, including updating variables declared above it.",
    "Bagian mana": "Which part",
    "Memberi tahu bahwa ini membuat fungsi.":
      "Says that this creates a function.",
    "Namanya. Kamu yang menentukan.": "Its name. You pick it.",
    "Langkah yang disimpan, di dalam { }.": "The saved step, inside { }.",
    "Dibuat belum berarti jalan": "Created doesn't mean it runs",
    "Fungsi jalan waktu dipanggil, yaitu waktu namanya ditulis dengan ( ). Dipanggil tiga kali, jalannya tiga kali.":
      "A function runs when called, that is, when you write its name with ( ). Call it three times, and it runs three times.",
    "Tanda ( ) yang memanggilnya.": "The ( ) is what calls it.",
    "tanpa kurung tidak menjalankan apa-apa.":
      "without parentheses doesn't run anything.",
    "Yang ditulis di bawah fungsinya": "Written below the function",
    "Tanpa memanggil": "Without calling it",
    "Layar kosong.": "Blank screen.",
    "Selesai, lalu kembali": "Finish, then return",
    "Waktu dipanggil, program masuk ke isi fungsinya. Sesudah isinya selesai, program kembali ke tempat memanggil dan lanjut ke bawahnya.":
      "When called, the program jumps into the function body. Once that finishes, it returns to where it was called and continues below.",
    "Membaca program yang punya fungsi: mulai dari baris di luar fungsi, lalu masuk waktu ada panggilan.":
      "Reading a program with functions: start on lines outside functions, then step inside when a call happens.",
    "Urutan jalannya": "Execution order",
    "Langkah 1": "Step 1",
    "salam(); dipanggil.": "salam(); is called.",
    "Langkah 2": "Step 2",
    "Isi salam jalan. Layar: Halo, Nenek!":
      "salam's body runs. Screen: Halo, Nenek!",
    "Langkah 3": "Step 3",
    "Kembali, lalu baris di bawahnya. Layar: Duduk, Nek":
      "Returns, then runs the line below. Screen: Duduk, Nek",

    // makeFunctionQuestions
    "Kata apa yang ditulis di kode waktu membuat fungsi?":
      "What keyword do you write in code to create a function?",
    "membuat fungsi": "creates a function",
    "Berapa kali hai tampil di layar?": "How many times does hai print on screen?",
    "nol": "zero",
    "0kali": "0times",
    "nolkali": "zerotimes",
    "dibuat, tapi tidak dipanggil": "created, but never called",
    "Angka berapa yang tampil di layar?": "What number prints on screen?",
    "delapan": "eight",
    "tiga panggilan: 2, 4, 8": "three calls: 2, 4, 8",
    "Tulis kode yang memanggil fungsi ini.":
      "Write the code that calls this function.",
    "nama dengan ( ) memanggil fungsi": "the name with ( ) calls the function",
  },
  patterns: [
    [/^Yang disapa masih (.+)\. Gantinya cukup di baris 2\.$/, "It still greets $1. You only need to change line 2."],
    [/^Tampil (\d+) kali, karena salam\(\); ditulis (\d+) kali\.$/, "Printed $1 time(s), because salam(); is written $2 time(s)."],
    [/^Ganti jadi (.+)$/, "Change to $1"],
    [/^Yang tampil (.+)\. Harusnya cuma Ting tong, dua kali\.$/, "The screen shows $1. It should only be Ting tong, twice."],
    [/^bel\((\d+)\) tetap memanggil satu kali\. Angka di dalam \( \) bukan banyaknya panggilan\. Tulis bel\(\); dua kali\.$/, "bel($1) still only calls it once. A number inside ( ) isn't a repeat count. Write bel(); twice."],
    [/^Tampilnya (\d+) kali, harusnya 2\.$/, "It printed $1 times; it should be 2."],
    [/^Skornya mulai dari (.+), harusnya dari 0\.$/, "skor starts at $1; it should start at 0."],
    [/^bintang dipanggil (\d+) kali, tapi skor tetap 0\. Isi fungsinya belum menambah 10 ke skor\.$/, "bintang was called $1 time(s), but skor is still 0. The function body isn't adding 10 to skor yet."],
    [/^bintang dipanggil (\d+) kali, harusnya 3\.$/, "bintang was called $1 time(s); it should be 3."],
    [/^(Angkanya benar, tapi kalau|Kalau) bintang\(\); dipanggil sekali lagi, skornya (tetap|dari .+ jadi) (.+), harusnya (.+)\.$/, (_, head, verb, nextVal, wantVal) => {
      const start = head.startsWith("Angkanya") ? "The number is right, but if" : "If";
      const change = verb === "tetap" ? `stays ${nextVal}` : `${verb.replace(/^dari (.+) jadi$/, "goes from $1 to")} ${nextVal}`;
      return `${start} bintang(); is called one more time, skor ${change}; it should be ${wantVal}.`;
    }],
    [/^Yang tampil (.+)\. Yang diminta tampil sekali, sesudah tiga panggilan\.$/, "The screen shows $1. It should print once, after all three calls."],
    [/^Layar menampilkan (.+), harusnya 30\.$/, "The screen prints $1; it should be 30."],
  ],
};

export default pack;
