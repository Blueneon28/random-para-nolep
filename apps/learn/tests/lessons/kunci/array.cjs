/** The answers of "Belanjaan Nenek", part by part. What each field means is in main.cjs. */
const { press, pick, number, write, then } = require("../gerak.cjs");
const { run, guess, said, tried } = require("../program.cjs");

const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const LOOP = (body, list = '["beras", "telur", "gula"]') => `let belanja = ${list};\nfor (let i = 0; i < belanja.length; i++) {\n  ${body}\n}`;
const SUM = ({ total = "let total = 0;", from = 0, until = "i < harga.length", body = "total = total + harga[i];", end = "console.log(total);" } = {}) =>
  `let harga = [12000, 5000, 3000];\n${total}\nfor (let i = ${from}; ${until}; i++) {\n  ${body}\n}\n${end}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "belanja-nenek", wrong: then(guess("telur"), said("Telur itu nomor 1"), guess("beras, telur"), said("bukan jumlah barang")), right: guess("gula"),
      board: [["telur", guess("telur")], ["benar", guess("gula")]] },
    { id: "barang-terakhir", hint: true, wrong: then(number("nomor barang", 1), run, said("Nomor 1 itu telur"), number("nomor barang", 4), run, said("nomor 4 tidak ada isinya")),
      right: then(number("nomor barang", 3), run),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi")], ["nomor 4", then(number("nomor barang", 4), run)], ["benar", then(number("nomor barang", 3), run)]] },
    { id: "teori", cards: 4, next: "Susun program" },
    { id: "tambah-belakang", hint: true, wrong: then(line("let belanja"), line("teh"), run, said("Masih ada baris"), line("gula"), line("console.log"), run, said("Layar menampilkan gula")),
      right: then(back("gula"), back("console.log"), line("console.log"), line("gula"), run, said("indeks 3 belum ada isinya"),
        back("teh"), back("console.log"), line("teh"), line("console.log"), run) },
    { id: "tampil-semua", hint: true, wrong: then(write("belanja.js", LOOP("console.log(belanja[0]);")), run, said("Beras tampil tiga kali")),
      right: then(press("Ubah kode"), tried("belanja.js", [LOOP(""), "belum ada yang ditampilkan"], [LOOP("console.log(i);"), "Itu indeksnya"], [LOOP('console.log("belanja[i]");'), "cuma teks biasa"],
        [LOOP("console.log(belanja[i + 1]);"), "Beras kelewat"], [LOOP("console.log(belanja);"), "seluruh array"], [LOOP("console.log(belanja.i);"), "Yang tampil belum"],
        ['let belanja = ["beras", "telur", "gula"];\nconsole.log("beras");\nconsole.log("telur");\nconsole.log("gula");', "tiga barang ini saja"]), write("belanja.js", LOOP("console.log(belanja[i]);")), run),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["indeksnya", then(write("belanja.js", LOOP("console.log(i);")), run)], ["benar", then(write("belanja.js", LOOP("console.log(belanja[i]);")), run)]] },
    { id: "total-belanja", hint: true, wrong: then(write("total.js", "console.log(20000);"), run, said("Namanya harus harga")),
      right: then(press("Ubah kode"), tried("total.js", [SUM({ body: "total = harga[i];" }), "3000 itu harga terakhir"], [SUM({ body: "total = total + i;" }), "Yang dijumlahkan indeksnya"],
        [SUM({ until: "i <= harga.length" }), "NaN artinya"], [SUM({ from: 1 }), "12000 belum ikut"], [SUM({ body: "total = total + harga[i];\n  console.log(total);", end: "" }), "tampil di tiap iterasi"],
        ["let harga = [12000, 5000, 3000];\nconsole.log(20000);", "cuma untuk belanjaan ini"], ["let harga = [12000, 5000, 3000];\nlet total = harga[0] + harga[1] + harga[2];\nconsole.log(total);", "cuma untuk tiga harga"], [SUM().replace("12000, 5000, 3000", "10000, 5000, 5000"), "isi harga belum cocok"], [SUM({ until: "i < 3" }), "selalu tiga iterasi"],
        [SUM({ total: "", body: "let total = 0;\n  total = total + harga[i];" }), "Buat sebelum loop"], [SUM({ end: "" }), "Belum ada yang ditampilkan"], [SUM({ total: "let total = 1;" }), "Layar menampilkan 20001, bukan 20000"]), write("total.js", SUM()), run),
      board: [["tampil terus", then(write("total.js", SUM({ body: "total = total + harga[i];\n  console.log(total);", end: "" })), run)], ["benar", then(write("total.js", SUM()), run)]] },
    { id: "ingat-lagi", recall: { "Apa yang tampil": "kucing", "hewan.length": "3", "menunjuk ikan": "2", "ujung belakang": "push" } },
  ],
};
