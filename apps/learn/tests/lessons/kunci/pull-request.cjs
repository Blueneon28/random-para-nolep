/** The answers of "Usul untuk resep utama", part by part. What each field means is in main.cjs. */
const { press, pick, fill, then } = require("../gerak.cjs");
const { command, pieces, script, inSight, toSite } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const dial = (word, value) => fill(`.case input[aria-label="${word}"]`, value);
const PUSH = "git push -u origin cabai", NEW = "git switch -c cabai", ADD = "git add sup.txt", COMMIT = "Tambah cabai";
const branch = then(command("git switch -c coba-air"), dial("air", 4), command(ADD), command('git commit -m "Ubah air"'), command("git push -u origin coba-air"));
const salt = then(dial("garam", 2), command(ADD), command('git commit -m "Tambah garam"'), command("git push"));

module.exports = {
  resume: 3,
  parts: [
    { id: "usul-cabai", wrong: guess("Sudah ada cabai 5"), right: guess("Belum ada cabai") },
    { id: "periksa-usul", hint: true, wrong: guess("+cabai 5"), right: guess("+air 20 liter") },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "siap-diusulkan", hint: true, wrong: then(line(ADD), line(COMMIT), line(NEW), line(PUSH), script), right: then(back(COMMIT), back(PUSH), line(COMMIT), line(PUSH), script) },
    { id: "sudah-digabung", hint: true, wrong: false, why: "The proposal is in already, so every other command is a try.", right: then(command("git merge cabai"), inSight("not something we can merge"), pieces("git", "pull"), press("Jalankan")),
      board: [["merge", command("git merge cabai")], ["benar", command("git pull")]] },
    { id: "usul-pertama", hint: true, wrong: then(dial("air", 4), command(ADD), command('git commit -m "Ubah air"')),
      right: then(press("Coba lagi"), pieces("git", "switch", "-c", "coba-air"), press("Jalankan"), dial("air", 5), command(ADD), command('git commit -m "Ubah air"'), pieces("git", "push", "-u origin", "coba-air"), press("Jalankan"), inSight("[new branch]"), toSite, press("Buka pull request"), salt, toSite, press("Merge pull request")),
      board: [["terkirim", branch], ["ditanggapi", press("Buka pull request")], ["disetujui", salt], ["benar", press("Merge pull request")]] },
    { id: "ingat-lagi", recall: { "belum digabung": "0", "Nenek minta perbaikan": "cabai", "sudah digabung di GitHub": "git pull", "push pertama": "-u" } },
  ],
};
