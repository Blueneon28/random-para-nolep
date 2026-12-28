/** The answers of "Stiker yang jadi 22", part by part. What each field means is in main.cjs. */
const { press, write, then } = require("../gerak.cjs"), { run, guess, line, back, pieces } = require("../program.cjs");

const SAPA = (text) => `let nama = "Dini";\nconsole.log(${text});`;
const STRUK = (text) => `let nasi = "8000";\nlet teh = "3000";\nconsole.log(${text});`;

module.exports = {
  resume: 3,
  parts: [
    { id: "stiker-raka", wrong: guess("4"), right: guess("22"), board: [["salah", guess("pagisore")], ["benar", guess("22")]] },
    { id: "lepas-kutip", hint: true, wrong: then(press("Lepas tanda kutip pagi"), run), right: then(press("Lepas tanda kutip sore"), run) },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "label-harga", hint: true, wrong: then(line("let harga"), line("harga + 1000"), line("Number"), line("console.log"), run),
      right: then(back("harga + 1000"), back("console.log"), line("harga + 1000"), line("console.log"), run) },
    { id: "sapa-nama", hint: true, wrong: then(write("sapa.js", SAPA('"Halo, Dini!"')), run), right: pieces("sapa.js", 'let nama = "Dini";\n', "console.log( )", "tanda kutip", { type: "Halo, " }, "Ke tempat kosong berikutnya", "tambah", "nama", "tambah", "tanda kutip", { type: "!" }),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah", then(write("sapa.js", SAPA('"Halo, nama!"')), run)], ["benar", then(press("Ubah kode"), write("sapa.js", SAPA('"Halo, " + nama + "!"')), run)]] },
    { id: "struk-bu-sri", hint: true, wrong: then(write("struk.js", STRUK('"Total " + nasi + teh')), run),
      right: pieces("struk.js", 'let nasi = "8000";\nlet teh = "3000";\n', "let", { type: "total" }, "sama dengan", "Number( )", "nasi", "Ke tempat kosong berikutnya", "tambah", "Number( )", "teh", "Ke tempat kosong berikutnya", "titik koma", "Baris baru",
          "console.log( )", "tanda kutip", { type: "Total " }, "Ke tempat kosong berikutnya", "tambah", "total"),
      board: [["salah", then(write("struk.js", STRUK('"Total " + nasi + teh')), run)], ["benar", then(press("Ubah kode"), write("struk.js", STRUK('"Total " + (Number(nasi) + Number(teh))')), run)]] },
    { id: "ingat-lagi", recall: { "Apa yang tampil": "34", "Isi pin": "teks", "Tulis yang ditampilkan": "a12", "Angka berapa": "7" } },
  ],
};
