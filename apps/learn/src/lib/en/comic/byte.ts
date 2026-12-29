import type { Pack } from "../../lang";

const NAMES: Record<string, string> = {
  Pensil: "Pencils",
  Spidol: "Markers",
  Lem: "Glue",
  Dini: "Dini",
  Raka: "Raka",
};

const ORDINAL: Record<string, string> = {
  pertama: "First",
  kedua: "Second",
  ketiga: "Third",
};

const enSay = (say: string) => {
  const m = say.match(/^([A-Za-z]+) (\d+)$/);
  if (!m) return say;
  return `${NAMES[m[1]!] ?? m[1]} ${m[2]}`;
};

const enNum = (s: string) => s.replace(/\./g, ",");

const enGroupLine = (line: string): string => {
  if (line === "? stiker") return "? stickers";
  if (line === "255 pas") return "255 fits";
  const max1 = line.match(/^Terbanyak (\d+)$/);
  if (max1) return `Max ${max1[1]}`;
  const max2 = line.match(/^Terbesar ([0-9.]+)$/);
  if (max2) return `Max ${enNum(max2[1]!)}`;
  const reads = line.match(/^(\d+) terbaca (\d+)$/);
  if (reads) return `${reads[1]} reads as ${reads[2]}`;
  const rec = line.match(/^Tertulis (\d+)$/);
  if (rec) return `Recorded ${rec[1]}`;
  const views = line.match(/^(\d+) tayangan$/);
  if (views) return `${views[1]} views`;
  const stickers = line.match(/^(\d+) stiker$/);
  if (stickers) return `${stickers[1]} ${stickers[1] === "1" ? "sticker" : "stickers"}`;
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
    "Keadaan sekarang": "Current state",
    "Di materi: Stiker, 2 catatan, 2 byte. Hari ini: Kotak pensil, 3 catatan, 3 byte.":
      "In the lesson: Stickers, 2 notes, 2 bytes. Today: Pencil case, 3 notes, 3 bytes.",
    "Di materi: Stiker 300, 1 byte: 44, 2 byte: muat. Hari ini: Nomor kiriman, cek nomor, terakhir.":
      "In the lesson: 300 stickers, 1 byte: 44, 2 bytes: fits. Today: Parcel numbers, check the last, number.",

    // byte-kejadian.tsx
    "Yang dicatat": "Recorded",
    "Yang tersimpan": "Stored",
    "Yang terbaca": "Read back",
    "Dini dan Raka mengoleksi stiker tempel. HP Dini mencatat jumlahnya sebagai biner: Dini 5 jadi 101, Raka 3 jadi 11.":
      "Dini and Raka collect stickers. Dini's phone records their counts in binary: Dini's 5 becomes 101, Raka's 3 becomes 11.",
    "Keduanya disimpan berderet di HP.": "Both are stored back-to-back on the phone.",
    "Punyaku lebih banyak.": "Mine has more.",
    "Simpan berderet": "Store back-to-back",
    "Yang tersimpan cuma 10111, tanpa tanda batas.": "All that's saved is 10111, with no divider.",
    "Sekarang HP harus membacanya lagi.": "Now the phone has to read it back.",
    "Batasnya di mana?": "Where's the split?",
    "Baca lagi": "Read it back",
    "HP bisa memotongnya jadi 10 dan 111. Stiker Dini terbaca 2, stiker Raka 7.":
      "The phone could split it into 10 and 111. Dini's stickers read as 2, Raka's as 7.",
    "Bitnya tidak ada yang berubah. HP perlu tahu berapa bit yang dibaca sekaligus.":
      "None of the bits changed. The phone needs to know how many bits to read at a time.",
    "Stikerku kok dua?": "Why do I only have two?",
    "Buat aturan panjangnya": "Set a length rule",

    // byte-coba.tsx beliefs
    "Urutan byte tidak berpengaruh.": "Byte order doesn't matter.",
    "Byte pertama delapan bit di kiri, byte kedua delapan bit sesudahnya.":
      "The first byte is the eight bits on the left; the second is the eight bits right after.",
    "Semua bit dalam deretan dibaca sebagai satu jumlah.":
      "All the bits in the row are read as a single total.",
    "Tiap byte dibaca sendiri, delapan bit sekali baca.":
      "Each byte is read on its own, eight bits at a time.",
    "Jumlahnya sama dengan banyaknya bit 1.": "The total equals the number of 1 bits.",
    "Tiap letak berarti jumlah yang berbeda. Jumlahkan arti bit yang 1.":
      "Each spot stands for a different value. Add up the values of the 1 bits.",
    "Bilangan terbesarnya sama dengan banyaknya pola.":
      "The largest number equals the number of patterns.",
    "Bilangan terbesarnya satu di bawah banyaknya pola, karena 0 ikut memakai pola.":
      "The largest number is one below the pattern count, because 0 uses a pattern too.",
    "Bilangan terbesarnya sama dengan banyaknya bit.":
      "The largest number equals the number of bits.",
    "Bilangan terbesar didapat dari menjumlahkan arti semua bit.":
      "You get the largest number by adding up the values of all the bits.",
    "Bilangan terbesarnya sama dengan arti bit paling kiri.":
      "The largest number equals the value of the leftmost bit.",
    "Ada bit yang disisihkan, jadi bilangan terbesarnya berkurang satu.":
      "One bit gets set aside, so the largest number drops by one.",
    "Semua bit ikut dihitung. Satu pola dipakai untuk 0.":
      "All bits count. One pattern is used for 0.",
    "Bilangan sebesar apa pun muat di satu byte.": "Any number, no matter how big, fits in one byte.",
    "Satu byte hanya sampai 255. Yang lebih besar memakai byte tambahan.":
      "One byte only goes up to 255. Larger numbers use extra bytes.",
    "Makin banyak byte makin baik, walau tidak perlu.":
      "More bytes are always better, even when you don't need them.",
    "Pakai byte secukupnya. Bandingkan bilangannya dengan yang terbesar.":
      "Use just enough bytes. Compare the number against each maximum.",
    "Tayangan yang sudah dihitung bisa berkurang sendiri.":
      "Views that were already counted can drop on their own.",
    "Tayangannya tetap. Yang tidak muat adalah bitnya.":
      "The views are still there. It's the bits that ran out of room.",
    "Bit yang semuanya 1 berarti sudah kelebihan.": "All 1 bits means it already overflowed.",
    "255 masih muat. Yang tidak muat adalah 256 ke atas.":
      "255 still fits. What doesn't fit is 256 and up.",
    "Satu bit tambahan selalu cukup.": "One extra bit is always enough.",
    "Tiap bit tambahan menggandakan banyaknya pola. Hitung bilangan terbesarnya.":
      "Each extra bit doubles the pattern count. Calculate the new maximum.",

    // byte-coba.tsx section 1
    "Stiker Dini 5, stiker Raka 3. Aturan barunya, tiap jumlah ditulis dengan delapan bit.":
      "Dini has 5 stickers, Raka has 3. Under the new rule, each count is written with eight bits.",
    "Yang pendek diberi 0 di depan. Jumlahnya tidak berubah.":
      "Shorter ones get padded with 0s in front. The value stays the same.",
    "Panjang juga, ya.": "Pretty long, huh.",
    "Baca per delapan bit": "Read eight bits at a time",
    "Dini terbaca 5 dan Raka terbaca 3. Batasnya selalu sesudah delapan bit.":
      "Dini reads as 5 and Raka reads as 3. The split always comes after eight bits.",
    "Delapan bit yang dibaca bersama disebut satu [byte].":
      "Eight bits read together are called one [byte].",
    "Nah, benar lagi.": "There, back to normal.",
    "Baca deretan lain": "Read other rows",
    "Satu baris, satu byte": "One row, one byte",
    "Lihat dulu stiker siapa yang ditanya, lalu pilih byte-nya. Jumlahkan arti bit yang 1, mulai dari kanan: 1, 2, 4, 8.":
      "Check whose stickers are asked first, then pick that byte. Add up the 1 bits from the right: 1, 2, 4, 8.",
    "Byte 1 mencatat jumlah stiker Dini, byte 2 jumlah stiker Raka.":
      "Byte 1 holds Dini's sticker count, byte 2 holds Raka's.",
    "Arti bitnya, dari kanan: 1, 2, 4, 8.": "Bit values from the right: 1, 2, 4, 8.",
    "Berapa stiker Dini?": "How many stickers does Dini have?",
    "Berapa stiker Raka?": "How many stickers does Raka have?",
    "Raka dapat stiker lagi.": "Raka got more stickers.",
    "Itu byte 1, punya Dini.": "That's byte 1, Dini's count.",
    "Dua byte itu dua catatan. Jangan dijumlahkan.":
      "Two bytes are two separate notes. Don't add them together.",
    "Punyaku berkurang.": "Mine went down.",
    "Itu byte 2, punya Raka.": "That's byte 2, Raka's count.",
    "Raka tambah lagi.": "Raka got even more.",
    "Bit yang 1 memang dua, tapi artinya 8 dan 4.":
      "Two bits are 1, yes, but they stand for 8 and 4.",
    "Garis tadi cuma bantuan. HP tidak menyimpan batasnya, karena satu byte selalu delapan bit.":
      "That divider was just a visual aid. The phone doesn't store dividers, because a byte is always eight bits.",
    "Terbaca semua!": "Read them all!",

    // byte-coba.tsx section 2
    "Tiap bit tambahan menggandakan banyaknya pola.": "Each extra bit doubles the number of patterns.",
    "Lima bit punya 32 pola. Satu byte, yaitu delapan bit, punya 256 pola.":
      "Five bits have 32 patterns. One byte (eight bits) has 256 patterns.",
    "Banyaknya pola": "Number of patterns",
    "5 bit: 32 pola. 6 bit: 64 pola. 7 bit: 128 pola. 8 bit: 256 pola.":
      "5 bits: 32 patterns. 6 bits: 64 patterns. 7 bits: 128 patterns. 8 bits: 256 patterns.",
    "Naiknya cepat.": "It climbs fast.",
    "Cari stiker terbanyak": "Find the max stickers",
    "Bilangan terbesar muncul saat semua bitnya 1. Jumlahkan arti semua bit.":
      "The largest number happens when every bit is 1. Add up all the bit values.",
    "Berapa stiker terbanyak yang bisa dicatat?":
      "What's the most stickers it can record?",
    "Semua bit 1": "All bits 1",
    "Muat berapa, ya?": "How many fit?",
    "Delapan itu banyaknya bit. Artinya sampai 128.":
      "Eight is how many bits there are. Their values go up to 128.",
    "Polanya memang 256, tapi satu dipakai untuk 0.":
      "There are 256 patterns, yes, but one is used for 0.",
    "Kalau bitnya lima?": "What if there are five bits?",
    "Polanya memang 32, tapi satu dipakai untuk 0.":
      "There are 32 patterns, yes, but one is used for 0.",
    "Lima itu banyaknya bit.": "Five is the number of bits.",
    "Kalau bitnya enam?": "What if there are six bits?",
    "32 itu arti bit paling kiri saja. Bit lainnya ikut dihitung.":
      "32 is just the leftmost bit's value. The rest count too.",
    "Polanya memang 64, tapi satu dipakai untuk 0.":
      "There are 64 patterns, yes, but one is used for 0.",
    "Banyaknya pola dan bilangan terbesarnya berbeda satu.":
      "The pattern count and the largest number differ by one.",
    "Tepat!": "Spot on!",
    "Cari sebabnya": "Find out why",
    "Bukan itu.": "Not that.",
    "Kenapa terbesarnya satu di bawah banyaknya pola?":
      "Why is the largest number one below the pattern count?",
    "Kenapa, ya?": "Why is that?",
    "Bit terakhir tidak dihitung": "The last bit isn't counted",
    "Bit paling kanan berarti 1, dan ikut dijumlahkan.":
      "The rightmost bit stands for 1, and it gets added too.",
    "Satu pola rusak": "One pattern is broken",
    "Semua polanya bisa dipakai.": "Every single pattern works.",
    "0 memakai satu pola": "0 uses one pattern",
    "Satu byte: 256 pola, dari 0 sampai 255.": "One byte: 256 patterns, from 0 to 255.",
    "Tidak punya stiker juga harus bisa dicatat. Polanya 00000000.":
      "Having zero stickers needs to be recorded too. Its pattern is 00000000.",
    "Pola pertama": "First pattern",
    "Nol juga dicatat!": "Zero gets recorded too!",

    // byte-coba.tsx section 3
    "Stiker satu sekolah dikumpulkan. Jumlahnya 300, dan 300 perlu sembilan bit.":
      "The whole school's stickers are pooled together. There are 300, and 300 needs nine bits.",
    "Coba simpan di satu byte, lalu lihat apa yang terbaca.":
      "Try saving it in one byte and see what gets read back.",
    "Stiker sekolah": "School stickers",
    "Bilangan terbesar": "Largest number",
    "Tempatnya satu byte": "One-byte space",
    "Stiker sekolah: 300. Bilangan terbesar: 255.": "School stickers: 300. Largest number: 255.",
    "Banyak banget!": "That's a ton!",
    "Simpan di 1 byte": "Save in 1 byte",
    "Yang terbaca cuma 44 stiker. Bit kesembilan berarti 256, dan bit itu tidak muat.":
      "It reads back as just 44 stickers. The ninth bit stands for 256, and it didn't fit.",
    "300 − 256 = 44. HP ini tidak memberi peringatan, jadi catatannya salah diam-diam.":
      "300 − 256 = 44. The phone gave no warning, so the count went quietly wrong.",
    "Satu byte saja": "Just one byte",
    "Ke mana sisanya?": "Where did the rest go?",
    "Pakai byte tambahan": "Use extra bytes",
    "Satu byte sampai 255. Dua byte sampai 65.535. Pilih yang paling sedikit tapi masih muat.":
      "One byte goes up to 255. Two bytes go up to 65,535. Pick the fewest bytes that still fit.",
    "Paling sedikit perlu berapa byte?": "What's the fewest bytes needed?",
    "1 byte: sampai 255. 2 byte: sampai 65.535. 3 byte: sampai 16.777.215.":
      "1 byte: up to 255. 2 bytes: up to 65,535. 3 bytes: up to 16,777,215.",
    "Sekolah lain ikut.": "Another school joined.",
    "Banyak yang ditukar.": "Lots got traded.",
    "Satu kota ikut!": "The whole city joined!",
    "Bilangan yang besar tidak perlu bit khusus. Cukup beberapa byte yang dibaca bersama.":
      "Big numbers don't need special bits. Just a few bytes read together.",
    "Muat semua!": "Everything fits!",

    // byte-coba.tsx section 4
    "Kasus baru. Video Moci sudah 250 tayangan, dan aplikasinya mencatat tayangan di satu byte.":
      "New case. Moci's video has 250 views, and the app stores views in one byte.",
    "Malam ini ada 16 tayangan lagi.": "Tonight it gets 16 more views.",
    "Sebelum malam": "Before tonight",
    "Moci terkenal!": "Moci's famous!",
    "Tambah 16 tayangan": "Add 16 views",
    "Hitung dulu jumlah yang seharusnya. Bandingkan dengan 255.":
      "First figure out what the total should be. Compare it with 255.",
    "Apa yang terjadi pada catatannya?": "What happened to the count?",
    "Sesudah bertambah": "After the increase",
    "Yang terjadi": "What happened",
    "Masih muat": "Still fits",
    "Byte-nya tidak muat": "Outgrew the byte",
    "Tayangannya berkurang": "Views went down",
    "Kok malah sedikit?": "Wait, why so few?",
    "Yang ini?": "What about this?",
    "Turun lagi?": "Dropped again?",
    "Angka yang tiba-tiba kecil belum tentu berarti datanya hilang.":
      "A number that suddenly shrinks doesn't always mean data was deleted.",
    "Cek dulu berapa angka terbesar yang muat.":
      "Check the biggest number that fits first.",
    "Ketahuan!": "Caught it!",
    "Perbaiki tempatnya": "Fix the storage space",
    "Sembilan bit sampai 511. Tiap bit tambahan menggandakan, jadi berikutnya 1.023, lalu 2.047.":
      "Nine bits reach 511. Each extra bit doubles it, so next is 1,023, then 2,047.",
    "Paling sedikit tambah berapa bit?": "What's the fewest bits to add?",
    "Targetnya seribu.": "Aiming for a thousand.",
    "Lima ratus dulu.": "Five hundred first.",
    "Sekalian dua ribu.": "Might as well go for two thousand.",
    "HP biasanya menambah satu byte sekaligus, karena tempat di HP dibagi per byte. Jadinya 16 bit, sampai 65.535.":
      "Phones usually add a full byte at a time, since memory is split by bytes. That gives 16 bits, up to 65,535.",
    "Aman sampai viral.": "Safe even if it goes viral.",

    // byte-kesimpulan.tsx
    "Delapan bit dibaca bersama.": "Eight bits read together.",
    "1 byte": "1 byte",
    "256 pola, termasuk 0.": "256 patterns, including 0.",
    "banyaknya pola": "total patterns",
    "256 banyaknya pola": "256 total patterns",
    "Terbesarnya 255.": "Largest is 255.",
    "255 semua bit 1": "255 all bits 1",
    "semua bit 1": "all bits 1",
    "Yang lebih besar perlu byte lagi.": "Bigger numbers need more bytes.",
    "jadi 2 byte": "takes 2 bytes",
    "300 jadi 2 byte": "300 takes 2 bytes",
    "Satu [byte] adalah delapan bit yang dibaca bersama. Polanya 256, dari 0 sampai 255. Bilangan yang tidak muat terbaca salah, jadi HP memakai byte tambahan.":
      "One [byte] is eight bits read together. There are 256 patterns, from 0 to 255. Numbers that don't fit get misread, so phones use extra bytes.",

    // byte-ulang.tsx
    "Urutan byte dibaca berurutan dari kiri, delapan bit sekali baca.":
      "Bytes are read in order from the left, eight bits at a time.",
    "Byte dibaca berurutan dari kiri, delapan bit sekali baca.":
      "Bytes are read in order from the left, eight bits at a time.",
    "Byte dan bit sama saja.": "Bytes and bits are the same thing.",
    "Satu byte adalah delapan bit.": "One byte is eight bits.",
    "Satu byte bisa mencatat 256.": "One byte can record 256.",
    "Polanya 256, tapi satu dipakai untuk 0. Terbesarnya 255.":
      "There are 256 patterns, but one is used for 0. The largest is 255.",
    "Hitung delapan bit dari kiri untuk catatan pertama, delapan berikutnya untuk yang kedua, lalu yang ketiga.":
      "Count eight bits from the left for the first note, the next eight for the second, then the third.",
    "Stiker dan isi kotak pensil disimpan dengan aturan yang sama.":
      "Stickers and pencil-case items follow the exact same rule.",
    "Tanpa tanda batas pun terbaca, karena tiap byte selalu delapan bit.":
      "It still reads cleanly without dividers, because every byte is always eight bits.",
    "Stiker": "Stickers",
    "2 catatan": "2 notes",
    "2 byte": "2 bytes",
    "Kotak pensil": "Pencil case",
    "3 catatan": "3 notes",
    "3 byte": "3 bytes",
    "Dini mencatat isi kotak pensilnya: jumlah pensil, spidol, lalu lem. Tiap jumlah memakai satu byte.":
      "Dini logs what's in her pencil case: pencils, markers, then glue. Each count uses one byte.",
    "Berapa pensilnya?": "How many pencils are there?",
    "Berapa spidolnya?": "How many markers are there?",
    "Berapa lemnya?": "How many glue sticks are there?",
    "Tiga catatan": "Three notes",
    "Bit mana saja yang kamu baca?": "Which bits did you read?",
    "Spidolku ada?": "Got my markers?",
    "Itu byte ketiga, lemnya.": "That's the third byte, the glue.",
    "8 itu kalau ketiganya dijumlahkan.": "8 is what you get if you add all three together.",
    "Bit 1 sampai 8": "Bits 1 to 8",
    "Itu byte pertama, pensilnya.": "That's the first byte, the pencils.",
    "Bit kedua saja": "Just the second bit",
    "Satu byte delapan bit, bukan satu bit.": "One byte is eight bits, not one bit.",
    "Bit 9 sampai 16": "Bits 9 to 16",
    "Lemnya berapa?": "How much glue?",
    "Itu byte kedua, spidolnya.": "That's the second byte, the markers.",
    "Bit 17 sampai 24": "Bits 17 to 24",
    "Bit ketiga saja": "Just the third bit",
    "Pensilnya tinggal?": "Pencils left?",
    "15 itu kalau ketiganya dijumlahkan.": "15 is what you get if you add all three together.",
    "Bit pertama saja": "Just the first bit",
    "Semua bitnya": "All of the bits",
    "Deretan itu berisi tiga catatan.": "That row holds three separate notes.",
    "Satu byte mencatat 0 sampai 255. Dua byte sampai 65.535. Bandingkan dengan nomor terakhirnya.":
      "One byte holds 0 to 255. Two bytes hold up to 65,535. Compare with the last number.",
    "Stiker sekolah dan nomor kiriman sama-sama punya batas tempat.":
      "School stickers and parcel numbers both have space limits.",
    "Satu byte punya 256 pola, dan nomor terbesarnya 255 karena mulai dari 0.":
      "One byte has 256 patterns, and the largest number is 255 because counting starts at 0.",
    "Stiker 300": "300 stickers",
    "1 byte: 44": "1 byte: 44",
    "2 byte: muat": "2 bytes: fits",
    "Nomor kiriman": "Parcel numbers",
    "cek nomor": "check the last",
    "terakhir": "number",
    "Kenapa 1 byte tidak cukup?": "Why isn't 1 byte enough?",
    "Kenapa 1 byte cukup?": "Why is 1 byte enough?",
    "Kenapa 2 byte tidak cukup?": "Why aren't 2 bytes enough?",
    "Paling sedikit berapa byte untuk satu nomor?":
      "What's the fewest bytes for one number?",
    "Nomor terakhir": "Last number",
    "Satu byte": "One byte",
    "Dicoba di satu byte": "Tried in one byte",
    "Dua ratus lima puluh enam.": "Two hundred fifty-six.",
    "256 perlu sembilan bit, jadi 2 byte.": "256 needs nine bits, so 2 bytes.",
    "Terbesarnya 255. Nomor 256 terbaca 0.": "The max is 255. Number 256 reads back as 0.",
    "Satu byte bisa berisi nomor mana pun dari 0 sampai 255. Tidak perlu satu byte untuk tiap nomor.":
      "One byte can hold any number from 0 to 255. You don't need one byte per number.",
    "Satu byte punya 256 pola": "One byte has 256 patterns",
    "Betul, tapi satu pola dipakai nomor 0. Terbesarnya 255.":
      "True, but one pattern is used for number 0. The largest is 255.",
    "256 lebih besar dari 8": "256 is bigger than 8",
    "Yang dibandingkan bukan banyaknya bit, tapi bilangan terbesarnya.":
      "Don't compare with the bit count. Compare with the largest number.",
    "Terbesar 1 byte 255": "1 byte max is 255",
    "Satu nomor dikurangi.": "One number trimmed.",
    "255 pas di delapan bit, jadi 1 byte.": "255 fits neatly in eight bits, so 1 byte.",
    "Muat, tapi 1 byte sudah cukup.": "It fits, but 1 byte is already enough.",
    "Semua bit 1 jadi 255": "All bits 1 makes 255",
    "255 kurang dari 8 bit": "255 is under 8 bits",
    "255 memakai kedelapan bitnya.": "255 uses all eight bits.",
    "255 pas": "255 fits",
    "Bilangan apa pun muat": "Any number fits",
    "300 saja sudah tidak muat di satu byte.": "Even 300 doesn't fit in one byte.",
    "Kirimannya makin banyak.": "Even more parcels now.",
    "70.000 lebih dari 65.535, jadi 3 byte.": "70,000 is over 65,535, so 3 bytes.",
    "Satu byte cuma sampai 255.": "One byte only goes up to 255.",
    "Dua byte cuma sampai 65.535.": "Two bytes only go up to 65,535.",
    "70.000 punya 3 bagian": "70,000 has 3 chunks",
    "Titik di 70.000 cuma cara menulis. Bandingkan bilangannya.":
      "The separator in 70,000 is just formatting. Compare the actual number.",
    "2 byte sampai 65.535": "2 bytes go up to 65,535",
    "Lebih banyak lebih aman": "More is safer",
    "Empat byte juga muat, tapi tidak perlu.": "Four bytes fit too, but aren't needed.",
  },
  patterns: [
    // byte-kejadian row() aria-labels & text
    [
      /^([01]+) terbaca ([A-Za-z]+ \d+)\.(?: ([01]+) terbaca ([A-Za-z]+ \d+)\.)?(?: ([01]+) terbaca ([A-Za-z]+ \d+)\.)?$/,
      (_, b1, s1, b2, s2, b3, s3) =>
        [`${b1} reads as ${enSay(s1!)}.`, b2 ? `${b2} reads as ${enSay(s2!)}.` : "", b3 ? `${b3} reads as ${enSay(s3!)}.` : ""]
          .filter(Boolean)
          .join(" "),
    ],
    [/^Bit ([01, ]+)\.$/, "Bits $1."],
    [/^Deretan bit ([01]+)\.$/, "Bit row $1."],
    [/^(Pensil|Spidol|Lem) (\d+)$/, (_, item, n) => `${NAMES[item!] ?? item} ${n}`],

    // byte-kejadian group() aria-labels
    [
      /^([01]+)\. Bit paling kiri tidak muat, tersisa ([01]+)\. (.+)\.$/,
      (_, full, rest, line) => `${full}. The leftmost bit doesn't fit, leaving ${rest}. ${enGroupLine(line!)}.`,
    ],
    [
      /^([01]+)\. (.+)\.$/,
      (_, code, line) => `${code}. ${enGroupLine(line!)}.`,
    ],

    // sheet() aria-labels
    [
      /^Nomor terakhir: ([0-9.]+)\. Satu byte: 8 bit\.$/,
      (_, n) => `Last number: ${enNum(n!)}. One byte: 8 bits.`,
    ],
    [
      /^1 byte: sampai 255\. 2 byte: sampai 65\.535\. Nomor terakhir: ([0-9.]+)\.$/,
      (_, n) => `1 byte: up to 255. 2 bytes: up to 65,535. Last number: ${enNum(n!)}.`,
    ],

    // byte-coba & byte-ulang sentences
    [/^Stiker (Dini|Raka) (\d+)\.$/, "$1 has $2 stickers."],
    [
      /^(Satu byte|\d+ bit) punya (\d+) pola\.$/,
      (_, head, count) => `${head === "Satu byte" ? "One byte" : head.replace("bit", "bits")} has ${count} patterns.`,
    ],
    [/^Terbanyak (\d+) stiker, saat semua bitnya 1\.$/, "At most $1 stickers, when all bits are 1."],
    [
      /^Satu byte mencatat sampai 255, dua byte sampai 65\.535\. Sekarang ada ([0-9.]+) stiker\.$/,
      (_, n) => `One byte records up to 255, two bytes up to 65,535. Now there are ${enNum(n!)} stickers.`,
    ],
    [/^(\d+) byte cuma sampai ([0-9.]+)\.$/, (_, n, limit) => `${n} ${n === "1" ? "byte" : "bytes"} only goes up to ${enNum(limit!)}.`],
    [/^Muat, tapi (\d+) byte sudah cukup\.$/, (_, n) => `That fits, though ${n} ${n === "1" ? "byte is" : "bytes are"} already enough.`],
    [/^([0-9.]+) stiker muat di (\d+) byte\.$/, (_, n, b) => `${enNum(n!)} stickers fit in ${b} ${b === "1" ? "byte" : "bytes"}.`],
    [
      /^Tadi (\d+) tayangan, lalu bertambah (\d+)\. Aplikasi menulis (\d+)\.$/,
      "There were $1 views, then $2 more came in. The app writes $3.",
    ],
    [/^(\d+) tepat bilangan terbesar satu byte, jadi masih muat\.$/, "$1 is the exact max of one byte, so it still fits."],
    [/^Seharusnya (\d+), lebih besar dari 255\.$/, "It should be $1, which is over 255."],
    [/^Tidak ada tayangan yang ditarik\. Seharusnya (\d+) \+ (\d+) = (\d+)\.$/, "No views were removed. It should be $1 + $2 = $3."],
    [
      /^Seharusnya (\d+) \+ (\d+) = (\d+)\. (Satu byte masih muat\.|\d+ − 256 = \d+\.)$/,
      (_, a, b, sum, tail) =>
        `It should be ${a} + ${b} = ${sum}. ${tail === "Satu byte masih muat." ? "One byte still fits." : tail}`,
    ],
    [
      /^Delapan bit cuma sampai 255\. Aplikasinya perlu sampai ([0-9.]+) tayangan\.$/,
      (_, n) => `Eight bits only go up to 255. The app needs to reach ${enNum(n!)} views.`,
    ],
    [/^(\d+) bit cuma sampai ([0-9.]+)\.$/, (_, bits, limit) => `${bits} bits only go up to ${enNum(limit!)}.`],
    [
      /^Muat, tapi (\d+) bit sudah cukup sampai ([0-9.]+)\.$/,
      (_, bits, limit) => `That fits, though ${bits} ${bits === "1" ? "bit is" : "bits are"} already enough up to ${enNum(limit!)}.`,
    ],
    [/^(\d+) bit sampai ([0-9.]+)\.$/, (_, bits, limit) => `${bits} bits go up to ${enNum(limit!)}.`],
    [/^Byte (pertama|kedua|ketiga) terbaca (\d+)\.$/, (_, ord, n) => `${ORDINAL[ord!] ?? ord} byte reads ${n}.`],
    [
      /^Kantor pos memberi nomor kiriman mulai dari 0\. Nomor terakhirnya ([0-9.]+)\.$/,
      (_, n) => `The post office numbers parcels starting at 0. The last number is ${enNum(n!)}.`,
    ],

    // legends, choices, labels, SVG texts
    [/^sampai ([0-9.]+)$/, (_, n) => `up to ${enNum(n!)}`],
    [/^([0-9.]+) stiker$/, (_, n) => `${enNum(n!)} ${n === "1" ? "sticker" : "stickers"}`],
    [/^(\d+) tayangan$/, "$1 views"],
    [/^(\d+) pola$/, "$1 patterns"],
    [/^(\d+) bit$/, (_, n) => `${n} ${n === "1" ? "bit" : "bits"}`],
    [/^(\d+) byte$/, (_, n) => `${n} ${n === "1" ? "byte" : "bytes"}`],
    [/^Terbanyak (\d+)$/, "Max $1"],
    [/^Terbesar ([0-9.]+)$/, (_, n) => `Max ${enNum(n!)}`],
    [/^Tertulis (\d+)$/, "Recorded $1"],
    [/^(\d+) terbaca (\d+)$/, "$1 reads as $2"],
    [/^\? stiker$/, "? stickers"],
  ],
};

export default pack;
