import type { Pack } from "../../lang";

const PLACE_EN: Record<string, string> = {
  "Rumah Dini": "Dini's home",
  "Rumah Raka": "Raka's home",
};

const translatePlaces = (text: string) =>
  Object.entries(PLACE_EN).reduce((acc, [id, en]) => acc.replaceAll(id, en), text);

const translateOff = (offText: string) => {
  if (!offText) return "";
  return offText.replace(/^ Jaringan (.+) mati\.$/, (_, list: string) => {
    const enList = translatePlaces(list).replace(/ dan /g, " and ");
    const verb = list.includes(" dan ") ? "networks are" : "network is";
    return ` ${enList} ${verb} down.`;
  });
};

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

    // internet-kejadian.tsx SVG <text> & legend
    Rumah: "Home",
    mati: "down",
    "Di antaranya apa?": "What's in between?",
    "Jaringan Elang": "Elang's network",
    "Jaringan yang dilewati": "Networks crossed",

    // internet-kejadian.tsx story
    "Raka sedang di pulau lain. Dini mengirim pesan HALO kepadanya.":
      "Raka is on another island. Dini sends him a HELLO message.",
    "Dini mengira internet itu satu komputer raksasa.":
      "Dini thinks the internet is one giant computer.",
    "Ikuti pesannya keluar dari rumah Dini.":
      "Follow the message out of Dini's home.",
    "Komputernya sebesar apa, ya?": "How huge is that computer, I wonder?",
    "Ikuti pesannya": "Follow the message",
    "Pesannya masuk ke jaringan Elang, milik perusahaan yang dibayar keluarga Dini tiap bulan.":
      "The message enters Elang's network, owned by the company Dini's family pays every month.",
    "Isinya banyak router, bukan satu komputer raksasa.":
      "Inside are lots of routers, not one giant computer.",
    "Ikuti lagi sampai ke Raka.": "Follow it all the way to Raka.",
    "Ini belum internetnya?": "Isn't this the internet yet?",
    "Ikuti sampai Raka": "Follow to Raka",
    "Pesannya lewat jaringan Pari dan Lebah, milik perusahaan lain, lalu sampai di rumah Raka.":
      "The message crosses Pari's and Lebah's networks, run by other companies, and reaches Raka's home.",
    "Tidak ada komputer raksasa di sepanjang jalan.":
      "There's no giant computer anywhere along the way.",
    "Terus, internetnya yang mana?": "Wait, then which part is the internet?",
    "Cari internetnya": "Find the internet",

    // internet-coba.tsx beliefs (thought & truth)
    "Internet itu satu komputer pusat.": "The internet is one central computer.",
    "Internet adalah banyak jaringan yang saling tersambung.":
      "The internet is many networks connected together.",
    "Wi-Fi menyala berarti sudah di internet.":
      "If Wi-Fi is on, you're already on the internet.",
    "Rumah baru ikut internet kalau jaringannya tersambung ke jaringan lain.":
      "A home only joins the internet when its network connects to other networks.",
    "Kalau sambunganku mati, internetnya mati untuk semua orang.":
      "If my connection goes down, the internet is down for everyone.",
    "Yang terputus hanya yang tidak punya jalan lain.":
      "Only those without another path get cut off.",
    "Internet dan web itu sama.": "The internet and the web are the same thing.",
    "Web hanya salah satu yang lewat internet. Obrolan dan game juga lewat situ.":
      "The web is just one thing traveling over the internet. Chats and games use it too.",
    "Semua yang dilakukan di HP memakai internet.":
      "Everything you do on a phone uses the internet.",
    "Yang sudah tersimpan di HP bisa dibuka tanpa internet.":
      "Anything already saved on your phone can open without the internet.",
    "Internet antarnegara lewat satelit.":
      "International internet goes through satellites.",
    "Sebagian besar lewat kabel di dasar laut.":
      "Most of it travels through cables on the ocean floor.",
    "Satu kabel putus berarti seluruh jalur antarnegara putus.":
      "One cut cable breaks all international connections.",
    "Ada beberapa kabel. Paketnya bisa lewat kabel lain.":
      "There are multiple cables. Packets can take another cable.",
    "Kalau ada yang gagal, pasti sambungan rumah.":
      "When something fails, it must be the home connection.",
    "Bandingkan apa yang lancar dan yang gagal untuk mencari letaknya.":
      "Compare what works and what fails to pinpoint where the issue is.",

    // internet-coba.tsx shared sheet legend
    "Hasil pemeriksaan": "Check results",

    // internet-coba.tsx Challenge 1 (joining & borders)
    "Elang, Pari, Rusa dan Lebah adalah perusahaan penyedia sambungan. Sebutannya [ISP].":
      "Elang, Pari, Rusa, and Lebah are connection providers. They're called an [ISP].",
    "Rumah Dini tersambung ke Elang, rumah Raka ke Lebah.":
      "Dini's home connects to Elang; Raka's home connects to Lebah.",
    "Sambungkan jaringan mereka.": "Connect their networks.",
    "Belum saling tersambung": "Not connected yet",
    "Masih terpisah.": "Still separate.",
    Sambungkan: "Connect",
    "Sekarang semuanya tersambung. Gabungan semua jaringan ini yang disebut internet.":
      "Now they're all linked up. This whole web of networks is what we call the internet.",
    "Jaringan di rumah Dini juga ikut jadi bagiannya.":
      "Dini's home network is part of it too.",
    "Semuanya internet": "All of it is the internet",
    "Rumahku juga?": "My home too?",
    "Tebak batasnya": "Guess its boundary",
    "Internet itu gabungan jaringan yang saling tersambung. Tanya: jaringan ini tersambung ke yang lain atau tidak?":
      "The internet is a group of connected networks. Ask: is this network connected to the others or not?",
    "Dini mau menunjuk letak internet di gambar.":
      "Dini wants to point to where the internet is in the picture.",
    "Mana yang harus ditunjuk?": "What should she point at?",
    "Di tengah, mungkin?": "In the middle, maybe?",
    "Rumah dan ISP": "Homes and ISPs",
    "Semuanya, termasuk rumah Dini dan rumah Raka.":
      "All of it, including Dini's home and Raka's home.",
    "Satu ISP di tengah": "One ISP in the middle",
    "Tidak ada satu ISP yang memegang semuanya.":
      "No single ISP holds everything.",
    "Semua jaringannya": "All the networks",
    "Komputer pusatnya": "The central computer",
    "Tidak ada komputer pusat di gambar maupun sungguhannya.":
      "There's no central computer in the diagram or in real life.",
    "Kabel dari rumah Dini ke ISP Elang dicabut. Wi-Fi di rumah masih menyala.":
      "The cable from Dini's home to ISP Elang is unplugged. Her home Wi-Fi is still on.",
    "Rumah Dini masih tersambung ke internet?":
      "Is Dini's home still connected to the internet?",
    "Wi-Fi-nya nyala, kok.": "The Wi-Fi is still on, though.",
    "Wi-Fi rumah": "Home Wi-Fi",
    nyala: "on",
    "Kabel ke ISP": "Cable to ISP",
    dicabut: "unplugged",
    "Rumah Dini": "Dini's home",
    "Wi-Fi rumah: nyala. Kabel ke ISP: dicabut.":
      "Home Wi-Fi: on. Cable to ISP: unplugged.",
    "Tidak. Yang tersisa cuma jaringan di dalam rumah.":
      "No. All that's left is the local network inside the house.",
    "Ya, Wi-Fi-nya nyala": "Yes, Wi-Fi is on",
    "Wi-Fi cuma sampai router. Jalan ke jaringan lain sudah tidak ada.":
      "Wi-Fi only reaches the router. The path to other networks is gone.",
    "Ya, asal ada dua perangkat": "Yes, if two devices are on",
    "Dua perangkat itu baru jaringan rumah.":
      "Two devices are only a home network.",
    "Sebuah desa membuat jaringan sendiri, lalu menyambungkannya ke ISP Rusa.":
      "A village builds its own network and connects it to ISP Rusa.",
    "Apa yang terjadi dengan internet?": "What happens to the internet?",
    "Desanya ikut!": "The village joined!",
    "Jaringan desa": "Village network",
    baru: "new",
    "Tersambung ke": "Connected to",
    "ISP Rusa": "ISP Rusa",
    "ikut internet": "joined internet",
    Desa: "Village",
    "Jaringan desa: baru. Tersambung ke: ISP Rusa.":
      "Village network: new. Connected to: ISP Rusa.",
    "Jaringan desa: ikut internet. Tersambung ke: ISP Rusa.":
      "Village network: joined internet. Connected to: ISP Rusa.",
    "Internet bertambah satu jaringan.": "The internet gained one more network.",
    "Tidak berubah": "No change",
    "Desa itu sekarang bisa bertukar paket dengan jaringan lain.":
      "The village can now exchange packets with other networks.",
    "Menunggu pusatnya": "Waiting on the center",
    "Tidak ada komputer pusat. Cukup tersambung ke jaringan lain.":
      "There's no central computer. Just connecting to another network is enough.",
    "Bertambah satu jaringan": "Gains one network",
    "Internet tumbuh dengan cara itu: satu jaringan menyambung ke jaringan lain.":
      "That's how the internet grows: one network connecting to another.",
    "Bukan komputer raksasa.": "Not a giant computer.",

    // internet-coba.tsx Challenge 2 (parts & cuts)
    "Pesan Dini ke Raka tadi lewat ISP Pari.":
      "Dini's message to Raka went through ISP Pari earlier.",
    "Kalau internet punya pusat, mematikan pusatnya akan memutus semua orang.":
      "If the internet had a center, shutting it off would cut everyone off.",
    "Matikan ISP Pari.": "Switch off ISP Pari.",
    "Jalan sekarang": "Current path",
    "Apa Pari itu pusatnya?": "Is Pari the center?",
    "Matikan ISP Pari": "Switch off ISP Pari",
    "Pesannya tetap sampai, lewat ISP Rusa. Jadi Pari bukan pusatnya.":
      "The message still arrives, via ISP Rusa. So Pari isn't the center.",
    "Router memilih jalan lain, seperti waktu satu kabel putus.":
      "Routers pick another path, just like when one cable is cut.",
    "Coba matikan ISP Elang juga.": "Try switching off ISP Elang too.",
    "Pari mati": "Pari is down",
    "Kalau Elang?": "What about Elang?",
    "Matikan ISP Elang": "Switch off ISP Elang",
    "Wi-Fi rumah Dini terputus, karena cuma memakai Elang.":
      "Dini's home Wi-Fi loses internet, since it only uses Elang.",
    "Rusa, Lebah dan Raka tetap tersambung. Kartu SIM di HP Dini bisa saja dari ISP lain.":
      "Rusa, Lebah, and Raka stay connected. Dini's phone SIM card might even use a different ISP.",
    "Yang masih tersambung": "Still connected",
    "Raka aman, aku nggak.": "Raka's fine, I'm not.",
    "Cari siapa yang terputus": "Find who's cut off",
    "Untuk tiap rumah, tanya: masih adakah satu jalan ke jaringan lain?":
      "For each home, ask: is there still any path to other networks?",
    "Semua ISP nyala lagi. Lalu ISP Lebah mati, dan rumah Raka cuma memakai Lebah.":
      "All ISPs are back on. Then ISP Lebah goes down, and Raka's home only uses Lebah.",
    "Siapa yang terputus?": "Who gets cut off?",
    "Giliran Lebah.": "Lebah's turn.",
    "Lebah mati": "Lebah is down",
    "Rumah Raka terputus. Rumah Dini tidak.":
      "Raka's home is cut off. Dini's home isn't.",
    "Rumah Raka saja": "Only Raka's home",
    "Semua orang": "Everyone",
    "Rumah Dini, Elang, Pari dan Rusa masih saling tersambung.":
      "Dini's home, Elang, Pari, and Rusa are still connected to each other.",
    "Tidak ada": "No one",
    "Rumah Raka tidak punya jalan selain Lebah.":
      "Raka's home has no other path besides Lebah.",
    "Lewat Wi-Fi rumah, Dini tidak bisa mengirim apa pun, karena ISP Elang mati.":
      "Over home Wi-Fi, Dini can't send anything because ISP Elang is down.",
    "Apakah internetnya mati?": "Is the internet down?",
    "Internet mati, nih!": "The internet is down!",
    "Elang mati": "Elang is down",
    "Tidak. Yang putus cuma sambungan rumah Dini.":
      "No. Only Dini's home connection is cut off.",
    "Ya, untuk semua orang": "Yes, for everyone",
    "Raka masih bisa bertukar pesan dengan jaringan lain.":
      "Raka can still exchange messages with other networks.",
    "Ya, pusatnya rusak": "Yes, the center broke",
    "Internet tidak punya pusat. Yang mati satu ISP.":
      "The internet has no center. Only one ISP went down.",
    "Tidak, cuma rumah Dini": "No, just Dini's home",
    "Ada yang bilang internet bisa dimatikan dengan satu tombol.":
      "Someone says the internet can be turned off with one switch.",
    "Kenapa itu keliru?": "Why is that wrong?",
    "Satu tombol?": "One switch?",
    "Semuanya nyala": "All ISPs on",
    "Pari mati, lainnya jalan": "Pari down, others running",
    "Tidak ada satu pusat yang bisa dimatikan.":
      "There's no single center to turn off.",
    "Tombolnya terlalu jauh": "The switch is too far away",
    "Bukan soal jarak. Tombol seperti itu tidak ada.":
      "It's not about distance. No such switch exists.",
    "Tidak ada satu pusat": "There is no single center",
    "ISP-nya cuma satu": "There's only one ISP",
    "ISP ada banyak, dan masing-masing punya jaringan.":
      "There are many ISPs, and each has its own network.",
    "Satu jaringan bisa mati tanpa mematikan yang lain. Yang terputus hanya yang tidak punya jalan lain.":
      "One network can go down without taking down the rest. Only those without another path get cut off.",
    "Lega, deh.": "What a relief.",

    // internet-coba.tsx Challenge 3 (using & uses)
    "Halaman web": "Web page",
    Obrolan: "Chat",
    "Game bareng Raka": "Game with Raka",
    terbuka: "open",
    lancar: "smooth",
    tertutup: "closed",
    "Di HP Dini": "On Dini's phone",
    "Halaman web: terbuka. Obrolan: lancar. Game bareng Raka: lancar.":
      "Web page: open. Chat: smooth. Game with Raka: smooth.",
    "Halaman web: tertutup. Obrolan: lancar. Game bareng Raka: lancar.":
      "Web page: closed. Chat: smooth. Game with Raka: smooth.",
    "Dini membuka halaman web, aplikasi obrolan, dan game bareng Raka. Semuanya lancar.":
      "Dini has a web page, a chat app, and a game with Raka open. All running smoothly.",
    "Halaman web dibuka di aplikasi pembuka web.":
      "The web page is open inside a web browser.",
    "Tutup pembuka webnya saja.": "Close only the browser.",
    "Tiga-tiganya jalan.": "All three are running.",
    "Tutup pembuka web": "Close browser",
    "Halamannya tertutup. Obrolan dan gamenya tetap lancar.":
      "The page closes. The chat and game keep running smoothly.",
    "Web cuma salah satu yang lewat internet. Obrolan dan game lewat internet tanpa web.":
      "The web is just one thing using the internet. Chat and games use the internet without the web.",
    "Oh, web itu sebagian saja.": "Oh, the web is just one part.",
    "Pilah kegiatan lain": "Sort other activities",
    "Tanya dua hal: apakah ada paket keluar dari HP? Kalau ada, apakah yang dibuka halaman web?":
      "Ask two things: do packets leave the phone? If yes, is it opening a web page?",
    "Web, lewat internet": "Web, over internet",
    "Internet, bukan web": "Internet, not web",
    "Tanpa internet": "No internet",
    "Lewat internet": "Over internet",
    "?": "?",
    ya: "yes",
    tidak: "no",
    "Kegiatan ini": "This activity",
    "Lewat internet: ?. Halaman web: ?.": "Over internet: ?. Web page: ?.",
    "Lewat internet: ya. Halaman web: tidak.": "Over internet: yes. Web page: no.",
    "Lewat internet: tidak. Halaman web: tidak.":
      "Over internet: no. Web page: no.",
    "Lewat internet: ya. Halaman web: ya.": "Over internet: yes. Web page: yes.",
    "Kegiatan ini termasuk yang mana?": "Which category does this belong to?",
    "Dini menelepon Raka di pulau lain lewat aplikasi obrolan.":
      "Dini calls Raka on another island using a chat app.",
    "Halo, Raka!": "Hi, Raka!",
    "Suaranya lewat internet, tapi tidak ada halaman web.":
      "Her voice goes over the internet, with no web page.",
    "Dini tidak membuka halaman web. Ia memakai aplikasi obrolan.":
      "Dini didn't open a web page. She's using a chat app.",
    "Raka di pulau lain, jadi suaranya harus keluar dari HP.":
      "Raka is on another island, so her voice has to leave the phone.",
    "Dini melihat foto Moci yang tersimpan di HP. Mode pesawat menyala.":
      "Dini looks at a photo of Moci saved on her phone. Airplane mode is on.",
    "Moci lucu.": "Moci's so cute.",
    "Fotonya sudah ada di HP, jadi tidak perlu internet.":
      "The photo is already on the phone, so no internet is needed.",
    "Fotonya dibuka dari penyimpanan HP, bukan dari halaman web.":
      "The photo opens from phone storage, not a web page.",
    "Mode pesawat memutus sambungan, dan fotonya tetap terbuka.":
      "Airplane mode cuts the connection, and the photo still opens.",
    "Dini membaca jadwal kapal di pembuka web.":
      "Dini checks the ferry schedule in her browser.",
    "Kapalnya jam berapa?": "What time is the ferry?",
    "Itu halaman web, dan paketnya lewat internet.":
      "That's a web page, and its packets travel over the internet.",
    "Yang dibuka halaman, lewat pembuka web. Itu web.":
      "She opened a page in a browser. That's the web.",
    "Halamannya datang dari komputer lain, jadi perlu internet.":
      "The page comes from another computer, so it needs the internet.",
    "Internet itu jalannya. Web, obrolan dan game yang memakai jalan itu.":
      "The internet is the road. The web, chats, and games are what ride on it.",
    "Jalan dan yang lewat.": "The road and what travels on it.",

    // internet-coba.tsx Challenge 4 (abroad, seas, faults)
    "Kasus baru. Tante bekerja di negara lain, dan tiap malam menelepon keluarga Dini.":
      "New case. Auntie works in another country and calls Dini's family every night.",
    "Dini mengira suaranya naik ke satelit dulu.":
      "Dini guesses her voice beams up to a satellite first.",
    "Lihat jalan yang sebenarnya.": "See the real route.",
    "Jalan ke negara Tante": "Route to Auntie's country",
    "Lewat apa?": "Via what?",
    "Jalan ke negara Tante: ?.": "Route to Auntie's country: ?.",
    "Tinggi sekali, ya.": "Way up high, huh?",
    "Lihat jalannya": "See the route",
    "Suaranya lewat kabel di dasar laut. Sebagian besar data antarpulau dan antarnegara begitu.":
      "Her voice goes through cables on the ocean floor. Most inter-island and international data travels that way.",
    "Satelit dipakai di tempat yang sulit dijangkau kabel.":
      "Satellites are used where cables are hard to reach.",
    "Kabel laut": "Undersea cables",
    "sebagian besar": "most traffic",
    Satelit: "Satellite",
    "sebagian kecil": "a small share",
    "Data antarnegara": "International data",
    "Kabel laut: sebagian besar. Satelit: sebagian kecil.":
      "Undersea cables: most traffic. Satellite: a small share.",
    "Di bawah laut?!": "Under the sea?!",
    "Pilih jalan lain": "Pick another route",
    "Cek dulu apakah ada kabel ke tempat itu. Satelit dipilih kalau tidak ada kabel.":
      "Check first if a cable reaches that place. Satellites are chosen when there is no cable.",
    "Kabel laut A": "Undersea cable A",
    "Kabel laut B": "Undersea cable B",
    putus: "cut",
    tersambung: "connected",
    bisa: "available",
    "tidak sampai": "no cable",
    diperbaiki: "under repair",
    "Jalan yang ada": "Available routes",
    "Kabel laut A: putus. Kabel laut B: tersambung. Satelit: bisa.":
      "Undersea cable A: cut. Undersea cable B: connected. Satellite: available.",
    "Kabel laut A: tidak sampai. Kabel laut B: tidak sampai. Satelit: bisa.":
      "Undersea cable A: no cable. Undersea cable B: no cable. Satellite: available.",
    "Kabel laut A: tersambung. Kabel laut B: diperbaiki. Satelit: bisa.":
      "Undersea cable A: connected. Undersea cable B: under repair. Satellite: available.",
    "Lewat mana datanya?": "Which route does the data take?",
    "Kabel laut A ke negara Tante putus terkena jangkar kapal.":
      "Undersea cable A to Auntie's country was cut by a ship's anchor.",
    "Yah, jangkar.": "Ugh, an anchor.",
    "Datanya pindah ke kabel laut B.": "The data switches to undersea cable B.",
    "Kabel A sedang putus.": "Cable A is currently cut.",
    "Masih ada kabel B. Satelit biasanya untuk tempat tanpa kabel.":
      "Cable B is still up. Satellites are usually for places with no cable.",
    "Paman menelepon dari kapal di tengah laut. Tidak ada kabel yang sampai ke kapalnya.":
      "Uncle calls from a ship out at sea. No cable reaches his ship.",
    "Kapalnya goyang.": "The ship is rocking.",
    "Datanya lewat satelit.": "The data goes via satellite.",
    "Kabelnya di dasar laut, dan tidak tersambung ke kapal.":
      "The cables are on the sea floor and aren't wired to a moving ship.",
    "Kabel B juga tidak tersambung ke kapal.":
      "Cable B isn't connected to the ship either.",
    "Kabel B sedang diperbaiki. Dini menelepon Tante lagi.":
      "Cable B is being repaired. Dini calls Auntie again.",
    "Halo, Tante!": "Hi, Auntie!",
    "Datanya lewat kabel laut A.": "The data goes through undersea cable A.",
    "Kabel B sedang diperbaiki.": "Cable B is under repair.",
    "Masih ada kabel A. Satelit biasanya untuk tempat tanpa kabel.":
      "Cable A is still up. Satellites are usually for places with no cable.",
    "Dua jalan membuat sambungan antarnegara lebih tahan kerusakan.":
      "Two routes make international links much more resilient.",
    "Sekarang cari letak gangguan dari buktinya.":
      "Now find where the trouble is from the clues.",
    "Untung ada cadangan.": "Good thing there's a backup.",
    "Periksa gangguan": "Inspect trouble",
    "Yang lancar menunjukkan bagian yang masih baik. Cari bagian yang cuma dilewati oleh yang gagal.":
      "Whatever works proves those parts are fine. Look for the part only the failing items go through.",
    "ISP rumah Dini": "Dini's home ISP",
    "Jalan ke luar negeri": "Overseas route",
    "Satu aplikasi": "One app",
    "Dalam negeri": "Local",
    "Luar negeri": "Overseas",
    Tetangga: "Neighbor",
    "satu game gagal": "one game fails",
    "game itu gagal juga": "that game fails too",
    gagal: "fails",
    "luar negeri gagal": "overseas fails",
    "Dalam negeri: lancar. Luar negeri: satu game gagal. Tetangga: game itu gagal juga.":
      "Local: smooth. Overseas: one game fails. Neighbor: that game fails too.",
    "Dalam negeri: gagal. Luar negeri: gagal. Tetangga: lancar.":
      "Local: fails. Overseas: fails. Neighbor: smooth.",
    "Dalam negeri: lancar. Luar negeri: gagal. Tetangga: luar negeri gagal.":
      "Local: smooth. Overseas: fails. Neighbor: overseas fails.",
    "Beberapa hal gagal di rumah Dini. Ini hasil pemeriksaannya, juga di tetangga yang ISP-nya lain.":
      "A few things fail at Dini's house. Here are the checks, including at a neighbor with a different ISP.",
    "Di mana letak gangguannya?": "Where is the fault?",
    "Cuma game itu.": "Just that one game.",
    "Gangguannya di satu aplikasi itu.": "The fault is in that one app.",
    "Yang lain lancar lewat ISP yang sama.":
      "Everything else works smoothly over the same ISP.",
    "Cuma satu game yang gagal. Yang lain ke luar negeri lancar.":
      "Only one game fails. Other overseas traffic works fine.",
    "Tetangga lancar.": "Neighbor's works fine.",
    "Gangguannya di ISP rumah Dini.": "The fault is at Dini's home ISP.",
    "Yang di dalam negeri juga gagal, padahal tidak lewat situ.":
      "Local sites fail too, even though they don't go overseas.",
    "Semuanya gagal, bukan cuma satu aplikasi.":
      "Everything fails, not just one app.",
    "Tante nggak bisa ditelepon.": "Can't call Auntie.",
    "Gangguannya di jalan ke luar negeri.": "The fault is on the overseas route.",
    "Yang di dalam negeri lancar lewat ISP yang sama.":
      "Local sites work fine over the same ISP.",
    "Semua yang ke luar negeri gagal, bukan cuma satu aplikasi.":
      "Everything overseas fails, not just one app.",
    "Internet terdiri dari banyak bagian. Gangguan di satu bagian belum tentu terasa di bagian lain.":
      "The internet has many parts. Trouble in one part won't always affect the others.",
    "Ketahuan letaknya!": "Found where it broke!",

    // internet-kesimpulan.tsx
    "Banyak jaringan.": "Many networks.",
    Internet: "Internet",
    "jaringan + jaringan": "network + network",
    "Internet jaringan + jaringan": "Internet network + network",
    "Tidak punya pusat.": "No center.",
    "1 mati": "1 down",
    "lainnya jalan": "others run",
    "1 mati lainnya jalan": "1 down others run",
    "Web cuma sebagian.": "Web is one part.",
    "Web, game": "Web, games",
    "satu jalan": "same road",
    "Web, game satu jalan": "Web, games same road",
    "Antarnegara lewat kabel.": "Cables cross seas.",
    "di dasar laut": "on ocean floor",
    "Kabel laut di dasar laut": "Undersea cables on ocean floor",
    "Internet adalah banyak jaringan milik [ISP] dan pihak lain yang saling tersambung, tanpa komputer pusat. Web, obrolan dan game sama-sama lewat situ.":
      "The internet is many networks owned by [ISP]s and others all linked together, with no central computer. Web pages, chats, and games all travel over it.",

    // internet-ulang.tsx Case 1 (trip)
    "Kegiatan Kakek": "Grandpa's activity",
    "Kakek di kereta. Ia mendengarkan lagu yang tersimpan di HP, dan mode pesawatnya menyala.":
      "Grandpa is on a train. He listens to a song saved on his phone, with airplane mode on.",
    "Kakek di kereta. Ia menelepon Nenek lewat aplikasi obrolan.":
      "Grandpa is on a train. He calls Grandma using a chat app.",
    "Kakek di kereta. Ia membaca halaman berita di pembuka web.":
      "Grandpa is on a train. He reads a news page in his browser.",
    "Tanya dua hal. Apakah datanya datang dari luar HP? Kalau ya, apakah yang dibuka halaman di pembuka web?":
      "Ask two things. Does the data come from outside the phone? If yes, is it opening a page in a browser?",
    "Kegiatan Dini dan Kakek dipilah dengan cara yang sama.":
      "Dini's and Grandpa's activities are sorted the exact same way.",
    "Internet itu jalannya. Web salah satu yang lewat di situ.":
      "The internet is the road. The web is just one thing traveling on it.",
    "HP Dini": "Dini's phone",
    "web, obrolan,": "web, chat,",
    game: "games",
    "HP Kakek": "Grandpa's phone",
    "berita, lagu,": "news, songs,",
    telepon: "calls",
    "Di materi: HP Dini, web, obrolan,, game. Hari ini: HP Kakek, berita, lagu,, telepon.":
      "In the lesson: Dini's phone, web, chat, games. Today: Grandpa's phone, news, songs, calls.",
    "Dari mana kamu tahu lagunya tidak perlu internet?":
      "How do you know the song doesn't need the internet?",
    "Dari mana kamu tahu itu bukan web?":
      "How do you know that's not the web?",
    "Dari mana kamu tahu itu web?": "How do you know that's the web?",
    "Lagu lama.": "An old classic.",
    "Lagunya sudah ada di HP, jadi tidak perlu internet.":
      "The song is already on the phone, so no internet is needed.",
    "Tidak ada halaman yang dibuka, dan lagunya sudah di HP.":
      "No page was opened, and the song is already on the phone.",
    "Mode pesawat memutus sambungan, dan lagunya tetap jalan.":
      "Airplane mode cuts connections, and the song still plays.",
    "Lagunya pelan": "The song is quiet",
    "Keras atau pelan tidak ada hubungannya dengan internet.":
      "Loud or quiet has nothing to do with the internet.",
    "Jalan di mode pesawat": "Plays in airplane mode",
    "Tidak ada halamannya": "There's no page",
    "Itu baru berarti bukan web. Bisa saja tetap lewat internet.":
      "That only means it's not the web. It could still use the internet.",
    "Nenek di rumah.": "Grandma's at home.",
    "Suaranya lewat internet, tanpa halaman web.":
      "His voice goes over the internet, with no web page.",
    "Kakek memakai aplikasi obrolan, bukan halaman web.":
      "Grandpa is using a chat app, not a web page.",
    "Nenek tidak di kereta, jadi suaranya harus keluar dari HP.":
      "Grandma isn't on the train, so his voice has to leave the phone.",
    "Semua telepon itu web": "All calls are the web",
    "Tidak ada halaman web yang dibuka.": "No web page was opened.",
    "HP-nya sedang bergerak": "His phone is moving",
    "Bergerak atau diam tidak menentukan.":
      "Moving or standing still doesn't decide it.",
    "Lewat internet, tanpa halaman": "Over internet, no page",
    "Ada berita apa?": "What's in the news?",
    "Itu halaman web, dan datangnya lewat internet.":
      "That's a web page, and it arrives over the internet.",
    "Yang dibuka halaman, di pembuka web. Itu web.":
      "What opened is a page in a browser. That's the web.",
    "Beritanya datang dari komputer lain.":
      "The news comes from another computer.",
    "Halaman di pembuka web": "A page in a browser",
    "Ada tulisannya": "It has text",
    "Pesan obrolan juga tulisan, tapi bukan web.":
      "Chat messages are text too, but they aren't the web.",
    "Kakek pakai internet": "Grandpa used the internet",
    "Itu benar juga untuk obrolan. Belum membuktikan web.":
      "That's true for chat too. Doesn't prove it's the web.",

    // internet-ulang.tsx Case 2 (village)
    "Rumah Bibi saja": "Only Auntie's house",
    "Seluruh desa": "The whole village",
    "Kabel rumah Bibi": "Auntie's house cable",
    "Kabel desa 1": "Village cable 1",
    "Kabel desa 2": "Village cable 2",
    "belum ada": "none yet",
    "Keadaan kabel": "Cable status",
    "Yang menentukan": "What decides it",
    "Kabel rumah Bibi: tersambung. Kabel desa 1: putus. Kabel desa 2: belum ada.":
      "Auntie's house cable: connected. Village cable 1: cut. Village cable 2: none yet.",
    "Kabel rumah Bibi: tersambung. Kabel desa 1: putus. Kabel desa 2: tersambung.":
      "Auntie's house cable: connected. Village cable 1: cut. Village cable 2: connected.",
    "Kabel rumah Bibi: putus. Kabel desa 1: tersambung. Kabel desa 2: tersambung.":
      "Auntie's house cable: cut. Village cable 1: connected. Village cable 2: connected.",
    "Desa Bibi punya jaringan sendiri, yang tersambung ke luar lewat kabel desa. Hari ini satu kabel putus.":
      "Auntie's village has its own network, linked outside by village cables. Today one cable snapped.",
    "Siapa yang terputus dari internet?":
      "Who is cut off from the internet?",
    "Cuma rumah Bibi yang terputus.": "Only Auntie's house is cut off.",
    "Seluruh desa terputus.": "The whole village is cut off.",
    "Tidak ada yang terputus.": "Nobody is cut off.",
    "Lihat apakah masih ada satu kabel desa yang tersambung. Lalu lihat kabel ke rumah Bibi sendiri.":
      "Check if at least one village cable is still connected. Then check the cable to Auntie's house itself.",
    "[ISP] yang mati dan kabel desa yang putus dibaca dengan cara yang sama.":
      "An [ISP] going down and a village cable snapping work the exact same way.",
    "Yang terputus hanya yang tidak punya jalan lain. Bagian internet yang lain tetap jalan.":
      "Only those without another path get cut off. The rest of the internet keeps running.",
    "ISP mati": "ISP down",
    "cari jalan": "find another",
    lain: "path",
    "Kabel desa": "Village cable",
    "Di materi: ISP mati, cari jalan, lain. Hari ini: Kabel desa, cari jalan, lain.":
      "In the lesson: ISP down, find another, path. Today: Village cable, find another, path.",
    "Kenapa seluruh desa terputus?": "Why was the whole village cut off?",
    "Kenapa tidak ada yang terputus?": "Why was nobody cut off?",
    "Kenapa cuma rumah Bibi yang terputus?":
      "Why was only Auntie's house cut off?",
    "Sepi, desanya.": "Quiet in the village now.",
    "Kabel rumah Bibi masih tersambung ke jaringan desa.":
      "Auntie's house cable is still connected to the village network.",
    "Kabel desa 1 itu satu-satunya jalan ke luar.":
      "Village cable 1 was the only path to the outside.",
    "Internetnya mati": "The internet is down",
    "Internet di luar desa tetap jalan.":
      "The internet outside the village keeps running.",
    "Satu-satunya jalan ke luar": "Only path to the outside",
    "Rumah Bibi paling jauh": "Auntie's house is farthest",
    "Bukan soal jauh. Semua rumah lewat kabel yang sama.":
      "It's not about distance. Every house shares that same cable.",
    "Bibi masih bisa menelepon.": "Auntie can still make calls.",
    "Kabel rumah Bibi masih tersambung.":
      "Auntie's house cable is still connected.",
    "Masih ada kabel desa 2.": "Village cable 2 is still connected.",
    "Ada kabel desa 2": "Village cable 2 is up",
    "Kabel 1 tidak dipakai": "Cable 1 isn't used",
    "Kabel 1 dipakai juga. Paketnya pindah ke kabel 2.":
      "Cable 1 is used too. Packets just shifted over to cable 2.",
    "Pusatnya masih nyala": "The center is still on",
    "Internet tidak punya pusat.": "The internet has no center.",
    "Tetangga Bibi lancar.": "Auntie's neighbors are fine.",
    "Kedua kabel desa masih tersambung.":
      "Both village cables are still connected.",
    "Kabel rumah Bibi putus, dan cuma itu jalannya.":
      "Auntie's house cable is cut, and that was her only path.",
    "Kabel desa penuh": "Village cable is full",
    "Kedua kabel desa tersambung, dan tetangga lancar.":
      "Both village cables are connected, and neighbors have no trouble.",
    "Tetangga masih bisa memakainya.": "Neighbors can still use it.",
    "Cuma kabel Bibi putus": "Only Auntie's cable is cut",
  },
  patterns: [
    [
      /^Semua ditandai: (.+?)\.((?: Jaringan .+ mati\.)*)$/,
      (_, list, off) => `All marked: ${translatePlaces(list)}.${translateOff(off)}`,
    ],
    [
      /^Paket lewat (.+?)\.((?: Jaringan .+ mati\.)*)$/,
      (_, trail, off) => `Packet went through ${translatePlaces(trail)}.${translateOff(off)}`,
    ],
    [
      /^Jaringan yang terlihat: (.+?)\.((?: Jaringan .+ mati\.)*)$/,
      (_, shown, off) => `Visible networks: ${translatePlaces(shown)}.${translateOff(off)}`,
    ],
    [
      /^Di materi: (.+)\. Hari ini: (.+)\.$/,
      "In the lesson: $1. Today: $2.",
    ],
  ],
};

export default pack;
