/** The answers of "Kalau kartunya seribu", part by part. What each field means is in main.cjs. */
const { press, then } = require("../gerak.cjs"), { code, pieces, endOf, tried } = require("../program.cjs");

const jump = "Ke tempat kosong berikutnya", WAYS = ["Cari satu per satu", "Binary search", "Selection sort"];
/** Counts every way for these numbers of cards. */
const fill = (...cards) => async (page) => { for (const way of WAYS) { await press(way)(page); for (const one of cards) await press(String(one), "Hitung")(page); } };
const LIHAT = (text) => `function lihat(kartu, dicari) {\n  let langkah = 0;\n  for (let i = 0; i < kartu.length; i++) {\n    ${text}\n    if (kartu[i] === dicari) { return langkah; }\n  }\n  return langkah;\n}\nconsole.log(lihat([8, 3, 5, 9, 1], 9));`;
const BELAH = (test, shows = "belah(1024)") => `function belah(kartu) {\n  let langkah = 0;\n  while (${test}) {\n    kartu = kartu / 2;\n    langkah = langkah + 1;\n  }\n  return langkah;\n}\nconsole.log(${shows});`;

module.exports = {
  resume: 3,
  parts: [
    { id: "dua-ribu-kartu", wrong: press("20"), right: press("11"), board: [["dua puluh", press("20")], ["seribu sepuluh", press("1010")], ["benar", press("11")]] },
    { id: "sepuluh-kali-lipat", hint: true, wrong: then(fill(10, 100), press("Binary search")), right: press("Selection sort"),
      board: [["dicolek", press("Petunjuk")], ["terisi", fill(1000, 10, 100)], ["salah", press("Cari satu per satu")], ["benar", press("Selection sort")]] },
    { id: "teori", cards: 3, next: "Pasangkan polanya" },
    { id: "pola-tiga-program", hint: true, wrong: press("Tambah 1"), right: press("Jadi 2 kali lipat", "Program 2 dari 3", "Tambah 1", "Program 3 dari 3", "Jadi 4 kali lipat"),
      board: [["dicolek", press("Petunjuk")], ["salah", press("Tambah 1")], ["satu cocok", press("Jadi 2 kali lipat")], ["program B", press("Program 2 dari 3")], ["salah di B", press("Jadi 2 kali lipat")], ["benar", press("Tambah 1", "Program 3 dari 3", "Jadi 4 kali lipat")]] },
    { id: "pasang-penghitung", hint: true, wrong: code("lihat.js", LIHAT("langkah = i;")), right: pieces("lihat.js", LIHAT(""), endOf(4), "langkah", "sama dengan", "langkah", "tambah", "1", "titik koma"),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi")], ["salah", code("lihat.js", LIHAT("langkah = i;"))], ["benar", code("lihat.js", LIHAT("langkah = langkah + 1;"))]] },
    { id: "berapa-kali-dibelah", hint: true, wrong: then(tried("belah.js", [BELAH("kartu > 1", "10"), "bukan hasil belah(1024)"], [BELAH("kartu > 1", "belah(1000)"), "bukan hasil belah(1024)"]), code("belah.js", BELAH("kartu >= 1"))),
      right: pieces("belah.js", "", "function ( )", { type: "belah" }, jump, { type: "kartu" }, jump, "let", { type: "langkah" }, "sama dengan", { type: "0" }, "titik koma", "Baris baru", "while ( )", "kartu", "lebih dari", { type: "1" }, jump,
        "kartu", "sama dengan", "kartu", "bagi", { type: "2" }, "titik koma", "Baris baru", "langkah", "sama dengan", "langkah", "tambah", { type: "1" }, "titik koma", jump, "Baris baru", "return", "langkah", jump, jump, "Baris baru",
        "console.log( )", "belah", "kurung", { type: "1024" }),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["kelebihan", code("belah.js", BELAH("kartu >= 1"))], ["benar", code("belah.js", BELAH("kartu > 1"))]] },
    { id: "ingat-lagi", recall: { "Berapa isi langkah": "7", "Kalau kartunya 2000": "11 langkah", "berapa kali lipat": "4", "ditulis O": "n" } },
  ],
};
