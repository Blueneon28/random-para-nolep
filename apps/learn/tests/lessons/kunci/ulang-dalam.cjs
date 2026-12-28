/** The answers of "Kursi pentas Moci", part by part. What each field means is in main.cjs. */
const { press, pick, number, then } = require("../gerak.cjs"), { run, guess, code, pieces, endOf } = require("../program.cjs");

const PAGAR = (text) => `let panjang = 4;\nfor (let tingkat = 1; tingkat <= 2; tingkat++) {\n  let isi = "";\n${text}\n    isi = isi + "#";\n  }\n  console.log(isi);\n}`;
const TABEL = (add = " + \" \"", first = "", inside = "  let isi = \"\";\n") => `let baris = 3;\nlet kolom = 4;\n${first}for (let i = 1; i <= baris; i++) {\n${inside}  for (let j = 1; j <= kolom; j++) {\n    isi = isi + i * j${add};\n  }\n  console.log(isi);\n}`;
const chairs = (rows, seats) => then(number("banyaknya deret", rows), number("kursi di tiap deret", seats), run);
const place = (under) => then(pick(".options button", new RegExp(`^Di bawah ${under}`)), run), EACH = "console", LAST = "} yang terakhir", RIGHT = "} yang pertama";
const pagar = (text) => code("pagar.js", PAGAR(text)), tabel = (...parts) => code("tabel.js", TABEL(...parts));

module.exports = {
  resume: 3,
  parts: [
    { id: "nomor-kursi", wrong: guess("1-4"), right: guess("2-1"), board: [["terus naik", guess("1-4")], ["ingat", guess("2-3")], ["benar", guess("2-1")]] },
    { id: "tata-kursi", hint: true, wrong: chairs(4, 3), right: chairs(3, 4) },
    { id: "teori", cards: 3, next: "Taruh barisnya" },
    { id: "meja-siap", hint: true, wrong: place(EACH), right: place(RIGHT), board: [["tiap kursi", place(EACH)], ["duluan", place("for")], ["di akhir", place(LAST)], ["benar", place(RIGHT)]] },
    { id: "pagar-kakek", hint: true, wrong: pagar("  for (let i = 1; i <= 4; i++) {"),
      right: pieces("pagar.js", PAGAR("  "), endOf(4), "for ( )", "let", "i", "sama dengan", { type: "1" }, "titik koma", "i", "kurang dari atau sama dengan", "panjang", "titik koma", "i", "tambah satu"),
      board: [["kurang satu", pagar("  for (let i = 1; i < panjang; i++) {")], ["benar", pagar("  for (let i = 1; i <= panjang; i++) {")]] },
    { id: "tabel-kali", hint: true, wrong: tabel(""),
      right: pieces("tabel.js", "let baris = 3;\nlet kolom = 4;\n", "for i", "baris", "Ke tempat kosong berikutnya", "let", { type: "isi" }, "sama dengan", "tanda kutip", "Ke tempat kosong berikutnya", "titik koma", "Baris baru",
        "for j", "kolom", "Ke tempat kosong berikutnya", "isi", "sama dengan", "isi", "tambah", "i", "kali", "j", "tambah", "teks berisi satu spasi", "titik koma", endOf(7), "Baris baru", "console.log( )", "isi"),
      board: [["isi di luar", tabel(undefined, "let isi = \"\";\n", "")], ["benar", tabel()]] },
    { id: "ingat-lagi", recall: { "Angka berapa": "10", "huruf b": "4", "tepat sesudah": "2-1" } },
  ],
};
