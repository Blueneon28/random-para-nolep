/** The answers of "Salam untuk Nenek", part by part. What each field means is in main.cjs. */
const { press, pick, at, write, then } = require("../gerak.cjs");
const { run, guess, line, back, said, tried } = require("../program.cjs");

// Offered twice. Whichever is still there first is taken.
const call = pick(".options button", /^lagu\(\);$/);
const BEL = (rest) => `function bel() {\n  console.log("Ting tong");\n}\n${rest}`;
const BINTANG = ({ first = "let skor = 0;", body = "  skor = skor + 10;", calls = 3, end = "console.log(skor);" } = {}) => `${first}\nfunction bintang() {\n${body}\n}\n${"bintang();\n".repeat(calls)}${end}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "belum-dipanggil", wrong: then(guess("Halo, Moci!, lalu Selesai"), said("cuma menyimpan langkahnya"), guess("Selesai, lalu Halo, Moci!"), said("Ia menunggu dipanggil")), right: guess("Selesai"), board: [["langsung", guess("Halo, Moci!, lalu Selesai")], ["benar", guess("Selesai")]] },
    { id: "salam-nenek", hint: true, wrong: then(run, said("Yang disapa masih Dini"), press("Ganti jadi Nenek"), run, said("Tampil 1 kali")), right: then(press("Tambah satu salam();", "Tambah satu salam();"), run),
      board: [["satu kali", then(press("Ganti jadi Nenek"), run)], ["benar", then(press("Tambah satu salam();", "Tambah satu salam();"), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "lagu-ulang-tahun", hint: true, wrong: then(line("function lagu"), run, said("Masih ada baris"), line("Selamat ulang tahun"), line("Tiup lilinnya"), line(/^\}$/), call, call, run, said("ikut masuk ke dalam { }")),
      right: then(back("Tiup lilinnya"), line("Tiup lilinnya"), run, said("belum berurutan"), at(".code button.line", 3), at(".code button.line", 3), at(".code button.line", 3), call, line("Tiup lilinnya"), call, run) },
    { id: "bel-pintu", hint: true, wrong: then(write("bel.js", BEL("bel();")), run, said("Baru satu kali")),
      right: then(press("Ubah kode"), tried("bel.js", [BEL("bel;\nbel;"), "belum dipanggil"], [BEL('console.log("Ting tong");\nconsole.log("Ting tong");'), "ditulis ulang"], [BEL("bel();\nbel();\nbel();"), "Tampilnya 3 kali"], [BEL("bel(2);"), "bukan banyaknya panggilan"], [BEL(""), "Tampilnya 0 kali"]), write("bel.js", BEL("bel();\nbel();")), run),
      board: [["ditulis ulang", then(write("bel.js", BEL('bel();\nconsole.log("Ting tong");')), run)], ["benar", then(write("bel.js", BEL("bel();\nbel();")), run)]] },
    { id: "bintang-moci", hint: true, wrong: then(write("bintang.js", BINTANG({ calls: 0 })), run, said("belum dipanggil")),
      right: then(press("Ubah kode"), tried("bintang.js", ["console.log(30);", "Skornya harus disimpan"], ["let skor = 30;\nconsole.log(skor);", "Fungsinya harus bernama bintang"], [BINTANG({ first: "let poin = 0;", body: "  let skor = 0;\n  skor = skor + 10;" }), "di luar tidak dikenal"],
        [BINTANG({ body: "  skor = skor + 30;", calls: 1 }), "kalau bintang(); dipanggil sekali lagi"], [BINTANG({ calls: 2 }), "dipanggil 2 kali, harusnya 3"], [BINTANG({ body: "  return skor + 10;" }), "tapi skor tetap 0"], [BINTANG({ end: "" }), "Belum ada yang ditampilkan"], [BINTANG({ body: "  skor = skor + 10;\n  console.log(skor);", end: "" }), "Yang diminta tampil sekali"], [BINTANG({ end: "console.log(30);" }), "Angka 30 itu ditulis sendiri"]), write("bintang.js", BINTANG()), run),
      board: [["dua kali", then(write("bintang.js", BINTANG({ calls: 2 })), run)], ["benar", then(write("bintang.js", BINTANG()), run)]] },
    { id: "ingat-lagi", recall: { "Kata apa": "function", "Berapa kali hai": "0", "Angka berapa": "8", "Tulis kode": "lapor()" } },
  ],
};
