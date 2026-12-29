import { type Pack, tx } from "../../lang";

/** English translations for all exam cases in src/lessons/kasus-ujian.ts. */
const pack: Pack = {
  exact: {
    "File yang ada: foto/moci.png dan menu.html.": "Available files: foto/moci.png and menu.html.",

    // isi
    "Satu halaman kok teriak semua?": "Why is the whole page shouting?",
    "Penutup </h1> hilang, jadi semua di bawahnya ikut jadi judul": "The closing </h1> is missing, so everything below turned into a heading",
    "Tulisannya gede semua sampai bawah.": "All the text is huge all the way down.",
    "Penutupnya ditulis <h1>, garis miringnya ketinggalan": "The closing tag was written <h1> without the slash",
    "Nama tempatnya kok sekecil tulisan biasa?": "Why is the place name as small as normal text?",
    "Nama tempatnya ditandai <p>, padahal itu judul halaman": "The place name was marked <p> instead of the page heading",
    "Kok judulnya ada dua?": "Why are there two main headings?",
    "Kalimat jam tutup ditandai <h1>, padahal itu kalimat biasa": "The closing-hours line was marked <h1> even though it's regular text",

    // struktur
    "Belanjaannya numpuk jadi satu baris.": "The shopping items are all mashed into one line.",
    "Isi daftarnya nggak dibungkus <li>": "The list items aren't wrapped in <li>",
    "Ini langkah masak, tapi kok nggak ada nomornya?": "These are cooking steps, so why aren't they numbered?",
    "Langkah yang berurutan dibungkus <ul>, harusnya <ol>": "Ordered steps were wrapped in <ul> instead of <ol>",
    "Bagian obatnya mulai dari mana, sih?": "Where does the medicine section even start?",
    "Judul bagian Obat ditandai <p>, harusnya <h2>": "The Medicine section heading was marked <p> instead of <h2>",
    "Senin kok sepenting judul halamannya?": "Why is Monday as huge as the page title?",
    "Senin ditandai <h1>, padahal cuma judul satu bagian": "Monday was marked <h1> even though it's only a section heading",

    // alamat
    "Fotonya nggak muncul.": "The photo isn't showing up.",
    "Fotonya ada di dalam folder foto, tapi alamatnya nggak menyebut foldernya": "The photo lives inside the foto folder, but the path left out the folder",
    "Gambarnya cuma kotak kosong.": "The image is just a broken box.",
    "Nama filenya moci.png, tapi ditulis moci.jpg": "The filename is moci.png, but it was written as moci.jpg",
    "Aku pencet Lihat menu, malah halaman kosong.": "I tapped View menu and got a blank page.",
    "File tujuannya menu.html, tapi ditulis menu.htm": "The target file is menu.html, but it was written as menu.htm",
    "HP-ku membacakan isi layar, aku nggak bisa melihat. Itu foto apa, ya?": "My phone reads the screen aloud since I can't see it. What's in that photo?",
    "alt fotonya kosong, jadi nggak ada yang bisa dibacakan": "The photo's alt text is empty, so there's nothing to read aloud",

    // jarak
    "Tulisannya nempel ke tepi kotak.": "The text is stuck right against the box edge.",
    "padding kartunya 0": "The card padding is 0",
    "Kotaknya gembung, isinya cuma dua kata.": "The box is bloated even though it only has two words.",
    "padding kartunya kebesaran": "The card padding is way too big",
    "Menunya dempet kayak angkot.": "The menu cards are squished right against each other.",
    "gap antar kartu 0": "The gap between cards is 0",
    "Kotak pink di bawah nempel ke menunya.": "The pink box at the bottom is stuck right to the menu.",
    "margin catatannya 0, jadi kotaknya nggak minggir": "The note's margin is 0, so it doesn't push away",

    // layar
    "Di HP, fotonya keluar layar.": "On a phone, the photo overflows off screen.",
    "Lebar fotonya dipatok 600px, padahal layar HP lebih sempit": "The photo width is fixed at 600px, which is wider than a phone screen",
    "Di HP, barang bawaannya kepotong di kanan.": "On a phone, the packing items get cut off on the right.",
    "Kartunya nggak boleh ganti baris, karena flex-wrap: wrap nggak ada": "The cards can't wrap to a new line because flex-wrap: wrap is missing",
    "Di laptop, kartunya numpuk ke bawah semua.": "On a laptop, the cards all stack vertically.",
    "Bungkusnya nggak pakai display: flex, jadi kartunya nggak berjajar": "The container is missing display: flex, so the cards don't line up in a row",
    "Di HP, aku harus geser-geser buat baca infonya.": "On a phone, I have to scroll sideways to read the info.",
    "Lebar infonya dipatok 480px. max-width membuatnya boleh mengecil": "The info width is fixed at 480px. max-width lets it shrink on smaller screens",
  },
  patterns: [
    [/^"([^]+)" sudah kubetulkan$/, (_, symptom) => `I fixed "${tx(symptom)}"`],
  ],
};

export default pack;
