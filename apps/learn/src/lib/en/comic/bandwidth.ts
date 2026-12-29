import type { Pack } from "../../lang";

const PART_EN: Record<string, string> = {
  "Situs video": "Video site",
  "Kabel rumah": "Home line",
  "Wi-Fi": "Wi-Fi",
  "Situs foto": "Photo site",
  "Kabel desa": "Village line",
  "Wi-Fi balai": "Hall Wi-Fi",
};

const translateParts = (text: string) =>
  Object.entries(PART_EN).reduce((acc, [id, en]) => acc.replaceAll(id, en), text);

const pack: Pack = {
  exact: {
    // soal.tsx shared strings
    "Oh, bukan itu.": "Oh, not that one.",
    "Coba yang lain": "Try another one",
    "Minta petunjuk": "Get a hint",
    "Cara mengerjakan soal berikutnya:": "How to tackle the next question:",
    "Pelan-pelan.": "Take it slow.",

    // kasus-ulang.tsx shared strings
    "Keadaan sekarang": "Current state",
    "Di materi": "In the lesson",
    "Hari ini": "Today",

    // bandwidth-kejadian.tsx SVG <text> & labels
    dari: "of",
    MB: "MB",
    "Situs video": "Video site",
    "Kabel rumah": "Home line",
    "Wi-Fi": "Wi-Fi",
    "Video Moci": "Moci's video",
    "Sesudah 1 detik": "After 1 second",
    "Sesudah 8 detik": "After 8 seconds",

    // bandwidth-kejadian.tsx story
    "Dini mau mengunduh video Moci, ukurannya 10 MB. Internet di rumahnya 10 Mb per detik.":
      "Dini wants to download Moci's video, which is 10 MB. Her home internet is 10 Mb per second.",
    "10 dan 10. Dini menebak satu detik langsung selesai.":
      "10 and 10. Dini guesses it'll finish in one second.",
    "Mulai unduh, lalu tunggu satu detik.":
      "Start the download, then wait one second.",
    "Satu detik, pasti!": "One second, easy!",
    "Unduh 1 detik": "Download 1 second",
    "Sesudah satu detik baru 1,25 MB yang terunduh. Masih jauh dari 10 MB.":
      "After one second, only 1.25 MB downloaded. Still nowhere near 10 MB.",
    "Tunggu sampai selesai.": "Wait until it finishes.",
    "Kok baru segitu?": "Why so little?!",
    "Tunggu sampai selesai": "Wait until done",
    "Videonya selesai sesudah 8 detik, delapan kali lebih lama dari tebakan Dini.":
      "The video finishes after 8 seconds, eight times longer than Dini guessed.",
    "Internetnya tidak rusak. Coba perhatikan tulisannya: MB dan Mb.":
      "Her internet isn't broken. Look closely at the letters: MB and Mb.",
    "Hurufnya beda!": "The letters are different!",
    "Cari beda MB dan Mb": "See MB vs Mb",

    // bandwidth-coba.tsx beliefs (thought & truth)
    "Mb dan MB sama saja.": "Mb and MB are the same thing.",
    "MB itu megabyte, Mb itu megabit. Satu byte delapan bit.":
      "MB is megabyte, Mb is megabit. One byte is eight bits.",
    "Bit dan byte boleh dikali atau dibagi sesukanya.":
      "You can multiply or divide bits and bytes however you like.",
    "Dari byte ke bit dikali 8, dari bit ke byte dibagi 8.":
      "From bytes to bits multiply by 8; from bits to bytes divide by 8.",
    "Bit dan byte diubah dengan menambah 8.":
      "You convert bits and bytes by adding 8.",
    "Tiap byte berisi delapan bit, jadi dikali 8.":
      "Each byte holds eight bits, so you multiply by 8.",
    "Tiap perangkat mendapat seluruh bandwidth.":
      "Every device gets the full bandwidth.",
    "Bandwidth dibagi antara perangkat yang memakainya bersamaan.":
      "Bandwidth is shared among devices using it at the same time.",
    "Unduhan melambat berarti sinyalnya melemah.":
      "A slower download means the signal got weaker.",
    "Sinyalnya bisa tetap. Cek apakah jalurnya sedang dibagi.":
      "The signal can stay full. Check if the line is being shared.",
    "Bagian terlebar menentukan kecepatannya.":
      "The widest part sets the speed.",
    "Bagian tersempit yang menentukan.": "The narrowest part sets the speed.",
    "Unduhan lambat selalu sembuh kalau langganannya dinaikkan.":
      "Slow downloads are always fixed by paying for a faster plan.",
    "Cari dulu bagian yang membatasi. Melebarkan bagian lain tidak menolong.":
      "Find the bottleneck first. Widening any other part won't help.",

    // bandwidth-coba.tsx Challenge 1 (spelled & sizes)
    "MB dengan B besar artinya megabyte. Mb dengan b kecil artinya megabit.":
      "MB with a capital B means megabyte. Mb with a lowercase b means megabit.",
    "Satu byte delapan bit, jadi 1 MB = 8 Mb. Mega berarti satu juta.":
      "One byte is eight bits, so 1 MB = 8 Mb. Mega means one million.",
    "Ubah 10 MB jadi megabit.": "Convert 10 MB into megabits.",
    "1 MB": "1 MB",
    "1 megabyte": "1 megabyte",
    "1 Mb": "1 Mb",
    "1 megabit": "1 megabit",
    "Jadi 1 MB": "So 1 MB",
    "8 Mb": "8 Mb",
    "B besar, b kecil": "Big B, small b",
    "1 MB: 1 megabyte. 1 Mb: 1 megabit. Jadi 1 MB: 8 Mb.":
      "1 MB: 1 megabyte. 1 Mb: 1 megabit. So 1 MB: 8 Mb.",
    "Cuma beda satu huruf.": "Just one letter different.",
    "Ubah 10 MB": "Convert 10 MB",
    "10 MB × 8 = 80 Mb. Itu yang harus lewat.":
      "10 MB × 8 = 80 Mb. That's how much has to travel.",
    "Internet Dini 10 Mb per detik. Biasanya ditulis 10 [Mbps].":
      "Dini's internet is 10 Mb per second. Usually written 10 [Mbps].",
    "Bagi 80 Mb dengan 10 Mbps.": "Divide 80 Mb by 10 Mbps.",
    Video: "Video",
    "10 MB": "10 MB",
    "× 8": "× 8",
    "80 Mb": "80 Mb",
    "Ukuran video": "Video size",
    "Video: 10 MB. × 8: 80 Mb.": "Video: 10 MB. × 8: 80 Mb.",
    "Oh, delapan puluh.": "Oh, eighty.",
    "Hitung waktunya": "Calculate the time",
    "80 : 10 = 8 detik. Cocok dengan yang tadi.":
      "80 ÷ 10 = 8 seconds. Matches what just happened.",
    "Ini waktu paling cepat dalam latihan. Sungguhannya biasanya lebih lama.":
      "That's the fastest possible time in this exercise. Real life is usually slower.",
    ": 10 Mbps": "÷ 10 Mbps",
    "8 detik": "8 seconds",
    "Waktu mengunduh": "Download time",
    "Video: 10 MB. × 8: 80 Mb. : 10 Mbps: 8 detik.":
      "Video: 10 MB. × 8: 80 Mb. ÷ 10 Mbps: 8 seconds.",
    "Ternyata pas!": "It matches!",
    "Ubah ukuran lain": "Convert other sizes",
    "Dari MB ke Mb dikali 8, karena satu byte delapan bit. Dari Mb ke MB dibagi 8.":
      "From MB to Mb multiply by 8, because one byte is eight bits. From Mb to MB divide by 8.",
    Ukuran: "Size",
    Jadi: "Becomes",
    "Ubah satuannya": "Convert the unit",
    "? Mb": "? Mb",
    "? MB": "? MB",
    "3 MB": "3 MB",
    "24 Mb": "24 Mb",
    "40 Mb": "40 Mb",
    "5 MB": "5 MB",
    "6 MB": "6 MB",
    "48 Mb": "48 Mb",
    "Ukuran: 3 MB. Jadi: ? Mb.": "Size: 3 MB. Becomes: ? Mb.",
    "Ukuran: 3 MB. Jadi: 24 Mb.": "Size: 3 MB. Becomes: 24 Mb.",
    "Ukuran: 40 Mb. Jadi: ? MB.": "Size: 40 Mb. Becomes: ? MB.",
    "Ukuran: 40 Mb. Jadi: 5 MB.": "Size: 40 Mb. Becomes: 5 MB.",
    "Ukuran: 6 MB. Jadi: ? Mb.": "Size: 6 MB. Becomes: ? Mb.",
    "Ukuran: 6 MB. Jadi: 48 Mb.": "Size: 6 MB. Becomes: 48 Mb.",
    "Sebuah file ukurannya 3 MB.": "A file's size is 3 MB.",
    "Sebuah file ukurannya 40 Mb.": "A file's size is 40 Mb.",
    "Sebuah file ukurannya 6 MB.": "A file's size is 6 MB.",
    "Berapa Mb?": "How many Mb?",
    "Berapa MB?": "How many MB?",
    "B besar dulu.": "Big B first.",
    "3 × 8 = 24 Mb.": "3 × 8 = 24 Mb.",
    "3 Mb": "3 Mb",
    "Hurufnya beda. Satu MB berisi delapan Mb.":
      "Different letters. One MB holds eight Mb.",
    "11 Mb": "11 Mb",
    "Bukan ditambah 8, tapi dikali 8.": "Don't add 8. Multiply by 8.",
    "Sekarang kebalikannya.": "Now the reverse.",
    "40 : 8 = 5 MB.": "40 ÷ 8 = 5 MB.",
    "320 MB": "320 MB",
    "Itu dikali 8. Dari bit ke byte dibagi 8.":
      "That multiplied by 8. From bits to bytes, divide by 8.",
    "40 MB": "40 MB",
    "Hurufnya beda. Delapan Mb baru jadi satu MB.":
      "Different letters. Eight Mb make one MB.",
    "Balik lagi.": "Back the other way.",
    "6 × 8 = 48 Mb.": "6 × 8 = 48 Mb.",
    "14 Mb": "14 Mb",
    "6 Mb": "6 Mb",
    "Ukuran file biasanya ditulis dalam MB, kecepatan internet dalam Mbps. Samakan dulu satuannya.":
      "File sizes are usually written in MB, internet speeds in Mbps. Match the units first.",
    "Hati-hati huruf B!": "Watch out for that letter B!",

    // bandwidth-coba.tsx Challenge 2 (together & shares)
    "HP Dini": "Dini's phone",
    "Laptop Ibu": "Mom's laptop",
    "Video 10 MB": "10 MB video",
    diam: "idle",
    "Jalur rumah 10 Mbps": "10 Mbps home line",
    selesai: "done",
    "?": "?",
    "lebih cepat": "faster",
    "16 detik": "16 seconds",
    "HP Dini: 10 Mbps. Laptop Ibu: diam. Video 10 MB: 8 detik.":
      "Dini's phone: 10 Mbps. Mom's laptop: idle. 10 MB video: 8 seconds.",
    "HP Dini: 5 Mbps. Laptop Ibu: 5 Mbps. Video 10 MB: 16 detik.":
      "Dini's phone: 5 Mbps. Mom's laptop: 5 Mbps. 10 MB video: 16 seconds.",
    "HP Dini: 5 Mbps. Laptop Ibu: selesai. Video 10 MB: ?.":
      "Dini's phone: 5 Mbps. Mom's laptop: done. 10 MB video: ?.",
    "HP Dini: 10 Mbps. Laptop Ibu: selesai. Video 10 MB: lebih cepat.":
      "Dini's phone: 10 Mbps. Mom's laptop: done. 10 MB video: faster.",
    "Banyaknya data yang bisa lewat tiap detik disebut [bandwidth]. Di rumah Dini, 10 Mbps.":
      "The amount of data that can travel each second is called [bandwidth]. At Dini's home, it's 10 Mbps.",
    "HP Dini sedang mengunduh sendirian.":
      "Dini's phone is downloading all by itself.",
    "Biarkan laptop Ibu ikut mengunduh.": "Let Mom's laptop start downloading too.",
    "Semuanya buatku.": "All mine!",
    "Laptop Ibu ikut": "Mom's laptop joins",
    "Bandwidth-nya dibagi dua. HP Dini kini 5 Mbps, jadi videonya 16 detik.":
      "Bandwidth splits in half. Dini's phone now gets 5 Mbps, so the video takes 16 seconds.",
    "Di latihan ini dibagi rata. Sungguhannya bisa berbeda-beda.":
      "In this exercise it splits evenly. In real life it can vary.",
    "Jadi dua kali lebih lama!": "It takes twice as long!",
    "Hitung pembagiannya": "Calculate the split",
    "Bagi bandwidth-nya dengan banyaknya perangkat yang sedang mengunduh.":
      "Divide the bandwidth by the number of devices downloading.",
    Bandwidth: "Bandwidth",
    "Yang mengunduh": "Downloading",
    "4 perangkat": "4 devices",
    "Tiap perangkat": "Each device",
    "Rumah Raka": "Raka's home",
    "Bandwidth: 20 Mbps. Yang mengunduh: 4 perangkat. Tiap perangkat: ?.":
      "Bandwidth: 20 Mbps. Downloading: 4 devices. Each device: ?.",
    "Bandwidth: 20 Mbps. Yang mengunduh: 4 perangkat. Tiap perangkat: 5 Mbps.":
      "Bandwidth: 20 Mbps. Downloading: 4 devices. Each device: 5 Mbps.",
    "Bandwidth di rumah Raka 20 Mbps. Empat perangkat mengunduh bersamaan, dibagi rata.":
      "Bandwidth at Raka's home is 20 Mbps. Four devices download at once, split evenly.",
    "Berapa bagian tiap perangkat?": "How much does each device get?",
    "Ramai, ya.": "Busy house.",
    "20 : 4 = 5 Mbps untuk tiap perangkat.": "20 ÷ 4 = 5 Mbps per device.",
    "20 itu untuk semuanya bersama-sama.": "20 is for everyone combined.",
    "Empat perangkat tidak menambah bandwidth. Mereka membaginya.":
      "Four devices don't add bandwidth. They share it.",
    "Laptop Ibu selesai mengunduh. HP Dini masih mengunduh.":
      "Mom's laptop finishes downloading. Dini's phone is still downloading.",
    "Jadi berapa bagian HP Dini?": "How much does Dini's phone get now?",
    "Ibu sudah selesai.": "Mom's all done.",
    "HP Dini kembali mendapat 10 Mbps.": "Dini's phone gets all 10 Mbps back.",
    "Tetap 5 Mbps": "Still 5 Mbps",
    "Tidak ada lagi yang ikut memakai, jadi tidak perlu dibagi.":
      "No one else is using it now, so it doesn't have to be shared.",
    "Bandwidth-nya cuma 10 Mbps. Tidak bisa lebih dari itu.":
      "The total bandwidth is only 10 Mbps. It can't go higher than that.",
    "Garis sinyal HP Dini penuh, tapi unduhannya jadi lambat waktu Ibu menonton video.":
      "Dini's phone has full signal bars, yet her download slows down when Mom streams a video.",
    "Kenapa melambat?": "Why did it slow down?",
    "Padahal sinyalnya penuh.": "Even with full bars!",
    "Bandwidth-nya sedang dibagi dengan laptop Ibu.":
      "Bandwidth is being shared with Mom's laptop.",
    "Sinyalnya melemah": "The signal weakened",
    "Garis sinyalnya tetap penuh.": "The signal bars are still full.",
    "Videonya jadi lebih besar": "The video got bigger",
    "Ukurannya tetap 10 MB.": "Its size is still 10 MB.",
    "Bandwidth-nya dibagi": "Bandwidth is shared",
    "Makin banyak yang memakai bersamaan, makin kecil bagian masing-masing.":
      "The more devices sharing at once, the smaller each one's share.",
    "Gantian saja, deh.": "Let's take turns then.",

    // bandwidth-coba.tsx Challenge 3 (narrow & trips)
    "Angka: Mbps": "Numbers: Mbps",
    "Video 10 MB lewat tiga bagian: dari situsnya, lewat kabel rumah, lalu Wi-Fi ke HP Dini.":
      "The 10 MB video crosses three parts: from the site, over the home line, then Wi-Fi to Dini's phone.",
    "Waktunya 8 detik.": "It takes 8 seconds.",
    "Lebarkan Wi-Fi-nya dari 40 jadi 80 Mbps.":
      "Widen the Wi-Fi from 40 to 80 Mbps.",
    "Biar makin cepat.": "Make it faster!",
    "Lebarkan Wi-Fi": "Widen Wi-Fi",
    "Waktunya tetap 8 detik. Wi-Fi-nya lebih lebar, tapi datanya masih tertahan di kabel rumah.":
      "It still takes 8 seconds. Wi-Fi is wider, but data is still held back by the home line.",
    "Lebarkan kabel rumahnya jadi 40 Mbps.":
      "Widen the home line to 40 Mbps.",
    "Sia-sia, dong?": "Was that pointless?",
    "Lebarkan kabel rumah": "Widen home line",
    "Sekarang 2 detik. 80 Mb dibagi 40 Mbps.":
      "Now it's 2 seconds: 80 Mb divided by 40 Mbps.",
    "Bagian yang paling sempit menentukan kecepatan seluruh perjalanan.":
      "The narrowest part sets the speed for the whole trip.",
    "Nah, baru terasa!": "Now we're talking!",
    "Hitung jalur lain": "Calculate other routes",
    "Cari angka terkecil di ketiga bagian. Kalikan ukuran file dengan 8, lalu bagi dengan angka itu.":
      "Find the smallest number across all three parts. Multiply the file size by 8, then divide by that number.",
    "File 10 MB lewat ketiga bagian ini.":
      "A 10 MB file crosses these three parts.",
    "File 5 MB lewat ketiga bagian ini.":
      "A 5 MB file crosses these three parts.",
    "File 15 MB lewat ketiga bagian ini.":
      "A 15 MB file crosses these three parts.",
    "Paling cepat berapa detik?": "What's the fastest time in seconds?",
    "Mana yang sempit?": "Which part is narrow?",
    "10 × 8 = 80 Mb, dibagi 20 Mbps, jadi 4 detik.":
      "10 × 8 = 80 Mb, divided by 20 Mbps, makes 4 seconds.",
    "0,5 detik": "0.5 seconds",
    "10 MB dibagi 20 Mbps, padahal satuannya belum sama.":
      "That divided 10 MB by 20 Mbps without matching the units first.",
    "0,8 detik": "0.8 seconds",
    "Itu memakai 100 Mbps, bagian yang paling lebar.":
      "That used 100 Mbps, the widest part.",
    "4 detik": "4 seconds",
    "Yang sempit pindah.": "The bottleneck moved.",
    "5 × 8 = 40 Mb, dibagi 8 Mbps, jadi 5 detik.":
      "5 × 8 = 40 Mb, divided by 8 Mbps, makes 5 seconds.",
    "5 detik": "5 seconds",
    "1 detik": "1 second",
    "Itu memakai kabel rumah. Situsnya lebih sempit.":
      "That used the home line. The site is narrower.",
    "0,4 detik": "0.4 seconds",
    "Itu memakai Wi-Fi, bagian yang paling lebar.":
      "That used Wi-Fi, the widest part.",
    "File-nya lebih besar.": "Bigger file this time.",
    "15 × 8 = 120 Mb, dibagi 20 Mbps, jadi 6 detik.":
      "15 × 8 = 120 Mb, divided by 20 Mbps, makes 6 seconds.",
    "2 detik": "2 seconds",
    "Itu memakai situsnya, bagian yang paling lebar.":
      "That used the site, the widest part.",
    "6 detik": "6 seconds",
    "3 detik": "3 seconds",
    "Itu memakai Wi-Fi. Kabel rumahnya lebih sempit.":
      "That used Wi-Fi. The home line is narrower.",
    "Melebarkan bagian lain tidak mengubah waktunya, selama yang tersempit tetap.":
      "Widening other parts won't change the time as long as the narrowest part stays the same.",
    "Cari yang paling sempit.": "Find the narrowest part.",

    // bandwidth-coba.tsx Challenge 4 (granny, limits, acts)
    "Perangkat lain": "Other devices",
    "Unduhan di HP": "Phone download",
    "Rumah Nenek": "Grandma's house",
    "3 mengunduh": "3 downloading",
    "Kabel rumah: ?. Perangkat lain: ?. Unduhan di HP: ?.":
      "Home line: ?. Other devices: ?. Phone download: ?.",
    "Kabel rumah: 40 Mbps. Perangkat lain: 3 mengunduh. Unduhan di HP: 10 Mbps.":
      "Home line: 40 Mbps. Other devices: 3 downloading. Phone download: 10 Mbps.",
    "Kabel rumah: 40 Mbps. Perangkat lain: diam. Unduhan di HP: 5 Mbps.":
      "Home line: 40 Mbps. Other devices: idle. Phone download: 5 Mbps.",
    "Kabel rumah: 8 Mbps. Perangkat lain: diam. Unduhan di HP: 8 Mbps.":
      "Home line: 8 Mbps. Other devices: idle. Phone download: 8 Mbps.",
    "Kabel rumah: 40 Mbps. Perangkat lain: diam. Unduhan di HP: 40 Mbps.":
      "Home line: 40 Mbps. Other devices: idle. Phone download: 40 Mbps.",
    "Kabel rumah: 40 Mbps. Perangkat lain: diam. Unduhan di HP: 30 Mbps.":
      "Home line: 40 Mbps. Other devices: idle. Phone download: 30 Mbps.",
    "Kasus baru. Unduhan di rumah Nenek lambat, dan Paman mau membayar bandwidth yang lebih besar.":
      "New case. Downloads at Grandma's house are slow, and Uncle wants to pay for higher bandwidth.",
    "Belum tentu itu sebabnya.": "That might not be the reason.",
    "Periksa dulu jalurnya.": "Check the line first.",
    "Tunggu dulu, Paman.": "Hold on, Uncle.",
    "Periksa jalurnya": "Check the line",
    "Bandingkan unduhan dengan kabel rumah. Kalau lebih kecil, lihat apakah ada perangkat lain yang ikut memakai.":
      "Compare the download speed to the home line. If it's smaller, check if other devices are sharing it.",
    "Kabel rumahnya sempit": "Home line is narrow",
    "Dibagi perangkat lain": "Shared by other devices",
    "Situsnya yang sempit": "The site is narrow",
    "Situsnya biasa mengirim jauh lebih cepat, dan Wi-Fi-nya lebar. Ini hasil pemeriksaannya.":
      "The site usually sends much faster, and Wi-Fi is wide. Here's what the check shows.",
    "Apa yang membatasi unduhannya?": "What's limiting the download?",
    "Rumahnya ramai.": "Busy house.",
    "40 Mbps dibagi empat perangkat, jadi 10 Mbps.":
      "40 Mbps split across four devices gives 10 Mbps.",
    "Kabelnya 40 Mbps, cukup lebar. Tapi dipakai empat perangkat.":
      "The line is 40 Mbps, plenty wide. But four devices are sharing it.",
    "10 Mbps itu persis seperempat dari 40. Itu pembagiannya.":
      "10 Mbps is exactly a quarter of 40. That's the split.",
    "Sendirian, tapi lambat.": "All alone, yet still slow.",
    "Kabelnya masih longgar, jadi yang sempit hari ini situsnya.":
      "The line has plenty of room left, so the site is the bottleneck today.",
    "Kabelnya bisa 40 Mbps. Yang dipakai baru 5.":
      "The line can handle 40 Mbps. Only 5 is being used.",
    "Perangkat lain sedang diam.": "Other devices are idle.",
    "Delapan dari delapan.": "Eight out of eight.",
    "Unduhannya sudah memakai seluruh kabel rumah.":
      "The download is already maxing out the entire home line.",
    "Unduhannya sudah penuh, 8 dari 8 Mbps. Situsnya tidak menahan.":
      "The download is already full at 8 out of 8 Mbps. The site isn't holding it back.",
    "Dua angka saja sudah bisa menunjukkan letaknya.":
      "Just two numbers are enough to show where the bottleneck is.",
    "Sekarang pilih tindakan yang menolong.":
      "Now pick the action that actually helps.",
    "Ketemu sebabnya!": "Found the cause!",
    "Bantu Paman": "Help Uncle",
    "Tindakan yang menolong selalu mengenai bagian yang membatasi. Yang lain tidak mengubah apa pun.":
      "Helpful actions always target the bottleneck. Anything else changes nothing.",
    "Tambah bandwidth rumah": "Upgrade home bandwidth",
    "Tunda unduhan lain": "Pause other downloads",
    "Coba lagi nanti": "Try again later",
    "Apa yang paling menolong?": "What helps the most?",
    "Unduhan Nenek sudah memakai seluruh kabel rumah, dan tetap terlalu lambat.":
      "Grandma's download already fills the entire home line, and it's still too slow.",
    "Kali ini Paman benar?": "Is Uncle right this time?",
    "Kabel rumahnya jadi 40 Mbps, dan unduhannya ikut naik.":
      "The home line becomes 40 Mbps, and the download rises to match.",
    "Tidak ada perangkat lain yang sedang mengunduh.":
      "No other devices are downloading.",
    "Situsnya tidak bermasalah. Besok pun kabelnya tetap 8 Mbps.":
      "The site isn't the problem. Tomorrow the line will still be 8 Mbps.",
    "Situsnya sedang ramai, jadi hanya mengirim 5 Mbps ke tiap pengunjung.":
      "The site is crowded, so it only sends 5 Mbps to each visitor.",
    "Situsnya sibuk.": "The site is busy.",
    "Situsnya sudah sepi, dan unduhannya jadi 30 Mbps.":
      "The site clears up, and the download jumps to 30 Mbps.",
    "Kabelnya masih longgar. Menambahnya tidak mengubah situsnya.":
      "The line still has plenty of room. Upgrading it won't speed up the site.",
    "Tiga perangkat lain sedang mengunduh. Nenek butuh file-nya sekarang.":
      "Three other devices are downloading. Grandma needs the file right now.",
    "Gantian, ya.": "Take turns, please.",
    "Yang lain menunggu, dan unduhan Nenek jadi 40 Mbps.":
      "The others pause, and Grandma's download gets the full 40 Mbps.",
    "Menolong sedikit, tapi perlu biaya dan waktu. Yang lain bisa menunggu.":
      "Helps a bit, but costs money and time. The others can wait.",
    "Situsnya tidak bermasalah. Yang membagi jalurnya ada di rumah.":
      "The site isn't the issue. What's splitting the line is inside the house.",
    "Cari bagian yang membatasi dulu, baru bertindak.":
      "Find the bottleneck first, then act.",
    "Tepat sasaran.": "Right on target.",

    // bandwidth-kesimpulan.tsx
    "B besar, b kecil.": "Big B, small b.",
    "1 MB 8 Mb": "1 MB 8 Mb",
    "Kali 8, baru dibagi.": "Times 8, then divide.",
    "80 : 10": "80 ÷ 10",
    "80 : 10 8 detik": "80 ÷ 10 8 seconds",
    "Ramai berarti dibagi.": "Sharing splits it.",
    "5 dan 5": "5 and 5",
    "10 Mbps 5 dan 5": "10 Mbps 5 and 5",
    "Yang sempit menentukan.": "Narrowest sets the limit.",
    "jadi 10": "becomes 10",
    "50, 10, 40 jadi 10": "50, 10, 40 becomes 10",
    "[Bandwidth] adalah banyaknya data yang bisa lewat tiap detik, ditulis dalam [Mbps]. Ukuran file ditulis dalam MB, jadi kalikan 8 dulu sebelum membaginya.":
      "[Bandwidth] is how much data can pass each second, written in [Mbps]. File sizes are written in MB, so multiply by 8 before dividing.",

    // bandwidth-ulang.tsx Case 1 (song)
    Lagu: "Song",
    Jalur: "Line",
    Waktu: "Time",
    "Unduhan Raka": "Raka's download",
    "32 Mb": "32 Mb",
    "Lagu: 5 MB. Jalur: 20 Mbps. Waktu: ?.": "Song: 5 MB. Line: 20 Mbps. Time: ?.",
    "Lagu: 40 Mb. Jalur: 20 Mbps. Waktu: 2 detik.":
      "Song: 40 Mb. Line: 20 Mbps. Time: 2 seconds.",
    "Lagu: 4 MB. Jalur: 8 Mbps. Waktu: ?.": "Song: 4 MB. Line: 8 Mbps. Time: ?.",
    "Lagu: 32 Mb. Jalur: 8 Mbps. Waktu: 4 detik.":
      "Song: 32 Mb. Line: 8 Mbps. Time: 4 seconds.",
    "Lagu: 6 MB. Jalur: 8 Mbps. Waktu: ?.": "Song: 6 MB. Line: 8 Mbps. Time: ?.",
    "Lagu: 48 Mb. Jalur: 8 Mbps. Waktu: 6 detik.":
      "Song: 48 Mb. Line: 8 Mbps. Time: 6 seconds.",
    "Raka mengunduh lagu 5 MB lewat jalur 20 [Mbps]. Tidak ada yang ikut memakai.":
      "Raka downloads a 5 MB song over a 20 [Mbps] line. No one else is using it.",
    "Raka mengunduh lagu 4 MB lewat jalur 8 [Mbps]. Tidak ada yang ikut memakai.":
      "Raka downloads a 4 MB song over an 8 [Mbps] line. No one else is using it.",
    "Raka mengunduh lagu 6 MB lewat jalur 8 [Mbps]. Tidak ada yang ikut memakai.":
      "Raka downloads a 6 MB song over an 8 [Mbps] line. No one else is using it.",
    "Lagunya selesai dalam 2 detik.": "The song finishes in 2 seconds.",
    "Lagunya selesai dalam 4 detik.": "The song finishes in 4 seconds.",
    "Lagunya selesai dalam 6 detik.": "The song finishes in 6 seconds.",
    "Apa langkah pertama menghitungnya?":
      "What's the first step to calculate it?",
    "Kalikan ukuran lagunya dengan 8 supaya jadi megabit, lalu bagi dengan angka Mbps.":
      "Multiply the song size by 8 to turn it into megabits, then divide by the Mbps number.",
    "Video Moci dan lagu Raka dihitung dengan cara yang sama.":
      "Moci's video and Raka's song are calculated the exact same way.",
    "MB dikali 8 dulu, baru dibagi Mbps. Hasilnya waktu paling cepat dalam latihan.":
      "Multiply MB by 8 first, then divide by Mbps. That gives the fastest time in the exercise.",
    "80 Mb : 10": "80 Mb ÷ 10",
    "Lagu Raka": "Raka's song",
    "kali 8,": "times 8,",
    "lalu dibagi": "then divide",
    "Di materi: Video 10 MB, 80 Mb : 10, 8 detik. Hari ini: Lagu Raka, kali 8,, lalu dibagi.":
      "In the lesson: 10 MB video, 80 Mb ÷ 10, 8 seconds. Today: Raka's song, times 8, then divide.",
    "Lagunya pendek.": "Short song.",
    "20 dibagi 5 terbalik. Yang dibagi ukuran lagunya, dalam Mb.":
      "20 divided by 5 is backwards. You divide the song size, in Mb.",
    "0,25 detik": "0.25 seconds",
    "Itu 5 dibagi 20, padahal satuannya belum sama.":
      "That's 5 divided by 20 without matching the units first.",
    "5 MB jadi 40 Mb": "5 MB becomes 40 Mb",
    "5 MB dibagi 20": "5 MB divided by 20",
    "MB dan Mbps beda satuan. Samakan dulu.":
      "MB and Mbps are different units. Match them first.",
    "20 dibagi 8, jadi Mb": "20 divided by 8, into Mb",
    "20 Mbps sudah dalam megabit.": "20 Mbps is already in megabits.",
    "Jalurnya lebih sempit.": "Narrower line.",
    "Itu 4 dibagi 8, padahal satuannya belum sama.":
      "That's 4 divided by 8 without matching the units first.",
    "8 dibagi 4 terbalik. Yang dibagi ukuran lagunya, dalam Mb.":
      "8 divided by 4 is backwards. You divide the song size, in Mb.",
    "8 dibagi 4": "8 divided by 4",
    "Itu terbalik, dan satuannya belum sama.":
      "That's backwards, and the units don't match yet.",
    "4 MB dibagi 8 Mbps": "4 MB divided by 8 Mbps",
    "4 MB jadi 32 Mb": "4 MB becomes 32 Mb",
    "Lagunya lebih panjang.": "Longer song.",
    "0,75 detik": "0.75 seconds",
    "Itu 6 dibagi 8, padahal satuannya belum sama.":
      "That's 6 divided by 8 without matching the units first.",
    "Hitung lagi. 6 MB itu 48 Mb.": "Check again. 6 MB is 48 Mb.",
    "6 ditambah 8": "6 plus 8",
    "Bukan ditambah. Tiap byte berisi delapan bit.":
      "Don't add. Each byte holds eight bits.",
    "6 MB jadi 48 Mb": "6 MB becomes 48 Mb",
    "6 MB dibagi 8 Mbps": "6 MB divided by 8 Mbps",

    // bandwidth-ulang.tsx Case 2 (hall)
    "Situs foto": "Photo site",
    "Kabel desa": "Village line",
    "Wi-Fi balai": "Hall Wi-Fi",
    "Unduhan di balai desa lambat. Cuma satu bagian yang bisa dilebarkan. Angkanya [Mbps].":
      "Downloads at the village hall are slow. Only one part can be widened. Numbers are in [Mbps].",
    "Bagian mana yang dilebarkan?": "Which part should be widened?",
    "Yang membatasi situs fotonya.": "The photo site is the bottleneck.",
    "Yang membatasi kabel desanya.": "The village line is the bottleneck.",
    "Yang membatasi Wi-Fi di balai.": "The hall Wi-Fi is the bottleneck.",
    "Bandingkan ketiga angkanya. Yang paling kecil menahan semua yang lain.":
      "Compare all three numbers. The smallest one holds everything else back.",
    "Di rumah Dini dan di balai desa, ada satu bagian yang menahan.":
      "At Dini's home and at the village hall, one part holds everything back.",
    "Melebarkan bagian lain tidak mengubah waktunya.":
      "Widening any other part won't change the time.",
    "50, 10, 40:": "50, 10, 40:",
    "kabelnya": "the cable",
    "Balai desa": "Village hall",
    "cari angka": "find the",
    terkecil: "smallest",
    "Di materi: Rumah Dini, 50, 10, 40:, kabelnya. Hari ini: Balai desa, cari angka, terkecil.":
      "In the lesson: Dini's home, 50, 10, 40:, the cable. Today: Village hall, find the, smallest.",
    "Kenapa Wi-Fi balai yang dilebarkan?": "Why widen the hall Wi-Fi?",
    "Kenapa kabel desa yang dilebarkan?": "Why widen the village line?",
    "Kenapa situs fotonya yang dilebarkan?": "Why widen the photo site?",
    "Banyak yang memakai.": "Lots of people using it.",
    "Wi-Fi paling dekat": "Wi-Fi is closest",
    "Dekat atau jauh tidak menentukan. Lihat angkanya.":
      "Near or far doesn't decide it. Look at the numbers.",
    "Angkanya paling kecil": "It has the smallest number",
    "Wi-Fi selalu lambat": "Wi-Fi is always slow",
    "Tidak selalu. Hari ini kebetulan paling sempit.":
      "Not always. Today it just happens to be the narrowest.",
    "Wi-Fi-nya sudah diganti.": "The Wi-Fi's already been upgraded.",
    "Letaknya di tengah": "It's in the middle",
    "Letak tidak menentukan. Lihat angkanya.":
      "Position doesn't decide it. Look at the numbers.",
    "Kabel selalu lambat": "Cables are always slow",
    "Kabelnya baru.": "The cable is new.",
    "Datanya mulai dari situ": "Data starts from there",
    "Urutannya tidak menentukan. Lihat angkanya.":
      "The order doesn't decide it. Look at the numbers.",
    "Fotonya terlalu besar": "The photo is too big",
    "Ukuran file mengubah waktunya, bukan bagian mana yang sempit.":
      "File size changes the time, not which part is the bottleneck.",
  },
  patterns: [
    [
      /^Terunduh (.+) dari (\d+) MB\.$/,
      (_, done: string, total: string) =>
        `Downloaded ${done.replace(",", ".")} of ${total} MB.`,
    ],
    [
      /^(.+) sudah (\d+) Mbps\. Yang menahan bagian (\d+) Mbps\.$/,
      (_, name: string, speed: string, min: string) =>
        `${translateParts(name)} is already ${speed} Mbps. What's holding it back is the ${min} Mbps part.`,
    ],
    [
      /^([^.]+ \d+ Mbps(?:, [^.]+ \d+ Mbps)+)\.(?: Yang ditandai ([^.]+)\.)?$/,
      (_, partsText: string, marked?: string) => {
        const partsEn = translateParts(partsText);
        return marked
          ? `${partsEn}. Highlighted: ${translateParts(marked)}.`
          : `${partsEn}.`;
      },
    ],
    [
      /^Di materi: (.+)\. Hari ini: (.+)\.$/,
      "In the lesson: $1. Today: $2.",
    ],
  ],
};

export default pack;
