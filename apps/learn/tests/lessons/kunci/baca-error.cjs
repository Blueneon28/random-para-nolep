/** The answers of "Tulisan merah", part by part. What each field means is in main.cjs. */
const { pick, press, then } = require("../gerak.cjs"), { run, code, pieces, endOf, said } = require("../program.cjs");

const means = (text) => pick(".options button", text), part = (text) => pick("[aria-label='Bagian pesan'] button", text), row = (number) => pick(`.code button[aria-label^="Baris ${number}:"]`);
const KOPI = (shows, made) => code("kopi.js", `let harga = 4000;\nfunction tampil() {\n  console.log(${shows});\n}\nlet ${made} = harga * 3;\ntampil();`);
const GULA = (seduh, pesan, last) => code("gula.js", `function seduh() {\n  ${seduh}\n}\nfunction pesan() {\n  ${pesan}\n}\n${last}`);

module.exports = {
  resume: 3,
  parts: [
    { id: "teh-hilang", wrong: means("teh dibuat"), right: means("teh dipakai"), board: [["salah", means("es dipakai")], ["benar", means("teh dipakai")]] },
    { id: "tiga-bagian", hint: true, wrong: part("TypeError"), right: then(part("warung.js:3"), part("not a function"), part("TypeError")),
      board: [["salah", part("TypeError")], ["satu", part("warung.js:3")], ["dua", part("not a function")], ["benar", part("TypeError")]] },
    { id: "teori", cards: 3, next: "Telusuri letaknya" },
    { id: "jalur-panggilan", hint: true, wrong: row(8), right: then(row(3), row(8), said("baris at yang kedua"), row(6), row(1), said("baris at yang ketiga"), row(8)), board: [["salah", row(1)], ["satu", row(3)], ["dibuat", row(2)], ["dua", row(6)], ["ketiga", row(1)], ["benar", row(8)]] },
    { id: "beda-tempat", hint: true, wrong: run, right: KOPI("total", "total"), board: [["salah", run], ["jadi", KOPI("12000", "totl")], ["benar", KOPI("total", "total")]] },
    { id: "pesan-gula", hint: true, wrong: GULA("console.log(gula);", "", "seduh();"),
      right: pieces("gula.js", "", "function ( )", "seduh", "Ke tempat kosong berikutnya", "Ke tempat kosong berikutnya", "console.log( )", "gula", endOf(3), "Baris baru",
        "function ( )", "pesan", "Ke tempat kosong berikutnya", "Ke tempat kosong berikutnya", "seduh", "kurung", endOf(6), "Baris baru", "pesan", "kurung"),
      board: [["salah", GULA("console.log(gula);", "", "seduh();")], ["benar", GULA("console.log(gula);", "seduh();", "pesan();")]] },
    { id: "ingat-lagi", recall: { "Program berhenti": "4", "Nama apa": "sapa", "Fungsi bayar": "7", "Jenis error": "SyntaxError" } },
  ],
};
