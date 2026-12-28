/** The answers of "Daftar yang kosong", part by part. What each field means is in main.cjs. */
const { pick, press, then } = require("../gerak.cjs"), { run, guess, code, pieces, endOf, said, tried } = require("../program.cjs");

const NEXT = "Ke tempat kosong berikutnya", spend = (amount) => then(press(`Coba ${amount}`), run);
const PESANAN = (line) => `function terakhir(daftar) {\n${line}\n  return daftar[daftar.length - 1];\n}\nconsole.log(terakhir([]));`;
const SUHU = (first, from, then = "tinggi = suhu[i];", guard = '  if (suhu.length === 0) { return "kosong"; }\n') => `function tertinggi(suhu) {\n${guard}  let tinggi = ${first};\n  for (let i = ${from}; i < suhu.length; i++) {\n    if (suhu[i] > tinggi) { ${then} }\n  }\n  return tinggi;\n}`;

module.exports = {
  resume: 3,
  parts: [
    { id: "daftar-kosong", wrong: guess("kopi"), right: guess("undefined"), board: [["salah", guess("0")], ["benar", guess("undefined")]] },
    { id: "pas-di-batas", hint: true, wrong: spend(30000), right: spend(20000) },
    { id: "teori", cards: 3, next: "Pilih ujinya" },
    { id: "tiga-uji", hint: true, wrong: then(press("1 barang", "2 barang", "3 barang", "Uji ketiganya"), said("Di 1 barang ketiga program benar. Nilai yang paling sering dilupakan belum kamu coba. Lepas satu dulu"), press("3 barang", "10 barang", "Uji ketiganya")), right: press("1 barang", "10 barang", "0 barang", "3 barang", "Uji ketiganya") },
    { id: "jaga-kosong", hint: true, wrong: code("pesanan.js", PESANAN('  if (daftar.length <= 1) { return "kosong"; }')),
      right: pieces("pesanan.js", PESANAN(""), endOf(2), "if ( )", "daftar", ".length", "sama persis dengan", "0", NEXT, "return", '"kosong"'),
      board: [["salah", code("pesanan.js", PESANAN('  if (daftar === []) { return "kosong"; }'))], ["benar", code("pesanan.js", PESANAN('  if (daftar.length === 0) { return "kosong"; }'))]] },
    { id: "suhu-kulkas", hint: true, wrong: then(tried("suhu.js",
        [SUHU("suhu[0]", 0, "return suhu[i];"), "Untuk [3, 5, 8] hasilnya 5"], [SUHU("suhu[0]", 1, undefined, "") + "\nconsole.log(tertinggi([1, 2]));", "Periksa length-nya di awal fungsi."]), code("suhu.js", SUHU("0", 0))),
      right: pieces("suhu.js", "", "function ( )", { type: "tertinggi" }, NEXT, { type: "suhu" }, NEXT, "if ( )", "suhu", ".length", "sama persis dengan", { type: "0" }, NEXT, "return", '"kosong"', endOf(4), "Baris baru",
        "let", { type: "tinggi" }, "sama dengan", "suhu", "kurung siku", { type: "0" }, NEXT, "titik koma", "Baris baru",
        "for ( )", "suhu", ".length", NEXT, "if ( )", "suhu", "kurung siku", "i", NEXT, "lebih dari", "tinggi", NEXT, "tinggi", "sama dengan", "suhu", "kurung siku", "i", NEXT, "titik koma", endOf(10), "Baris baru", "return", "tinggi"),
      board: [["salah", code("suhu.js", SUHU("0", 0))], ["benar", code("suhu.js", SUHU("suhu[0]", 1))]] },
    { id: "ingat-lagi", recall: { "umur 12": "umur 12", "Apa yang tampil": "undefined", "Berapa kali hai": "0" } },
  ],
};
