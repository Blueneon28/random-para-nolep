/** The answers of "Siapa pulang duluan?", part by part. What each field means is in main.cjs. */
const { press, pick, number, write, then } = require("../gerak.cjs");
const { run, guess, line, said, calm, tried } = require("../program.cjs");

const first = (page) => pick(".code button.line")(page);
/** Empties the function, puts these lines in, and hears what comes of it. */
const body = (lines, reply) => async (page) => {
  while (await page.locator(".code button.line").count()) await first(page);
  for (const one of lines) await line(one)(page);
  await then(run, said(reply))(page);
};
const SHOW = "console.log(n);", SAME = "hitung(n);", LESS = "hitung(n - 1);";
const MUNDUR = (text) => `let mulai = 3;\nfunction mundur(n) {\n${text}\n  console.log(n);\n  mundur(n - 1);\n}\nmundur(mulai);`;
const KALENG = (inside, end = "console.log(kaleng(4));") => `function kaleng(n) {\n${inside}\n}\n${end}`, ONE = "  if (n === 1) { return 1; }\n", REST = "  return n + kaleng(n - 1);";

module.exports = {
  resume: 3,
  parts: [
    { id: "titip-kopi", wrong: then(guess("Dini pulang, lalu Raka pulang"), said("ia menunggu di situ"), guess("Raka pulang saja"), said("lanjut ke baris 6")), right: guess("Raka pulang, lalu Dini pulang"),
      board: [["dini dulu", guess("Dini pulang, lalu Raka pulang")], ["benar", guess("Raka pulang, lalu Dini pulang")]] },
    { id: "tumpuk-empat", hint: true, wrong: then(run, said("Paling tinggi 2 panggilan")), right: then(number("angka yang dikirim", 4), run), board: [["enam", then(number("angka yang dikirim", 6), run)], ["benar", then(number("angka yang dikirim", 4), run)]] },
    { id: "teori", cards: 3, next: "Susun program" },
    { id: "hitung-naik", hint: true, wrong: then(line(SHOW), line(LESS), run, said("Urutannya terbalik")),
      right: then(calm(body([SHOW], "Baru satu panggilan"), body([LESS], "belum ada yang ditampilkan"), body([SAME, SHOW], "n tidak pernah berkurang, jadi"), body([SHOW, SAME], "n tetap 3 di tiap panggilan"), body([SAME, LESS], "di salah satu barisnya")), first, first, line(LESS), line(SHOW), run),
      board: [["terbalik", then(line(SHOW), line(LESS), run)], ["benar", then(first, line(SHOW), run)]] },
    { id: "berhenti-di-satu", hint: true, wrong: then(write("mundur.js", MUNDUR("  if (n === 1) { return; }")), run, said("Berhentinya terlalu cepat")),
      right: then(press("Ubah kode"), tried("mundur.js", [MUNDUR(""), "Belum ada yang menghentikan"], [MUNDUR("  if (n > 0) { return; }"), "syaratnya langsung true"], [MUNDUR("  return;"), "selalu selesai di baris itu"], [MUNDUR("  if (n < 0) { return; }"), "Yang harus tampil 3, 2, 1"]),
        write("mundur.js", MUNDUR("  if (n === 0) { return; }")), run),
      board: [["penuh", then(write("mundur.js", MUNDUR("  n = n;")), run)], ["benar", then(write("mundur.js", MUNDUR("  if (n === 0) { return; }")), run)]] },
    { id: "tumpukan-kaleng", hint: true, wrong: then(write("kaleng.js", KALENG("  return 10;")), run, said("Benar untuk 4 tingkat saja")),
      right: then(press("Ubah kode"), tried("kaleng.js", ["console.log(10);", "Buat fungsinya dulu"], [KALENG(REST), "Tumpukan 1 tingkat harus langsung"], [KALENG(`${ONE}  return n + kaleng(n);`), "n tidak berkurang"], [KALENG(`${ONE}  n + kaleng(n - 1);`), "belum dikembalikan"],
        [KALENG(`  if (n === 0) { return 1; }\n${REST}`), "Kelebihan satu"], [KALENG(ONE + REST, ""), "Belum ada yang ditampilkan"], [KALENG(ONE + REST, "console.log(10);"), "Tampilkan hasilnya untuk 4 tingkat"], [KALENG(`${ONE}  return n;`), "Layar menampilkan 4, bukan 10"]), write("kaleng.js", KALENG(ONE + REST)), run),
      board: [["penuh", then(write("kaleng.js", KALENG(REST)), run)], ["benar", then(write("kaleng.js", KALENG(ONE + REST)), run)]] },
    { id: "ingat-lagi", recall: { "Kata apa": "pintu", "tepat di bawahnya": "rumah", "Angka berapa": "1", "Apa nama tumpukan": "stack" } },
  ],
};
