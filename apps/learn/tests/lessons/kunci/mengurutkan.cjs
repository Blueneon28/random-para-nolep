/** The answers of "Kartu Raka berantakan", part by part. What each field means is in main.cjs. */
const { press, pick, then } = require("../gerak.cjs"), { run, code, pieces, endOf, tried } = require("../program.cjs");

const jump = "Ke tempat kosong berikutnya", choose = (...cards) => press(...cards.map((one) => `Pilih ${one}`)), piece = (text) => pick(".options button", text), empty = (text) => pick(".code button.line", text);
const KECIL = (text) => `function terkecil(nilai, mulai) {\n  let letak = mulai;\n  for (let i = mulai + 1; i < nilai.length; i++) {\n    ${text}\n  }\n  return letak;\n}\nconsole.log(terkecil([7, 3, 9, 1], 0));`;
const URUT = (text) => `let nilai = [7, 3, 9, 1];\nfor (let depan = 0; depan < nilai.length; depan++) {\n  ${text}\n}\nfor (let i = 0; i < nilai.length; i++) { console.log(nilai[i]); }`;
const TUKAR = "let letak = terkecil(nilai, depan);\n  let simpan = nilai[depan];\n  nilai[depan] = nilai[letak];\n  nilai[letak] = simpan;";

module.exports = {
  resume: 3,
  parts: [
    { id: "satu-iterasi", wrong: press("1, 3, 7, 9"), right: press("1, 3, 9, 7"), board: [["urut", press("1, 3, 7, 9")], ["bergeser", press("1, 7, 3, 9")], ["benar", press("1, 3, 9, 7")]] },
    { id: "urutkan-lima", hint: true, wrong: choose(9), right: choose(1, 2, 4, 6), board: [["dicolek", press("Petunjuk")], ["salah", choose(9)], ["satu", choose(1)], ["benar", choose(2, 4, 6)]] },
    { id: "teori", cards: 3, next: "Tukar dua kartu" },
    { id: "tukar-dua", hint: true, wrong: then(piece("kartu[0] = kartu[1]"), piece("let simpan"), piece("kartu[1] = simpan"), run), right: then(empty("kartu[0] = kartu[1]"), empty("let simpan"), piece("let simpan"), piece("kartu[0] = kartu[1]"), run),
      board: [["hilang", then(piece("kartu[0] = kartu[1]"), piece("let simpan"), piece("kartu[1] = simpan"), run)], ["benar", then(empty("kartu[0] = kartu[1]"), empty("let simpan"), piece("let simpan"), piece("kartu[0] = kartu[1]"), run)]] },
    { id: "letak-terkecil", hint: true, wrong: then(tried("terkecil.js", [KECIL("if (nilai[i] < nilai[i - 1]) { letak = i; }"), "yang persis sebelumnya"]), code("terkecil.js", KECIL("if (nilai[i] < nilai[letak]) { letak = nilai[i]; }"))),
      right: pieces("terkecil.js", KECIL(""), endOf(4), "if ( )", "nilai[i]", "kurang dari", "nilai[letak]", jump, "letak", "sama dengan", "i", "titik koma"),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["kosong", code("terkecil.js", KECIL(""))], ["benar", code("terkecil.js", KECIL("if (nilai[i] < nilai[letak]) { letak = i; }"))]] },
    { id: "urutkan-kartu", hint: true, wrong: code("urutkan.js", URUT(TUKAR.replace("nilai, depan", "nilai, 0"))),
      right: pieces("urutkan.js", URUT(""), endOf(3), "let", "letak", "sama dengan", "terkecil( )", "nilai", "koma", "depan", jump, "titik koma", "Baris baru", "let", "simpan", "sama dengan", "nilai[depan]", "titik koma", "Baris baru",
        "nilai[depan]", "sama dengan", "nilai[letak]", "titik koma", "Baris baru", "nilai[letak]", "sama dengan", "simpan", "titik koma"),
      board: [["dari nol", code("urutkan.js", URUT(TUKAR.replace("nilai, depan", "nilai, 0")))], ["tanpa letak", code("urutkan.js", URUT(TUKAR.split("\n").slice(1).join("\n")))], ["benar", code("urutkan.js", URUT(TUKAR))]] },
    { id: "ingat-lagi", recall: { "paling depan sesudah": "1", "paling belakang sesudah": "5", "Sesudah iterasi ke-4": "4 kartu", "Berapa isi b": "6" } },
  ],
};
