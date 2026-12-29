import type { Pack } from "../../lang";

const whoseMap = (w: string) =>
  w.replace("HP Ibu", "Mom's phone")
    .replace("laptop Raka", "Raka's laptop")
    .replace("Laptop Raka", "Raka's laptop")
    .replace("tablet Nenek", "Grandma's tablet")
    .replace("Tablet Nenek", "Grandma's tablet")
    .replace("laptop Dini", "Dini's laptop")
    .replace("Laptop Dini", "Dini's laptop");

const appNames: Record<string, string> = {
  G: "Game",
  L: "Music",
  F: "Photos",
  V: "Video",
  T: "Translate",
  R: "Tidy",
};

const pack: Pack = {
  exact: {
    // Shared mission() UI strings (misi-video-kejadian.tsx)
    "Buka buktinya dulu.": "Check the evidence first.",
    "belum dicek": "not checked",
    "Buktinya sudah cukup, atau cek yang lain?": "Enough evidence, or check another clue?",
    "Baru satu bukti.": "Just one clue.",
    "Dua bukti.": "Two clues.",
    "Semua sudah dicek.": "All clues checked.",
    "Tunjuk sebabnya": "Point out the cause",
    "Hmm, apa ya?": "Hmm, what is it?",
    "Buktinya cocok. Sekarang pilih tindakannya.": "The evidence fits. Now pick an action.",
    "Ketemu!": "Found it!",
    "Pilih tindakan": "Pick an action",
    "Berarti sebabnya bukan itu.": "So that's not the cause.",
    "Bukan itu.": "Not that one.",
    "Periksa lagi": "Check again",
    "Minta petunjuk": "Get a hint",
    "Cara membaca buktinya:": "How to read the evidence:",
    "Pelan-pelan.": "Take it slow.",
    "Buktinya bisa dibuka lagi kapan saja.": "You can reopen the evidence anytime.",
    "Mana yang mau diperiksa?": "Which one do you want to check?",
    "Cek lagi.": "Check again.",
    "Tindakan mana yang dicoba?": "Which action should we try?",
    "Coba yang mana?": "Which one to try?",
    "Itu sudah dilakukan tadi.": "We already did that.",
    "Hasilnya tetap sama. Cari apa lagi yang masih kurang.": "Still the same result. See what else is missing.",
    "Baru separuh.": "Halfway there.",
    "Belum beres.": "Not fixed yet.",
    "Coba tindakan lain": "Try another action",

    // turns() helper labels (ganda-kejadian.tsx)
    "Inti 1": "Core 1",
    "Inti 2": "Core 2",
    "Belum ada yang bekerja": "Nothing running yet",

    // Player & stock SVG/labels (misi-video-kejadian.tsx)
    "Videonya berjalan, tapi buram.": "The video plays, but it's blurry.",
    "Videonya berjalan lancar.": "The video plays smoothly.",
    "Videonya berhenti di tengah.": "The video stalled halfway.",
    "Buram": "Blurry",
    "Lancar": "Smooth",
    "Macet": "Stalled",
    "Diputar": "Playing",
    "2 menit": "2 min",
    "Sudah sampai": "Downloaded",
    "2 menit 40 detik": "2 min 40 sec",
    "Video diputar sampai 2 menit. Datanya sudah sampai 2 menit 40 detik.": "Video is at 2 min. Data has arrived up to 2 min 40 sec.",
    "Video diputar sampai 2 menit. Datanya sudah sampai 2 menit.": "Video is at 2 min. Data has arrived up to 2 min.",
    "HP Ibu": "Mom's phone",
    "Laptop Raka": "Raka's laptop",
    "Tablet Nenek": "Grandma's tablet",
    "Laptop Dini": "Dini's laptop",

    // Clues & sheets (misi-video-kejadian.tsx)
    "Cek cadangan video": "Check video buffer",
    "Cadangan": "Buffer",
    "40 detik": "40 sec",
    "0 detik": "0 sec",
    "Cadangan adalah video yang sudah sampai, tapi belum diputar.": "The buffer is video data that already arrived, waiting to be played.",
    "Cek jalurnya": "Check the line",
    "Data yang datang": "Data arriving",
    "Kabel rumah": "Home line",
    "Mengunduh juga": "Also downloading",
    "tidak ada": "none",
    "Yang didapat": "Speed received",
    "Cek CPU": "Check CPU",
    "Giliran video": "Video's turns",
    "Video (V) perlu 4 dari 8 giliran [CPU].": "Video (V) needs 4 out of 8 [CPU] turns.",

    // Causes & beliefs (misi-video-kejadian.tsx)
    "Situsnya telat mengirim": "The site sends too slowly",
    "Datanya datang lebih cepat daripada yang diperlukan video.": "Data is arriving faster than the video needs.",
    "Yang didapat kecil karena kabel rumahnya dipakai beberapa perangkat.": "Speed is low because several devices are sharing the home line.",
    "Kabel rumahnya longgar dan tidak dibagi, tapi data yang datang sedikit. Situsnya yang telat.": "The home line is unshared with plenty of room, yet little data arrives. The site is too slow.",
    "Video macet pasti karena situsnya telat mengirim.": "A stalling video must mean the site is sending slowly.",
    "Bandingkan data yang datang dengan yang diperlukan, lalu lihat apakah jalurnya sedang dibagi.": "Compare arriving speed against what's needed, then check if the line is shared.",
    "Jalurnya dibagi": "The line is shared",
    "Tidak ada perangkat lain yang sedang mengunduh.": "No other devices are downloading right now.",
    "Beberapa perangkat memakai kabel rumah bersamaan, jadi bagian untuk video terlalu kecil.": "Several devices share the home line at once, leaving too small a slice for the video.",
    "Video macet pasti karena ada yang ikut memakai internet.": "A stalling video must mean someone else is using the internet.",
    "Cek apakah ada perangkat lain yang mengunduh, dan berapa yang masih didapat video.": "Check if other devices are downloading, and how much speed the video still gets.",
    "CPU-nya sibuk": "The CPU is busy",
    "Video sudah mendapat giliran CPU yang ia perlukan.": "Video already gets all the CPU turns it needs.",
    "CPU dipakai aplikasi lain, jadi video tidak mendapat cukup giliran.": "Other apps are using the CPU, so the video doesn't get enough turns.",
    "Video macet pasti karena CPU sibuk.": "A stalling video must mean the CPU is busy.",
    "Hitung giliran yang didapat video. Kalau cukup, cari sebab lain.": "Count the turns the video gets. If there are enough, look elsewhere.",

    // Hints, actions, and missions (misi-video-kejadian.tsx)
    "Cadangan 0 berarti datanya telat, jadi baca jalurnya. Cadangan masih ada berarti datanya sudah sampai, jadi baca CPU.": "Zero buffer means data is late, so check the line. Still have buffer? The data is already there, so check the CPU.",
    "Bisa datanya, jalurnya, atau [CPU].": "Could be the data, the line, or the [CPU].",
    "Jeda unduhan lain": "Pause other downloads",
    "Tidak ada unduhan lain yang bisa dijeda. Videonya masih macet.": "There are no other downloads to pause. The video still stalls.",
    "Jalurnya memang tidak sedang dibagi.": "The line wasn't being shared anyway.",
    "Tutup aplikasi lain": "Close other apps",
    "Aplikasi lain ditutup, tapi videonya masih macet.": "Other apps were closed, yet the video still stalls.",
    "Giliran CPU bertambah, padahal yang kurang datanya. Aplikasinya dibuka lagi.": "CPU turns went up, yet it was data that was missing. Reopened the apps.",
    "Turunkan mutu video": "Lower video quality",
    "Videonya jalan, tapi tulisannya buram dan tidak terbaca.": "The video plays, but the small text is too blurry to read.",
    "Mutu rendah memang perlu lebih sedikit data. Mutunya dikembalikan.": "Lower quality does need less data. Switched the quality back.",

    "Video menjahit di HP Ibu macet terus.": "The sewing video on Mom's phone keeps stalling.",
    "Ibu jadi bingung.": "Mom's getting confused.",
    "Kenapa videonya macet?": "Why is the video stalling?",
    "Ibu perlu membaca tulisan kecil di video itu, jadi gambarnya harus tetap tajam.": "Mom needs to read the small captions in that video, so the picture has to stay sharp.",
    "Unduhan lain dijeda. HP Ibu mendapat 20 Mbps, dan videonya lancar.": "Other downloads paused. Mom's phone gets 20 Mbps, and the video plays smoothly.",
    "Yang kurang bagian jalurnya. Aplikasi lain dan mutunya tidak perlu diubah.": "The line slice was what fell short. Other apps and quality didn't need touching.",
    "Ibu bisa lanjut!": "Mom can keep sewing!",

    "Video menggambar di laptop Raka macet terus.": "The drawing video on Raka's laptop keeps stalling.",
    "Persis seperti Ibu.": "Just like Mom's!",
    "Raka mau videonya lancar sekarang. Foto dan Game boleh dilanjutkan nanti.": "Raka wants the video smooth right now. Photos and Game can wait until later.",
    "Mutunya turun, tapi videonya masih macet.": "Lowered the quality, yet the video still stalls.",
    "Datanya sudah cukup dari tadi. Yang kurang giliran CPU. Mutunya dikembalikan.": "Data was plenty all along. It was short on CPU turns. Switched the quality back.",
    "Foto dan Game ditutup. Video mendapat 4 giliran, dan gambarnya lancar.": "Closed Photos and Game. Video gets 4 turns, and playback is smooth.",
    "Gejalanya sama dengan HP Ibu, tapi sebabnya lain. Cadangan videonya dari tadi masih ada.": "Same symptom as Mom's phone, different cause. The video buffer was full the whole time.",
    "Beda sebab, ternyata.": "Different cause after all.",

    // Missions in coba (misi-video-coba.tsx)
    "Video berkebun di tablet Nenek macet terus.": "The gardening video on Grandma's tablet keeps stalling.",
    "Kata AI, internetnya kurang besar. Atau [CPU]-nya?": "The AI says the internet plan isn't big enough. Or is it the [CPU]?",
    "AI-nya yakin banget.": "The AI sounds really sure.",
    "Nenek cuma mau melihat bunganya. Gambar yang sedikit buram tidak apa-apa.": "Grandma just wants to see the flowers. A slightly softer picture is fine.",
    "Dengan mutu rendah, videonya cuma perlu 2 [Mbps]. Yang datang 3 Mbps, jadi lancar.": "At lower quality, the video only needs 2 [Mbps]. 3 Mbps arrives, so it plays smoothly.",
    "Internet Nenek 40 Mbps, jauh dari penuh. Menambahnya tidak akan menolong.": "Grandma's line is 40 Mbps, nowhere near full. Upgrading it wouldn't help.",
    "Tebakan AI-nya keliru.": "The AI guessed wrong.",

    "Video kelas di laptop Dini macet terus.": "The class video on Dini's laptop keeps stalling.",
    "Aku ketinggalan pelajaran!": "I'm missing the lesson!",
    "Tulisan guru di papan harus tetap terbaca.": "The teacher's writing on the board has to stay readable.",
    "Unduhan lain dijeda, tapi videonya masih macet.": "Other downloads paused, yet the video still stalls.",
    "Datanya sekarang cukup. Berarti ada yang lain. Unduhannya tetap dijeda.": "Data is enough now. That means something else is off. Keeping downloads paused.",
    "Mutunya turun, dan tulisan guru di papan jadi tidak terbaca.": "Quality dropped, and the teacher's board writing became unreadable.",
    "Mutu rendah perlu lebih sedikit data, tapi papannya harus terbaca. Mutunya dikembalikan.": "Lower quality uses less data, but the board must stay readable. Restored quality.",
    "Giliran CPU sekarang cukup. Berarti ada yang lain. Aplikasinya tetap ditutup.": "CPU turns are enough now. Something else is still off. Keeping those apps closed.",
    "Cadangan 0 berarti datanya telat, jadi baca jalurnya. Cadangan masih ada berarti datanya sudah sampai, jadi baca CPU. Bisa dua-duanya.": "Zero buffer means data is late, so check the line. Still have buffer? Data is already there, so check the CPU. It can be both.",
    "Datanya cukup, giliran CPU-nya juga. Kelasnya lancar.": "Enough data and enough CPU turns. Class plays smoothly.",
    "Ada dua sebab sekaligus. Membetulkan satu belum cukup, jadi periksa lagi sesudah bertindak.": "Two causes at once. Fixing one wasn't enough, so re-check after each action.",
    "Kelihatan papannya!": "I can read the board!",

    // Recap (misi-video-kesimpulan.tsx)
    "Cadangan 0: datanya telat.": "Zero buffer: data is late.",
    "baca jalurnya": "check the line",
    "0 detik baca jalurnya": "0 sec check the line",
    "Jalurnya bisa sedang dibagi.": "The line might be shared.",
    "Dibagi": "Shared",
    "jeda yang lain": "pause others",
    "Dibagi jeda yang lain": "Shared pause others",
    "Cadangan ada: lihat [CPU].": "Buffer ready: check [CPU].",
    "hitung giliran": "count turns",
    "40 detik hitung giliran": "40 sec count turns",
    "Masih macet? Cek lagi.": "Still stalling? Check again.",
    "Cek lagi": "Check again",
    "bisa dua sebab": "could be two causes",
    "Cek lagi bisa dua sebab": "Check again could be two causes",
    "Video yang macet terlihat sama dari luar. Buka buktinya dulu, pilih tindakan yang cocok, lalu periksa lagi hasilnya.": "A stalling video looks the same from the outside. Open the evidence first, pick the right action, then check the result again.",

    // Review cases (misi-video-ulang.tsx)
    "Bukti apa pun cukup untuk menentukan sebabnya.": "Any clue is enough to pin down the cause.",
    "Pilih bukti yang membedakan sebabnya dari sebab lain.": "Pick the clue that separates one cause from the others.",
    "Kalau satu tindakan tidak menolong, masalahnya tidak bisa dibetulkan.": "If one action doesn't help, the problem can't be fixed.",
    "Tindakan yang tidak menolong juga bukti. Sebabnya ada di tempat lain.": "An action that didn't help is evidence too. The cause is somewhere else.",

    "Cadangan 0 berarti datanya telat. Kalau telat, lihat apakah ada yang mengunduh juga. Kalau cadangannya ada, lihat giliran videonya.": "Zero buffer means data is late. If it's late, check if others are downloading. If buffer is there, check the video's turns.",
    "HP Ibu dan TV Paman diperiksa dengan urutan yang sama.": "Mom's phone and Uncle's TV are checked in the exact same order.",
    "Cadangan dulu, lalu jalurnya atau giliran CPU.": "Buffer first, then the line or CPU turns.",
    "cadangan 0,": "buffer 0,",
    "dibagi": "shared",
    "TV Paman": "Uncle's TV",
    "cek": "check",
    "cadangan": "the buffer",
    "Di materi": "In the comic",
    "Hari ini": "Today",
    "Di materi: HP Ibu, cadangan 0,, dibagi. Hari ini: TV Paman, cek, cadangan.": "In the comic: Mom's phone, buffer 0, shared. Today: Uncle's TV, check, the buffer.",
    "Bukti mana yang menunjukkan CPU-nya sibuk?": "Which clue shows the CPU is busy?",
    "Bukti mana yang menunjukkan jalurnya dibagi?": "Which clue shows the line is shared?",
    "Bukti mana yang menunjukkan situsnya telat?": "Which clue shows the site is too slow?",

    "Pertandingan di TV Paman macet. Videonya perlu 12 [Mbps] dan 4 dari 8 giliran [CPU].": "The match on Uncle's TV stalls. The video needs 12 [Mbps] and 4 out of 8 [CPU] turns.",
    "Lagi seru, nih!": "Right at the good part!",
    "30 detik": "30 sec",
    "Datanya sudah sampai. Yang kurang giliran CPU.": "The data already arrived. What's missing is CPU turns.",
    "Yang didapat 20 Mbps, lebih dari yang diperlukan.": "Speed received is 20 Mbps, more than needed.",
    "Memang dibagi, tapi 20 Mbps masih lebih dari cukup.": "It is shared, yet 20 Mbps is still plenty.",
    "2 perangkat mengunduh": "2 devices downloading",
    "Benar, tapi datanya tetap cukup.": "True, yet there's still enough data.",
    "Giliran cuma 1 dari 8": "Only 1 of 8 turns",
    "Layarnya macet": "Screen is frozen",
    "Itu gejalanya. Ketiga sebab terlihat begitu.": "That's the symptom. All three causes look like that.",

    "Babak kedua, macet lagi.": "Second half, stalled again.",
    "Bagian untuk TV terlalu kecil, karena jalurnya dibagi.": "The TV's slice is too small because the line is shared.",
    "Yang didapat kecil karena tiga perangkat lain ikut mengunduh.": "Speed is low because three other devices are downloading too.",
    "Videonya mendapat 5 giliran, lebih dari cukup.": "The video gets 5 turns, more than enough.",
    "3 lain ikut mengunduh": "3 others downloading",
    "Cadangannya 0": "Buffer is 0",
    "Itu menunjukkan datanya telat, belum menunjukkan sebabnya.": "That shows data is late, not why it's late yet.",
    "Giliran 5 dari 8": "5 of 8 turns",
    "Itu malah menunjukkan CPU-nya tidak sibuk.": "That actually shows the CPU isn't busy.",

    "Perpanjangan waktu!": "Overtime!",
    "Tidak ada yang membagi jalurnya, tapi datanya sedikit. Situsnya telat.": "Nobody is sharing the line, yet little data arrives. The site is too slow.",
    "Tidak ada perangkat lain yang mengunduh.": "No other devices are downloading.",
    "Jalur yang dibagi juga membuat cadangannya 0.": "A shared line also leaves the buffer at 0.",
    "Itu cuma menunjukkan CPU-nya tidak sibuk.": "That only shows the CPU isn't busy.",
    "4 Mbps tanpa pembagi": "4 Mbps with no sharing",

    // Case 2 (misi-video-ulang.tsx)
    "Tanya: tindakan itu mengubah apa? Kalau videonya jadi lancar, yang diubah itu yang tadi kurang.": "Ask: what did that action change? If the video turns smooth, whatever changed was what was missing.",
    "Hasil sebuah tindakan juga bukti.": "The outcome of an action is evidence too.",
    "Yang menolong menunjukkan apa yang tadi kurang. Yang tidak menolong mencoret satu sebab.": "What helps points to what was missing. What doesn't help rules out one cause.",
    "satu beres,": "one fixed,",
    "cek lagi": "check again",
    "HP Tante": "Auntie's phone",
    "baca": "read",
    "hasilnya": "the outcome",
    "Di materi: Laptop Dini, satu beres,, cek lagi. Hari ini: HP Tante, baca, hasilnya.": "In the comic: Dini's laptop, one fixed, check again. Today: Auntie's phone, read, the outcome.",
    "Dari mana kamu tahu giliran CPU yang kurang?": "How do you know CPU turns were missing?",
    "Dari mana kamu tahu jalurnya tadi dibagi?": "How do you know the line was shared?",
    "Dari mana kamu tahu situsnya yang telat?": "How do you know the site was too slow?",
    "Apa yang mungkin jadi sebabnya?": "What's the likely cause?",
    "Dicoba": "Tried",
    "Hasilnya": "Outcome",
    "lancar": "smooth",
    "tetap macet": "still stalled",

    "Video latihan Tante macet. Tante menutup Game, lalu videonya lancar.": "Auntie's workout video stalls. Auntie closes Game, and the video turns smooth.",
    "tutup Game": "close Game",
    "Dicoba: tutup Game. Hasilnya: lancar.": "Tried: close Game. Outcome: smooth.",
    "Kok langsung jalan?": "Why did it start playing right away?",
    "Yang kurang giliran CPU, dan tadi dipakai Game.": "CPU turns were missing, and Game was using them.",
    "Menutup Game di HP yang sama tidak menghentikan unduhan perangkat lain.": "Closing Game on the same phone doesn't stop downloads on other devices.",
    "Menutup Game tidak mengubah situsnya.": "Closing Game doesn't change the site.",
    "Game memang jahat": "Games are always bad",
    "Bukan soal Game-nya. Yang penting apa yang kembali sesudah ditutup.": "It's not about Game specifically. What matters is what freed up after closing it.",
    "Giliran CPU kembali": "CPU turns freed up",
    "Situsnya jadi cepat": "The site got faster",
    "Situsnya tidak tahu apa yang ditutup di HP Tante.": "The site has no idea what was closed on Auntie's phone.",

    "Video latihan Tante macet. Tante menjeda unduhan laptop, lalu videonya lancar.": "Auntie's workout video stalls. Auntie pauses the laptop download, and the video turns smooth.",
    "jeda unduhan laptop": "pause laptop download",
    "Dicoba: jeda unduhan laptop. Hasilnya: lancar.": "Tried: pause laptop download. Outcome: smooth.",
    "Laptopnya biang kerok?": "Was the laptop the culprit?",
    "Jalurnya tadi dibagi dengan unduhan di laptop.": "The line was being shared with the download on the laptop.",
    "Laptop itu perangkat lain. CPU di HP Tante tidak berubah.": "The laptop is a separate device. The CPU on Auntie's phone didn't change.",
    "Situsnya tidak berubah karena laptop Tante.": "The site didn't change because of Auntie's laptop.",
    "CPU HP jadi longgar": "Phone CPU freed up",
    "Unduhan di laptop tidak memakai CPU di HP.": "Downloads on a laptop don't use the phone's CPU.",
    "Laptopnya rusak": "The laptop is broken",
    "Laptopnya cuma mengunduh lewat jalur yang sama.": "The laptop was just downloading over the same line.",
    "Jalur untuk HP melebar": "More line room for phone",

    "Video latihan Tante macet. Tante menutup semua aplikasi dan menjeda semua unduhan, tapi tetap macet.": "Auntie's workout video stalls. Auntie closes every app and pauses every download, yet it still stalls.",
    "dua-duanya": "both of them",
    "Dicoba: dua-duanya. Hasilnya: tetap macet.": "Tried: both of them. Outcome: still stalled.",
    "Sudah semuanya, lho.": "Tried everything already!",
    "Yang di rumah sudah longgar. Tinggal situsnya yang telat.": "Everything at home is clear. Only the site being slow is left.",
    "Semua aplikasi lain sudah ditutup.": "All other apps are already closed.",
    "Semua unduhan lain sudah dijeda.": "All other downloads are already paused.",
    "Dua sebab sudah dicoret": "Two causes ruled out",
    "Tidak ada yang menolong": "Nothing helped",
    "Justru itu buktinya. Dua sebab lain sudah tidak mungkin.": "That's the proof right there. The other two causes are already impossible.",
    "HP-nya sudah tua": "Phone is old",
    "Umur HP belum diperiksa, dan bukan bukti.": "The phone's age wasn't checked, and it isn't proof.",
  },
  patterns: [
    [/^Kamu sudah membuka (\d+) dari (\d+) bukti\.$/, "You've opened $1 of $2 clues."],
    [/^Video di (.+)$/, (_, w) => `Video on ${whoseMap(w)}`],
    [/^Jalur ke (.+)$/, (_, w) => `Line to ${whoseMap(w)}`],
    [/^Supaya lancar, video ini perlu (\d+) \[Mbps\]\.$/, "To play smoothly, this video needs $1 [Mbps]."],
    [/^(\d+) perangkat$/, "$1 devices"],
    [/^(\d+) dari (\d+)$/, "$1 of $2"],
    [/^Kabel rumah: (\d+ Mbps)\. Mengunduh juga: (tidak ada|\d+ perangkat)\. Yang didapat: (\d+ Mbps)\.$/, (_, line, others, got) =>
      `Home line: ${line}. Also downloading: ${others === "tidak ada" ? "none" : others.replace("perangkat", "devices")}. Speed received: ${got}.`],
    [/^Cadangan: (belum dicek|\d+ detik)\. Data yang datang: (belum dicek|\d+ Mbps)\. Giliran video: (belum dicek|\d+ dari \d+)\.$/, (_, buf, got, turns) =>
      `Buffer: ${buf === "belum dicek" ? "not checked" : buf.replace("detik", "sec")}. Data arriving: ${got === "belum dicek" ? "not checked" : got}. Video's turns: ${turns === "belum dicek" ? "not checked" : turns.replace("dari", "of")}.`],
    [/^Cadangan: (\d+ detik)\. Mengunduh juga: (tidak ada|\d+ perangkat)\. Yang didapat: (\d+ Mbps)\. Giliran video: (\d+ dari \d+)\.$/, (_, buf, others, got, turns) =>
      `Buffer: ${buf.replace("detik", "sec")}. Also downloading: ${others === "tidak ada" ? "none" : others.replace("perangkat", "devices")}. Speed received: ${got}. Video's turns: ${turns.replace("dari", "of")}.`],
    // turns() legend: "V Video", "G Game", etc.
    [/^([GLFVTR]) (Game|Lagu|Foto|Video|Terjemah|Rapikan)$/, (_, letter, name) => `${letter} ${appNames[letter] ?? name}`],
    // turns() display.label: "Inti 1: giliran 1 Video, ... Inti 2: ..."
    [/^Inti 1: .+ Inti 2: .+$/, (full) =>
      full
        .replace(/Inti (\d+):/g, "Core $1:")
        .replace(/semua giliran kosong/g, "all turns empty")
        .replace(/giliran (\d+)/g, "turn $1")
        .replace(/\bLagu\b/g, "Music")
        .replace(/\bFoto\b/g, "Photos")
        .replace(/\bTerjemah\b/g, "Translate")
        .replace(/\bRapikan\b/g, "Tidy")
        .replace(/\bkosong\b/g, "empty")],
  ],
};

export default pack;
