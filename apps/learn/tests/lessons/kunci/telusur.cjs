/** The answers of "Jadi komputernya", part by part. What each field means is in main.cjs. */
const { press, fill, then } = require("../gerak.cjs"), { guess, code, said } = require("../program.cjs");

const into = (label, value) => fill(`input[aria-label="${label}"]`, value), check = press("Cek");
const swap = (value) => then(fill(".toy table input", value), check);
const stars = (total2, n2, total3, n3, result, shown) => then(into("total di akhir iterasi 2", total2), into("n di akhir iterasi 2", n2), into("total di akhir iterasi 3", total3), into("n di akhir iterasi 3", n3), press(result), into("Yang tampil di layar", shown), check);
const SAVED = (start, sign) => `let lama = 4;\nlet hari = 1;\nlet total = ${start};\nwhile (hari ${sign} lama) {\n  total = total + 5000;\n  hari = hari + 1;\n}\nconsole.log(total);`;
const saved = (...parts) => code("tabungan.js", SAVED(...parts));
const go = (line) => (page) => page.getByRole("button", { name: new RegExp(`^Baris ${line}:`) }).click();
const says = (value) => async (page) => { if (/true|false/.test(value)) return press(value)(page); await fill(".toy [role=group] input", value)(page); await check(page); };
/** The number of cakes differs each time, so it is read from the code. */
const walk = async (page) => {
  let kue = Number((await page.getByRole("button", { name: /^Baris 1:/ }).textContent()).match(/\d+/)[0]);
  for (const tamu of [1, 2]) for (const [line, value] of [[3, "true"], [4, String(kue -= 3)], [5, String(tamu)]]) await then(go(line), says(value))(page);
  await then(go(3), says("false"), go(7), says(String(kue)))(page);
};

module.exports = {
  resume: 3,
  parts: [
    { id: "tukar-skor", wrong: guess("5 dan 3"), right: guess("5 dan 5"), board: [["tetap", guess("3 dan 5")], ["maunya", guess("5 dan 3")], ["benar", guess("5 dan 5")]] },
    { id: "tabel-tukar", hint: true, wrong: swap("5"), right: then(swap("3"), swap("5"), swap("3")),
      board: [["salah", swap("5")], ["satu", swap("3")], ["dua", swap("5")], ["benar", swap("3")]] },
    { id: "teori", cards: 3, next: "Telusuri loop" },
    { id: "jumlah-bintang", hint: true, wrong: then(stars(2, 3, 6, 4, "false", 6), said("total sebelumnya 1"), stars(4, 3, 6, 4, "false", 6), said("sebelum ditambah"), stars(3, 3, 3, 4, "false", 6), said("total sebelumnya 3"), stars(3, 3, 6, 3, "true", 6)), right: stars(3, 3, 6, 4, "false", 6) },
    { id: "tabungan-kurang", hint: true, wrong: saved(5000, "<"), right: saved(0, "<=") },
    { id: "kue-nenek", hint: true, wrong: go(4), right: walk,
      board: [["lompat", go(7)], ["syarat", go(3)], ["salah hasil", says("false")], ["benar", async (page) => { await says("true")(page); const kue = Number((await page.getByRole("button", { name: /^Baris 1:/ }).textContent()).match(/\d+/)[0]); await then(go(4), says(String(kue - 3)), go(5), says("1"), go(3), says("true"), go(4), says(String(kue - 6)), go(5), says("2"), go(3), says("false"), go(7), says(String(kue - 6)))(page); }]] },
    { id: "ingat-lagi", recall: { "isi b": "7", "isi x": "4", "syarat di baris berapa": "2", "isi n": "3" } },
  ],
};
