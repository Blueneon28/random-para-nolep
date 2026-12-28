/** The answers of "Uangnya cukup tidak?", part by part. What each field means is in main.cjs. */
const { pick, press, then } = require("../gerak.cjs"), { run, guess, line, back, code, pieces, tried } = require("../program.cjs");

const sign = (text) => pick(".options button", text);
const KOTAK = (text) => code("kotak.js", `let pin = 4321;\nlet ketikan = 4321;\nconsole.log(${text});`);
const NAIK = (text, skor = 80, bintang = 2) => `let skor = ${skor};\nlet bintang = ${bintang};\nconsole.log(${text});`, LEVEL = (text) => code("level.js", NAIK(text));

module.exports = {
  resume: 3,
  parts: [
    { id: "cukup-tidak", wrong: guess("true"), right: guess("false"), board: [["salah", guess("10000 >= 12000")], ["benar", guess("false")]] },
    { id: "uang-pas", hint: true, wrong: run, right: then(sign("lebih dari atau sama dengan"), run), board: [["salah", then(sign("(sama dengan)"), run)], ["benar", then(sign("lebih dari atau sama dengan"), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "dari-nenek", hint: true, wrong: then(line("let uang"), line("let cukup"), line("uang + 5000"), line("console.log"), run),
      right: then(back("let cukup"), back("console.log"), line("let cukup"), line("console.log"), run) },
    { id: "pin-kotak", hint: true, wrong: KOTAK("ketikan = pin"), right: pieces("kotak.js", "let pin = 4321;\nlet ketikan = 4321;\n", "console.log( )", "ketikan", "sama persis dengan", "pin"),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah", KOTAK("ketikan >= pin")], ["benar", KOTAK("ketikan === pin")]] },
    { id: "naik-level", hint: true, wrong: LEVEL("skor + bintang * 10 > 100"),
      right: then(press("Ubah kode"), tried("level.js", [NAIK("skor + bintang >= 100", 80, 20), "bintang itu banyaknya bintang"], [NAIK("skor + bintang * 10 >= 100", 80, 20), "Cara menghitungnya sudah benar"], [NAIK("skor + bintang * 10 >= 100", '"80"'), "tanpa tanda kutip"], [NAIK("skor >= 100", 100), "Skor awalnya 80"], [NAIK("skor + bintang * 10 === 100"), "Kalau skornya 130"], [NAIK("skor + bintang * 10 >= 110"), "Batasnya 100"]), pieces("level.js", "", "let", { type: "skor" }, "sama dengan", { type: "80" }, "titik koma", "Baris baru", "let", { type: "bintang" }, "sama dengan", { type: "2" }, "titik koma", "Baris baru",
        "console.log( )", "skor", "tambah", "bintang", "kali", { type: "10" }, "lebih dari atau sama dengan", { type: "100" })),
      board: [["bintang 20", code("level.js", NAIK("skor + bintang >= 100", 80, 20))], ["salah", LEVEL("true")], ["benar", LEVEL("skor + bintang * 10 >= 100")]] },
    { id: "ingat-lagi", recall: { "Apa yang tampil": "true", "Tulis yang ditampilkan": "false", "isi x": "3", "nama tipe": "boolean" } },
  ],
};
