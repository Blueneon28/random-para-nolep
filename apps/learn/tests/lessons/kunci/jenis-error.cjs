/** The answers of "Tiga cara warung tutup", part by part. What each field means is in main.cjs. */
const { pick, press, then } = require("../gerak.cjs"), { run, guess, code, pieces, endOf } = require("../program.cjs");

const version = (text) => then(pick(".options button", text), run);
const KASIR = (sign, third, fourth) => `let harga = 5000;\nlet jumlah = 3;\nlet total = harga ${sign} jumlah;\n${third}\n${fourth}`;
const START = KASIR("+", 'console.log("Total:";', "console.log(Total);"), DONE = KASIR("*", 'console.log("Total:");', "console.log(total);");
const RUSAK = (...lines) => code("rusak.js", lines.join("\n"));

module.exports = {
  resume: 3,
  parts: [
    { id: "kurung-kurang", wrong: guess("Buka toko"), right: guess("Tidak ada yang sempat tampil"), board: [["salah", guess("Buka toko, lalu Tutup toko")], ["benar", guess("Tidak ada yang sempat tampil")]] },
    { id: "tiga-baris-dua", hint: true, wrong: version("tmau"), right: version("(tamu)"), board: [["salah", version('"Layani tamu"')], ["benar", version("(tamu)")]] },
    { id: "teori", cards: 3, next: "Kenali salahnya" },
    { id: "tiga-program", hint: true, wrong: guess("Tampil sebagian, lalu berhenti"),
      right: then(guess("Tidak ada yang tampil"), press("Program 2 dari 3"), guess("Tampil sebagian, lalu berhenti"), press("Program 3 dari 3"), guess("Jalan sampai akhir, hasilnya salah")),
      board: [["salah", guess("Jalan sampai akhir, hasilnya salah")], ["satu", guess("Tidak ada yang tampil")], ["dua", then(press("Program 2 dari 3"), guess("Tampil sebagian, lalu berhenti"))], ["benar", then(press("Program 3 dari 3"), guess("Jalan sampai akhir, hasilnya salah"))]] },
    { id: "tiga-salah", hint: true, wrong: run,
      right: then(pieces("kasir.js", START, endOf(4), "Hapus satu huruf", "tutup kurung", "titik koma"), code("kasir.js", DONE)),
      board: [["salah", run], ["dua", code("kasir.js", KASIR("+", 'console.log("Total:");', "console.log(Total);"))], ["benar", code("kasir.js", DONE)]] },
    { id: "sengaja-rusak", hint: true, wrong: RUSAK('console.log("Mulai");', 'console.log("Tengah";', 'console.log("Selesai");'),
      right: pieces("rusak.js", "", "console.log( )", "tanda kutip", { type: "Mulai" }, "Baris baru", "console.log( )", { type: "kosong" }, "Baris baru", "console.log( )", "tanda kutip", { type: "Selesai" }),
      board: [["salah", RUSAK('console.log("Mulai");', "console.log(kosong);")], ["benar", RUSAK('console.log("Mulai");', "console.log(kosong);", 'console.log("Selesai");')]] },
    { id: "ingat-lagi", recall: { "Berapa kata": "0", "tepat sebelum": "dua", "ya atau tidak": "tidak", "Umurnya 9": "91" } },
  ],
};
