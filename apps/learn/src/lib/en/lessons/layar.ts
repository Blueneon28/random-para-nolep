import type { Pack } from "../../lang";

const pack: Pack = {
  exact: {
    // layar.tsx: FindTheWide
    "Judulnya turun baris, jadi tetap muat": "The heading wrapped to a new line, so it still fits",
    "Ceritanya ikut menyempit, jadi tetap muat": "The description narrowed along with the screen, so it still fits",
    "Di HP teman berantakan": "Broken on a friend's phone",
    "Di laptop rapi, tapi di HP harus digeser ke samping.": "Neat on a laptop, but on a phone you have to scroll sideways.",
    "Pencet bagian yang keluar dari layar.": "Tap the part that sticks off the screen.",
    "Tarik": "Drag the",
    "pegangan cyan": "cyan handle",
    "ke kiri sampai layarnya sekecil HP.": "left until the screen is phone-sized.",
    "Masih muat semua. Tarik lebih kecil lagi.": "Everything still fits. Drag it narrower.",
    "Ketangkap.": "Caught it.",
    "Lebarnya dipatok 460px, jadi dia nggak peduli layarnya sekecil apa.": "Its width is locked at 460px, so it doesn't care how small the screen gets.",
    ". Cari yang": ". Look for what",
    "keluar dari layar": "sticks off the screen",
    "Nah, ketahuan. Ada yang nggak ikut mengecil.": "Aha, busted. Something didn't shrink.",
    "Pegangannya ada di pinggir kanan halaman.": "The handle is on the right edge of the page.",
    "Biang keroknya nggak ikut mengecil waktu layarnya ditarik.": "The culprit didn't shrink when you dragged the screen.",
    "Warung Bu Sri buka tiap hari": "Warung Bu Sri is open every day",
    "Jumat gratis es teh": "Free iced tea on Fridays",
    "Nasi uduk, gorengan, dan kopi dari jam 6 pagi.": "Nasi uduk, fritters, and coffee from 6 AM.",

    // layar.tsx: HowWide
    "Sekecil HP": "Phone-sized",
    "Sebesar laptop": "Laptop-sized",
    "Selebar tempatnya": "Full container width",
    "Di HP pas, tapi di laptop jadi kecil dan sisanya kosong": "Fits a phone, but looks tiny on a laptop with empty space left over",
    "Di laptop pas, di HP separuhnya keluar layar": "Fits a laptop, but half of it spills off a phone screen",
    "Seberapa lebar": "How wide",
    "Tiap pilihan langsung dicoba dari laptop sampai HP.": "Each option is tested live from laptop down to phone.",
    "Pilih lebar spanduk yang aman di semua layar.": "Pick a banner width that works on every screen.",
    "Lagi dicoba di semua layar.": "Testing across all screen sizes.",
    "Aman di mana-mana.": "Safe everywhere.",
    "artinya ikut lebar tempatnya, bukan angka mati.": "means matching its container's width instead of a fixed number.",
    "Nasi uduk, gorengan, dan kopi.": "Nasi uduk, fritters, and coffee.",
    "Pilih lebar spanduk": "Choose banner width",

    // layar.tsx: LetThemWrap
    "Berjajar, tapi tahu diri": "Side by side, with manners",
    "Di laptop kartunya harus berjajar, di HP nggak boleh ada yang keluar layar.": "On a laptop the cards must sit side by side; on a phone nothing may overflow.",
    "Pilih kodenya, lalu tarik layarnya buat ngecek.": "Pick the CSS values, then drag the screen to test.",
    "Di laptop berjajar": "Side by side on laptop",
    "Di HP nggak ada yang keluar": "Nothing overflows on phone",
    "bikin berjajar,": "lines them up side by side,",
    "bikin yang nggak muat turun ke bawah.": "lets items drop to the next line when they don't fit.",
    "Kartunya maksa berjajar sampai keluar layar.": "The cards force a single row and spill off screen.",
    "Masih tumpuk ke bawah, padahal layarnya lega.": "Still stacked vertically, even with plenty of room.",
    "Yang bikin berjajar itu display: flex.": "display: flex is what puts items side by side.",
    "Waktu nggak muat, kartunya harus boleh turun: flex-wrap: wrap.": "When they don't fit, allow wrapping: flex-wrap: wrap.",
    "Es teh": "Iced tea",
    "Gorengan": "Fritters",

    // layar.tsx: TypeTheWidth
    "Ketik CSS-nya": "Type the CSS",
    "Ukuran layar": "Screen size",
    "HP": "Phone",
    "Di laptop kartunya harus tetap berjajar.": "On a laptop, the cards must stay side by side.",
    "Ketik [CSS]-nya supaya foto dan kartu muat di HP.": "Edit the [CSS] so the photo and cards fit on a phone.",
    "Fotonya muat di HP": "The photo fits on phone",
    "Kartunya muat di HP": "The cards fit on phone",
    "Di laptop tetap berjajar": "Stays side by side on laptop",
    "Halamanmu siap dibuka di HP siapa pun.": "Your page is ready for anyone's phone.",
    "Di Bengkel level Sedang, semua yang barusan kamu ketik bakal kepakai.": "In the Medium Workshop, everything you just typed will come in handy.",
    "Menghapus width juga benar.": "Removing width works too.",
    "Kotak biasa otomatis selebar tempatnya, jadi": "A regular box automatically fills its container, so",
    "di sini boleh nggak ditulis.": "can be left out here.",
    "Lebar foto jangan angka mati. Ingat yang ikut lebar tempatnya.": "Don't use a fixed number for the photo width. Remember the unit that follows its container.",
    "flex: 0 0 170px artinya lebar kartunya tetap 170px. Baris itu nggak perlu diubah.": "flex: 0 0 170px keeps each card at 170px wide. You don't need to change that line.",
    "Foto: width: 100%;": "Photo: width: 100%;",
    "Di .daftar tambah satu baris: flex-wrap: wrap;": "In .daftar, add one line: flex-wrap: wrap;",

    // layar.tsx: ScreenTogether
    "Perbaiki, lalu cek dua-duanya.": "Fix it, then check both.",
    "HP dan laptop selalu dilihat bergantian.": "Always check phone and laptop back and forth.",

    // teori-layar.tsx: Cards & Demos
    "Tiket": "Tickets",
    "Peta": "Map",
    "Jadwal": "Schedule",

    "Layar orang beda-beda": "Everyone's screen is different",
    "Satu halaman dibuka dari HP, tablet, dan laptop. Kodenya sama, tempatnya yang beda lebar.": "The same page opens on phones, tablets, and laptops. Same code, different container widths.",
    // The same two samples, where each line is drawn by itself
    "Kira-kira:": "Roughly:",
    "HP       360px": "Phone    360px",
    "Laptop   1000px lebih": "Laptop   1000px+",
    "width: 260px;   tetap": "width: 260px;   fixed",
    "width: 100%;    ikut tempatnya": "width: 100%;    fits container",
    "Kira-kira:\nHP       360px\nLaptop   1000px lebih": "Roughly:\nPhone    360px\nLaptop   1000px+",
    "Sebelum bilang selesai, lihat juga di layar kecil.": "Before calling it done, check on a small screen too.",
    "Layar": "Screen",
    "Di laptop": "On laptop",
    "Di HP": "On phone",
    "Konser Kucing": "Cat Concert",
    "Malam Minggu di lapangan RT.": "Saturday night at the neighborhood field.",

    "Angka mati, angka ikut": "Fixed numbers, flexible numbers",
    "itu ukuran tetap, nggak peduli layarnya sebesar apa.": "is a fixed size, no matter how big the screen is.",
    "ikut lebar tempatnya.": "follows its container's width.",
    "width: 260px;   tetap\nwidth: 100%;    ikut tempatnya": "width: 260px;   fixed\nwidth: 100%;    fits container",
    "Ada yang keluar layar? Mulai cari dari lebar yang dipatok px.": "Something spilling off screen? Start by checking widths locked in px.",
    "Lebar poster": "Poster width",

    "Berjajar pakai flex": "Side by side with flex",
    "Kotak biasanya tumpuk ke bawah. Tulis": "Boxes normally stack top to bottom. Write",
    ") di bungkusnya supaya isinya berjajar ke samping.": ") on the wrapper so its items line up side by side.",
    "flex ditulis di bungkusnya, bukan di isinya.": "Write flex on the wrapper, not on the items inside.",
    "block (tumpuk)": "block (stacked)",
    "flex (berjajar)": "flex (side by side)",

    "Nggak muat? Boleh turun": "Too tight? Let it wrap",
    "Isi flex bisa maksa sebaris sampai keluar layar.": "Items in flex can force one row right off the screen.",
    "membolehkan yang nggak muat turun ke bawah.": "lets anything that doesn't fit drop to the next line.",
    "wrap artinya boleh ganti baris.": "wrap means items may start a new line.",

    // teori-layar.tsx: screenTurns
    "Posternya keluar dari layar HP, karena lebarnya dipatok 260px. Dia harus ikut lebar tempatnya.": "The poster spills off the phone screen because its width is locked at 260px. It needs to follow its container's width.",
    "Lebarnya diganti apa?": "What should replace the width?",
    "300px juga angka mati, malah makin lebar": "300px is also a fixed number, even wider",

    "Sekarang lihat di laptop. Tiga tombolnya tumpuk ke bawah, padahal tempatnya lega.": "Now look on laptop. The three buttons stack vertically even though there's plenty of space.",
    "Apa yang bikin berjajar?": "What puts them side by side?",
    "width mengatur lebar, bukan susunannya": "width sets size, not arrangement",

    "Balik ke HP. Tombolnya sekarang maksa sebaris.": "Back to phone. Now the buttons force themselves onto one row.",
    "Apa yang ditambah?": "What should we add?",
    "nowrap artinya nggak boleh turun baris": "nowrap means no line wrapping allowed",

    "Di HP sudah rapi.": "Looks neat on phone now.",
    "Terus ngapain?": "What next?",
    "Langsung selesai": "Call it done",
    "Cek lagi di laptop": "Check laptop again",
    "Perubahan buat HP bisa merusak tampilan laptop": "Changes for phone can break the laptop layout",

    // teori-layar.tsx: screenQuestions
    "Tanda ukuran yang ikut lebar tempatnya?": "Symbol for a size that follows its container's width?",
    "ikut lebar tempatnya": "follows container width",
    "Biar isinya berjajar, display: apa?": "To line items up side by side, display: what?",
    "bikin isi berjajar": "lines items side by side",
    "Singkatan ukuran yang selalu tetap?": "Short unit for a size that stays fixed?",
    "ukuran tetap": "fixed size",
    "Biar boleh turun baris, flex-wrap: apa?": "To let items wrap to a new line, flex-wrap: what?",
    "boleh turun baris": "allows line wrapping",

    // Langkah.tsx
    "Kerjain bareng": "Try together",
    "Mulai quiz": "Start quiz",
    "Kasusnya beres.": "Case solved.",
    "Cara mikir yang sama dipakai di quiz.": "You'll use the same thinking in the quiz.",
    "Langkah": "Step",
    "dari": "of",
    "Kasusnya": "The case",
    "Pilih jawaban": "Choose an answer",
  },
  patterns: [
    [/^Yang bikin melebar itu (judul|cerita)nya$/, (_, part) => `The ${part === "judul" ? "heading" : "description"} is what makes it too wide`],
    [/^Lebar spanduk (\S+) aman di semua layar$/, "A banner width of $1 is safe on every screen"],
  ],
};

export default pack;
