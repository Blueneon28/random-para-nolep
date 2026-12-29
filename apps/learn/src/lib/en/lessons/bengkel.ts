import type { Pack } from "../../lang";

const SYMPTOMS: Record<string, string> = {
  "Satu halaman kok teriak semua?": "Why is the whole page shouting?",
  "Nama tokonya kok sekecil tulisan biasa?": "Why is the shop name as small as regular text?",
  "Judulnya kok dua?": "Why are there two main headings?",
  "Catatan kecilnya malah paling heboh.": "Why is the little note the loudest thing on the page?",
  "Tulisan di menunya kejepit.": "The text in the menu is squished.",
  "Menunya gembung, capek scroll-nya.": "The menu is bloated—it takes forever to scroll.",
  "Menunya dempet kayak angkot.": "The menu cards are squished right against each other.",
  "Tombolnya susah banget dipencet.": "The buttons are super hard to tap.",
  "Tombolnya segede gaban.": "The buttons are gigantic.",
  "Aku mau yang atas, kepencet yang bawah.": "I tried to tap the top one and hit the bottom one.",
  "Tulisannya gede semua sampai bawah.": "All the text is huge all the way down.",
  "Kalimat di bawah nama tokonya ke mana?": "Where did the line below the shop name go?",
  "Fotonya nggak muncul.": "The photo isn't showing up.",
  "Fotonya kosong.": "The photo is broken.",
  "HP-ku membacakan isi layar, aku nggak bisa melihat. Itu foto apa?": "My phone reads the screen aloud since I can't see it. What's in that photo?",
  "Kucingnya segede rumah.": "The cat is as big as a house.",
  "Tulisannya nyaris nggak kelihatan.": "The text is barely visible.",
  "Menu paling atas kok beda sendiri?": "Why does the top menu item look different from the rest?",
  "Menunya saling nempel.": "The menu items are stuck together.",
  "Antar menu nggak ada jaraknya.": "There's no space between the menu items.",
  "Harganya nempel sama nama menunya.": "The price is stuck right next to the dish name.",
  "Tombolnya kurang satu.": "One of the buttons is missing.",
  "Tombol keduanya kok beda?": "Why does the second button look different?",
  "Mau pesan, tapi nggak ada tombolnya.": "I want to order, but there are no buttons.",
  "Mau kiri, kepencet kanan.": "I meant to tap left and hit right.",
  "Tombolnya gepeng, susah dipencet.": "The buttons are flat and hard to tap.",
  "Tombolnya mendadak aneh.": "The buttons suddenly look weird.",
  "Tombolnya nggak ada tulisannya?": "Why do the buttons have no text?",
  "Tulisan di tombolnya pudar banget.": "The text on the buttons is super faint.",
  "Semua tombolnya rusak bareng.": "All the buttons broke together.",
};

const AREAS: Record<string, string> = {
  tulisannya: "the text",
  fotonya: "the photo",
  menunya: "the menu",
  tombolnya: "the buttons",
};

const RULER_GOODS: Record<string, string> = {
  "6 sampai 28px": "6 to 28px",
  "8 sampai 26px": "8 to 26px",
  "8 sampai 32px": "8 to 32px",
  "44 sampai 68px": "44 to 68px",
};

