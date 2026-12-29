import type { Pack } from "../../lang";

const COLOR_NAME: Record<string, string> = {
  merah: "red",
  hijau: "green",
  biru: "blue",
  kuning: "yellow",
  ungu: "purple",
  putih: "white",
  hitam: "black",
  "abu-abu": "gray",
};

const FACT_EN: Record<string, string> = {
  Langit: "Sky",
  Kerikil: "Pebbles",
  "Foto A": "Photo A",
  "Foto B": "Photo B",
  "Abu-abu": "Grayscale",
  Berwarna: "Color",
  "3 bilangan": "3 numbers",
  "1 bilangan": "1 number",
  "warna polos": "solid color",
  "warna beragam": "varied colors",
  "terang beragam": "varied shades",
};

const enColor = (c: string) => COLOR_NAME[c] ?? c;
const enFact = (f: string) => FACT_EN[f] ?? f;
const enRuns = (runs: string) => runs.replace(/(\d+) kali (\d+)/g, "$1 times $2");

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
    "Di materi: Pita, merah, hijau,, biru. Hari ini: Lampu, tiga piksel, berwarna.":
      "In the lesson: Ribbon, red, green, blue. Today: Light, three color, pixels.",
    "Di materi: Moci, 5 × 4 jadi, 10 × 8. Hari ini: Papan toko, 6 × 4, diperbesar.":
      "In the lesson: Moci, 5 × 4 becomes, 10 × 8. Today: Shop sign, 6 × 4, scaled up.",

    // simpan-foto-kejadian.tsx
    "Yang disimpan": "Stored",
    "Di layar": "On screen",
    "Moci adalah kucing di game Dini. Dini menggambar wajahnya di HP, kecil sekali.":
      "Moci is the cat in Dini's game. Dini drew his face on her phone, super tiny.",
    "Perbesar untuk melihat dari apa gambar itu tersusun.":
      "Zoom in to see what the picture is made of.",
    "Gambar kecil wajah Moci di layar HP.": "Tiny drawing of Moci's face on the phone screen.",
    "Layar HP Dini": "Dini's phone screen",
    "Mirip, kan?": "Looks like him, right?",
    "Perbesar": "Zoom in",
    "Gambarnya tersusun dari petak: 5 petak ke samping dan 4 petak ke bawah.":
      "The picture is made of tiny squares: 5 across and 4 down.",
    "Satu petak cuma punya satu warna.": "Each square has only one color.",
    "Lihat apa yang disimpan HP untuk gambar ini.":
      "Check what the phone actually stores for this picture.",
    "Wajah Moci dari 5 kali 4 petak.": "Moci's face made of 5 by 4 squares.",
    "Diperbesar": "Zoomed in",
    "Kotak-kotak semua!": "It's all squares!",
    "Lihat yang disimpan": "See what's stored",
    "HP menyimpan bilangan, satu untuk tiap petak.":
      "The phone stores numbers, one for each square.",
    "Petak di kolom 1, baris 1 berwarna hitam. Bilangannya 0.":
      "The square at column 1, row 1 is black. Its number is 0.",
    "Moci jadi bilangan?": "Moci turned into numbers?",
    "Ubah bilangannya": "Change the numbers",

    // simpan-foto-coba.tsx beliefs
    "Kolom dan baris boleh ditukar.": "Columns and rows can be swapped.",
    "Kolom dihitung dari kiri ke kanan, baris dari atas ke bawah.":
      "Columns count left to right; rows count top to bottom.",
    "Bilangan yang besar berarti lebih gelap.": "Bigger numbers mean darker.",
    "0 hitam dan 255 putih. Makin besar, makin terang.":
      "0 is black and 255 is white. Bigger means brighter.",
    "Urutan tiga bilangan warna tidak berpengaruh.":
      "The order of the three color numbers doesn't matter.",
    "Bilangan pertama merah, kedua hijau, ketiga biru.":
      "First number is red, second is green, third is blue.",
    "Warna terang didapat dari bilangan yang kecil.": "Bright colors come from small numbers.",
    "0 berarti tidak menyala, 255 menyala penuh.": "0 means off, 255 means full brightness.",
    "Satu warna selalu cukup dengan satu bilangan yang menyala.":
      "Any color only needs a single number turned on.",
    "Warna campuran didapat dari beberapa bilangan yang menyala.":
      "Mixed colors come from turning on more than one number.",
    "Lebar dan tinggi dua kali berarti pikselnya dua kali.":
      "Doubling width and height doubles the pixels.",
    "Pikselnya lebar kali tinggi. Dua kali dua jadi empat kali.":
      "Pixels equal width times height. Two times two is four times.",
    "Menggandakan ukuran gambar melipatgandakan piksel lebih dari empat kali.":
      "Doubling a picture's size multiplies pixels by more than four.",
    "Satu piksel selalu satu byte.": "One pixel is always one byte.",
    "Kalikan jumlah piksel dengan banyaknya byte untuk tiap piksel.":
      "Multiply the pixel count by how many bytes each pixel uses.",
    "Byte tiap piksel ditambahkan ke jumlah piksel.":
      "Bytes per pixel get added to the pixel count.",
    "Baris yang sama panjang selalu bisa ditulis sama ringkas.":
      "Rows of the same length can always be shortened just as much.",
    "Yang bisa diringkas adalah bilangan sama yang berurutan.":
      "What shrinks down is the same number repeating in a row.",
    "Beda ukuran file bisa dijelaskan tanpa membandingkan isinya.":
      "File size differences can be explained without comparing what's inside.",
    "Bandingkan jumlah piksel, bilangan per piksel, dan bilangan yang berulang.":
      "Compare pixel count, numbers per pixel, and repeating numbers.",

    // simpan-foto-coba.tsx section 1
    "Petak gambar disebut [piksel]. Bilangan 0 hitam, 180 abu-abu, 255 putih.":
      "Each square in a picture is called a [piksel]. 0 is black, 180 is gray, 255 is white.",
    "Geser ke mata di kolom 4, baris 3, lalu ubah jadi hitam.":
      "Move to the eye at column 4, row 3, then turn it black.",
    "Bilangan di kolom 4, baris 3 jadi 0. Cuma piksel itu yang jadi hitam.":
      "The number at column 4, row 3 became 0. Only that pixel turned black.",
    "Bilangan lain tidak berubah, jadi bagian gambar lainnya tetap.":
      "No other numbers changed, so the rest of the picture stayed the same.",
    "Moci berkedip!": "Moci winked!",
    "Ganti piksel lain": "Change other pixels",
    "Baca angka kolom di atas gambar, lalu angka baris di kirinya. 0 hitam, 180 abu-abu, 255 putih.":
      "Read the column number above the picture, then the row number on its left. 0 is black, 180 is gray, 255 is white.",
    "Ubah mata di kolom 4, baris 3 jadi hitam, tanpa mengubah petak lain.":
      "Turn the eye at column 4, row 3 black without changing any other square.",
    "Eh, belum itu.": "Oops, not that one yet.",
    "Yang mana, ya?": "Which one is it?",
    "Geser ke kanan": "Move right",
    "Geser ke bawah": "Move down",
    "Bilangan mana yang diganti, dan jadi berapa?":
      "Which number gets changed, and to what?",
    "Yang di atas itu.": "That one near the top.",
    "Dagunya, deh.": "His chin, maybe.",
    "Yang di pojok.": "The corner one.",
    "Dengan kolom dan baris, tiap piksel bisa ditunjuk tanpa menyebut warnanya.":
      "With column and row numbers, you can point to any pixel without naming its color.",
    "Kena!": "Got it!",

    // simpan-foto-coba.tsx section 2
    "Merah": "Red",
    "Hijau": "Green",
    "Biru": "Blue",
    "Satu bilangan cuma mencatat gelap terang. Supaya berwarna, tiap piksel menyimpan tiga bilangan.":
      "One number only records light and dark. For color, each pixel stores three numbers.",
    "Urutannya merah, hijau, biru. 0 berarti tidak menyala, 255 menyala penuh.":
      "The order is red, green, blue. 0 means off, 255 means full brightness.",
    "Ini merah.": "This is red.",
    "Nyalakan hijau juga": "Turn on green too",
    "Bilangannya jadi 255, 255, 0. Cahaya merah dan hijau yang bercampur terlihat kuning.":
      "The numbers become 255, 255, 0. Red and green light mixed together look yellow.",
    "Di layar yang bercampur adalah cahaya, jadi hasilnya lain dengan mencampur cat.":
      "Screens mix light, not paint, so the mixes behave differently.",
    "Lho, jadi kuning!": "Whoa, it turned yellow!",
    "Buat warna lain": "Make other colors",
    "Lihat warna apa saja yang harus menyala. Isi 255 di urutannya: merah, hijau, biru. Sisanya 0.":
      "Check which lights need to be on. Put 255 in their spots (red, green, blue) and 0 for the rest.",
    "Satu piksel pita Moci masih hitam: 0, 0, 0. Dini mau piksel itu hijau.":
      "One pixel of Moci's ribbon is still black: 0, 0, 0. Dini wants it green.",
    "Satu piksel pita Moci masih hitam: 0, 0, 0. Dini mau piksel itu putih, yaitu ketiga warnanya menyala penuh.":
      "One pixel of Moci's ribbon is still black: 0, 0, 0. Dini wants it white: all three lights at full.",
    "Satu piksel pita Moci masih hitam: 0, 0, 0. Dini mau piksel itu ungu, campuran merah dan biru.":
      "One pixel of Moci's ribbon is still black: 0, 0, 0. Dini wants it purple: a mix of red and blue.",
    "Urutannya merah, hijau, biru.": "The order is red, green, blue.",
    "Tiga bilangan mana yang dipakai?": "Which three numbers work?",
    "Pita hijau, yuk.": "Green ribbon, please.",
    "Yang menyala bilangan pertama, jadi merah.":
      "The first number is lit, so that makes red.",
    "Yang menyala bilangan ketiga, jadi biru.":
      "The third number is lit, so that makes blue.",
    "Kalau putih?": "What about white?",
    "Tidak ada yang menyala, jadi tetap hitam.": "Nothing is lit, so it stays black.",
    "Baru merah yang menyala.": "Only red is lit so far.",
    "Ungu cantik juga.": "Purple's pretty too.",
    "Baru biru yang menyala.": "Only blue is lit so far.",
    "Yang menyala merah dan hijau, jadi kuning.":
      "Red and green are lit, which makes yellow.",
    "Tiga bilangan sudah cukup untuk warna satu piksel.":
      "Three numbers are enough for one pixel's color.",
    "Cantik!": "Lovely!",
    "Bandingkan dua warna": "Compare two colors",
    "Dua piksel": "Two pixels",
    "255, 0, 0: merah. 0, 0, 255: biru.": "255, 0, 0: red. 0, 0, 255: blue.",
    "Dua piksel ini sama-sama berisi satu 255 dan dua 0.":
      "Both pixels hold one 255 and two 0s.",
    "Kenapa warnanya berbeda?": "Why are their colors different?",
    "Bukan itu.": "Not that.",
    "Kenapa, ya?": "Why is that?",
    "Jumlahnya berbeda": "Their totals are different",
    "Dua-duanya berjumlah 255.": "Both add up to 255.",
    "Yang terakhir lebih terang": "The last one is brighter",
    "255 di urutan mana pun sama-sama menyala penuh.":
      "255 in any spot is equally at full brightness.",
    "Letak 255-nya berbeda": "255 is in a different spot",
    "Bilangan pertama selalu untuk merah, kedua hijau, ketiga biru.":
      "The first number is always red, second is green, third is blue.",
    "Tiap bilangan memakai satu byte, jadi satu piksel berwarna di sini memakai tiga byte.":
      "Each number takes one byte, so one color pixel here uses three bytes.",
    "Urutannya penting.": "The order matters.",

    // simpan-foto-coba.tsx section 3
    "Hitung lebar baru dan tinggi baru dulu. Lalu kalikan keduanya.":
      "Find the new width and new height first. Then multiply them.",
    "Gambar baru": "New picture",
    "Gambar sekarang": "Current picture",
    "Berapa piksel di gambar baru?": "How many pixels in the new picture?",
    "Biar lebih halus.": "To make it smoother.",
    "Yang ini kecil.": "This one's tiny.",
    "Yang ini persegi.": "This one's a square.",
    "Itu kalau cuma lebarnya atau cuma tingginya yang dua kali.":
      "That's if only the width or only the height doubled.",
    "Yang dua kali cuma lebar dan tinggi, jadi dua kali dua.":
      "Both width and height doubled, so it's two times two.",
    "Gambar barunya bisa dibagi empat, dan tiap bagian sebanyak gambar lama.":
      "The new picture splits into four quarters, each with as many pixels as the old one.",
    "Sekarang hitung ukurannya dalam byte.": "Now calculate its size in bytes.",
    "Pas empat!": "Four times exact!",
    "Hitung byte-nya": "Count the bytes",
    "Kalikan jumlah piksel dengan banyaknya bilangan tiap piksel. Satu bilangan satu byte.":
      "Multiply the pixel count by how many numbers each pixel stores. One number is one byte.",
    "Jumlah piksel": "Pixel count",
    "Bilangan tiap piksel": "Numbers per pixel",
    "Semuanya": "Total",
    "Belum dikalikan": "Not multiplied yet",
    "Sudah dikalikan": "Multiplied",
    "Satu bilangan satu byte.": "One number takes one byte.",
    "Berapa byte semuanya?": "How many bytes in total?",
    "Berwarna semua.": "Full color.",
    "Itu kalau satu piksel cuma satu bilangan.":
      "That's if each pixel only held one number.",
    "Tiga byte itu untuk tiap piksel, bukan sekali saja.":
      "Those three bytes are for every pixel, not just once.",
    "Yang ini abu-abu.": "This one's grayscale.",
    "Gambar abu-abu cuma menyimpan satu bilangan tiap piksel.":
      "A grayscale picture only stores one number per pixel.",
    "Satu byte itu untuk tiap piksel, bukan sekali saja.":
      "That one byte is for every pixel, not just once.",
    "Kecil, tapi berwarna.": "Small, but in color.",
    "File foto di HP biasanya lebih kecil dari data mentahnya.":
      "Photo files on a phone are usually smaller than their raw data.",
    "Kok bisa lebih kecil?": "How can it be smaller?",

    // simpan-foto-coba.tsx section 4
    "Kasus baru. Foto langit dan foto kerikil Raka sama-sama berwarna dan 10 × 8 piksel.":
      "New case. Raka's sky photo and pebble photo are both color and 10 × 8 pixels.",
    "Data mentahnya sama, 240 byte. Tapi file foto langit lebih kecil.":
      "Their raw data is the same: 240 bytes. Yet the sky photo file is smaller.",
    "Foto langit satu warna. Foto kerikil banyak warna.":
      "The sky photo is one flat color. The pebble photo has lots of colors.",
    "Foto langit": "Sky photo",
    "Foto kerikil": "Pebble photo",
    "Padahal sama besar.": "Even though they're the same size.",
    "Lihat cara menulisnya": "See how it's written",
    "Di foto langit, bilangan merah satu baris sama semua. HP bisa menulis “10 kali 110”.":
      "In the sky photo, every red value on a row is the same. The phone can just write “10 times 110”.",
    "Semua piksel tetap bisa dibangun lagi. Ada juga cara yang membuang sedikit rincian.":
      "Every pixel can still be rebuilt. There are also ways that trim a bit of fine detail.",
    "Ditulis: 10 kali 110": "Written: 10 times 110",
    "Hemat tulisan.": "Saves writing.",
    "Cek baris lain": "Check other rows",
    "Cari bilangan yang sama dan berurutan. Makin panjang urutannya, makin ringkas tulisannya.":
      "Look for the same number repeating in a row. The longer the streak, the shorter the note.",
    "Ini bilangan dari tiga baris sebuah foto abu-abu.":
      "Here are the numbers from three rows of a grayscale photo.",
    "Baris mana yang paling ringkas kalau ditulis seperti “10 kali 110” tadi?":
      "Which row shrinks the most when written like “10 times 110”?",
    "Tiga baris foto": "Three photo rows",
    "Yang ini agak beda.": "This one's a bit different.",
    "Sekali lagi.": "One more time.",
    "Banyaknya piksel tidak berkurang. Yang lebih pendek cuma tulisannya di file.":
      "The number of pixels didn't shrink. Only the way it's written in the file got shorter.",
    "Ringkas!": "So compact!",
    "Bandingkan file lain": "Compare other files",
    "Bandingkan jumlah pikselnya dulu, lalu bilangan tiap piksel. Kalau keduanya sama, lihat apakah bilangannya banyak yang berulang.":
      "Compare pixel count first, then numbers per pixel. If both match, check whether numbers repeat a lot.",
    "Bilangan yang berulang": "Repeating numbers",
    "Lebih kecil": "Smaller",
    "Lebih besar": "Larger",
    "Apa yang membuat ukuran file-nya berbeda?":
      "What makes their file sizes different?",
    "Foto langit dan foto kerikil tadi. File foto langit lebih kecil.":
      "The sky and pebble photos from earlier. The sky file is smaller.",
    "Dua-duanya 10 × 8, jadi sama-sama 80 piksel.":
      "Both are 10 × 8, so both have 80 pixels.",
    "Dua-duanya berwarna, jadi tiga bilangan tiap piksel.":
      "Both are in color, so three numbers per pixel.",
    "Foto langit lebih banyak berulang, jadi tulisannya lebih ringkas.":
      "The sky photo repeats much more, so its file can be written shorter.",
    "Raka memotret kerikil yang sama dua kali, dengan ukuran berbeda.":
      "Raka snapped the same pebbles twice, at different sizes.",
    "Dua-duanya foto kerikil, sama-sama jarang berulang.":
      "Both are pebble photos, so neither repeats much.",
    "Foto B punya empat kali lebih banyak piksel.":
      "Photo B has four times as many pixels.",
    "Kerikil lagi.": "More pebbles.",
    "Foto kerikil 10 × 8 disimpan dua kali, abu-abu dan berwarna.":
      "The 10 × 8 pebble photo is saved twice: grayscale and color.",
    "Yang berwarna menyimpan tiga bilangan tiap piksel, yang abu-abu satu.":
      "The color one stores three numbers per pixel; the grayscale one stores one.",
    "Warnanya dihapus.": "Color stripped out.",
    "Saat foto dibuka, semua piksel dibangun lagi. Jadi data mentahnya tetap sebesar semula.":
      "When you open the photo, every pixel gets rebuilt. So the raw data is still just as big as before.",
    "Oh, dua ukuran!": "Oh, two different sizes!",

    // SVG card texts in compare()
    Langit: "Sky",
    Kerikil: "Pebbles",
    "Foto A": "Photo A",
    "Foto B": "Photo B",
    "Abu-abu": "Grayscale",
    Berwarna: "Color",
    "3 bilangan": "3 numbers",
    "1 bilangan": "1 number",
    "warna polos": "solid color",
    "warna beragam": "varied colors",
    "terang beragam": "varied shades",

    // simpan-foto-kesimpulan.tsx
    "Gambar terdiri dari [piksel].": "Pictures are made of [piksel].",
    "Wajah Moci dari 5 kali 4 piksel.": "Moci's face made of 5 by 4 pixels.",
    "Tiap piksel berisi bilangan.": "Each pixel holds numbers.",
    "255, 255, 0 kuning": "255, 255, 0 yellow",
    "Lebar dan tinggi dua kali.": "Double width and height.",
    "4 kali": "4 times",
    pikselnya: "the pixels",
    "4 kali pikselnya": "4 times the pixels",
    "File bisa lebih ringkas.": "Files can be written shorter.",
    "10 kali 110": "10 times 110",
    "di file": "in the file",
    "10 kali 110 di file": "10 times 110 in the file",
    "Gambar disimpan sebagai bilangan untuk tiap piksel. Mengganti satu bilangan mengubah satu piksel. Data mentah dihitung dari semua piksel, sedangkan file bisa ditulis lebih ringkas.":
      "Pictures are stored as numbers for each pixel. Changing one number changes one pixel. Raw data counts every pixel, while the file itself can be written much shorter.",

    // simpan-foto-ulang.tsx
    merah: "red",
    hijau: "green",
    biru: "blue",
    kuning: "yellow",
    ungu: "purple",
    putih: "white",
    "Bilangan 255 selalu berarti merah.": "The number 255 always means red.",
    "255 berarti menyala penuh. Warnanya ditentukan urutannya.":
      "255 means full brightness. The position decides which color.",
    "Letak piksel menentukan warnanya.": "Where a pixel sits decides its color.",
    "Warna piksel ditentukan oleh bilangannya.": "A pixel's color is decided by its numbers.",
    "Mengubah satu sisi melipatgandakan sisi lainnya juga.":
      "Changing one side scales the other side too.",
    "Hitung lebar dan tinggi yang baru, lalu kalikan.":
      "Find the new width and height, then multiply them.",
    "Ukuran baru didapat dengan menambah, bukan mengalikan.":
      "You find the new size by adding, not multiplying.",
    "Urutannya merah, hijau, biru. Kuning didapat kalau merah dan hijau menyala bersama.":
      "The order is red, green, blue. Yellow happens when red and green light up together.",
    "Pita Moci dan lampu lalu lintas memakai aturan yang sama.":
      "Moci's ribbon and the traffic light follow the exact same rule.",
    "Tiap [piksel] berisi tiga bilangan, dan urutannya menentukan warna mana yang menyala.":
      "Each [piksel] holds three numbers, and their order decides which colors light up.",
    Pita: "Ribbon",
    "merah, hijau,": "red, green,",
    Lampu: "Light",
    "tiga piksel": "three color",
    berwarna: "pixels",
    "Kenapa 255, 0, 0 jadi merah?": "Why does 255, 0, 0 make red?",
    "Kenapa 255, 255, 0 jadi kuning?": "Why does 255, 255, 0 make yellow?",
    "Kenapa 0, 255, 0 jadi hijau?": "Why does 0, 255, 0 make green?",
    "Sesudah diganti": "After changing",
    "Bilangannya diganti jadi apa?": "What should the numbers be changed to?",
    "Kok berhenti biru?": "Why is stop blue?",
    "Bilangan kedua untuk hijau.": "The second number is for green.",
    "Ketiganya menyala, jadi putih.": "All three are lit, making white.",
    "Baris 1 selalu merah": "Row 1 is always red",
    "Baris cuma menunjuk letaknya. Warnanya dari bilangan.":
      "The row just shows its position. The color comes from the numbers.",
    "255 selalu merah": "255 is always red",
    "255 di urutan ketiga tadi terlihat biru.":
      "255 in the third spot showed up as blue.",
    "Bilangan pertama merah": "First number is red",
    "Merahnya dua.": "Two reds?",
    "Cuma hijau yang menyala.": "Only green is lit.",
    "Yang menyala merah dan biru, jadi ungu.":
      "Red and blue are lit, making purple.",
    "Merah dan hijau menyala": "Red and green are lit",
    "Bilangan kedua kuning": "Second number is yellow",
    "Bilangan kedua untuk hijau. Kuning itu campuran.":
      "The second number is green. Yellow is a mix.",
    "Baris 2 selalu kuning": "Row 2 is always yellow",
    "Boleh jalan, nggak?": "Can we go yet?",
    "Bilangan pertama untuk merah.": "The first number is for red.",
    "Bilangan ketiga untuk biru.": "The third number is for blue.",
    "Bilangan ketiga hijau": "Third number is green",
    "Hanya hijau yang menyala": "Only green is lit",
    "255 selalu hijau": "255 is always green",
    "255 di urutan pertama terlihat merah.":
      "255 in the first spot showed up as red.",
    "Hitung lebar dan tinggi papan baru dulu. Kalikan keduanya, lalu satu piksel satu byte.":
      "Find the new sign's width and height first. Multiply them, then one byte per pixel.",
    "Gambar Moci dan papan toko sama-sama dihitung dari lebar kali tinggi.":
      "Both Moci's drawing and the shop sign are counted as width times height.",
    "Ini ukuran data mentah. File yang menyimpan [piksel] itu bisa lebih kecil.":
      "That's the raw data size. The file storing those [piksel] can be smaller.",
    "5 × 4 jadi": "5 × 4 becomes",
    "Papan toko": "Shop sign",
    diperbesar: "scaled up",
    "Dari mana 96 byte itu?": "Where do those 96 bytes come from?",
    "Dari mana 48 byte itu?": "Where do those 48 bytes come from?",
    "Dari mana 216 byte itu?": "Where do those 216 bytes come from?",
    Lebar: "Width",
    Tinggi: "Height",
    "Data mentah": "Raw data",
    "Papan sekarang": "Current sign",
    "Papan baru": "New sign",
    "Data mentahnya tadi 24 byte.": "The raw data before was 24 bytes.",
    "Sekarang jadi berapa byte?": "How many bytes is it now?",
    "Papan toko 6 × 4 piksel, satu byte tiap piksel. Lebar dan tingginya dibuat dua kali.":
      "A 6 × 4 pixel shop sign, one byte per pixel. Its width and height are doubled.",
    "Tokonya makin besar.": "The shop's getting bigger.",
    "Itu kalau cuma satu sisi yang dua kali.": "That's if only one side doubled.",
    "Lebar dan tingginya dikalikan dua, bukan ditambah dua.":
      "Width and height are multiplied by two, not increased by two.",
    "Dua sisi yang berubah, jadi dua kali dua.":
      "Two sides changed, so it's two times two.",
    "Pikselnya dikalikan, bukan ditambah.": "Pixels multiply, they don't add.",
    "Papan toko 6 × 4 piksel, satu byte tiap piksel. Lebarnya dibuat dua kali, tingginya tetap.":
      "A 6 × 4 pixel shop sign, one byte per pixel. Its width is doubled; its height stays the same.",
    "Memanjang, ya.": "Stretching out sideways.",
    "Tingginya tetap 4, jadi cuma dua kali.":
      "Height stayed 4, so it only doubled.",
    "Lebarnya dikalikan dua, bukan ditambah.":
      "Width is multiplied by two, not added.",
    "Tingginya tidak berubah.": "The height didn't change.",
    "Tiap baris bertambah 6 piksel, dan barisnya ada 4.":
      "Each row gains 6 pixels, and there are 4 rows.",
    "Papan toko 6 × 4 piksel, satu byte tiap piksel. Lebar dan tingginya dibuat tiga kali.":
      "A 6 × 4 pixel shop sign, one byte per pixel. Both width and height are tripled.",
    "Sekalian yang besar.": "Go big all at once.",
    "Itu kalau cuma satu sisi yang tiga kali.": "That's if only one side tripled.",
    "Itu enam kali. Tiga kali tiga jadi sembilan kali.":
      "That's six times. Three times three is nine times.",
    "Dua sisi yang berubah, jadi tiga kali tiga.":
      "Two sides changed, so it's three times three.",
    "Tiga kali tiga itu sembilan, bukan enam.":
      "Three times three is nine, not six.",
  },
  patterns: [
    // both() & lines() & lights() aria-labels
    [
      /^Baris 1: [^.]+(?:\. Baris \d+: [^.]+)*\.(?: Ditandai: kolom \d+, baris \d+\.)?$/,
      (full) =>
        full
          .replace(/Baris (\d+):/g, "Row $1:")
          .replace(/Ditandai: kolom (\d+), baris (\d+)\./g, "Highlighted: column $1, row $2.")
          .replace(/, (merah|hijau|biru|kuning|ungu|putih)\./g, (_, c) => `, ${enColor(c!)}.`),
    ],

    // cards() aria-label
    [
      /^(Langit|Foto A|Abu-abu): ([^.]+)\. (Kerikil|Foto B|Berwarna): ([^.]+)\.$/,
      (_, n1, f1, n2, f2) =>
        `${enFact(n1!)}: ${f1!.split(", ").map(enFact).join(", ")}. ${enFact(n2!)}: ${f2!.split(", ").map(enFact).join(", ")}.`,
    ],

    // pixel() aria-label & legend
    [
      /^Satu piksel ([^:]+): merah (\d+), hijau (\d+), biru (\d+)\.$/,
      (_, c, r, g, b) => `One ${enColor(c!)} pixel: red ${r}, green ${g}, blue ${b}.`,
    ],
    [/^Terlihat (.+)$/, (_, c) => `Looks ${enColor(c!)}`],

    // grown() aria-label
    [
      /^Gambar (\d+) kali (\d+), (\d+) bagian berisi (\d+) piksel\.$/,
      "Picture $1 by $2, $3 parts of $4 pixels each.",
    ],
    [/^Gambar (\d+) kali (\d+), (\d+) piksel\.$/, "Picture $1 by $2, $3 pixels."],

    // sheet() aria-labels
    [
      /^Jumlah piksel: (\d+)\. Bilangan tiap piksel: (\d+)\.(?: Semuanya: (\d+) byte\.)?$/,
      (_, count, each, total) =>
        `Pixel count: ${count}. Numbers per pixel: ${each}.${total ? ` Total: ${total} bytes.` : ""}`,
    ],
    [
      /^Lebar: (\d+) piksel\. Tinggi: (\d+) piksel\. Data mentah: (\d+) byte\.$/,
      "Width: $1 pixels. Height: $2 pixels. Raw data: $3 bytes.",
    ],

    // edit() & mark()
    [/^Yang berubah cuma kolom (\d+), baris (\d+)\. Bilangannya sekarang (\d+)\.$/, "Only column $1, row $2 changed. Its number is now $3."],
    [/^Terpilih: kolom (\d+), baris (\d+)\. Bilangannya (\d+)\.$/, "Selected: column $1, row $2. Its number is $3."],
    [/^Ganti jadi (\d+)$/, "Change to $1"],
    [
      /^Piksel yang ditandai sekarang (hitam|putih|abu-abu)\. Dini mau piksel itu jadi (hitam|putih|abu-abu)\.$/,
      (_, from, to) => `The highlighted pixel is now ${enColor(from!)}. Dini wants it to be ${enColor(to!)}.`,
    ],
    [/^Kolom (\d+), baris (\d+): (\d+)$/, "Column $1, row $2: $3"],
    [
      /^Kolom dan barisnya tertukar, jadi yang diganti kolom (\d+), baris (\d+)\.$/,
      "Columns and rows got swapped, so you changed column $1, row $2.",
    ],
    [/^Letaknya tepat, tapi (\d+) itu (hitam|putih|abu-abu)\.$/, (_, n, c) => `Right spot, but ${n} is ${enColor(c!)}.`],
    [
      /^Yang ditandai kolom (\d+), baris (\d+)\. Untuk (hitam|putih|abu-abu), bilangannya (\d+)\.$/,
      (_, col, row, c, val) => `The highlighted pixel is column ${col}, row ${row}. For ${enColor(c!)}, the number is ${val}.`,
    ],

    // ribbon()
    [
      /^Untuk (merah|hijau|biru|kuning|ungu|putih|hitam), bilangannya ([0-9, ]+)\.$/,
      (_, c, nums) => `For ${enColor(c!)}, the numbers are ${nums}.`,
    ],

    // grow() & size()
    [
      /^Gambar ini lebarnya (\d+) dan tingginya (\d+), jadi (\d+) piksel\. Lebar dan tingginya lalu dibuat dua kali\.$/,
      "This picture is $1 wide and $2 tall, making $3 pixels. Then its width and height are doubled.",
    ],
    [/^(\d+) × (\d+) = (\d+) piksel\. Itu empat kali (\d+)\.$/, "$1 × $2 = $3 pixels. That's four times $4."],
    [
      /^Gambar (berwarna|abu-abu) (\d+) × (\d+) punya (\d+) piksel\. Tiap piksel menyimpan (tiga bilangan|satu bilangan)\.$/,
      (_, kind, w, h, count, each) =>
        `A ${kind === "berwarna" ? "color" : "grayscale"} ${w} × ${h} picture has ${count} pixels. Each pixel stores ${each === "tiga bilangan" ? "three numbers" : "one number"}.`,
    ],
    [/^(\d+) × (\d+) = (\d+) byte\. Ini ukuran data mentahnya, yaitu semua bilangan ditulis satu per satu\.$/, "$1 × $2 = $3 bytes. That's the raw data size, with every number written one by one."],
    [/^(\d+) × (\d+) = (\d+) byte\.$/, "$1 × $2 = $3 bytes."],

    // short()
    [/^Baris (\d+): (.+)$/, (_, r, runs) => `Row ${r}: ${enRuns(runs!)}`],
    [/^Baris (\d+) cukup ditulis “(.+)”\.$/, (_, r, runs) => `Row ${r} can just be written “${enRuns(runs!)}”.`],
    [/^Baris (\d+)$/, "Row $1"],
    [/^Di baris (\d+) bilangannya berganti terus, jadi harus ditulis satu per satu\.$/, "In row $1 the numbers keep changing, so they have to be written one by one."],

    // traffic() & board()
    [
      /^Raka menggambar lampu lalu lintas dari tiga piksel\. Piksel di baris (\d+) harusnya (merah|hijau|biru|kuning|ungu|putih), tapi terlihat (merah|hijau|biru|kuning|ungu|putih)\.$/,
      (_, r, goal, now) => `Raka drew a traffic light out of three pixels. Row ${r} should be ${enColor(goal!)}, but it looks ${enColor(now!)}.`,
    ],
    [/^Baris (\d+) keliru$/, "Row $1 is wrong"],
    [/^Baris (\d+) (sekarang|jadi) (merah|hijau|biru|kuning|ungu|putih)\.$/, (_, r, verb, c) => `Row ${r} ${verb === "sekarang" ? "is now" : "turned"} ${enColor(c!)}.`],
    [/^Data mentahnya jadi (\d+) byte\.$/, "The raw data becomes $1 bytes."],

    // generic units / SVG labels
    [/^(.+) piksel$/, "$1 pixels"],
    [/^(\d+) byte$/, (_, n) => `${n} ${n === "1" ? "byte" : "bytes"}`],
  ],
};

export default pack;
