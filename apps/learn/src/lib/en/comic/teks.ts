import type { Pack } from "../../lang";

const enNum = (s: string) => s.replace(/\./g, ",");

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
    "Keadaan sekarang": "Current state",
    "Di materi: Café, byte sama,, aturan lain. Hari ini: MATA, cek kiriman,, lalu tabel.":
      "In the lesson: Café, same bytes,, different rule. Today: MATA, check what arrived,, then the table.",
    "Di materi: HAI! 4 byte, HAI🐱 7 byte. Hari ini: Nama grup, hitung tiap, isinya.":
      "In the lesson: HAI! 4 bytes, HAI🐱 7 bytes. Today: Group name, count each, piece.",

    // teks-kejadian.tsx
    "HP Dini": "Dini's phone",
    "HP Raka": "Raka's phone",
    "Dini dan Raka janjian. Dini mengetik nama tempatnya, Café.":
      "Dini and Raka are meeting up. Dini types the spot's name: Café.",
    "Kirim pesannya ke HP Raka.": "Send the message to Raka's phone.",
    "Ketemu di sana, ya!": "Meet you there!",
    "Kirim pesan": "Send message",
    "Di HP Raka tertulis CafÃ©. Huruf é jadi dua huruf aneh.":
      "Raka's phone shows CafÃ©. The letter é turned into two weird characters.",
    "Untuk tahu sebabnya, lihat dulu bagaimana HP menyimpan huruf.":
      "To see why, first check how a phone stores letters.",
    "Kok jadi begitu?": "Why did it do that?",
    "Lihat caranya": "See how it works",

    // teks-coba.tsx beliefs
    "Urutan byte tidak berpengaruh.": "Byte order doesn't matter.",
    "Byte dibaca berurutan. Urutan yang lain jadi kata yang lain.":
      "Bytes are read in order. A different order spells a different word.",
    "Satu byte yang berbeda tidak mengubah pesannya.":
      "Changing one byte doesn't change the message.",
    "Tiap byte menentukan satu huruf di tabel latihan.":
      "Each byte picks one letter from the practice table.",
    "Setiap huruf dan emoji selalu satu byte.": "Every letter and emoji is always one byte.",
    "UTF-8 memakai satu sampai empat byte untuk satu huruf atau emoji.":
      "UTF-8 uses one to four bytes for each letter or emoji.",
    "Semua huruf dan emoji memakai byte sama banyak.":
      "All letters and emojis use the same number of bytes.",
    "Huruf A cukup satu byte. Yang lain bisa dua sampai empat.":
      "The letter A only needs one byte. Others can take two to four.",
    "Emoji perlu banyak byte karena gambarnya besar atau berwarna.":
      "Emojis need many bytes because their pictures are big or colorful.",
    "Byte-nya cuma nomor. Nomor yang tidak muat di satu byte memakai beberapa byte.":
      "The bytes are just a number. Numbers that don't fit in one byte use several bytes.",
    "Tulisan yang aneh berarti datanya rusak di jalan.":
      "Garbled text means the data got corrupted on the way.",
    "Bandingkan byte-nya. Kalau sama, yang berbeda aturan membacanya.":
      "Compare the bytes. If they match, it's the reading rule that differs.",
    "Data tidak pernah berubah, jadi salahnya selalu di aturan baca.":
      "Data never changes, so the fault is always in the reading rule.",
    "Bandingkan byte-nya. Kalau berbeda, datanya memang berubah.":
      "Compare the bytes. If they differ, the data really did change.",
    "Tulisan yang aneh berarti layarnya rusak.": "Garbled text means the screen is broken.",
    "Layar menampilkan hasil bacaan. Cek byte dan aturan membacanya.":
      "The screen just displays what was decoded. Check the bytes and the reading rule.",
    "Pesan yang sama panjang di layar memakai ruang yang sama.":
      "Messages that look the same length on screen take up the same space.",
    "Ruangnya dihitung dari banyaknya byte, bukan dari panjang di layar.":
      "Space is counted by bytes, not by how long it looks on screen.",

    // teks-coba.tsx section 1
    "Tabel": "Table",
    "Byte": "Bytes",
    "Terbaca": "Reads as",
    "Tabel latihan": "Practice table",
    "HP menyimpan pesan sebagai byte, dan byte cuma berisi bilangan. Jadi tiap huruf perlu nomor.":
      "Phones store messages as bytes, and bytes only hold numbers. So every letter needs a number.",
    "Tabel latihan ini punya empat huruf. Kata BUKU disimpan sebagai 2 4 3 4.":
      "This practice table has four letters. The word BUKU is saved as 2 4 3 4.",
    "Kayak kode rahasia.": "Like a secret code.",
    "Baca pesan lain": "Read other messages",
    "Cocokkan byte satu per satu dari kiri dengan nomor di tabel.":
      "Match each byte one by one from the left with the numbers in the table.",
    "Kata apa yang dikirim Dini?": "What word did Dini send?",
    "Tebak, ya.": "Take a guess.",
    "Satu lagi.": "One more.",
    "Yang terakhir.": "Last one.",
    "Raka bisa membacanya karena memakai tabel yang sama dengan Dini, seperti pesan lampu.":
      "Raka can read it because he uses the same table as Dini, just like the lamp messages.",
    "Pesannya sampai!": "Message received!",

    // teks-coba.tsx section 2
    "Aturan UTF-8": "UTF-8 rules",
    "Nomor 0 sampai 127": "Numbers 0 to 127",
    "Sampai 2.047": "Up to 2,047",
    "Sampai 65.535": "Up to 65,535",
    "Lebih dari itu": "Higher than that",
    "Nomor 0 sampai 127: 1 byte. Sampai 2.047: 2 byte. Sampai 65.535: 3 byte. Lebih dari itu: 4 byte.":
      "Numbers 0 to 127: 1 byte. Up to 2,047: 2 bytes. Up to 65,535: 3 bytes. Higher than that: 4 bytes.",
    "HP sungguhan memakai aturan yang jauh lebih lengkap. Namanya [UTF-8].":
      "Real phones use a much bigger rulebook. It's called [UTF-8].",
    "Tiap huruf dan emoji punya nomor. Huruf A nomor 65, dan itu muat di satu byte.":
      "Every letter and emoji has a number. The letter A is 65, and that fits in one byte.",
    "A dapat nomor 65.": "A gets number 65.",
    "Lihat aturannya": "See the rules",
    "Makin besar nomornya, makin banyak byte yang dipakai. Satu byte cuma sampai nomor 127.":
      "The bigger the number, the more bytes it takes. A single byte only goes up to 127.",
    "Byte yang nilainya di atas 127 menandai huruf yang memakai beberapa byte.":
      "Bytes above 127 mark letters that use multiple bytes.",
    "Jadi tinggal lihat nomornya.": "So we just check the number.",
    "Pakai aturannya": "Use the rules",
    "Cari baris yang memuat nomornya, mulai dari atas. Di sebelahnya tertulis banyaknya byte.":
      "Find the row that covers the number, starting from the top. Beside it is how many bytes it takes.",
    "Dini mengetik emoji kucing. Nomornya 128.049.": "Dini types a cat emoji. Its number is 128,049.",
    "Dini mengetik huruf é. Nomornya 233.": "Dini types the letter é. Its number is 233.",
    "Dini mengetik huruf B. Nomornya 66.": "Dini types the letter B. Its number is 66.",
    "Berapa byte yang dipakai UTF-8?": "How many bytes does UTF-8 use?",
    "Moci!": "Moci!",
    "Yang ada garisnya.": "The one with the accent.",
    "Sesudah A.": "Right after A.",
    "Emoji kucing memakai 4 byte: 240 159 144 177.": "The cat emoji uses 4 bytes: 240 159 144 177.",
    "Huruf é memakai 2 byte: 195 169.": "The letter é uses 2 bytes: 195 169.",
    "Huruf B memakai 1 byte: 66.": "The letter B uses 1 byte: 66.",
    "Byte menurut UTF-8": "Bytes in UTF-8",
    "Di layar sama-sama satu, tapi banyaknya byte bisa berbeda.":
      "They each look like one item on screen, yet their byte counts can differ.",
    "Tepat!": "Spot on!",
    "Cari sebabnya": "Find out why",
    "Bukan itu.": "Not that.",
    "UTF-8 memakai satu sampai empat byte.": "UTF-8 uses one to four bytes.",
    "Kenapa tidak semuanya cukup satu byte?": "Why can't everything fit in one byte?",
    "Kenapa, ya?": "Why is that?",
    "Emoji gambarnya besar": "Emojis have big pictures",
    "Yang disimpan cuma nomornya. Gambarnya sudah ada di HP.":
      "Only the number gets saved. The picture is already built into the phone.",
    "Satu byte cuma 256 pola": "One byte only has 256 patterns",
    "Huruf dan emoji di seluruh dunia lebih dari 150 ribu. Satu byte cuma bisa membedakan 256.":
      "There are over 150 thousand letters and emojis worldwide. One byte can only tell 256 apart.",
    "Huruf bahasa Inggris dapat satu byte. Sisanya dua, tiga atau empat.":
      "Plain English letters get one byte. The rest get two, three, or four.",
    "Banyak banget!": "So many!",
    "Emoji berwarna": "Emojis have color",
    "Warnanya bagian dari gambar di HP, bukan dari pesannya.":
      "The colors are part of the phone's artwork, not the message itself.",

    // teks-coba.tsx section 3
    "Byte dikirim dan diterima": "Bytes sent and received",
    "Kembali ke pesan tadi. Dini mengetik Café, HP Raka menampilkan CafÃ©.":
      "Back to that message. Dini typed Café, and Raka's phone showed CafÃ©.",
    "Bandingkan byte di kedua HP.": "Compare the bytes on both phones.",
    "Sekarang kita cek.": "Let's check now.",
    "Lihat byte-nya": "Inspect the bytes",
    "Bandingkan dua baris byte. Sama atau ada yang berbeda?":
      "Compare the two rows of bytes. Are they the same, or did something change?",
    "Kenapa tulisannya berbeda?": "Why does the text look different?",
    "Aturan bacanya beda": "Different reading rule",
    "Byte-nya berubah": "The bytes changed",
    "Layarnya rusak": "The screen is broken",
    "Layar cuma menampilkan hasil bacaannya.": "The screen only shows whatever was decoded.",
    "Apa yang beda?": "What's different?",
    "Ini lain lagi.": "This one's different.",
    "Yang ini?": "What about this one?",
    "Byte yang dikirim dan diterima sama persis.":
      "The bytes sent and received match completely.",
    "Byte yang diterima berbeda dari yang dikirim.":
      "The received bytes differ from what was sent.",
    "Kali ini datanya memang berubah, jadi harus dikirim ulang. Pesan Café tadi berbeda.":
      "This time the data really changed, so it has to be re-sent. The Café message was different.",
    "Datanya utuh. Yang perlu diganti cuma aturan bacanya.":
      "The data is intact. Only the reading rule needs switching.",
    "Ketahuan!": "Caught it!",
    "Betulkan HP Raka": "Fix Raka's phone",
    "Aturan baca": "Reading rule",
    "1 byte 1 huruf": "1 byte = 1 letter",
    "HP Raka memakai aturan lama, satu byte selalu satu huruf. Jadi 195 terbaca Ã dan 169 terbaca ©.":
      "Raka's phone uses an older rule where one byte is always one letter. So 195 reads as Ã and 169 reads as ©.",
    "Ganti aturan bacanya, lalu lihat byte dan tulisannya.":
      "Switch the reading rule, then watch the bytes and the text.",
    "Aturannya kuno.": "That rule is ancient.",
    "Baca dengan UTF-8": "Read as UTF-8",
    "Sekarang terbaca Café. Byte 195 dan 169 dibaca bersama sebagai é.":
      "Now it reads Café. Bytes 195 and 169 are read together as é.",
    "Byte-nya tidak ada yang diganti. Aturan lama masih bisa dicoba lagi.":
      "None of the bytes were changed. You can still test the old rule again.",
    "Kebaca!": "Readable!",
    "Kembali ke aturan lama": "Switch back to old rule",
    "Pakai UTF-8": "Keep UTF-8",
    "Pengirim dan pembaca harus memakai aturan yang sama.":
      "Sender and reader must use the same rule.",
    "Kalau tulisan jadi aneh, jangan langsung dihapus. Datanya bisa jadi masih utuh.":
      "When text turns weird, don't delete it right away. The data might still be intact.",
    "Sampai ketemu di sana!": "See you there!",

    // teks-coba.tsx section 4
    "Emoji kucing 4 byte, é 2 byte, huruf biasa 1 byte. Jumlahkan.":
      "Cat emoji is 4 bytes, é is 2 bytes, plain letters are 1 byte. Add them up.",
    "Mana yang memakai lebih banyak byte?": "Which one uses more bytes?",
    "Sama saja": "The same",
    "Pilih yang mana, ya.": "Which one to pick?",
    "Dua-duanya enak.": "Both sound tasty.",
    "Lagi senang.": "Feeling happy.",
    "Emoji kucing 4 byte dan huruf é 2 byte. Huruf biasa, spasi dan tanda seru 1 byte.":
      "The cat emoji is 4 bytes and é is 2 bytes. Regular letters, spaces, and ! are 1 byte each.",
    "Beda ternyata!": "They're different after all!",
    "Pilih status": "Pick a status",
    "Tulis byte tiap isinya, lalu jumlahkan. Emoji kucing 4, é 2, yang lain 1.":
      "Write down the bytes for each character, then add them up. Cat emoji 4, é 2, everything else 1.",
    "Tempat statusnya cuma 8 byte.": "The status box only holds 8 bytes.",
    "Tempat 8 byte": "8-byte limit",
    "Status mana yang muat?": "Which status fits?",
    "Pas nggak, ya?": "Will it fit?",
    "Kalau yang ini?": "How about these?",
    "Pilih lagi.": "Pick again.",
    "Panjang di layar tidak memberi tahu ruangnya. Ada emoji yang digabung dari beberapa nomor, dan byte-nya bisa lebih dari empat.":
      "Screen length doesn't tell you storage size. Some emojis combine multiple numbers and can take more than four bytes.",
    "Statusku terpasang!": "My status is up!",

    // teks-kesimpulan.tsx
    "Tiap huruf punya nomor.": "Every letter has a number.",
    "byte 65": "byte 65",
    "A byte 65": "A byte 65",
    "Bisa lebih dari satu byte.": "Some take more than one byte.",
    "2 dan 4 byte": "2 and 4 bytes",
    "é 🐱 2 dan 4 byte": "é 🐱 2 and 4 bytes",
    "Aturan lain, tulisan aneh.": "Wrong rule, garbled text.",
    "byte-nya sama": "same bytes",
    "CafÃ© byte-nya sama": "CafÃ© same bytes",
    "Aturan sama, terbaca lagi.": "Same rule, readable again.",
    "Teks disimpan sebagai byte menurut sebuah aturan, misalnya [UTF-8]. Pembaca harus memakai aturan yang sama. Panjang di layar belum tentu sama dengan banyaknya byte.":
      "Text is stored as bytes using a rulebook, like [UTF-8]. Both sides must use the same rule. Length on screen isn't always the same as byte count.",

    // teks-ulang.tsx
    "Tulisan yang salah berarti datanya rusak di jalan.":
      "Wrong text means the data got corrupted in transit.",
    "Bandingkan byte yang dikirim dan diterima. Kalau sama, sebabnya di tempat lain.":
      "Compare sent and received bytes. If they match, the cause is somewhere else.",
    "Tulisan yang salah selalu karena tabelnya berbeda.":
      "Wrong text is always caused by mismatched tables.",
    "Bandingkan byte-nya dulu, lalu tabelnya.": "Compare the bytes first, then the tables.",
    "Penerima yang salah baca pasti karena pengirimnya salah ketik.":
      "If the reader got the wrong word, the sender must have mistyped.",
    "Cek byte yang dikirim. Kalau sudah sesuai, pengirimnya benar.":
      "Check the sent bytes. If they match, the sender typed it right.",
    "Banyaknya byte sama dengan panjangnya di layar.":
      "Byte count equals how long it looks on screen.",
    "Emoji kucing 4 byte, é 2 byte, huruf biasa dan spasi 1 byte.":
      "Cat emoji is 4 bytes, é is 2 bytes, plain letters and spaces are 1 byte.",
    "Semua isi pesan memakai byte sama banyak.":
      "Every character in a message uses the same number of bytes.",
    "Spasi tidak memakai ruang.": "Spaces don't take up any room.",
    "Spasi juga punya nomor, jadi memakai 1 byte.":
      "Spaces have a number too, so they use 1 byte.",
    "Cocokkan dulu byte yang dikirim dengan tabel Dini. Lalu bandingkan dengan byte yang diterima.":
      "First match the sent bytes with Dini's table. Then compare them with the received bytes.",
    "Café dan MATA sama-sama harus dicek byte-nya dulu.":
      "Both Café and MATA need their bytes checked first.",
    "Kalau byte-nya sama tapi tulisannya lain, yang berbeda aturan bacanya.":
      "If the bytes match but the text differs, the reading rule is different.",
    "byte sama,": "same bytes,",
    "aturan lain": "different rule",
    "cek kiriman,": "check what arrived,",
    "lalu tabel": "then the table",
    "Dini mau": "Dini meant",
    "Byte dikirim": "Bytes sent",
    "Byte diterima": "Bytes received",
    "Raka membaca": "Raka reads",
    "Tabel Dini": "Dini's table",
    "Apa yang salah?": "What went wrong?",
    "Kok MITI?": "Why MITI?",
    "Dini salah kirim": "Dini sent the wrong word",
    "1 2 3 2 memang MATA di tabel Dini.": "1 2 3 2 really is MATA in Dini's table.",
    "Tabel Raka beda": "Raka's table differs",
    "Yang dikirim dan diterima sama persis.": "What was sent and received match completely.",
    "Byte-nya sama persis. Tabel Raka membaca 2 sebagai I.":
      "The bytes match completely. Raka's table reads 2 as I.",
    "Bagaimana membetulkannya?": "How do you fix it?",
    "Kirim ulang saja": "Just send it again",
    "Byte yang sama akan terbaca MITI lagi.": "The same bytes will just read as MITI again.",
    "Dini ketik MITI": "Have Dini type MITI",
    "Nanti Raka membaca kata lain lagi. Tabelnya yang perlu disamakan.":
      "Then Raka will read a different word again. The tables need to match.",
    "Samakan tabelnya": "Match their tables",
    "Sekarang MITA.": "Now it's MITA.",
    "Raka membaca 1 4 3 2 dengan benar, yaitu MITA.":
      "Raka decoded 1 4 3 2 properly—it really is MITA.",
    "Byte kedua dikirim 2, tapi diterima 4.":
      "The second byte was sent as 2, but arrived as 4.",
    "Tabelnya sudah sama. Yang salah byte yang sampai.":
      "Their tables already match. The problem is the byte that arrived.",
    "Ganti layarnya": "Replace the screen",
    "Layar cuma menampilkan hasil bacaan.": "The screen only shows the decoded result.",
    "Waduh, MATI?": "Whoa, MATI?",
    "Di tabel Dini, 1 2 3 4 juga MATI.": "In Dini's table, 1 2 3 4 is MATI too.",
    "Yang dikirim 1 2 3 4. Itu memang MATI.": "What got sent was 1 2 3 4. That really is MATI.",
    "Tabelnya sudah sama. Kata yang dikirim yang salah.":
      "Their tables already match. The wrong word was sent.",
    "Dini ketik lagi": "Have Dini retype it",
    "Raka baca lagi": "Have Raka read it again",
    "Byte yang sama tetap terbaca MATI.": "The same bytes will still read as MATI.",
    "Emoji kucing 4 byte, é 2 byte, huruf biasa dan spasi 1 byte. Jumlahkan satu per satu.":
      "Cat emoji is 4 bytes, é is 2 bytes, plain letters and spaces are 1 byte. Add them one by one.",
    "Status dan nama grup dihitung dengan cara yang sama.":
      "Statuses and group names are counted the exact same way.",
    "Hitung byte tiap isinya. Panjang di layar saja belum cukup.":
      "Count the bytes for each character. Screen length alone isn't enough.",
    "HAI! 4 byte": "HAI! 4 bytes",
    "HAI🐱 7 byte": "HAI🐱 7 bytes",
    "Nama grup": "Group name",
    "hitung tiap": "count each",
    "isinya": "piece",
    "Dari mana 8 byte itu?": "Where do those 8 bytes come from?",
    "Dari mana 9 byte itu?": "Where do those 9 bytes come from?",
    "Dari mana 6 byte itu?": "Where do those 6 bytes come from?",
    "Huruf biasa 1 byte, é 2 byte, emoji kucing 4 byte.":
      "Plain letters are 1 byte, é is 2 bytes, cat emoji is 4 bytes.",
    "Berapa byte yang dipakai?": "How many bytes does it use?",
    "Nama grup keluarga.": "Family group name.",
    "Lima itu panjangnya di layar.": "Five is just its length on screen.",
    "Tidak semuanya 4 byte. Huruf biasa cukup 1.":
      "Not everything is 4 bytes. Plain letters only take 1.",
    "5 di layar": "5 on screen",
    "Emoji kucing sendiri sudah 4 byte.": "The cat emoji alone is 4 bytes.",
    "Spasi tidak dihitung": "Spaces don't count",
    "Spasi juga 1 byte.": "A space is 1 byte too.",
    "Nama grup bola.": "Soccer group name.",
    "Tujuh itu panjangnya di layar. Tiap é 2 byte.":
      "Seven is its length on screen. Each é is 2 bytes.",
    "Spasinya belum dihitung.": "You didn't count the space yet.",
    "7 di layar": "7 on screen",
    "Dua huruf é memakai 2 byte masing-masing.": "The two é letters take 2 bytes each.",
    "Spasinya 2 byte": "The space is 2 bytes",
    "Spasi 1 byte. Yang 2 byte huruf é.": "Spaces are 1 byte. The 2-byte one is é.",
    "Nama grup baru.": "New group name.",
    "Huruf biasa cukup 1 byte.": "Plain letters only need 1 byte.",
    "Empat byte itu untuk emoji kucing.": "Four bytes is for the cat emoji.",
    "Panjang di layar selalu pas": "Screen length always matches",
    "Kebetulan sama, karena semua hurufnya 1 byte.":
      "Just a coincidence here, because every letter happens to be 1 byte.",
    "Huruf besar 2 byte": "Uppercase takes 2 bytes",
    "Huruf besar biasa tetap 1 byte.": "Plain uppercase letters are still 1 byte.",
    "Enam huruf, 1 byte": "Six letters, 1 byte each",
  },
  patterns: [
    // spelled() aria-label
    [
      /^(?:(?:Spasi|Emoji kucing|\S) (?:belum diketahui|\d+(?: \d+)*)\.)(?: (?:Spasi|Emoji kucing|\S) (?:belum diketahui|\d+(?: \d+)*)\.)*$/,
      (full) =>
        full
          .replace(/\bSpasi\b/g, "Space")
          .replace(/\bEmoji kucing\b/g, "Cat emoji")
          .replace(/belum diketahui\./g, "unknown yet."),
    ],

    // phones() aria-label
    [
      /^Di HP Dini tertulis (.+?)\. Di HP Raka (?:tertulis (.+?)|belum ada pesan)\.$/,
      (_, dini, raka) =>
        `Dini's phone shows ${dini}. ${raka ? `Raka's phone shows ${raka}.` : "Raka's phone has no message yet."}`,
    ],

    // sheet() aria-labels
    [
      /^Tabel: ([^.]+)\. Byte: ([^.]+)\. Terbaca: ([^.]+)\.$/,
      "Table: $1. Bytes: $2. Reads as: $3.",
    ],
    [
      /^HP Dini: ([^.]+)\. HP Raka: ([^.]+)\. Terbaca: ([^.]+)\.$/,
      "Dini's phone: $1. Raka's phone: $2. Reads as: $3.",
    ],
    [
      /^Byte: ([^.]+)\. Aturan baca: ([^.]+)\. Terbaca: ([^.]+)\.$/,
      (_, bytes, rule, reads) =>
        `Bytes: ${bytes}. Reading rule: ${rule === "1 byte 1 huruf" ? "1 byte = 1 letter" : rule}. Reads as: ${reads}.`,
    ],
    [
      /^([^:]+): (\?|\d+) byte\. ([^:]+): (\?|\d+) byte\.$/,
      (_, a, sa, b, sb) =>
        `${a}: ${sa === "?" ? "? bytes" : `${sa} ${sa === "1" ? "byte" : "bytes"}`}. ${b}: ${sb === "?" ? "? bytes" : `${sb} ${sb === "1" ? "byte" : "bytes"}`}.`,
    ],
    [
      /^([^:]+): (\?|\d+) byte\. ([^:]+): (\?|\d+) byte\. ([^:]+): (\?|\d+) byte\.$/,
      (_, a, sa, b, sb, c, sc) =>
        `${a}: ${sa === "?" ? "? bytes" : `${sa} ${sa === "1" ? "byte" : "bytes"}`}. ${b}: ${sb === "?" ? "? bytes" : `${sb} ${sb === "1" ? "byte" : "bytes"}`}. ${c}: ${sc === "?" ? "? bytes" : `${sc} ${sc === "1" ? "byte" : "bytes"}`}.`,
    ],
    [
      /^Dini mau: ([^.]+)\. Byte dikirim: ([^.]+)\. Byte diterima: ([^.]+)\. Raka membaca: ([^.]+)\.$/,
      "Dini meant: $1. Bytes sent: $2. Bytes received: $3. Raka reads: $4.",
    ],

    // teks-coba & teks-ulang sentences
    [/^HP Raka menerima ([0-9 ]+)\.$/, "Raka's phone received $1."],
    [/^([0-9 ]+) terbaca ([A-Z]+)\.$/, "$1 reads as $2."],
    [/^([A-Z]+) disimpan sebagai ([0-9 ]+)\. Urutannya berbeda\.$/, "$1 is stored as $2. The order is different."],
    [/^([A-Z]+) disimpan sebagai ([0-9 ]+)\. Ada byte yang berbeda\.$/, "$1 is stored as $2. A byte is different."],
    [/^(.+) nomor ([0-9.]+)$/, (_, sign, num) => `${sign} number ${enNum(num!)}`],
    [
      /^Di tabel, nomor ([0-9.]+) ada di baris (\d+) byte\.$/,
      (_, num, b) => `In the table, number ${enNum(num!)} falls in the ${b}-${b === "1" ? "byte" : "bytes"} row.`,
    ],
    [/^Dini mengetik ([^.]+)\. HP Raka menampilkan ([^.]+)\.$/, "Dini typed $1. Raka's phone shows $2."],
    [/^Dua baris itu sama persis: ([0-9 ]+)\.$/, "Those two rows are identical: $1."],
    [/^Byte ketiganya tidak sama\. Dikirim (\d+), diterima (\d+)\.$/, "Their third byte doesn't match. Sent $1, received $2."],
    [/^Kasus baru\. Di layar, panjang dua status ini sama-sama (\d+)\.$/, "New case. On screen, both of these statuses are $1 characters long."],
    [/^(.+) cuma (\d+) byte\. Semua isinya satu byte\.$/, "$1 is only $2 bytes. Every character in it is one byte."],
    [/^Di layar memang sama\. (.+?) (\d+) byte, (.+?) (\d+) byte\.$/, "On screen they match. $1 is $2 bytes, $3 is $4 bytes."],
    [/^(.+?) (\d+) byte, (.+?) (\d+) byte\.$/, "$1 is $2 bytes, $3 is $4 bytes."],
    [/^Sama-sama (\d+) di layar$/, "Both $1 on screen"],
    [/^Di layar memang (\d+), tapi ruangnya (\d+) byte\.$/, "It's $1 characters on screen, sure, but it takes $2 bytes."],
    [/^(.+?) memakai (\d+) byte, jadi muat\.$/, "$1 uses $2 bytes, so it fits."],
    [/^Dini mau mengirim ([A-Z]+) dengan tabelnya sendiri\. Raka membaca ([A-Z]+)\.$/, "Dini wants to send $1 using her own table. Raka reads $2."],
    [/^Nama grup Dini adalah “(.+)”\. Aturannya UTF-8\.$/, "Dini's group name is “$1”. The rule is UTF-8."],
    [/^Namanya memakai (\d+) byte\.$/, "The name uses $1 bytes."],

    // short values & legends
    [/^\? byte$/, "? bytes"],
    [/^(\d+) byte$/, (_, n) => `${n} ${n === "1" ? "byte" : "bytes"}`],
  ],
};

export default pack;