const pack: Pack = {
  exact: {
    // Guesses that miss ("I thought, turns out") and other late additions
    "Halamannya udah beres semua": "The page is all fixed",
    // bengkel.tsx — Levels & Round chrome
    "Gampang": "Easy",
    "Sedang": "Medium",
    "Tingkat kesulitan": "Difficulty",
    "Yang tadi rusak": "What was broken",
    "Bengkel": "Workshop",
    "Tanya pelanggan": "Ask customers",
    "Naik ke Sedang": "Move up to Medium",
    "Selesai": "Done",
    "Kerusakan baru": "New bugs",
    "Rusakin lagi": "Break it again",
    "Lagi dicek": "Checking...",
    "Cek hasilnya": "Check result",
    "Tokonya hidup lagi.": "The shop's back alive.",
    "Beres dalam": "Fixed in",
    "detik,": "seconds,",
    "sekali cek langsung mulus": "smooth on the first check",
    "Rekormu": "Your record is",
    "detik": "seconds",
    "Tadi kamu sempat nanya pelanggan, jadi belum dihitung lulus. Coba satu lagi, sendirian.": "You asked the customers earlier, so this round doesn't count as a pass. Try one more on your own.",
    "Masih ada yang bikin pelanggan kabur:": "Still driving customers away:",
    "Belum ada yang berani masuk.": "Nobody dares walk in yet.",
    "Lho, kok gini?": "Whoa, what happened?",
    "Aman.": "Looks good.",
    "Kode": "Code",
    "Pilih file": "Choose file",

    // bengkel.tsx — RULER & PickRound
    "Jarak antar kartu": "Gap between cards",
    "6 sampai 28px": "6 to 28px",
    "Jarak tulisan ke tepi kartu": "Space from text to card edge",
    "8 sampai 26px": "8 to 26px",
    "Jarak antar tombol": "Gap between buttons",
    "8 sampai 32px": "8 to 32px",
    "Tinggi tombol": "Button height",
    "44 sampai 68px": "44 to 68px",
    "Tanda untuk judul": "Tag for title",
    "Tanda untuk kalimat pembuka": "Tag for opening line",
    "Tanda untuk catatan bawah": "Tag for bottom note",
    "Ada tiga yang rusak.": "There are three bugs.",
    "Pencet bagian yang aneh, lalu benerin kodenya.": "Tap the weird-looking parts, then fix their code.",
    "Tombolnya ikut membesar gara-gara tulisannya. Benerin tulisannya dulu.": "The button stretched along with the text. Fix the text first.",
    "Enaknya": "Aim for",
    "Isi halaman": "Page content",
    "pasang </h1>": "add </h1>",
    "kartu": "cards",
    "2 tombol": "2 buttons",
    "gap menu": "menu gap",
    "Decrease gap menu": "Decrease menu gap",
    "Increase gap menu": "Increase menu gap",
    "padding kartu": "card padding",
    "Decrease padding kartu": "Decrease card padding",
    "Increase padding kartu": "Increase card padding",
    "gap tombol-tombol": "buttons gap",
    "Decrease gap tombol-tombol": "Decrease buttons gap",
    "Increase gap tombol-tombol": "Increase buttons gap",
    "padding tombol": "button padding",
    "Decrease padding tombol": "Decrease button padding",
    "Increase padding tombol": "Increase button padding",

    // bengkel.tsx — TypeRound
    "Ada tiga yang rusak, di [HTML] atau di [CSS]-nya.": "There are three bugs, in the [HTML] or the [CSS].",
    "Cari salahnya di kode, lalu benerin dengan ngetik.": "Find what's wrong in the code, then type to fix it.",

    // kasus.ts — shops (for PickRound)
    "Buka dari jam 6 pagi.": "Open from 6 a.m.",
    "Es teh": "Iced tea",
    "Gorengan": "Fritters",
    "Pesan": "Order",
    "Batal": "Cancel",
    "Diantar sekitar 15 menit.": "Delivered in about 15 minutes.",
    "Servis santai, hasil rapi.": "Chill service, tidy work.",
    "Ganti oli": "Oil change",
    "Tambal ban": "Tire patch",
    "Servis ringan": "Light tune-up",
    "Booking": "Book",
    "Nanti dulu": "Maybe later",
    "Hari Minggu libur.": "Closed on Sundays.",
    "Titip kucing, tidurnya nyenyak.": "Board your cat, sleep soundly.",
    "Sehari": "One day",
    "Seminggu": "One week",
    "Mandi": "Bath",
    "Titip": "Board",
    "Tanya dulu": "Ask first",
    "Mainan dibawa sendiri.": "Bring your own toys.",

    // kasus.ts — damages (symptoms & truths)
    ...SYMPTOMS,
    "Penutup </h1> hilang, jadi semua di bawahnya ikut jadi judul": "The closing </h1> is missing, so everything below turned into a heading",
    "Judulnya ditandai <p>, jadi sama kayak kalimat biasa": "The heading was marked <p>, so it looks like normal text",
    "Kalimat pembuka ditandai <h1>, padahal bukan judul": "The opening line was marked <h1> even though it's not a heading",
    "Catatan bawah ditandai <h1>, padahal bukan judul": "The bottom note was marked <h1> even though it's not a heading",
    "padding kartunya 0, jadi isi nempel ke tepi": "The card padding is 0, so the content sticks to the edge",
    "padding kartunya kebesaran": "The card padding is way too big",
    "gap antar kartu 0": "The gap between cards is 0",
    "padding tombolnya kekecilan, tingginya di bawah 44px": "The button padding is too small—its height is under 44px",
    "padding tombolnya kebesaran": "The button padding is way too big",
    "gap antar tombol 0": "The gap between buttons is 0",

    // kasus-ketik.ts — typedDamages truths
    "Penutup </h1> hilang": "The closing </h1> is missing",
    "Penutupnya ditulis <h1>, garis miringnya ketinggalan": "The closing tag was written <h1> without the slash",
    "Nama toko ditandai <p>, bukan <h1>": "The shop name was marked <p> instead of <h1>",
    "Kalimat pembuka dibungkus <!-- -->, catatan yang sengaja nggak ditampilkan di halaman": "The opening line is wrapped in <!-- -->, a comment that doesn't show on the page",
    "Nama filenya kucing.png, tapi ditulis kucing.jpg": "The filename is kucing.png, but it was written as kucing.jpg",
    "src salah ketik jadi scr": "src has a typo: it says scr",
    "Fotonya nggak punya alt, jadi nggak bisa dibacakan": "The photo has no alt text, so it can't be read aloud",
    "Lebar foto 960px, kelebihan satu angka": "The photo width is 960px—one extra digit",
    "Warna tulisannya hampir sama dengan latarnya": "The text color is almost the same as the background",
    'class di HTML tertulis "menuu", padahal di CSS tertulis .menu. Harus sama persis': 'The HTML class says "menuu", while the CSS says .menu. They must match exactly',
    'class di HTML tertulis "kertu", padahal di CSS tertulis .kartu. Harus sama persis': 'The HTML class says "kertu", while the CSS says .kartu. They must match exactly',
    "Di CSS, nama class dari HTML diawali titik: .menu, bukan menu": "In CSS, an HTML class name starts with a dot: .menu, not menu",
    "gap 12 kurang px, harusnya 12px": "gap: 12 is missing px; it should be 12px",
    "Di CSS, nama dan nilainya dipisah titik dua (:), bukan sama dengan (=)": "In CSS, property and value are separated by a colon (:), not equals (=)",
    "space-between salah ketik": "space-between has a typo",
    'Tanda kutip penutup di class="barisan" hilang, jadi baris berikutnya ikut ketelan': 'The closing quote on class="barisan" is missing, swallowing the next line',
    'Tombol kedua nggak punya class="tombol"': 'The second button doesn\'t have class="tombol"',
    "display: none menyembunyikan seluruh barisan tombol": "display: none hides the entire row of buttons",
    "Angka pertama padding untuk atas-bawah, dan isinya cuma 1px": "The first padding number controls top and bottom, and it's only 1px",
    "Titik koma (;) di ujung baris hilang, jadi baris itu dan baris sesudahnya nggak terbaca": "The semicolon (;) at the end of the line is missing, breaking this line and the next",
    "Warna tulisan tombol sama dengan latarnya": "The button text color matches its background",
    "background salah ketik, jadi latarnya nggak terpasang": "background has a typo, so the background isn't applied",
    "Kurung tutup } di .kartu hilang, jadi aturan di bawahnya ikut kacau": "The closing } on .kartu is missing, breaking the rules below it",
  },
  patterns: [
    [/^(\d+) kali cek$/, "$1 checks"],
    [/^Enaknya (.+)$/, (_, good) => `Aim for ${RULER_GOODS[good] ?? good}`],
    [/^"([^"]+)"( \(yang ini udah beres\))?$/, (_, sym, done) => `"${SYMPTOMS[sym] ?? sym}"${done ? " (this one's already fixed)" : ""}`],
    [
      /^(?:(?:tulisannya|fotonya|menunya|tombolnya(?:\s*\(tingginya \d+px, enaknya 44 sampai 70px\))?|kodenya belum utuh\. .+)(?:,\s*)?)+$/,
      (full) =>
        full
          .split(/,\s*/)
          .map((part) => {
            const tall = /^tombolnya \(tingginya (\d+)px, enaknya 44 sampai 70px\)$/.exec(part);
            if (tall) return `the buttons (${tall[1]}px tall, aim for 44 to 70px)`;
            const loose = /^kodenya belum utuh\. (.+)$/.exec(part);
            if (loose) return `incomplete code: ${loose[1]}`;
            return AREAS[part] ?? part;
          })
          .join(", "),
    ],
  ],
};

export default pack;
