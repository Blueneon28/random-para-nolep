/** The answers of "Garam 2 atau 3?", part by part. What each field means is in main.cjs. */
const { press, pick, then } = require("../gerak.cjs");
const { command, pieces, toFile, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const line = (text) => pick(".options button", text), back = (text) => pick(".code button.line", text);
/** Lines of the file by their number. The same press takes one out and puts it back. */
const lines = (...numbers) => async (page) => { for (const one of numbers) { const button = page.getByRole("button", { name: new RegExp(`^(Buang|Kembalikan) baris ${one}: `) }); await (page.touch ? button.tap() : button.click()); } };
const HAND = "sisakan air 4 liter", ADD = "git add sup.txt", MERGE = "git merge raka", COMMIT = "Pakai air 4 liter", CHECK = "Periksa resepnya";

module.exports = {
  resume: 3,
  parts: [
    { id: "garam-siapa", wrong: guess("Memakai garam 2 sendok"), right: guess("Berhenti dan menunggu kamu memilih") },
    { id: "pilih-garam", hint: true, wrong: then(lines(5, 7, 8, 9), press(CHECK)), right: then(lines(8, 6), press(CHECK)),
      board: [["belum dibuang", press(CHECK)], ["salah garam", then(lines(5, 7, 8, 9), press(CHECK))], ["benar", then(lines(8, 6), press(CHECK))]] },
    { id: "teori", cards: 3, next: "Susun langkah" },
    { id: "air-siapa", hint: true, wrong: then(line(MERGE), line(ADD), line(HAND), line(COMMIT), script), right: then(back(ADD), back(COMMIT), line(ADD), line(COMMIT), script) },
    { id: "batal-dulu", hint: true, wrong: command(ADD), right: then(press("Coba lagi"), pieces("git", "merge", "--abort"), press("Jalankan")),
      board: [["ditolak", command('git commit -m "Nanti saja"')], ["add", command(ADD)], ["benar", then(press("Coba lagi"), command("git merge --abort"))]] },
    { id: "usul-dua-duanya", hint: true, wrong: then(command(MERGE), command(ADD), command('git commit -m "Gabungkan usul Raka"')),
      right: then(press("Coba lagi"), pieces("git", "merge", "raka"), press("Jalankan"), inSight("CONFLICT"), toFile("sup.txt"), lines(3, 6, 7, 9), command(ADD), pieces("git", "commit", "-m", '"Gabungkan usul Raka"'), press("Jalankan")),
      board: [["konflik", command(MERGE)], ["setengah bersih", then(lines(3, 6), command("git status"))], ["benar", then(lines(7, 9), command(ADD), command('git commit -m "Gabungkan usul Raka"'))]] },
    { id: "ingat-lagi", recall: { "sendok garam versi main": "2", "membatalkan merge": "--abort", "sebelum git commit": "add", "baris tanda yang harus": "3" } },
  ],
};
