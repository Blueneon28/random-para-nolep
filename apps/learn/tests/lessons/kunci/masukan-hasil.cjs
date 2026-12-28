/** The answers of "Hitungan Bu Sri", part by part. What each field means is in main.cjs. */
const { press, number, write, then } = require("../gerak.cjs");
const { run, guess, line, said, tried } = require("../program.cjs");

const amounts = (first, second) => then(number("angka pertama", first), number("angka kedua", second), run);
const ONGKIR = (body) => `function ongkir(jarak) {\n  ${body}\n}\nconsole.log(ongkir(3));`;
const SKOR = (body, end = "console.log(terbesar(7, 4));") => `function terbesar(a, b) {\n  ${body}\n}\n${end}`, BIG = "if (a > b) { return a; }\n  return b;";

module.exports = {
  resume: 3,
  parts: [
    { id: "bayar-teh", wrong: then(guess("6000, lalu 6000"), said("jumlah diisi lagi"), guess("Cuma 15000"), said("sudah menampilkan 6000")), right: guess("6000, lalu 15000"), board: [["sama", guess("6000, lalu 6000")], ["benar", guess("6000, lalu 15000")]] },
    { id: "kembalian", hint: true, wrong: then(amounts(12000, 20000), said("Tertukar"), amounts(10000, 2000), said("Sisanya memang 8000"), amounts(20000, 5000), said("jadi sisanya 15000")), right: amounts(20000, 12000),
      board: [["tertukar", amounts(12000, 20000)], ["benar", amounts(20000, 12000)]] },
    { id: "teori", cards: 3, next: "Pilih barisnya" },
    { id: "potongan-harga", hint: true, wrong: then(line("console.log(harga"), run, said("10000 memang tampil"), line(/^return harga;$/), run, said("Potongannya belum dihitung"), line(/^harga - 2000;$/), run, said("tidak dikirim ke mana-mana")), right: then(line("return harga - 2000;"), run),
      board: [["menampilkan", then(line("console.log(harga"), run)], ["benar", then(line("return harga - 2000;"), run)]] },
    { id: "ongkir-raka", hint: true, wrong: then(write("ongkir.js", ONGKIR("console.log(jarak * 2000);")), run, said("sesudahnya ada undefined")),
      right: then(press("Ubah kode"), tried("ongkir.js", [ONGKIR("return 6000;"), "ongkir(10) juga 6000"], [ONGKIR("jarak * 2000;"), "Awali dengan return"], [ONGKIR("return jarak + 2000;"), "ongkir(3) memberi 2003"]), write("ongkir.js", ONGKIR("return jarak * 2000;")), run),
      board: [["menampilkan", then(write("ongkir.js", ONGKIR("console.log(jarak * 2000);")), run)], ["benar", then(write("ongkir.js", ONGKIR("return jarak * 2000;")), run)]] },
    { id: "skor-terbesar", hint: true, wrong: then(write("skor.js", SKOR("return a;")), run, said("Untuk 2 dan 9 yang kembali 2")),
      right: then(press("Ubah kode"), tried("skor.js", ["console.log(7);", "Fungsinya harus bernama terbesar"], [SKOR("if (a > b) { console.log(a); } else { console.log(b); }"), "Fungsinya menampilkan"], [SKOR("if (a < b) { return a; }\n  return b;"), "malah yang lebih kecil"],
        [SKOR("if (a > b) { return a; }\n  if (b > a) { return b; }"), "Kalau kedua angkanya sama"], [SKOR(BIG, ""), "Fungsinya sudah ada"], [SKOR("return a + b;"), "yang kembali 11, harusnya 7"], [SKOR(BIG, "console.log(terbesar(7, 4));\nconsole.log(1);"), "Harusnya cuma 7"], [SKOR(BIG, "console.log(7);"), "angka di layar ditulis sendiri"], [SKOR("return b;"), "Bandingkan dulu dengan if"]), write("skor.js", SKOR(BIG)), run),
      board: [["menampilkan", then(write("skor.js", SKOR("if (a > b) { console.log(a); } else { console.log(b); }")), run)], ["benar", then(write("skor.js", SKOR(BIG)), run)]] },
    { id: "ingat-lagi", recall: { "Angka berapa": "7", "berapa isi b": "2", "Kata apa": "return", "Berapa kali hai": "0" } },
  ],
};
