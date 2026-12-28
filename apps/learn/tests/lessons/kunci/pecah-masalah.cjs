/** The answers of "Jajanan yang cukup uangnya", part by part. What each field means is in main.cjs. */
const { press, pick, then } = require("../gerak.cjs"), { run, line, code, pieces, endOf, tried } = require("../program.cjs");

const jump = "Ke tempat kosong berikutnya";
const CUKUP = (text) => `function cukup(harga, uang) {\n  let jumlah = 0;\n  for (let i = 0; i < harga.length; i++) {\n    ${text}\n  }\n  return jumlah;\n}\nconsole.log(cukup([3000, 5000, 8000], 5000));`;
const MAHAL = (inside, last = "  return paling;\n") => `function termahal(harga) {\n  let paling = harga[0];\n  for (let i = 1; i < harga.length; i++) {\n    ${inside}\n  }\n${last}}\nconsole.log(termahal([4000, 15000, 7000]));`;
const count = (text) => press(text), step = (text) => pick(".options button", text), empty = (text) => pick(".code button.line", text);
/** The reply to the right count comes once the program has run. */
const counted = then(count("2"), (page) => page.locator('.say[data-tone="right"]').waitFor());

module.exports = {
  resume: 3,
  parts: [
    { id: "hitung-tangan", wrong: count("1"), right: counted, board: [["satu", count("1")], ["tiga", count("3")], ["benar", counted]] },
    { id: "masuk-dan-kembali", hint: true, wrong: press("harga", "true atau false", "Cek"), right: press("harga, uang", "satu angka", "Cek"),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi")], ["kurang", press("harga", "true atau false", "Cek")], ["benar", press("harga, uang", "satu angka", "Cek")]] },
    { id: "teori", cards: 3, next: "Susun langkahnya" },
    { id: "rata-rata-raka", hint: true, wrong: then(step("Mulai total"), step("Bagi total"), step("Tambahkan"), step("Kembalikan"), run),
      right: then(empty("let hasil"), empty("for"), step("Tambahkan"), step("Bagi total"), run),
      board: [["return dulu", then(step("Mulai total"), step("Tambahkan"), step("Kembalikan"), step("Bagi total"), run)], ["benar", then(empty("return"), empty("let hasil"), step("Bagi total"), step("Kembalikan"), run)]] },
    { id: "cukup-uangnya", hint: true, wrong: code("jajan.js", CUKUP("if (harga[i] < uang) { jumlah = jumlah + 1; }")),
      right: then(press("Ubah kode"), tried("jajan.js", [CUKUP("if (harga[i] <= uang) { jumlah = 1; }"), "jumlah selalu diisi 1"], [CUKUP("if (harga[i] <= uang) { jumlah = jumlah + harga[i]; }"), "Itu menjumlahkan harganya"], [CUKUP("if (harga[i] > uang) { jumlah = jumlah + 1; }"), "malah yang kemahalan"], [CUKUP("jumlah = i;"), "belum untuk daftar lain"]),
        pieces("jajan.js", CUKUP(""), endOf(4), "if ( )", "harga[i]", "kurang dari atau sama dengan", "uang", jump, "jumlah", "sama dengan", "jumlah", "tambah", "1", "titik koma")),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah", code("jajan.js", CUKUP("if (harga[i] < uang) { jumlah = jumlah + 1; }"))], ["benar", code("jajan.js", CUKUP("if (harga[i] <= uang) { jumlah = jumlah + 1; }"))]] },
    { id: "paling-mahal", hint: true, wrong: code("termahal.js", MAHAL("if (harga[i] > paling) { paling = harga[i]; }\n    return paling;", "")),
      right: then(press("Ubah kode"), tried("termahal.js", [`function termahal(harga) {\n  return harga[1];\n}\nconsole.log(termahal([4000, 15000, 7000]));`, "Kebetulan yang termahal ada di indeks 1"], [MAHAL("if (harga[i] > paling) { return harga[i]; }"), "begitu bertemu harga yang lebih mahal"], [MAHAL("if (harga[i] > paling) { paling = i; }"), "2 itu indeks"],
          [MAHAL("if (harga[i] > paling) { paling = harga[i]; }").replace("harga.length", "3"), "Benar untuk tiga harga saja"], [MAHAL("if (harga[i] > paling) { paling = harga[i]; }").replace("[4000, 15000, 7000]", "[1, 15000]"), "Tampilkan hasilnya untuk [4000"], [MAHAL("if (harga[i] > paling) { paling = harga[i]; }").replace("harga.length", "harga.length - 1"), "harga terakhir belum ikut"]),
        pieces("termahal.js", "", "function ( )", { type: "termahal" }, jump, { type: "harga" }, jump, "let", { type: "paling" }, "sama dengan", "harga", "kurung siku", { type: "0" }, jump, "titik koma", "Baris baru",
        "for ( )", "harga", ".length", jump, "if ( )", "harga", "kurung siku", "i", jump, "lebih dari", "paling", jump, "paling", "sama dengan", "harga", "kurung siku", "i", jump, "titik koma", jump, jump, "Baris baru",
        "return", "paling", jump, jump, "Baris baru", "console.log( )", "termahal", "kurung", "kurung siku", { type: "4000, 15000, 7000" })),
      board: [["begitu bertemu", code("termahal.js", MAHAL("if (harga[i] > paling) { return harga[i]; }"))], ["kebetulan", code("termahal.js", MAHAL("if (harga[i] > paling) { paling = harga[i]; }\n    return paling;", ""))], ["murah", code("termahal.js", MAHAL("if (harga[i] < paling) { paling = harga[i]; }"))], ["benar", code("termahal.js", MAHAL("if (harga[i] > paling) { paling = harga[i]; }"))]] },
    { id: "ingat-lagi", recall: { "Berapa nilai yang harus dikirim": "2", "Angka berapa yang tampil": "3", "Berapa isi paling": "9", "Apa sebutan urutan": "algoritma" } },
  ],
};
