/** The answers of "Kartu yang tertinggal", part by part. What each field means is in main.cjs. */
const { press, write, then } = require("../gerak.cjs");
const { run, guess, line, back, said, calm, tried } = require("../program.cjs");

const KARTU = (text) => `function kartuBaru(siapa) {\n  let kartu = { nama: siapa, skor: 0 };\n${text}\n}\nlet moci = kartuBaru("Moci");\nconsole.log(moci.nama);`;
const BUAT = "function kartuBaru(nama) {\n  return { nama: nama, skor: 0 };\n}", RAKA = 'let raka = kartuBaru("Raka");', RAISE = "dini.skor = dini.skor + 10;";
const DUA = ({ make = BUAT, raka = RAKA, raise = RAISE, show = "console.log(dini.skor);\nconsole.log(raka.skor);" } = {}) => `${make}\nlet dini = kartuBaru("Dini");\n${raka}\n${raise}\n${show}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "kartu-tertinggal", wrong: then(guess("Layar menampilkan undefined"), said("Objeknya masih utuh"), guess("Program berhenti, kartu sudah tidak ada"), said("Nama kartu memang sudah tidak ada")), right: guess("Layar menampilkan 3"),
      board: [["berhenti", guess("Program berhenti, kartu sudah tidak ada")], ["benar", guess("Layar menampilkan 3")]] },
    { id: "lepas-semua", hint: true, wrong: then(line("dini = null;"), run, said("Kartunya masih ditunjuk raka")),
      right: then(calm(back("dini = null;"), line("raka.umur"), run, said("Yang kosong umurnya"), back("raka.umur"), line("raka = null;"), line("raka.umur"), run, said("tidak ada umur yang bisa diganti"), back("raka.umur")), line("dini = null;"), run) },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "titip-kartu", hint: true, wrong: then(line("let dini"), run, said("Masih ada baris"), line("dini = null;"), line("let raka"), line("console.log"), run, said("dini sudah kosong")),
      right: then(back("dini = null;"), line("dini = null;"), run) },
    { id: "bawa-keluar", hint: true, wrong: then(write("kartu.js", KARTU("  return siapa;")), run, said("cuma teks namanya, dan teks")),
      right: then(press("Ubah kode"), tried("kartu.js", [KARTU(""), "Fungsinya tidak mengembalikan apa-apa"], [KARTU("  return kartu.nama;"), "Kembalikan seluruh kartunya"], [KARTU('  return { nama: "Moci", skor: 0 };'), "Benar untuk Moci saja"], [KARTU("  return { nama: kartu.nama };"), "isi kartunya berbeda"], [KARTU("  return kartu.skor;"), "moci belum menunjuk"]),
        write("kartu.js", KARTU("  return kartu;")), run),
      board: [["kosong", run], ["benar", then(press("Ubah kode"), write("kartu.js", KARTU("  return kartu;")), run)]] },
    { id: "dua-kartu", hint: true, wrong: then(write("kartu.js", DUA({ raka: "let raka = dini;" })), run, said("Dua nama itu menunjuk ke satu kartu")),
      right: then(press("Ubah kode"), tried("kartu.js", ["console.log(10);\nconsole.log(0);", "Fungsinya harus bernama kartuBaru"], [DUA({ make: 'let kartu = { nama: "", skor: 0 };\nfunction kartuBaru(nama) {\n  kartu.nama = nama;\n  return kartu;\n}' }), "kartu yang sama"],
        [DUA({ make: "function kartuBaru(nama) {\n  let kartu = { nama: nama, skor: 0 };\n}" }), "belum mengembalikan kartunya"], [DUA({ raise: "", show: "console.log(10);\nconsole.log(0);" }), "skor di kartu Dini belum berubah"], [DUA({ make: BUAT.replace("skor: 0", "skor: 5") }), "skor harusnya 0"], [DUA({ show: "console.log(dini.skor);" }), "Yang harus tampil 10, lalu 0"]), write("kartu.js", DUA()), run),
      board: [["satu kartu", then(write("kartu.js", DUA({ raka: "let raka = dini;" })), run)], ["benar", then(write("kartu.js", DUA()), run)]] },
    { id: "ingat-lagi", recall: { "Berapa umur": "3", "berapa nama": "1", "Berapa objek": "2", "bagian memori": "heap" } },
  ],
};
