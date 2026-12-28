/** The answers of "Es buah atau es teh", part by part. What each field means is in main.cjs. */
const { number, press, then } = require("../gerak.cjs"), { run, guess, line, back, code, pieces, endOf } = require("../program.cjs");

const KIPAS = (text) => `let suhu = 32;\n${text}\n  console.log("Kipas nyala");\n} else {\n  console.log("Kipas mati");\n}`;
const TIKET = (first, second) => `let umur = 10;\nif (${first}) {\n  console.log("Gratis");\n} else if (${second}) {\n  console.log(10000);\n} else {\n  console.log(20000);\n}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "beli-es", wrong: guess("Beli es buah, lalu Pulang"), right: guess("Beli es teh, lalu Pulang"), board: [["salah", guess("Beli es buah, Beli es teh, lalu Pulang")], ["benar", guess("Beli es teh, lalu Pulang")]] },
    { id: "medali-moci", hint: true, wrong: then(number("poin", 120), run), right: then(number("poin", 60), run) },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "naik-angkot", hint: true, wrong: then(line("let uang"), line("if (uang"), line("Jalan kaki"), line("else"), line("Naik angkot"), line(/^\}$/), run),
      right: then(back("Jalan kaki"), back("else"), back("Naik angkot"), back(/^\}$/), line("Naik angkot"), line("else"), line("Jalan kaki"), line(/^\}$/), run) },
    { id: "kipas-kakek", hint: true, wrong: code("kipas.js", KIPAS("if (suhu >= 30) {")), right: pieces("kipas.js", KIPAS(""), endOf(2), "if ( )", "suhu", "lebih dari", { type: "30" }),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah", code("kipas.js", KIPAS("if suhu > 30 {"))], ["benar", code("kipas.js", KIPAS("if (suhu > 30) {"))]] },
    { id: "tiket-masuk", hint: true, wrong: code("tiket.js", TIKET("umur <= 5", "umur <= 12")),
      right: pieces("tiket.js", "", "let", { type: "umur" }, "sama dengan", { type: "10" }, "titik koma", "Baris baru", "if ( )", "umur", "kurang dari", { type: "5" }, "Ke tempat kosong berikutnya",
        "console.log( )", "tanda kutip", { type: "Gratis" }, endOf(4), "else if ( )", "umur", "kurang dari atau sama dengan", { type: "12" }, "Ke tempat kosong berikutnya", "console.log( )", { type: "10000" }, endOf(6), "else", "console.log( )", { type: "20000" }),
      board: [["salah", code("tiket.js", 'let umur = 10;\nif (umur < 5) {\n  console.log("Gratis");\n}\nif (umur <= 12) {\n  console.log(10000);\n} else {\n  console.log(20000);\n}')], ["benar", code("tiket.js", TIKET("umur < 5", "umur <= 12"))]] },
    { id: "ingat-lagi", recall: { "Huruf apa": "b", "Tulis huruf": "a", "Berapa huruf": "2", "Angka berapa": "4" } },
  ],
};
