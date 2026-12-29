import type { Pack } from "../../lang";

const PLACE_EN: Record<string, string> = {
  "Rumah Dini": "Dini's home",
  "Rumah Raka": "Raka's home",
  "Rumah Nenek": "Grandma's home",
  "Kantor Ayah": "Dad's office",
  Kampus: "Campus",
};

const translatePlaces = (text: string) =>
  Object.entries(PLACE_EN).reduce((acc, [id, en]) => acc.replaceAll(id, en), text);

const translateCuts = (cuts: string) =>
  cuts.replace(/ Kabel ([^ ]+) ke ([^ ]+) putus\./g, " Cable $1 to $2 is cut.");

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Tidak selalu. Hari ini cuma itu yang utuh.": "Not always. Today it's just the only one still intact.",
    "Tujuannya tetap rumah Dini.": "The destination is still Dini's house.",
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

    // router-kejadian.tsx SVG <text> & legend
    Rumah: "Home",
    Kampus: "Campus",
    Nenek: "Grandma",
    Kantor: "Office",
    Ayah: "Dad",
    "Jalan yang ada": "Available paths",
    "Jalan paket pertama": "First packet's path",
    "Jalan paket kedua": "Second packet's path",

    // router-kejadian.tsx story
    "Paket Dini keluar dari router di rumah. Rumah Raka jauh, jadi paketnya melewati router lain.":
      "Dini's packet leaves her home router. Raka's house is far away, so the packet passes through other routers.",
    "Di gambar, A sampai D adalah router di luar rumah.":
      "In the diagram, A through D are routers outside the house.",
    "Kirim satu paket ke rumah Raka.": "Send one packet to Raka's house.",
    "Banyak juga, ya.": "Quite a few paths, huh.",
    "Kirim paket pertama": "Send first packet",
    "Paketnya lewat A, B, lalu D, dan sampai di rumah Raka.":
      "The packet goes through A, B, then D, and arrives at Raka's house.",
    "Sekarang kabel antara B dan D putus.": "Now the cable between B and D is cut.",
    "Kirim satu paket lagi.": "Send one more packet.",
    "Yah, kabelnya putus.": "Uh oh, the cable snapped.",
    "Kirim paket kedua": "Send second packet",
    "Paket kedua tetap sampai. Kali ini jalannya A, C, lalu D.":
      "The second packet still arrives. This time its path is A, C, then D.",
    "Dini tidak mengubah apa pun, dan tujuannya masih sama.":
      "Dini didn't change a thing, and the destination is still the same.",
    "Siapa yang membelokkan?": "Who rerouted it?",
    "Cari siapa yang memilih": "Find out who chose",

    // router-coba.tsx beliefs (thought & truth)
    "Router mengirim semua paket ke arah yang sama.": "Routers send every packet in the same direction.",
    "Router memilih menurut IP tujuan di paketnya.": "A router chooses based on the packet's destination IP.",
    "Router menentukan seluruh perjalanan paket.": "A router plans the packet's entire journey.",
    "Router hanya memilih langkah berikutnya.": "A router only picks the next hop.",
    "Router membaca isi pesan untuk memilih jalan.": "Routers read the message contents to pick a path.",
    "Untuk meneruskan paket, router cukup melihat tujuannya.":
      "To forward a packet, a router only needs to check its destination.",
    "Semua paket dari satu pesan harus lewat jalan yang sama.":
      "All packets from one message have to take the same path.",
    "Paket dari satu pesan boleh lewat jalan berbeda.":
      "Packets from the same message can take different paths.",
    "Router di tengah jalan menyusun pesannya.": "Routers along the way reassemble the message.",
    "Yang menyusun pesan perangkat penerima. Router hanya meneruskan.":
      "The receiving device reassembles the message. Routers only forward.",
    "Wi-Fi dan router itu satu tugas yang sama.": "Wi-Fi and a router do the exact same job.",
    "Pemancar Wi-Fi mengurus sambungan tanpa kabel. Router meneruskan paket ke jaringan lain.":
      "The Wi-Fi transmitter handles the wireless link. The router forwards packets to other networks.",
    "Jalan yang awalnya tersambung pasti sampai.": "A path that's connected at the start will always arrive.",
    "Seluruh jalannya harus tersambung sampai tujuan.": "The entire path has to stay connected all the way to the destination.",
    "Pengirim harus mengganti alamat tujuan kalau jalannya putus.":
      "The sender has to change the destination address if a path breaks.",
    "Alamat tujuannya tetap. Router yang mengganti langkah berikutnya.":
      "The destination address stays the same. Routers change the next hop.",
    "Router selalu bisa menemukan jalan.": "Routers can always find a path.",
    "Kalau semua jalan putus, paketnya tidak sampai sampai ada yang diperbaiki.":
      "If every path is broken, packets won't arrive until something is fixed.",

    // router-coba.tsx Challenge 1 (following & notes)
    "Paket sampai di router A. Router A melihat [IP] tujuannya, lalu membuka catatannya.":
      "The packet reaches router A. Router A checks its destination [IP], then opens its table.",
    "Catatannya menyebut: untuk rumah Raka, teruskan ke B.":
      "Its notes say: for Raka's house, forward to B.",
    "Ikuti paketnya.": "Follow the packet.",
    "Paket ada di A": "Packet is at A",
    "A punya catatan.": "A has notes.",
    "Teruskan dari A": "Forward from A",
    "A meneruskan paketnya ke B. Tugas A selesai di situ.":
      "A forwards the packet to B. A's job ends right there.",
    "B tidak diberi tahu jalan selanjutnya. Ia membuka catatannya sendiri.":
      "B isn't told the rest of the route. It checks its own notes.",
    "Ikuti lagi paketnya.": "Follow the packet again.",
    "Paket ada di B": "Packet is at B",
    "Cuma satu langkah?": "Just one hop?",
    "Teruskan dari B": "Forward from B",
    "Catatan B menyebut D, jadi paketnya diteruskan ke D.":
      "B's notes say D, so the packet is forwarded to D.",
    "Tiap router memilih satu langkah berikutnya, bukan seluruh perjalanan.":
      "Each router picks just the next hop, not the whole trip.",
    "Paket ada di D": "Packet is at D",
    "Sambung-menyambung.": "Pass it along, hop by hop.",
    "Baca catatan router": "Read router notes",
    "Lihat tujuan paketnya, lalu cari baris dengan tujuan yang sama. Kolom kanan menyebut langkah berikutnya.":
      "Check the packet's destination, then find the row with that same destination. The right column gives the next hop.",
    "Rumah Dini": "Dini's home",
    "ke A": "to A",
    "Rumah Raka": "Raka's home",
    Sekolah: "School",
    "ke D": "to D",
    "ke E": "to E",
    "Rumah Dini: ke A. Rumah Raka: ke D. Sekolah: ke E.":
      "Dini's home: to A. Raka's home: to D. School: to E.",
    Tujuan: "Destination",
    "Catatan router C": "Router C's notes",
    "Sebuah paket tiba di router C. Tujuannya rumah Dini.":
      "A packet arrives at router C. Its destination is Dini's home.",
    "Sebuah paket tiba di router C. Tujuannya rumah Raka.":
      "A packet arrives at router C. Its destination is Raka's home.",
    "Sebuah paket tiba di router C. Tujuannya sekolah.":
      "A packet arrives at router C. Its destination is the school.",
    "Diteruskan ke router mana?": "Which router is it forwarded to?",
    "Router C meneruskannya ke A.": "Router C forwards it to A.",
    "Router C meneruskannya ke D.": "Router C forwards it to D.",
    "Router C meneruskannya ke E.": "Router C forwards it to E.",
    "Router A": "Router A",
    "Router D": "Router D",
    "Router E": "Router E",
    "Router E? Baru dengar.": "Router E? Never heard of that one.",
    "A dipakai untuk paket ke rumah Dini.": "A is used for packets heading to Dini's home.",
    "D dipakai untuk paket ke rumah Raka.": "D is used for packets heading to Raka's home.",
    "Ini paket pulang.": "This one's heading home.",
    "D dipakai untuk paket ke rumah Raka, bukan ke rumah Dini.":
      "D is used for packets heading to Raka's home, not Dini's home.",
    "E dipakai untuk paket ke sekolah.": "E is used for packets heading to the school.",
    "Buat Raka.": "For Raka.",
    "A arah ke rumah Dini, bukan ke rumah Raka.":
      "A points toward Dini's home, not Raka's home.",
    "Kalau ada kabel putus, router saling memberi kabar, lalu mengganti catatannya. Itu sebabnya paket tadi lewat C.":
      "When a cable breaks, routers alert each other and update their notes. That's why the packet went through C earlier.",
    "Oh, routernya!": "Oh, it was the routers!",

    // router-coba.tsx Challenge 2 (apart & effects)
    "Kabelnya sudah diperbaiki. Pesan baru Dini jadi dua paket, dan nomor 1 lewat B.":
      "The cable is fixed. Dini's new message splits into two packets, and packet 1 goes through B.",
    "Sekarang B sedang penuh paket lain, jadi A memilih C untuk yang berikutnya.":
      "Right now B is busy with other packets, so A picks C for the next one.",
    "Kirim nomor 2.": "Send packet 2.",
    "Jalan nomor 1": "Packet 1's path",
    "Nomor 1 berangkat.": "Packet 1 is off.",
    "Kirim nomor 2": "Send packet 2",
    "Nomor 2 lewat C, dan sampai lebih dulu daripada nomor 1.":
      "Packet 2 goes through C and arrives before packet 1.",
    "Dua paket dari satu pesan memakai jalan yang berbeda.":
      "Two packets from the same message took different paths.",
    "Jalan nomor 2": "Packet 2's path",
    "Malah menyalip!": "It actually overtook it!",
    "Cari akibatnya": "See what happens",
    "Router cuma meneruskan. Yang menyusun pesan perangkat penerima, memakai nomor urut.":
      "Routers only forward. The receiving device reassembles the message using the sequence numbers.",
    "Nomor 2 sampai sebelum nomor 1, lewat jalan yang berbeda.":
      "Packet 2 arrives before packet 1, via a different path.",
    "Pesannya masih terbaca benar?": "Can the message still be read correctly?",
    "Aduh, terbalik.": "Uh oh, they're out of order.",
    "Datang pertama": "Arrived first",
    "nomor 2": "packet 2",
    "Datang kedua": "Arrived second",
    "nomor 1": "packet 1",
    Dibaca: "Read as",
    "1, lalu 2": "1, then 2",
    "Datang pertama: nomor 2. Datang kedua: nomor 1. Dibaca: 1, lalu 2.":
      "Arrived first: packet 2. Arrived second: packet 1. Read as: 1, then 2.",
    "Di HP Raka": "On Raka's phone",
    "Pesannya benar, karena disusun menurut nomor urut.":
      "The message is fine, because it's put back together by sequence number.",
    "Ya, disusun dulu": "Yes, reordered first",
    "Tidak, paketnya tertukar": "No, the packets got swapped",
    "HP Raka membaca nomor urutnya, bukan urutan datangnya.":
      "Raka's phone checks the sequence numbers, not the arrival order.",
    "Tidak, jalannya beda": "No, different paths",
    "Jalannya boleh berbeda. Isinya tetap sama.":
      "The paths can be different. The contents stay the same.",
    "Router B cuma melihat nomor 1. Nomor 2 lewat C.":
      "Router B only sees packet 1. Packet 2 goes through C.",
    "Apakah B harus menunggu nomor 2?": "Does B have to wait for packet 2?",
    "Kasihan B, bingung.": "Poor B, must be confused.",
    "Yang dilihat B": "What B sees",
    "Nomor 1 diteruskan": "Packet 1 forwarded",
    "Tidak perlu. B langsung meneruskan yang datang.":
      "No need. B immediately forwards whatever arrives.",
    "Ya, supaya lengkap": "Yes, so it's complete",
    "Lengkap tidaknya diperiksa HP Raka, bukan B.":
      "Raka's phone checks if everything arrived, not B.",
    "Tidak, teruskan saja": "No, just forward it",
    "Ya, supaya bisa disusun": "Yes, so it can sort them",
    "Yang menyusun HP Raka, bukan router.": "Raka's phone sorts them, not the router.",
    "Nomor 1 sudah sampai di D.": "Packet 1 has reached D.",
    "Apa yang dilihat D untuk meneruskannya?": "What does D check to forward it?",
    "Tinggal sedikit lagi.": "Almost there.",
    "D melihat IP tujuannya, lalu meneruskan ke rumah Raka.":
      "D checks its destination IP, then forwards it to Raka's home.",
    "Router yang sudah dilewati": "Routers already visited",
    "Dari A atau dari C pun langkah berikutnya sama.":
      "Whether it came from A or C, the next hop is the same.",
    "Isi pesannya": "The message contents",
    "Router tidak perlu tahu isinya untuk memilih jalan.":
      "A router doesn't need to know the contents to pick a path.",
    "IP tujuannya": "Destination IP",
    "Router meneruskan paket satu per satu. Pesannya baru utuh lagi di HP penerima.":
      "Routers forward packets one by one. The message only becomes whole again on the receiver's phone.",
    "Berarti aman.": "So it's totally fine.",

    // router-coba.tsx Challenge 3 (twice & tasks)
    "Pemancar Wi-Fi": "Wi-Fi transmitter",
    Router: "Router",
    "HP, tanpa kabel": "Phone, wireless",
    "Komputer, kabel": "Desktop, wired",
    nyala: "on",
    terkirim: "sent",
    mati: "off",
    terputus: "disconnected",
    "Kotak Wi-Fi di rumah Dini": "Wi-Fi box at Dini's home",
    "Pemancar Wi-Fi: nyala. Router: nyala. HP, tanpa kabel: terkirim. Komputer, kabel: terkirim.":
      "Wi-Fi transmitter: on. Router: on. Phone, wireless: sent. Desktop, wired: sent.",
    "Pemancar Wi-Fi: mati. Router: nyala. HP, tanpa kabel: terputus. Komputer, kabel: terkirim.":
      "Wi-Fi transmitter: off. Router: on. Phone, wireless: disconnected. Desktop, wired: sent.",
    "Kotak Wi-Fi di rumah merangkap dua tugas: pemancar Wi-Fi dan router.":
      "The home Wi-Fi box does two jobs: Wi-Fi transmitter and router.",
    "HP Dini tersambung tanpa kabel, komputer di meja lewat kabel.":
      "Dini's phone connects wirelessly; the desk computer connects by cable.",
    "Matikan pemancar Wi-Fi-nya saja.": "Turn off only the Wi-Fi transmitter.",
    "Satu kotak, dua tugas.": "One box, two jobs.",
    "Matikan pemancarnya": "Turn off transmitter",
    "HP Dini terputus. Komputer di meja masih bisa mengirim paket ke luar.":
      "Dini's phone disconnects. The desk computer can still send packets outside.",
    "Yang mati cuma pemancarnya. Routernya tetap meneruskan paket.":
      "Only the transmitter went off. The router keeps forwarding packets.",
    "Komputernya nggak terganggu.": "The computer isn't affected at all.",
    "Pisahkan tugasnya": "Separate the jobs",
    "Tanpa kabel berarti memakai pemancar. Ke luar rumah berarti memakai router.":
      "Wireless means using the transmitter. Leaving the house means using the router.",
    Keduanya: "Both",
    tidak: "no",
    dipakai: "used",
    "?": "?",
    "Kotak Wi-Fi": "Wi-Fi box",
    "Pemancar Wi-Fi: ?. Router: ?.": "Wi-Fi transmitter: ?. Router: ?.",
    "Pemancar Wi-Fi: tidak. Router: dipakai.": "Wi-Fi transmitter: no. Router: used.",
    "Pemancar Wi-Fi: dipakai. Router: dipakai.": "Wi-Fi transmitter: used. Router: used.",
    "Pemancar Wi-Fi: dipakai. Router: tidak.": "Wi-Fi transmitter: used. Router: no.",
    "Tugas mana yang dipakai?": "Which job is being used?",
    "Komputer di meja, yang memakai kabel, mengirim paket ke rumah Raka.":
      "The desk computer, connected by cable, sends a packet to Raka's home.",
    "Pakai kabel, ya.": "It uses a cable, right.",
    "Yang dipakai routernya.": "Only the router is used.",
    "Komputernya memakai kabel, jadi tidak perlu pemancar.":
      "The computer uses a cable, so it doesn't need the wireless transmitter.",
    "Ke luar rumah memang lewat router, tapi kabel tidak memakai pemancar.":
      "Going outside the house uses the router, but a cable doesn't use the wireless transmitter.",
    "HP Dini, tanpa kabel, mengirim paket ke rumah Raka.":
      "Dini's phone, wireless, sends a packet to Raka's home.",
    "Kalau HP-ku?": "What about my phone?",
    "Pemancar untuk sampai ke kotak, router untuk ke luar rumah.":
      "The transmitter gets it to the box, and the router sends it outside.",
    "Pemancar cuma sampai ke kotaknya. Ke luar rumah perlu router.":
      "The transmitter only reaches the box. Going outside needs the router.",
    "HP Dini tidak memakai kabel, jadi perlu pemancar juga.":
      "Dini's phone has no cable, so it needs the transmitter too.",
    "HP Dini baru mencari kotak itu supaya tersambung. Belum ada paket ke luar rumah.":
      "Dini's phone is just looking for the box to connect. No packets are leaving the house yet.",
    "Baru menyambung.": "Just connecting.",
    "Yang dipakai pemancarnya.": "Only the Wi-Fi transmitter is used.",
    "Belum ada paket yang diteruskan ke luar rumah.":
      "No packets are being forwarded outside the house yet.",
    "Router baru dipakai kalau ada paket ke luar rumah.":
      "The router is only used when packets head outside the house.",
    "Router A sampai D di luar rumah tidak memancarkan Wi-Fi. Tugasnya hanya meneruskan paket.":
      "Routers A through D outside don't broadcast Wi-Fi. Their only job is forwarding packets.",
    "Beda tugas!": "Different jobs!",

    // router-coba.tsx Challenge 4 (parcel, ways, ends)
    "Kasus baru. Kakak mengirim gambar dari kampus ke rumah Nenek.":
      "New case. Older sibling sends a picture from campus to Grandma's house.",
    "Dari router P ada tiga jalan: lewat Q, R atau S. Hujan deras memutus beberapa kabel.":
      "From router P there are three paths: via Q, R, or S. Heavy rain snapped some cables.",
    "Lihat kabel mana yang putus.": "Check which cables are cut.",
    "Sebelum hujan": "Before the rain",
    "Semoga ada jalan.": "Hope there's a way through.",
    "Lihat kabelnya": "Check the cables",
    "Ikuti tiap jalan dari P sampai T. Jalan dengan satu saja tanda silang tidak bisa dipakai.":
      "Trace each path from P to T. A path with even one cross can't be used.",
    "Tanda silang berarti kabelnya putus. Paketnya ada di router P.":
      "A cross means the cable is cut. The packet is at router P.",
    "Lewat router mana paketnya bisa sampai?": "Which router can get the packet through?",
    "Paket ada di P": "Packet is at P",
    "Jalan paketnya": "Packet's path",
    "Paketnya sampai lewat Q.": "The packet gets through via Q.",
    "Paketnya sampai lewat R.": "The packet gets through via R.",
    "Paketnya sampai lewat S.": "The packet gets through via S.",
    "Lewat Q": "Via Q",
    "Lewat R": "Via R",
    "Lewat S": "Via S",
    "Kabel dari P ke Q sudah putus.": "The cable from P to Q is cut.",
    "Kabel dari P ke R sudah putus.": "The cable from P to R is cut.",
    "Kabel dari P ke S sudah putus.": "The cable from P to S is cut.",
    "P ke Q tersambung, tapi kabel Q ke T putus.":
      "P to Q is connected, but the cable from Q to T is cut.",
    "P ke R tersambung, tapi kabel R ke T putus.":
      "P to R is connected, but the cable from R to T is cut.",
    "P ke S tersambung, tapi kabel S ke T putus.":
      "P to S is connected, but the cable from S to T is cut.",
    "Yang atas kelihatannya bisa.": "The top one looks open.",
    "Hujan lagi, pindah lagi.": "More rain, switching again.",
    "Dua-duanya putus di ujung.": "Both are cut near the end.",
    "Kakak tidak perlu melihat peta ini. Router saling memberi kabar, lalu P memilih langkahnya.":
      "Your sibling doesn't need to look at this map. Routers update each other, and P picks the next hop.",
    "Sekarang tebak akibat kabel lain.": "Now guess what happens with other cables.",
    "Ketemu jalannya!": "Found a way!",
    "Putuskan kabel lain": "Cut other cables",
    "Hitung jalan yang masih utuh. Selama ada satu, router bisa memilihnya. Alamat tujuan tidak berubah.":
      "Count the intact paths. As long as one exists, routers can pick it. The destination address never changes.",
    "Sekarang semua kabel menuju T putus.": "Now every cable heading into T is cut.",
    "Apa yang terjadi dengan paketnya?": "What happens to the packet?",
    "Habis sudah.": "Every path is gone.",
    "Tidak ada jalan": "No path available",
    "Paketnya tidak sampai, karena tidak ada jalan yang utuh.":
      "The packet doesn't arrive, because no complete path is left.",
    "Router mencari terus": "Routers keep searching",
    "Paket tidak disimpan selamanya. Tanpa jalan, paketnya dibuang.":
      "Packets aren't stored forever. With no path, the packet gets dropped.",
    "Tidak sampai dulu": "Doesn't arrive for now",
    "Lompat langsung ke T": "Jumps straight to T",
    "Paket cuma bisa lewat sambungan yang ada.":
      "Packets can only travel along existing connections.",
    "Kabel Q ke T putus. Jalan lewat R dan S masih utuh.":
      "The Q-to-T cable is cut. Paths through R and S are still intact.",
    "Apa yang perlu diganti Kakak supaya gambarnya sampai?":
      "What does your sibling need to change so the picture arrives?",
    "Repot, dong?": "Sounds like a hassle?",
    "Kabel yang putus": "Cut cable",
    "Tidak ada yang perlu diganti. Router memilih jalan lain.":
      "Nothing needs to be changed. Routers pick another path.",
    "Rumah Nenek tetap sama, jadi tujuannya juga sama.":
      "Grandma's house hasn't moved, so the destination is the same.",
    "Isi gambarnya": "The picture contents",
    "Isi paket tidak dipakai untuk memilih jalan.":
      "Packet contents aren't used to pick a path.",
    "Tidak ada": "Nothing",
    "Tadi semua kabel ke T putus. Sekarang kabel R ke T sudah diperbaiki.":
      "Earlier every cable to T was cut. Now the R-to-T cable is fixed.",
    "Bagaimana gambarnya bisa lengkap?": "How does the picture become complete?",
    "Akhirnya nyambung.": "Connected at last.",
    "Sesudah diperbaiki": "After repair",
    "Jalan kiriman ulang": "Resent path",
    "Paket yang hilang dikirim ulang, lewat R.":
      "The missing packets are resent, going through R.",
    "Paket hilang dikirim ulang": "Missing packets are resent",
    "Router T melengkapinya": "Router T fills them in",
    "Router cuma meneruskan. Ia tidak punya isi yang hilang.":
      "Routers only forward. They don't have the missing data.",
    "Alamatnya diganti dulu": "Change the address first",
    "Tujuannya tetap rumah Nenek.": "The destination is still Grandma's house.",
    "Banyak jalan membuat jaringan tahan kerusakan. Tapi minimal satu jalan harus utuh.":
      "Multiple paths make a network resilient. But at least one full path must stay intact.",
    "Oh, begitu cara kerjanya.": "Oh, so that's how it works.",

    // router-kesimpulan.tsx
    "Router melihat tujuan.": "Routers check the destination.",
    IP: "IP",
    tujuannya: "destination",
    "Lalu pilih satu langkah.": "Then pick one hop.",
    "A ke B": "A to B",
    "satu langkah": "one hop",
    "A ke B satu langkah": "A to B one hop",
    "Jalannya boleh beda.": "Paths can differ.",
    "B atau C": "B or C",
    "tetap sampai": "still arrives",
    "B atau C tetap sampai": "B or C still arrives",
    "2 tugas": "2 jobs",
    "Wi-Fi, router": "Wi-Fi, router",
    "2 tugas Wi-Fi, router": "2 jobs Wi-Fi, router",
    "Router melihat [IP] tujuan, lalu memilih satu langkah berikutnya. Kalau satu jalan putus, router memilih jalan lain. Pesannya disusun lagi di perangkat penerima.":
      "A router checks the destination [IP], then picks just the next hop. If one path breaks, it picks another. The message is put back together on the receiving device.",

    // router-ulang.tsx
    "Toko buku": "Bookstore",
    "ke F": "to F",
    Museum: "Museum",
    "ke G": "to G",
    Stasiun: "Station",
    "ke H": "to H",
    "Toko buku: ke F. Museum: ke G. Stasiun: ke H.":
      "Bookstore: to F. Museum: to G. Station: to H.",
    "Catatan router K": "Router K's notes",
    "Router K menerima paket berisi FOTO MUSEUM. [IP] tujuannya milik stasiun.":
      "Router K receives a packet containing MUSEUM PHOTO. Its destination [IP] belongs to the station.",
    "Router K menerima paket berisi JADWAL KERETA. [IP] tujuannya milik toko buku.":
      "Router K receives a packet containing TRAIN SCHEDULE. Its destination [IP] belongs to the bookstore.",
    "Router K menerima paket berisi DAFTAR BUKU. [IP] tujuannya milik museum.":
      "Router K receives a packet containing BOOK LIST. Its destination [IP] belongs to the museum.",
    "Router K meneruskannya ke F.": "Router K forwards it to F.",
    "Router K meneruskannya ke G.": "Router K forwards it to G.",
    "Router K meneruskannya ke H.": "Router K forwards it to H.",
    "Apa yang dipakai K untuk memilih?": "What does K use to choose?",
    "Router F": "Router F",
    "Router G": "Router G",
    "Router H": "Router H",
    "Lihat tujuan paketnya, bukan isinya. Cari baris dengan tujuan yang sama, lalu baca kolom kanan.":
      "Look at the packet's destination, not its contents. Find the row with that destination, then check the right column.",
    "Router C di materi dan router K hari ini memakai catatan yang sama bentuknya.":
      "Router C in the lesson and router K today use the exact same kind of notes.",
    "Tujuan dicocokkan dengan catatan, lalu paketnya diteruskan satu langkah.":
      "The destination is matched against the notes, and the packet is forwarded one hop.",
    "Router C": "Router C",
    cocokkan: "match",
    "Router K": "Router K",
    "Di materi: Router C, cocokkan, tujuannya. Hari ini: Router K, cocokkan, tujuannya.":
      "In the lesson: Router C, match, destination. Today: Router K, match, destination.",
    "Ada museumnya.": "It says museum.",
    "F dipakai untuk paket ke toko buku.": "F is used for packets going to the bookstore.",
    "Isinya memang foto museum, tapi tujuannya stasiun.":
      "Inside is a museum photo, sure, but the destination is the station.",
    "Isi paketnya": "Packet contents",
    "Isinya FOTO MUSEUM, tapi paketnya ke stasiun.":
      "The contents say MUSEUM PHOTO, but the packet is headed to the station.",
    "Router sebelumnya": "Previous router",
    "Dari mana pun datangnya, langkah berikutnya menurut tujuan.":
      "Wherever it came from, the next hop depends on the destination.",
    "Kereta, berarti stasiun?": "Train, so the station?",
    "G dipakai untuk paket ke museum.": "G is used for packets going to the museum.",
    "Isinya jadwal kereta, tapi tujuannya toko buku.":
      "Inside is a train schedule, but the destination is the bookstore.",
    "Router yang paling dekat": "Closest router",
    "Dekat atau jauh, yang dicocokkan tujuannya.":
      "Near or far, what gets matched is the destination.",
    "Isinya JADWAL KERETA, tapi paketnya ke toko buku.":
      "The contents say TRAIN SCHEDULE, but the packet is headed to the bookstore.",
    "Yang ini ke mana?": "Where does this one go?",
    "Isinya daftar buku, tapi tujuannya museum.":
      "Inside is a book list, but the destination is the museum.",
    "H dipakai untuk paket ke stasiun.": "H is used for packets going to the station.",
    "Isinya DAFTAR BUKU, tapi paketnya ke museum.":
      "The contents say BOOK LIST, but the packet is headed to the museum.",
    "Seluruh jalannya": "The whole route",
    "K cuma tahu langkah berikutnya, bukan seluruh jalannya.":
      "K only knows the next hop, not the whole route.",

    // router-ulang.tsx Case 2 (drive)
    "Ayah mengirim pesan dari kantor ke rumah Dini. Tanda silang berarti kabelnya putus.":
      "Dad sends a message from his office to Dini's home. A cross means the cable is cut.",
    "Dari router V, lewat mana paketnya bisa sampai?":
      "From router V, which way can the packet get through?",
    "Paket ada di V": "Packet is at V",
    "Paketnya sampai lewat W.": "The packet gets through via W.",
    "Paketnya sampai lewat X.": "The packet gets through via X.",
    "Paketnya sampai lewat Y.": "The packet gets through via Y.",
    "Lewat W": "Via W",
    "Lewat X": "Via X",
    "Lewat Y": "Via Y",
    "Kabel dari V ke W sudah putus.": "The cable from V to W is cut.",
    "Kabel dari V ke X sudah putus.": "The cable from V to X is cut.",
    "Kabel dari V ke Y sudah putus.": "The cable from V to Y is cut.",
    "V ke W tersambung, tapi kabel W ke Z putus.":
      "V to W is connected, but the cable from W to Z is cut.",
    "V ke X tersambung, tapi kabel X ke Z putus.":
      "V to X is connected, but the cable from X to Z is cut.",
    "V ke Y tersambung, tapi kabel Y ke Z putus.":
      "V to Y is connected, but the cable from Y to Z is cut.",
    "Ikuti tiap jalan dari V sampai Z. Satu tanda silang saja sudah membuat jalan itu tidak bisa dipakai.":
      "Trace each path from V to Z. Even a single cross makes that path unusable.",
    "Kampus Kakak dan kantor Ayah sama-sama punya tiga jalan.":
      "Older sibling's campus and Dad's office both have three paths.",
    "Selama satu jalan utuh, router bisa memilihnya tanpa mengganti alamat tujuan.":
      "As long as one path is intact, routers can pick it without changing the destination address.",
    "Dari kampus": "From campus",
    "cari jalan": "find a path",
    "yang utuh": "that's intact",
    "Dari kantor": "From office",
    "Di materi: Dari kampus, cari jalan, yang utuh. Hari ini: Dari kantor, cari jalan, yang utuh.":
      "In the lesson: From campus, find a path, that's intact. Today: From office, find a path, that's intact.",
    "Kenapa tidak lewat W atau X?": "Why didn't it go via W or X?",
    "Kenapa tidak lewat X atau Y?": "Why didn't it go via X or Y?",
    "Kenapa tidak lewat W atau Y?": "Why didn't it go via W or Y?",
    "Atas dulu, coba.": "Top path first, let's see.",
    "Jalan atas lebih jauh": "The top path is longer",
    "Bukan soal jauh. Kabel W ke Z putus.":
      "It's not about distance. The cable from W to Z is cut.",
    "Router W mati": "Router W is dead",
    "Router W masih tersambung ke V. Yang putus kabelnya ke Z.":
      "Router W is still connected to V. What's cut is the cable to Z.",
    "Ada kabel yang putus": "Some cables are cut",
    "Tengah kelihatannya bisa.": "The middle looks open.",
    "Keduanya putus sebelum Z": "Both are cut before Z",
    "Paket harus lewat atas": "Packets must go the top way",
    "Tidak ada aturan begitu. Hari ini cuma itu yang utuh.":
      "There's no rule like that. Today that's just the only intact one.",
    "Ayah memilih W": "Dad picked W",
    "Yang memilih router V, bukan Ayah.": "Router V picked it, not Dad.",
    "Hujan lagi.": "More rain.",
    "Tengah selalu dipakai": "Middle is always used",
    "Alamatnya berganti": "The address changed",
  },
  patterns: [
    [
      /^Paket lewat (.+?)\.((?: Kabel .+ ke .+ putus\.)*)$/,
      (_, trail, cuts) =>
        `Packet went through ${translatePlaces(trail)}.${translateCuts(cuts)}`,
    ],
    [
      /^Router (.+) di antara (.+) dan (.+?)\.((?: Kabel .+ ke .+ putus\.)*)$/,
      (_, routers, from, to, cuts) =>
        `Routers ${routers} between ${translatePlaces(from)} and ${translatePlaces(to)}.${translateCuts(cuts)}`,
    ],
    [
      /^Di materi: (.+)\. Hari ini: (.+)\.$/,
      "In the lesson: $1. Today: $2.",
    ],
  ],
};

export default pack;
