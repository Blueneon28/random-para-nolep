/** The answers of "Dua uang yang berbeda", part by part. What each field means is in main.cjs. */
const { press, write, then } = require("../gerak.cjs");
const { run, guess, line, said, tried } = require("../program.cjs");

const BINTANG = (body, { above = "", between = "", below = "" } = {}) => `${above}function bintang() {\n${body}  console.log(skor);\n}\n${below}bintang();\n${between}bintang();`, ADD = "  skor = skor + 10;\n", ZERO = "let skor = 0;\n";
const SISA = (body, { params = "harga", end = "console.log(sisa(4000));\nconsole.log(uang);" } = {}) => `let uang = 10000;\nfunction sisa(${params}) {\n  ${body}\n}\n${end}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "uang-dini", wrong: then(guess("3000"), said("masuk ke variabel baru"), guess("7000"), said("Tidak ada pengurangan")), right: guess("10000"), board: [["tiga ribu", guess("3000")], ["benar", guess("10000")]] },
    { id: "skor-luar", hint: true, wrong: then(run, said("let membuat variabel baru"), line("return 15;"), run, said("baris 5 tidak menyimpannya")), right: then(line(/^skor = 15;$/), run), board: [["return", then(line("return 15;"), run)], ["benar", then(line(/^skor = 15;$/), run)]] },
    { id: "teori", cards: 3, next: "Pilih namanya" },
    { id: "nama-dikenal", hint: true, wrong: then(line("jumlah"), run, said("jumlah itu parameter"), line("total"), run, said("total dibuat dengan let")), right: then(line("harga"), run), board: [["total", then(line("total"), run)], ["benar", then(line("harga"), run)]] },
    { id: "skor-nol", hint: true, wrong: then(run, said("dibuat baru dari 0")),
      right: then(press("Ubah kode"), tried("bintang.js", [BINTANG(ADD), "dipindahkan, bukan dihapus"], [BINTANG(ADD, { between: ZERO }), "skor baru dibuat di baris"], [BINTANG(`  let skor = 10;\n${ADD}`), "Dua-duanya tetap sama"],
        [BINTANG("  if (skor < 20) { skor = skor + 10; }\n", { above: ZERO }), "dipanggil sekali lagi, yang tampil 20"], [BINTANG("  skor = skor + 5;\n", { above: ZERO }), "Yang tampil 5, 10. Harusnya 10"]), write("bintang.js", BINTANG(ADD, { above: ZERO })), run),
      board: [["dihapus", then(write("bintang.js", BINTANG(ADD)), run)], ["benar", then(write("bintang.js", BINTANG(ADD, { above: ZERO })), run)]] },
    { id: "sisa-uang", hint: true, wrong: then(write("sisa.js", SISA("uang = uang - harga;\n  return uang;")), run, said("uang ikut berubah")),
      right: then(press("Ubah kode"), tried("sisa.js", ["console.log(6000);\nconsole.log(10000);", "Yang harus ada"], [SISA("let uang = uang - harga;\n  return uang;"), "isinya belum ada waktu dihitung"], [SISA("return uang - harga;", { params: "uang, harga", end: "console.log(sisa(uang, 4000));\nconsole.log(uang);" }), "cukup menerima harga"],
        [SISA("return 6000;"), "sisa(1000) memberi 6000"], [SISA("console.log(uang - harga);"), "belum mengembalikan"], [SISA("return 10000 - harga;"), "Kalau uangnya 50000"], [SISA("return uang - harga;", { end: "console.log(uang);" }), "Yang tampil 10000. Harusnya 6000"]), write("sisa.js", SISA("return uang - harga;")), run),
      board: [["ikut berubah", then(write("sisa.js", SISA("uang = uang - harga;\n  return uang;")), run)], ["benar", then(write("sisa.js", SISA("return uang - harga;")), run)]] },
    { id: "ingat-lagi", recall: { "Berapa isi a": "4", "Berapa isi b": "5", "Apakah angka 3": "tidak", "Angka berapa": "1" } },
  ],
};
