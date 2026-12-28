/** The answers of "Uang jajan Dini", part by part. What each field means is in main.cjs. */
const assert = require("node:assert/strict");
const { press, pick, number, write, then } = require("../gerak.cjs");

/** Runs the program and waits for its last line. */
const run = async (page) => { await press("Jalankan")(page); await page.waitForFunction(() => ![...document.querySelectorAll(".dock button")].some((one) => one.textContent === "Lagi jalan")); };
const guess = (text) => async (page) => { await page.getByRole("button", { name: text, exact: true }).click(); await page.locator(".say[data-tone]").waitFor(); };
const line = (text) => pick(".options button", text);
/** Puts a program together with the buttons above the code. Only names and numbers are typed. */
const pieces = (...list) => async (page) => {
  const keys = page.getByRole("group", { name: "Potongan kode" });
  for (const one of list) {
    if (one.type) await page.keyboard.type(one.type);
    else await keys.getByRole("button", { name: one, exact: true }).click();
  }
};
/** The buttons alone must not open the keyboard of a phone. */
const quiet = async (page) => assert.equal(await page.locator(".files textarea").evaluate((field) => field === document.activeElement && field.inputMode), "none", "a piece of code opened the keyboard");

const SKOR = (text) => `let skor = 10;\n${text}\nconsole.log(skor);`;
const KASIR = "let harga = 12000;\nlet bayar = 20000;\nconsole.log(bayar - harga);";

module.exports = {
  resume: 3,
  parts: [
    { id: "uang-jajan", wrong: guess("10000"), right: guess("7000") },
    { id: "hitung-sisa", hint: true, wrong: false, why: "A price that leaves something else is a try, and the reply only says what is left.", right: then(number("harga jajan", 6000), run),
      board: [["dicolek", press("Petunjuk")], ["sisa lain", then(number("harga jajan", 2000), run)], ["benar", then(number("harga jajan", 6000), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "susun-baris", hint: true, wrong: then(line("let total"), line("let harga"), line("let jumlah"), line("console.log"), run),
      right: then(pick(".code button.line", "let total"), pick(".code button.line", "console.log"), line("let total"), line("console.log"), run) },
    { id: "tambah-skor", hint: true, wrong: then(write("skor.js", SKOR("skor = 15;")), run), right: then(press("Ubah kode"), write("skor.js", SKOR("skor = skor + 5;")), run),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["salah nama", then(write("skor.js", SKOR("Skor = skor + 5;")), run)], ["benar", then(write("skor.js", SKOR("skor = skor + 5;")), run)]] },
    { id: "uang-kembali", hint: true, wrong: then(write("kasir.js", KASIR.replace("bayar - harga", "8000")), run),
      right: then(press("Ubah kode"), write("kasir.js", ""), (page) => page.locator(".files textarea").blur(), pieces("let"), quiet,
        pieces({ type: "harga" }, "sama dengan", { type: "12000" }, "titik koma", "Baris baru", "let", { type: "bayar" }, "sama dengan", { type: "20000" }, "titik koma", "Baris baru", "console.log( )", "bayar", "kurang", "harga"), run),
      board: [["kebalik", then(write("kasir.js", KASIR.replace("bayar - harga", "harga - bayar")), run)], ["benar", then(write("kasir.js", KASIR), run)]] },
    { id: "ingat-lagi", recall: { "waktu membuat variabel": "let", "berapa isi uang": "8", "dihitung dulu": "kanan", "Berapa kali let": "1" } },
  ],
};
