import type { Pack } from "../../lang";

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

    // ngelag-kejadian.tsx SVG <text> & labels
    tekan: "press",
    lompat: "jump",
    milidetik: "ms",
    "Moci berlari ke arah batu.": "Moci is running toward a rock.",
    Moci: "Moci",
    Batu: "Rock",
    "Tekanan tombol Dini": "Dini's button press",
    "Sesudah dilebarkan": "After widening",

    // ngelag-kejadian.tsx story
    "Dini main game bareng Raka. Unduhannya cepat, dan garis sinyalnya penuh.":
      "Dini plays a game with Raka. Her downloads are fast, and her signal bars are full.",
    "Moci berlari, dan ada batu di depannya.":
      "Moci is running, and there's a rock right ahead.",
    "Tekan tombol lompat.": "Press the jump button.",
    "Lompat, Moci!": "Jump, Moci!",
    "Tekan lompat": "Press jump",
    "Moci baru melompat sesudah menabrak batunya. Terlambat 300 milidetik.":
      "Moci only jumps after hitting the rock. 300 milliseconds too late.",
    "1.000 milidetik itu satu detik. Semua angka di sini angka simulasi.":
      "1,000 milliseconds is one second. All numbers here are simulated.",
    "Lebarkan internetnya dua kali.": "Double the internet bandwidth.",
    "Aku sudah menekan!": "I already pressed it!",
    "Lebarkan internetnya": "Widen the internet",
    "Unduhannya makin cepat, tapi lompatannya tetap terlambat 300 milidetik.":
      "Downloads get faster, yet the jump is still 300 milliseconds late.",
    "Berarti yang kurang bukan lebar jalurnya.":
      "So the problem isn't how wide the line is.",
    "Kok sama saja?": "Why is it the exact same?",
    "Ikuti tekanan tombolnya": "Follow the button press",

    // ngelag-coba.tsx beliefs (thought & truth)
    "Latency cukup dihitung perginya saja.":
      "Latency only counts the trip going there.",
    "Latency dihitung pulang pergi: ke server, lalu kembali.":
      "Latency counts the round trip: to the server and back.",
    "Bandwidth yang lebih besar membuat semuanya lebih cepat.":
      "Bigger bandwidth makes everything faster.",
    "Bandwidth menambah banyaknya data tiap detik. Jarak dan queue-nya tetap.":
      "Bandwidth increases data per second. Distance and queues stay the same.",
    "Semua latency punya sebab yang sama.":
      "All latency has the exact same cause.",
    "Cari yang berubah: jarak, banyaknya router, atau queue.":
      "Look for what changed: distance, number of routers, or queue.",
    "Garis sinyal penuh berarti latency-nya kecil.":
      "Full signal bars mean latency is low.",
    "Garis sinyal cuma soal HP ke router. Jarak dan queue sesudahnya tidak terlihat di situ.":
      "Signal bars only show phone-to-router. Distance and queues beyond that don't show up there.",
    "Semua kegiatan perlu bandwidth besar dan latency kecil.":
      "Every activity needs high bandwidth and low latency.",
    "Lihat apa yang ditunggu: banyak data, atau tanggapan yang cepat.":
      "Look at what you're waiting on: lots of data, or a quick response.",

    // ngelag-coba.tsx Challenge 1 (round & sums)
    "Pergi ke server": "To server",
    "Kembali ke HP": "Back to phone",
    Latency: "Latency",
    "?": "?",
    "150 milidetik": "150 ms",
    "300 milidetik": "300 ms",
    "40 milidetik": "40 ms",
    "60 milidetik": "60 ms",
    "100 milidetik": "100 ms",
    "30 milidetik": "30 ms",
    "80 milidetik": "80 ms",
    "50 milidetik": "50 ms",
    "25 milidetik": "25 ms",
    "110 milidetik": "110 ms",
    "Tekanan tombol Raka": "Raka's button press",
    "Pergi ke server: ?. Kembali ke HP: ?. Latency: ?.":
      "To server: ?. Back to phone: ?. Latency: ?.",
    "Pergi ke server: 150 milidetik. Kembali ke HP: ?. Latency: ?.":
      "To server: 150 ms. Back to phone: ?. Latency: ?.",
    "Pergi ke server: 150 milidetik. Kembali ke HP: 150 milidetik. Latency: 300 milidetik.":
      "To server: 150 ms. Back to phone: 150 ms. Latency: 300 ms.",
    "Pergi ke server: 40 milidetik. Kembali ke HP: 60 milidetik. Latency: ?.":
      "To server: 40 ms. Back to phone: 60 ms. Latency: ?.",
    "Pergi ke server: 40 milidetik. Kembali ke HP: 60 milidetik. Latency: 100 milidetik.":
      "To server: 40 ms. Back to phone: 60 ms. Latency: 100 ms.",
    "Pergi ke server: 30 milidetik. Kembali ke HP: ?. Latency: 80 milidetik.":
      "To server: 30 ms. Back to phone: ?. Latency: 80 ms.",
    "Pergi ke server: 30 milidetik. Kembali ke HP: 50 milidetik. Latency: 80 milidetik.":
      "To server: 30 ms. Back to phone: 50 ms. Latency: 80 ms.",
    "Pergi ke server: 25 milidetik. Kembali ke HP: 25 milidetik. Latency: 50 milidetik.":
      "To server: 25 ms. Back to phone: 25 ms. Latency: 50 ms.",
    "Di game bareng, server yang menentukan kapan Moci melompat.":
      "In a multiplayer game, the server decides when Moci jumps.",
    "Tekanan tombol dikirim ke server dulu. Hasilnya dikirim kembali, baru terlihat di HP.":
      "Your button press goes to the server first. The result travels back before appearing on your phone.",
    "Ikuti perginya.": "Follow it going out.",
    "Jauh juga jalannya.": "Quite a trip.",
    "Ikuti ke server": "Follow to server",
    "Perginya 150 milidetik. Moci di HP Dini belum bergerak.":
      "Going out takes 150 milliseconds. Moci on Dini's phone hasn't moved yet.",
    "Ikuti hasilnya kembali.": "Follow the result back.",
    "Baru separuh jalan.": "Only halfway there.",
    "Ikuti kembali": "Follow back",
    "Kembalinya 150 milidetik juga. 150 + 150 = 300, persis keterlambatan Moci.":
      "Coming back takes 150 milliseconds too. 150 + 150 = 300, Moci's exact delay.",
    "[Latency] adalah lamanya pulang pergi ini.":
      "[Latency] is how long this round trip takes.",
    "Pantas terlambat.": "No wonder it's late.",
    "Hitung yang lain": "Calculate others",
    "Latency adalah pergi ditambah kembali. Kalau yang dicari salah satunya, kurangkan.":
      "Latency is going out plus coming back. To find one leg, subtract.",
    "Pergi 40 milidetik, kembali 60 milidetik.":
      "40 milliseconds out, 60 milliseconds back.",
    "Berapa latency-nya?": "What's the latency?",
    "Pulangnya lebih lama.": "Return trip took longer.",
    "40 + 60 = 100 milidetik.": "40 + 60 = 100 milliseconds.",
    "Itu baru perginya. Hasilnya masih harus kembali.":
      "That's only the trip out. The result still has to come back.",
    "Itu baru kembalinya.": "That's only the trip back.",
    "Latency-nya 80 milidetik, dan perginya 30 milidetik.":
      "Latency is 80 milliseconds, and the trip out takes 30 milliseconds.",
    "Berapa lama kembalinya?": "How long is the trip back?",
    "Dihitung mundur.": "Work backwards.",
    "80 − 30 = 50 milidetik.": "80 − 30 = 50 milliseconds.",
    "Pulang dan pergi boleh berbeda. Jumlahnya harus 80.":
      "Out and back can differ. They just have to add up to 80.",
    "80 sudah termasuk perginya, jadi dikurangi.":
      "80 already includes the trip out, so subtract.",
    "Latency Raka 50 milidetik. Ia menekan tombol lompat.":
      "Raka's latency is 50 milliseconds. He presses the jump button.",
    "Kapan Raka melihat Moci melompat?": "When does Raka see Moci jump?",
    "Raka lebih cepat.": "Raka's faster.",
    "50 milidetik sesudah menekan.": "50 milliseconds after pressing.",
    Langsung: "Instantly",
    "Hasilnya harus kembali dari server dulu.":
      "The result has to come back from the server first.",
    "Sesudah 50 milidetik": "After 50 ms",
    "Sesudah 25 milidetik": "After 25 ms",
    "Itu baru sampai di server.": "That's only reaching the server.",
    "Hitungan ini belum memasukkan waktu server bekerja. Biasanya kecil kalau server-nya tidak sibuk.":
      "This doesn't count how long the server thinks, which is usually tiny when it's not busy.",
    "Pulang pergi, ya.": "There and back, got it.",

    // ngelag-coba.tsx Challenge 2 (causes & sources)
    Jarak: "Distance",
    "Banyaknya router": "Number of routers",
    "Queue di router": "Router queue",
    "Dalam milidetik": "In milliseconds",
    "Jarak: 100. Banyaknya router: 20. Queue di router: 180. Latency: 300.":
      "Distance: 100. Number of routers: 20. Router queue: 180. Latency: 300.",
    "Jarak: 20. Banyaknya router: 20. Queue di router: 180. Latency: 220.":
      "Distance: 20. Number of routers: 20. Router queue: 180. Latency: 220.",
    "Jarak: 20. Banyaknya router: 20. Queue di router: 0. Latency: 40.":
      "Distance: 20. Number of routers: 20. Router queue: 0. Latency: 40.",
    "Jarak: 20. Banyaknya router: 20. Queue di router: 160. Latency: 200.":
      "Distance: 20. Number of routers: 20. Router queue: 160. Latency: 200.",
    "Jarak: 220. Banyaknya router: 40. Queue di router: 0. Latency: 260.":
      "Distance: 220. Number of routers: 40. Router queue: 0. Latency: 260.",
    "Jarak: 30. Banyaknya router: 160. Queue di router: 0. Latency: 190.":
      "Distance: 30. Number of routers: 160. Router queue: 0. Latency: 190.",
    "300 milidetik tadi datang dari tiga hal: jarak, banyaknya router, dan [queue].":
      "Those 300 milliseconds came from three things: distance, number of routers, and [queue].",
    "Queue itu paket yang menunggu giliran diteruskan router.":
      "A queue is packets waiting their turn to be forwarded by a router.",
    "Pindah ke server yang lebih dekat.": "Switch to a closer server.",
    "Kita kurangi satu-satu.": "Let's trim them one by one.",
    "Pilih server dekat": "Pick closer server",
    "Jaraknya turun dari 100 jadi 20. Latency-nya sekarang 220.":
      "Distance drops from 100 to 20. Latency is now 220.",
    "Server yang lebih dekat memendekkan jalannya. Queue-nya belum berubah.":
      "A closer server shortens the trip. The queue hasn't changed yet.",
    "Tunggu sampai jaringannya sepi.": "Wait until the network is quiet.",
    "Lumayan.": "Not bad.",
    "Tunggu sampai sepi": "Wait for quiet hours",
    "Queue-nya habis. Latency-nya tinggal 40 milidetik.":
      "The queue clears out. Latency drops to just 40 milliseconds.",
    "Sisanya jarak dan router, yang selalu ada.":
      "What's left is distance and routers, which are always there.",
    "Sekarang terasa enak!": "Feels super snappy now!",
    "Tebak sebabnya": "Guess the cause",
    "Cari apa yang berubah dari ceritanya. Waktu ramai soal queue, server jauh soal jarak, jalan memutar soal router.":
      "Look at what changed in the story. Rush hour means queue; far server means distance; detour means routers.",
    Queue: "Queue",
    "Apa yang membuat latency-nya naik?": "What made latency go up?",
    "Malam hari, satu kompleks menonton video bersamaan. Server-nya tetap yang tadi.":
      "At night, the whole neighborhood streams video at once. Same server as before.",
    "Semua orang di rumah.": "Everyone's home.",
    "Queue-nya naik jadi 160 milidetik.": "The queue shoots up to 160 milliseconds.",
    "Server-nya tetap di tempat yang sama.":
      "The server stayed in the exact same place.",
    "Jalannya sama. Yang bertambah paket yang menunggu.":
      "Same route. What grew was packets waiting in line.",
    "Siang yang sepi. Dini mencoba server di benua lain.":
      "Quiet afternoon. Dini tries a server on another continent.",
    "Jauh banget.": "So far away!",
    "Jaraknya naik jadi 220 milidetik.": "Distance jumps to 220 milliseconds.",
    "Router-nya memang bertambah, tapi cuma 20 dari 220 milidetik kenaikannya.":
      "There are a few more routers, sure, but only 20 ms of the jump.",
    "Jaringannya sepi, jadi tidak ada yang menunggu.":
      "The network is quiet, so nothing is waiting.",
    "Jaringannya sepi, dan server-nya sama dekatnya. Satu kabel putus, jadi paketnya memutar lewat 40 router.":
      "The network is quiet, and the server is just as close. One cable broke, so packets detour through 40 routers.",
    "Memutar ke mana-mana.": "Detouring all over the place.",
    "Melewati banyak router sekarang memakan 160 milidetik.":
      "Passing through all those routers now takes 160 milliseconds.",
    "Jaraknya cuma naik sedikit. Yang banyak bertambah router-nya.":
      "Distance barely grew. What jumped was the router count.",
    "Garis sinyal di HP tidak menunjukkan ketiganya. Itu sebabnya sinyal penuh pun bisa terlambat.":
      "Your phone's signal bars don't show any of these three. That's why even full bars can lag.",
    "Bukan salah sinyalku.": "Not my signal's fault!",

    // ngelag-coba.tsx Challenge 3 (wider & needs)
    "Mengunduh game": "Downloading game",
    "Menekan tombol": "Pressing button",
    "80 detik": "80 seconds",
    "8 detik": "8 seconds",
    "Lamanya di HP Dini": "Time on Dini's phone",
    "Mengunduh game: 80 detik. Menekan tombol: 40 milidetik.":
      "Downloading game: 80 seconds. Pressing button: 40 ms.",
    "Mengunduh game: 8 detik. Menekan tombol: 40 milidetik.":
      "Downloading game: 8 seconds. Pressing button: 40 ms.",
    "Dini mau menaikkan [bandwidth] sepuluh kali.":
      "Dini wants to boost [bandwidth] ten times.",
    "Sekarang mengunduh game perlu 80 detik, dan latency-nya 40 milidetik.":
      "Right now downloading the game takes 80 seconds, and latency is 40 milliseconds.",
    "Besarkan bandwidth-nya.": "Boost the bandwidth.",
    "Biar semuanya cepat.": "Make everything faster!",
    "Besarkan bandwidth": "Boost bandwidth",
    "Unduhannya jadi 8 detik. Tombolnya tetap 40 milidetik.":
      "The download drops to 8 seconds. Button presses stay at 40 milliseconds.",
    "Tekanan tombol cuma beberapa byte. Jalur yang lebih lebar tidak memendekkan jaraknya.":
      "A button press is only a few bytes. A wider road doesn't make the trip shorter.",
    "Lebar bukan berarti dekat.": "Wider doesn't mean closer.",
    "Pilih yang dibutuhkan": "Pick what's needed",
    "Datanya banyak? Berarti bandwidth. Harus cepat ditanggapi? Berarti latency. Datanya sedikit dan boleh menunggu? Sudah cukup.":
      "Lots of data? Bandwidth. Needs instant response? Latency. Small data that can wait? What you have is enough.",
    "Bandwidth lebih besar": "Bigger bandwidth",
    "Latency lebih kecil": "Lower latency",
    "Yang sekarang cukup": "Current setup is enough",
    "Banyaknya data": "Data amount",
    "Harus langsung": "Needs instant reply",
    sedikit: "small",
    ya: "yes",
    "banyak sekali": "huge",
    tidak: "no",
    "beberapa byte": "a few bytes",
    "Kegiatan ini": "This activity",
    "Banyaknya data: sedikit. Harus langsung: ya.":
      "Data amount: small. Needs instant reply: yes.",
    "Banyaknya data: banyak sekali. Harus langsung: tidak.":
      "Data amount: huge. Needs instant reply: no.",
    "Banyaknya data: beberapa byte. Harus langsung: tidak.":
      "Data amount: a few bytes. Needs instant reply: no.",
    "Apa yang paling menolong?": "What helps the most?",
    "Kakak bermain musik bareng temannya lewat internet. Suaranya jelas, tapi selalu terlambat.":
      "Older sibling jams on music with a friend online. The audio is clear, just always behind the beat.",
    "Kompak, dong.": "Stay in sync, guys.",
    "Yang ditunggu tanggapannya, jadi latency.":
      "They're waiting on quick response, so latency.",
    "Suaranya sudah jelas. Jalur yang lebih lebar tidak memendekkan jaraknya.":
      "The sound is already clear. A wider line won't shorten the distance.",
    "Musik yang terlambat susah dimainkan bareng.":
      "Delayed music is tough to play together.",
    "Raka mengunduh film besar untuk ditonton besok, dan harus selesai malam ini.":
      "Raka downloads a huge movie to watch tomorrow, and it has to finish tonight.",
    "Filmnya panjang.": "Long movie.",
    "Datanya banyak, jadi bandwidth.": "Lots of data, so bandwidth.",
    "Terlambat 40 milidetik tidak terasa di unduhan berjam-jam.":
      "A 40 ms delay won't matter on a download taking hours.",
    "Dengan jalur sekarang belum selesai malam ini.":
      "On his current line, it won't finish tonight.",
    "Dini mengirim pesan HALO ke Raka.":
      "Dini sends a HELLO text message to Raka.",
    "Cuma empat huruf.": "Just five letters.",
    "Datanya sedikit dan boleh menunggu sebentar.":
      "Tiny data and it can wait a split second.",
    "HALO cuma beberapa byte. Jalur sekecil apa pun cukup.":
      "HELLO is just a few bytes. Even the tiniest line is plenty.",
    "Terlambat sepersekian detik tidak mengganggu pesan.":
      "A fraction of a second doesn't bother a text message.",
    "Panggilan suara bahkan membiarkan paket yang hilang. Menunggu kiriman ulangnya lebih mengganggu.":
      "Voice calls even skip lost packets. Waiting for a resend would delay things worse.",
    "Beda kebutuhan.": "Different needs.",

    // ngelag-coba.tsx Challenge 4 (lesson, claims, acts)
    "Latency siang": "Daytime latency",
    "Latency malam": "Evening latency",
    "Jalur terpakai": "Line usage",
    "Panggilan Tante": "Auntie's call",
    separuh: "half full",
    penuh: "full",
    "260 milidetik": "260 ms",
    "45 milidetik": "45 ms",
    "250 milidetik": "250 ms",
    "255 milidetik": "255 ms",
    "35 milidetik": "35 ms",
    "Latency siang: ?. Latency malam: ?. Jalur terpakai: ?.":
      "Daytime latency: ?. Evening latency: ?. Line usage: ?.",
    "Latency siang: 40 milidetik. Latency malam: 260 milidetik. Jalur terpakai: separuh.":
      "Daytime latency: 40 ms. Evening latency: 260 ms. Line usage: half full.",
    "Latency siang: 40 milidetik. Latency malam: 45 milidetik. Jalur terpakai: penuh.":
      "Daytime latency: 40 ms. Evening latency: 45 ms. Line usage: full.",
    "Latency siang: 250 milidetik. Latency malam: 255 milidetik. Jalur terpakai: separuh.":
      "Daytime latency: 250 ms. Evening latency: 255 ms. Line usage: half full.",
    "Latency siang: 30 milidetik. Latency malam: 35 milidetik. Jalur terpakai: separuh.":
      "Daytime latency: 30 ms. Evening latency: 35 ms. Line usage: half full.",
    "Latency siang: 40 milidetik. Latency malam: 45 milidetik. Jalur terpakai: separuh.":
      "Daytime latency: 40 ms. Evening latency: 45 ms. Line usage: half full.",
    "Latency siang: 40 milidetik. Latency malam: 40 milidetik. Jalur terpakai: separuh.":
      "Daytime latency: 40 ms. Evening latency: 40 ms. Line usage: half full.",
    "Kasus baru. Tante mengajar menari lewat panggilan video. Muridnya mengeluh ada yang tidak beres.":
      "New case. Auntie teaches dance over video call. Her students say something feels off.",
    "Garis sinyal Tante penuh.": "Auntie's signal bars are full.",
    "Ukur di dua waktu yang berbeda.": "Measure at two different times of day.",
    "Diukur dulu, Tante.": "Let's measure first, Auntie.",
    "Lihat ukurannya": "Check measurements",
    "Naik cuma waktu ramai berarti queue. Selalu besar berarti jauh. Kecil terus tapi jalurnya penuh berarti bandwidth.":
      "Spikes only at rush hour means queue. Always high means far. Always low while line is packed means bandwidth.",
    "Server-nya jauh": "Server is far",
    "Queue waktu ramai": "Rush-hour queue",
    "Bandwidth-nya kurang": "Not enough bandwidth",
    "Apa sebab gangguannya?": "What's causing the trouble?",
    "Siang lancar. Malam gerakannya terlambat.":
      "Smooth in the afternoon. At night, her moves show up late.",
    "Malamnya saja?": "Only at night?",
    "Latency-nya naik cuma waktu ramai, jadi queue.":
      "Latency only spikes during busy hours, so it's a queue.",
    "Kalau server-nya jauh, siang pun latency-nya besar.":
      "If the server were far, afternoon latency would be high too.",
    "Jalurnya baru terpakai separuh.": "The line is only half full.",
    "Gambarnya buram dan sering berhenti, siang maupun malam.":
      "The video is blurry and keeps freezing, afternoon and night.",
    "Tapi tidak terlambat.": "Yet it isn't delayed.",
    "Latency-nya kecil, tapi jalurnya penuh. Berarti bandwidth.":
      "Latency is low, but the line is packed. That means bandwidth.",
    "Latency-nya cuma 40 milidetik, jadi server-nya dekat.":
      "Latency is only 40 ms, so the server is close.",
    "Malam hampir sama dengan siang, jadi bukan karena ramai.":
      "Night is nearly the same as day, so it's not rush-hour traffic.",
    "Gerakannya selalu terlambat, siang maupun malam.":
      "Her moves are always delayed, day and night.",
    "Selalu terlambat.": "Always late.",
    "Latency-nya besar terus, jadi jaraknya yang jauh.":
      "Latency stays high all the time, so the distance is far.",
    "Siang yang sepi pun sudah 250 milidetik.":
      "Even on a quiet afternoon it's already 250 ms.",
    "Jalurnya baru terpakai separuh. Melebarkannya tidak mendekatkan server.":
      "The line is only half full. Widening it won't move the server closer.",
    "Mengukur di dua waktu memisahkan jarak dari queue.":
      "Measuring at two different times separates distance from queues.",
    "Sekarang pilih tindakannya.": "Now pick the fix.",
    "Ketahuan!": "Caught it!",
    "Bantu Tante": "Help Auntie",
    "Cocokkan dengan sebabnya. Jauh: server dekat. Ramai: waktu sepi. Penuh: bandwidth atau gambar yang lebih kecil.":
      "Match the fix to the cause. Far: closer server. Crowded: quieter hours. Full: more bandwidth or lower video quality.",
    "Pindah ke jam sepi": "Move to quieter hours",
    "Tindakan mana yang menolong?": "Which fix actually helps?",
    "Server panggilannya ada di benua lain. Ada server lain di kota Tante.":
      "The call server is on another continent. There's another server in Auntie's city.",
    "Pindah, yuk.": "Let's switch.",
    "Jaraknya jadi dekat. Latency-nya tinggal 30 milidetik.":
      "The distance shrinks. Latency drops to 30 ms.",
    "Siang yang sepi pun 250 milidetik.":
      "Even quiet afternoons were 250 ms.",
    "Jalurnya masih separuh kosong.": "The line is still half empty.",
    "Jalur Tante penuh terus, dan gambarnya buram.":
      "Auntie's line is packed all the time, and the video is blurry.",
    "Penuh sesak.": "Totally packed.",
    "Jalurnya longgar lagi, dan gambarnya jelas.":
      "The line has room again, and the video turns crisp.",
    "Server-nya sudah dekat, cuma 40 milidetik.":
      "The server is already close, only 40 ms.",
    "Siang dan malam sama-sama penuh.": "Day and night are both packed.",
    "Siang 40 milidetik, malam 260. Muridnya bisa siang atau malam.":
      "Afternoon is 40 ms, evening is 260. Her students can join afternoon or evening.",
    "Siang saja?": "Afternoons only?",
    "Dipindah ke siang, jadi queue-nya tidak ada.":
      "Moved to the afternoon, so the queue disappears.",
    "Server-nya sudah dekat. Siang cuma 40 milidetik.":
      "The server is already close. Afternoon is only 40 ms.",
    "Jalur Tante masih separuh kosong. Yang ramai di luar rumahnya.":
      "Auntie's line is still half empty. The traffic jam is outside her house.",
    "Kata internet lambat bisa berarti dua hal: sedikit yang lewat, atau lama sampainya.":
      "\"Slow internet\" can mean two things: too little passing per second, or too long to arrive.",
    "Menarinya kompak!": "Dancing right in sync!",

    // ngelag-kesimpulan.tsx
    "Dihitung pulang pergi.": "Counted round-trip.",
    "150 + 150": "150 + 150",
    "150 + 150 300 milidetik": "150 + 150 300 ms",
    "Tiga penyebabnya.": "Three causes.",
    "router, queue": "routers, queue",
    "Jarak router, queue": "Distance routers, queue",
    "10 kali": "10× wider",
    "tombol tetap": "button unchanged",
    "10 kali tombol tetap": "10× wider button unchanged",
    "Sinyal tidak menjamin.": "Signal bars don't guarantee.",
    "4 dari 4": "4 out of 4 bars",
    "bisa terlambat": "can still lag",
    "4 dari 4 bisa terlambat": "4 out of 4 bars can still lag",
    "[Latency] adalah lamanya pulang pergi ke server. Datangnya dari jarak, banyaknya router dan [queue]. [Bandwidth] yang lebih besar mempercepat unduhan, bukan jaraknya.":
      "[Latency] is how long the round trip to the server takes. It comes from distance, number of routers, and [queue]. Bigger [bandwidth] speeds up downloads, not the distance.",

    // ngelag-ulang.tsx Case 1 (chess)
    "Jarak: 30. Banyaknya router: 20. Queue di router: 150.":
      "Distance: 30. Number of routers: 20. Router queue: 150.",
    "Jarak: 200. Banyaknya router: 40. Queue di router: 10.":
      "Distance: 200. Number of routers: 40. Router queue: 10.",
    "Jarak: 20. Banyaknya router: 140. Queue di router: 30.":
      "Distance: 20. Number of routers: 140. Router queue: 30.",
    "Kakek main catur lewat internet. [Latency]-nya 200 milidetik.":
      "Grandpa plays chess online. His [Latency] is 200 milliseconds.",
    "Kakek main catur lewat internet. [Latency]-nya 250 milidetik.":
      "Grandpa plays chess online. His [Latency] is 250 milliseconds.",
    "Kakek main catur lewat internet. [Latency]-nya 190 milidetik.":
      "Grandpa plays chess online. His [Latency] is 190 milliseconds.",
    "Bagian mana yang paling memperlambat?":
      "Which part slows it down the most?",
    "Yang terbesar queue di router, 150 dari 200 milidetik.":
      "The biggest share is the router queue, 150 out of 200 milliseconds.",
    "Yang terbesar jaraknya, 200 dari 250 milidetik.":
      "The biggest share is distance, 200 out of 250 milliseconds.",
    "Yang terbesar banyaknya router, 140 dari 190 milidetik.":
      "The biggest share is the number of routers, 140 out of 190 milliseconds.",
    "Bandingkan ketiga angkanya. Mulai dari yang paling besar, karena mengurangi yang kecil hampir tidak terasa.":
      "Compare all three numbers. Start with the largest, because trimming a tiny piece barely helps.",
    "Lompatan Moci dan langkah catur Kakek sama-sama pergi ke server lalu kembali.":
      "Moci's jump and Grandpa's chess move both go to a server and come back.",
    "Lamanya datang dari jarak, router dan [queue]. Mulai dari yang paling besar.":
      "Delay comes from distance, routers, and [queue]. Start from the biggest one.",
    "Lompatan Moci": "Moci's jump",
    "100, 20,": "100, 20,",
    "180": "180",
    "Catur Kakek": "Grandpa's chess",
    "cari yang": "find the",
    terbesar: "biggest",
    "Di materi: Lompatan Moci, 100, 20,, 180. Hari ini: Catur Kakek, cari yang, terbesar.":
      "In the lesson: Moci's jump, 100, 20, 180. Today: Grandpa's chess, find the, biggest.",
    "Kenapa queue yang paling memperlambat?":
      "Why does the queue slow it down the most?",
    "Kenapa jarak yang paling memperlambat?":
      "Why does distance slow it down the most?",
    "Kenapa banyaknya router yang paling memperlambat?":
      "Why does the number of routers slow it down the most?",
    "Malam-malam main catur.": "Late-night chess match.",
    "Kakek berpikir lama": "Grandpa thought a long time",
    "Itu sebelum langkahnya dikirim, jadi tidak ikut dihitung.":
      "That happened before he sent the move, so it isn't counted here.",
    "Angkanya paling besar": "It has the biggest number",
    "Sinyalnya lemah": "Weak signal",
    "Tabel ini soal jalan sesudahnya, dan sebagian besar menunggu giliran.":
      "This table shows the trip afterward, and most of it is waiting in line.",
    "Lawannya di mana?": "Where's his opponent?",
    "Bandwidth-nya kecil": "Low bandwidth",
    "Satu langkah catur cuma beberapa byte.":
      "One chess move is only a few bytes.",
    "Jaraknya disebut pertama": "Distance is listed first",
    "Urutan di tabel tidak menentukan.": "Row order doesn't decide it.",
    "Jalannya memutar.": "What a detour.",
    "Router selalu lambat": "Routers are always slow",
    "Tidak selalu. Hari ini routernya banyak sekali.":
      "Not always. Today it just crosses way too many routers.",
    "Cuma dihitung perginya": "Only counted one way",
    "Angka di tabel sudah pulang pergi.":
      "Numbers in the table already include the round trip.",

    // ngelag-ulang.tsx Case 2 (shop)
    sedang: "medium",
    "Kegiatan di toko": "Shop activity",
    "Banyaknya data: sedang. Harus langsung: ya.":
      "Data amount: medium. Needs instant reply: yes.",
    "Di toko Paman, bel pintunya memakai video. Sapaan Paman baru terdengar sesudah pembelinya pergi.":
      "At Uncle's shop, the doorbell uses video. Uncle's greeting plays after the customer has already walked off.",
    "Di toko Paman, tiap malam satu catatan penjualan dikirim. Isinya beberapa baris.":
      "At Uncle's shop, one sales note is sent each night. It's just a few lines.",
    "Di toko Paman, rekaman kamera seminggu disalin ke komputer lain. Belum selesai sampai pagi.":
      "At Uncle's shop, a week of camera footage is copied to another computer. Still not done by morning.",
    "Datanya banyak? Berarti bandwidth. Harus cepat ditanggapi? Berarti latency. Kalau tidak dua-duanya, sudah cukup.":
      "Lots of data? Bandwidth. Needs quick reply? Latency. Neither? Current setup is enough.",
    "Game Dini dan toko Paman dipilah dengan cara yang sama.":
      "Dini's game and Uncle's shop are sorted the exact same way.",
    "Lihat apa yang ditunggu: banyaknya data, atau cepatnya tanggapan.":
      "Look at what you're waiting on: amount of data, or speed of response.",
    "Game Dini": "Dini's game",
    "tombol:": "button:",
    latency: "latency",
    "Toko Paman": "Uncle's shop",
    "apa yang": "what are we",
    "ditunggu?": "waiting on?",
    "Di materi: Game Dini, tombol:, latency. Hari ini: Toko Paman, apa yang, ditunggu?.":
      "In the lesson: Dini's game, button:, latency. Today: Uncle's shop, what are we, waiting on?.",
    "Dari mana kamu tahu masalahnya latency?":
      "How do you know the issue is latency?",
    "Dari mana kamu tahu yang sekarang cukup?":
      "How do you know the current setup is enough?",
    "Dari mana kamu tahu masalahnya bandwidth?":
      "How do you know the issue is bandwidth?",
    "Permisi!": "Excuse me!",
    "Yang ditunggu tanggapannya, jadi [latency].":
      "They're waiting on a quick response, so [latency].",
    "Suara dan gambarnya jelas. Yang bermasalah terlambatnya.":
      "Video and sound are clear. The delay is the problem.",
    "Pembelinya sudah pergi waktu disapa.":
      "The customer had already left by the time the greeting arrived.",
    "Memakai video": "Uses video",
    "Video perlu data, tapi gambarnya sudah jelas.":
      "Video needs data, yes, but the picture is already clear.",
    "Letaknya di pintu": "Located at the door",
    "Letak bel tidak menentukan.": "Where the bell is placed doesn't decide it.",
    "Sapaannya terlambat": "The greeting is delayed",
    "Laporan malam.": "Nightly report.",
    "Datanya sedikit dan boleh menunggu.":
      "Tiny data and it doesn't mind waiting.",
    "Beberapa baris tulisan muat di jalur sekecil apa pun.":
      "A few lines of text fit over even the tiniest line.",
    "Terlambat sepersekian detik tidak terasa.":
      "A split-second delay isn't even noticeable.",
    "Sedikit, boleh menunggu": "Tiny, and can wait",
    "Dikirim malam hari": "Sent at night",
    "Jamnya tidak menentukan kebutuhannya.":
      "Time of day doesn't decide what it needs.",
    "Tokonya kecil": "The shop is small",
    "Ukuran toko tidak menentukan banyaknya data.":
      "Shop size doesn't determine data size.",
    "Seminggu penuh!": "A whole week!",
    "Datanya banyak, jadi [bandwidth].": "Huge amount of data, so [bandwidth].",
    "Yang lama bukan menunggu tanggapan, tapi mengirim semuanya.":
      "The wait isn't for a reply. It's pushing all that data through.",
    "Sampai pagi pun belum selesai.": "Even by morning it still wasn't done.",
    "Komputernya jauh": "The computer is far",
    "Jarak menambah sepersekian detik. Datanya yang memakan waktu.":
      "Distance adds a fraction of a second. The sheer data size takes the time.",
    "Datanya banyak sekali": "Huge amount of data",
    "Kameranya banyak bergerak": "The camera sees lots of motion",
    "Yang menentukan banyaknya data yang disalin.":
      "What matters is how much data has to be copied.",
  },
  patterns: [
    [
      /^Dari menekan tombol sampai (.+): (\d+) milidetik\.$/,
      (_, jump, ms) =>
        `From pressing the button to ${jump === "lompat" ? "jump" : jump}: ${ms} milliseconds.`,
    ],
    [/^Tadinya (\d+) milidetik$/, "Previously $1 ms"],
    [/^(\d+) milidetik$/, "$1 ms"],
    [
      /^Bagian ini cuma (\d+) dari (\d+) milidetik\.$/,
      "This part is only $1 out of $2 milliseconds.",
    ],
    [
      /^Di materi: (.+)\. Hari ini: (.+)\.$/,
      "In the lesson: $1. Today: $2.",
    ],
  ],
};

export default pack;
