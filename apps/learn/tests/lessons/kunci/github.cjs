/** The answers of "Dapur Dini, dapur Raka", part by part. What each field means is in main.cjs. */
const { press, pick, fill, then } = require("../gerak.cjs");
const { command, pieces, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const dial = (word, value) => fill(`.case input[aria-label="${word}"]`, value);
const PUSH = "git push", ADD = "git add sup.txt", COMMIT = "Tambah seledri", URL = "https://github.com/dini/resep.git";

module.exports = {
  resume: 3,
  parts: [
    { id: "seledri-raka", wrong: guess("Laptop Raka dan GitHub"), right: guess("Laptop Raka saja") },
    { id: "sampai-dini", hint: true, wrong: false, why: "Pulling before anything was sent is a try, and Git says there is nothing new.",
      right: then(press("Laptop Dini", "git pull"), inSight("Already up to date"), press("Laptop Raka", "git push"), inSight("main -> main"), press("Laptop Dini", "git pull")),
      board: [["dini duluan", press("Laptop Dini", "git pull")], ["terkirim", press("Laptop Raka", "git push")], ["benar", press("Laptop Dini", "git pull")]] },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "sampai-github", hint: true, wrong: then(line(PUSH), line(ADD), line(COMMIT), script), right: then(back(PUSH), line(PUSH), script) },
    { id: "belum-terbaru", hint: true, wrong: false, why: "Nothing Dini can run here breaks anything, so every other command is a try.", right: then(pieces("git", "push"), press("Jalankan"), inSight("rejected"), pieces("git", "pull"), press("Jalankan")),
      board: [["status", command("git status")], ["ditolak", command("git push")], ["benar", command("git pull")]] },
    { id: "dua-dapur", hint: true, wrong: command("git init"),
      right: then(press("Coba lagi"), pieces("git", "clone", URL), press("Jalankan"), inSight("Cloning"), dial("air", 4), command(PUSH), inSight("Everything up-to-date"), command(ADD), pieces("git", "commit", "-m", '"Ubah air"'), press("Jalankan"), command(PUSH)),
      board: [["clone", command(`git clone ${URL}`)], ["belum terkirim", then(dial("air", 4), command(ADD), command('git commit -m "Ubah air"'))], ["benar", command(PUSH)]] },
    { id: "ingat-lagi", recall: { "mengirim commit ke GitHub": "git push", "mengambil commit baru": "pull", "belum punya repo-nya": "clone", "Tiga file berubah": "1" } },
  ],
};
