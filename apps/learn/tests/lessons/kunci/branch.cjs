/** The answers of "Sup pedas percobaan", part by part. What each field means is in main.cjs. */
const { press, pick, fill, then } = require("../gerak.cjs");
const { command, pieces, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const NEW = "git switch -c pedas", ADD = "git add sup.txt", COMMIT = "Tambah cabai", HOME = "git switch main", FOUND = "Gulanya ada di branch ini";
const water = (value) => fill('.case input[aria-label="air"]', value);

module.exports = {
  resume: 3,
  parts: [
    { id: "sup-pedas", wrong: guess("Ada baris cabai 5"), right: guess("Tidak ada baris cabai") },
    { id: "cari-gula", hint: true, wrong: then(press("git switch coba-1"), press(FOUND)), right: then(press("git switch coba-2"), press(FOUND)) },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "cabai-aman", hint: true, wrong: then(line(ADD), line(COMMIT), line(NEW), line(HOME), script), right: then(back(COMMIT), back(HOME), line(COMMIT), line(HOME), script) },
    { id: "salah-branch", hint: true, wrong: command("git switch manis"), right: then(press("Coba lagi"), pieces("git", "switch", "main"), press("Jalankan")),
      board: [["daftar", command("git branch")], ["manis", command("git switch manis")], ["benar", then(press("Coba lagi"), command("git switch main"))]] },
    { id: "kuah-banyak", hint: true, wrong: then(water(4), command(ADD), command('git commit -m "Ubah air"')),
      right: then(press("Coba lagi"), pieces("git", "switch", "-c", "coba-air"), press("Jalankan"), water(5), command(ADD), pieces("git", "commit", "-m", '"Ubah air"'), press("Jalankan"), inSight("[coba-air"), command("git switch main")),
      board: [["branch baru", command("git switch -c coba-air")], ["terbawa", then(water(4), command("git switch main"))], ["benar", then(command("git switch coba-air"), command(ADD), command('git commit -m "Ubah air"'), command("git switch main"))]] },
    { id: "ingat-lagi", recall: { "pindah ke main": "git switch", "membuat branch pedas": "-c", "masuk ke branch apa": "manis", "berapa baris cabai": "0" } },
  ],
};
