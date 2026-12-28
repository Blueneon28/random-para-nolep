/** The answers of "Resep sup Nenek", part by part. What each field means is in main.cjs. */
const { press, pick, fill, then } = require("../gerak.cjs");
const { command, pieces, toPrompt, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
const ADD = "git add sup.txt", LIST = "git add belanja.txt", POTATO = "Tambah kentang", CELERY = "Catat seledri";
const spoons = (value) => fill('.case input[aria-label="garam"]', value);

module.exports = {
  resume: 3,
  parts: [
    { id: "resep-sup", wrong: guess("sup.txt dan belanja.txt"), right: guess("Cuma sup.txt") },
    { id: "garam", hint: true, wrong: false, why: "A commit that comes too early is refused by Git, and that is a try.",
      right: then(press('git commit -m "Tambah garam"'), inSight("no changes added to commit"), press("git status"), inSight("modified:"), press("git add sup.txt"), press('git commit -m "Tambah garam"'), inSight("1 file changed")),
      board: [["terlalu cepat", press('git commit -m "Tambah garam"')], ["status", press("git status")], ["benar", press("git add sup.txt", 'git commit -m "Tambah garam"')]] },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "dua-commit", hint: true, wrong: then(line(ADD), line(LIST), line(POTATO), line(CELERY), script), right: then(back(LIST), back(CELERY), line(LIST), line(CELERY), script) },
    { id: "belum-ikut", hint: true, wrong: then(toPrompt, command("git add ."), inSight("sandi.txt")), right: then(press("Coba lagi"), pieces("git", "add", "belanja.txt"), press("Jalankan")),
      board: [["dicolek", press("Petunjuk", "Petunjuk lagi", "Petunjuk lagi")], ["titik", command("git add .")], ["benar", then(press("Coba lagi"), command("git add belanja.txt"))]] },
    { id: "repo-pertama", hint: true, wrong: false, why: "Every command is a try here. Git answers it, and the work goes on.",
      right: then(pieces("git", "add", "."), press("Jalankan"), inSight("not a git repository"), command("git init"), pieces("git", "add", "."), press("Jalankan"), pieces("git", "commit", "-m", '"Resep pertama"'), press("Jalankan"), inSight("2 files changed"), spoons(3), command(ADD), command('git commit -m "Ubah garam"')),
      board: [["belum repo", command("git add .")], ["satu versi", then(command("git init"), command("git add ."), command('git commit -m "Resep pertama"'))], ["benar", then(spoons(3), command(ADD), command('git commit -m "Ubah garam"'))]] },
    { id: "ingat-lagi", recall: { "membuat folder biasa": "git init", "menaruh sup.txt": "add", "Berapa file yang masuk": "1", "belum di staging": "status" } },
  ],
};
