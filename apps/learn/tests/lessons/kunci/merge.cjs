/** The answers of "Cabainya jadi dipakai", part by part. What each field means is in main.cjs. */
const { press, pick, fill, then } = require("../gerak.cjs");
const { command, pieces, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const MERGE = "git merge pedas", ADD = "git add sup.txt", COMMIT = "Tambah cabai", HOME = "git switch main";
const water = (value) => fill('.case input[aria-label="air"]', value);

module.exports = {
  resume: 3,
  parts: [
    { id: "cabai-ke-main", wrong: guess("main dan pedas"), right: guess("Cuma main") },
    { id: "arah-merge", hint: true, wrong: false, why: "Merging the other way first is a try, and main can still be reached from there.",
      right: then(press("git merge main"), inSight("Merge made by"), press(HOME), press(MERGE)),
      board: [["terbalik", press("git merge main")], ["benar", press(HOME, MERGE)]] },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "sampai-main", hint: true, wrong: then(line(ADD), line(COMMIT), line(MERGE), line(HOME), script), right: then(back(MERGE), line(MERGE), script) },
    { id: "cuma-gula", hint: true, wrong: command("git merge pedas"), right: then(press("Coba lagi"), pieces("git", "merge", "manis"), press("Jalankan")),
      board: [["main", command("git merge main")], ["cabai", command("git merge pedas")], ["benar", then(press("Coba lagi"), command("git merge manis"))]] },
    { id: "dua-usul", hint: true, wrong: then(water(4), command(ADD), command('git commit -m "Ubah air"')),
      right: then(press("Coba lagi"), pieces("git", "switch", "-c", "coba-air"), press("Jalankan"), water(5), command(ADD), command('git commit -m "Ubah air"'), command(HOME), pieces("git", "merge", "raka"), press("Jalankan"), inSight("Fast-forward"), pieces("git", "merge", "coba-air"), press("Jalankan")),
      board: [["di branch sendiri", then(command("git switch -c coba-air"), water(4), command(ADD), command('git commit -m "Ubah air"'))], ["satu usul", then(command(HOME), command("git merge coba-air"))], ["benar", command("git merge raka")]] },
    { id: "ingat-lagi", recall: { "membawa commit dari pedas": "merge", "Branch mana yang berubah": "main", "Berapa commit penyatu": "1" } },
  ],
};
