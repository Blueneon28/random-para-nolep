/** The answers of "Satu daftar, dua nama", part by part. What each field means is in main.cjs. */
const { press, write, then } = require("../gerak.cjs");
const { run, guess, line, back, said, tried } = require("../program.cjs");

const SALIN = (text) => `let asli = { nama: "Moci", umur: 3 };\n${text}\nsalinan.umur = 10;\nconsole.log(asli.umur);`;
const LAGU = (body, show = "console.log(dini.length);\nconsole.log(raka.length);") => `let dini = ["Kopi", "Hujan"];\n${body}\n${show}`;
const COPY = 'let raka = [];\nfor (let i = 0; i < dini.length; i++) {\n  raka.push(dini[i]);\n}\nraka.push("Ombak");';

module.exports = {
  resume: 3,
  parts: [
    { id: "daftar-lagu", wrong: then(guess("0"), said("Tidak ada yang pindah"), guess("2"), said("Raka tidak punya array sendiri")), right: guess("3"), board: [["dua", guess("2")], ["benar", guess("3")]] },
    { id: "papan-tim", hint: true, wrong: then(run, said("raka sekarang menunjuk ke objek baru"), line("raka = 9;"), run, said("raka sekarang berisi angka 9")), right: then(line("raka.skor = 9;"), run),
      board: [["objek baru", run], ["benar", then(line("raka.skor = 9;"), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "dua-kali-ganti", hint: true, wrong: then(line("let dini"), run, said("raka"), line("let raka"), line("dini.skor"), run, said("Masih ada baris"), line("raka.skor"), run, said("Layar menampilkan 9")),
      right: then(back("dini.skor"), line("dini.skor"), run) },
    { id: "salinan-moci", hint: true, wrong: then(write("salinan.js", SALIN("let salinan = asli;")), run, said("Umur aslinya ikut jadi 10")),
      right: then(press("Ubah kode"), tried("salinan.js", [SALIN(""), "salinan belum dikenal"], [SALIN("let salinan = {};"), "belum punya nama"], [SALIN("let salinan = { nama: asli.nama };"), "Umurnya belum diambil"], [SALIN("let salinan = { nama: asli.nama, umur: 3 };"), "Umurnya belum diambil"],
        [SALIN('let salinan = { nama: "Moci", umur: 3 };'), "Benar untuk Moci saja"], [SALIN('let salinan = { nama: "Oyen", umur: 1 };'), "Isi salinan sekarang Oyen dan 1"]), // In another order and with something of its own: just as right, and once refused.
        write("salinan.js", SALIN('let salinan = { umur: asli.umur, nama: asli.nama, warna: "oranye" };')), run),
      board: [["satu objek", then(write("salinan.js", SALIN("let salinan = asli;")), run)], ["benar", then(write("salinan.js", SALIN("let salinan = { nama: asli.nama, umur: asli.umur };")), run)]] },
    { id: "daftar-raka", hint: true, wrong: then(write("lagu.js", LAGU('let raka = dini;\nraka.push("Ombak");')), run, said("Ombak masuk ke daftar Dini juga")),
      right: then(press("Ubah kode"), tried("lagu.js", ["console.log(2);\nconsole.log(3);", "Namanya harus dini dan raka"], [LAGU('let raka = [];\nraka.push(dini);\nraka.push("Ombak");'), "seluruh array dini"], [LAGU('let raka = ["Kopi", "Hujan", "Ombak"];'), "dua lagu ini saja"],
        [LAGU(COPY, "console.log(raka.length);"), "Tampilkan dini.length"], [LAGU("let raka = [];"), "raka masih kosong"], [LAGU(COPY, "console.log(2);\nconsole.log(3);"), "ditulis sendiri"]), write("lagu.js", LAGU(COPY)), run),
      board: [["satu array", then(write("lagu.js", LAGU('let raka = dini;\nraka.push("Ombak");')), run)], ["benar", then(write("lagu.js", LAGU(COPY)), run)]] },
    { id: "ingat-lagi", recall: { "Angka berapa": "4", "Berapa skor": "8", "Berapa umur": "3", "Ada berapa array": "1" } },
  ],
};
