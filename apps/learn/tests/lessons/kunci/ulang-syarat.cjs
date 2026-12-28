/** The answers of "Menabung sampai cukup", part by part. What each field means is in main.cjs. */
const { press, then } = require("../gerak.cjs"), { run, guess, line, back, code, pieces, endOf } = require("../program.cjs");

const TAMU = (text) => `let tamu = 3;\n${text}\n  console.log("Silakan masuk");\n}`;
const SEPATU = (sign, end = "}\nconsole.log(minggu);") => `let harga = 50000;\nlet tabungan = 0;\nlet minggu = 0;\nwhile (tabungan ${sign} harga) {\n  tabungan = tabungan + 15000;\n  minggu = minggu + 1;\n${end}`;
const tamu = (text) => code("warung.js", TAMU(text)), sepatu = (...end) => code("sepatu.js", SEPATU(...end));

module.exports = {
  resume: 3,
  parts: [
    { id: "menabung", wrong: guess("12000"), right: guess("15000"),
      board: [["satu putaran", guess("5000")], ["kurang", guess("10000")], ["pas batas", guess("12000")], ["benar", guess("15000")]] },
    { id: "moci-makan", hint: true, wrong: then(line("ikan = ikan + 2;"), run), right: then(line("ikan = ikan - 2;"), run),
      board: [["dicolek", press("Petunjuk")], ["bertambah", then(line("ikan = ikan + 2;"), run)], ["tetap", then(line("ikan = 6;"), run)], ["benar", then(line("ikan = ikan - 2;"), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "isi-ember", hint: true, wrong: then(line("let air"), line("while"), line("air = air + 2;"), line("console.log"), line("}"), run),
      right: then(back("console.log"), back("}"), line("}"), line("console.log"), run) },
    { id: "sambut-tamu", hint: true, wrong: tamu("for (let i = 1; i <= 3; i++) {"), right: pieces("warung.js", TAMU(""), endOf(2), "for ( )", "let", "i", "sama dengan", { type: "1" }, "titik koma", "i", "kurang dari atau sama dengan", "tamu", "titik koma", "i", "tambah satu"),
      board: [["kurang satu", tamu("for (let i = 1; i < tamu; i++) {")], ["lebih satu", tamu("for (let i = 0; i <= tamu; i++) {")], ["benar", tamu("for (let i = 1; i <= tamu; i++) {")]] },
    { id: "sepatu-raka", hint: true, wrong: sepatu("<="), right: sepatu("<"),
      board: [["di dalam", sepatu("<", "  console.log(minggu);\n}")], ["benar", sepatu("<")]] },
    { id: "ingat-lagi", recall: { "berapa isi n": "16", "n = n + 1": "0", "Berapa kali hai": "4", "berhenti sendiri": "tidak" } },
  ],
};
