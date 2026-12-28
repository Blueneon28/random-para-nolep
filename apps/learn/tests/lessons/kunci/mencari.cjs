/** The answers of "Kartu nomor 71", part by part. What each field means is in main.cjs. */
const { press, pick, then } = require("../gerak.cjs"), { run, code, pieces, endOf, said, tried } = require("../program.cjs");

const jump = "Ke tempat kosong berikutnya", open = (...cards) => press(...cards.map((one) => `Buka kartu ${one}`)), piece = (text) => pick(".options button", text), empty = (text) => pick(".code button.line", text);
const BELAH = (text) => `function belah(daftar, dicari) {\n  let kiri = 0;\n  let kanan = daftar.length - 1;\n  while (kiri <= kanan) {\n    let tengah = setengah(kiri + kanan);\n    if (daftar[tengah] === dicari) { return tengah; }\n    if (daftar[tengah] > dicari) { kanan = tengah - 1; }\n    ${text}\n  }\n  return -1;\n}\nconsole.log(belah([3, 8, 12, 17, 25, 31, 36], 31));`;
const TEBAK = (text) => `function tebak(rahasia) {\n  let kiri = 1;\n  let kanan = 100;\n  let kali = 0;\n  while (kiri <= kanan) {\n    let tengah = setengah(kiri + kanan);\n    kali = kali + 1;\n    ${text}\n  }\n}\nconsole.log(tebak(71));`;
const PAS = "if (tengah === rahasia) { return kali; }\n    if (tengah < rahasia) { kiri = tengah + 1; }\n    if (tengah > rahasia) { kanan = tengah - 1; }";

module.exports = {
  resume: 3,
  parts: [
    { id: "kartu-tengah", wrong: press("6"), right: press("3"), board: [["enam", press("6")], ["tujuh", press("7")], ["benar", press("3")]] },
    { id: "empat-kali-buka", hint: true, wrong: open(0, 1, 2, 3), right: then(press("Tutup semua lagi"), open(7, 11, 13, 12)),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi")], ["dari ujung", then(open(14, 13), said("jadi carinya di kiri"), press("Tutup semua lagi"))], ["satu", open(7)], ["habis", open(0, 1, 2)], ["benar", then(press("Tutup semua lagi"), open(7, 11, 13, 12))]] },
    { id: "teori", cards: 3, next: "Isi fungsinya" },
    { id: "satu-per-satu", hint: true, wrong: then(piece("return -1;"), piece("return i;"), run), right: then(empty("return -1;"), empty("return i;"), piece("return i;"), piece("return -1;"), run) },
    { id: "buang-kiri", hint: true, wrong: code("belah.js", BELAH("if (daftar[tengah] < dicari) { kiri = tengah; }")),
      right: pieces("belah.js", BELAH(""), endOf(8), "if ( )", "daftar[tengah]", "kurang dari", "dicari", jump, "kiri", "sama dengan", "tengah", "+ 1", "titik koma"),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["kosong", code("belah.js", BELAH(""))], ["benar", code("belah.js", BELAH("if (daftar[tengah] < dicari) { kiri = tengah + 1; }"))]] },
    { id: "tebak-angka", hint: true, wrong: then(tried("tebak.js",
        [TEBAK(PAS.replace("return kali;", "break;")), "71 sudah ditebak, tapi"], [TEBAK("if (tengah === rahasia) { return kali; }\n    kiri = kiri + 1;"), "selesai sebelum 1 ditebak"]), code("tebak.js", TEBAK(PAS.replace("tengah + 1", "tengah")))),
      right: pieces("tebak.js", TEBAK(""), endOf(8), "if ( )", "tengah", "sama persis dengan", "rahasia", jump, "return", "kali", jump, jump, "Baris baru",
        "if ( )", "tengah", "kurang dari", "rahasia", jump, "kiri", "sama dengan", "tengah", "+ 1", "titik koma", jump, "Baris baru", "if ( )", "tengah", "lebih dari", "rahasia", jump, "kanan", "sama dengan", "tengah", "- 1", "titik koma"),
      board: [["salah", code("tebak.js", TEBAK(PAS.replace("tengah + 1", "tengah")))], ["benar", code("tebak.js", TEBAK(PAS))]] },
    { id: "ingat-lagi", recall: { "Fungsi cari mengembalikan": "1", "dilihat pertama kali": "14", "Tinggal berapa": "3 angka", "cuma bisa dipakai": "urut" } },
  ],
};
