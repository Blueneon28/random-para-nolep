/** The answers of "Kenapa supnya asin?", part by part. What each field means is in main.cjs. */
const { press, pick, then } = require("../gerak.cjs");
const { command, pieces, script, inSight } = require("../perintah.cjs");

const guess = (text) => then(press(text), (page) => page.locator(".say[data-tone]").waitFor());
const open = (text) => pick(".options button", text), line = open, back = (text) => pick(".code button.line", text);
const THIS = "Commit ini yang mengubah 1 jadi 11", GOOD = "--source=85c8f51", EARLY = "--source=72fc2b2", ADD = "git add sup.txt", BACK = "Garam kembali";

module.exports = {
  resume: 3,
  parts: [
    { id: "air-sup", wrong: guess("Dua baris: air 2 liter dan air 3 liter"), right: guess("air 3 liter") },
    { id: "sup-asin", hint: true, wrong: then(open("Tambah kentang"), press(THIS)), right: then(open("Rapikan judul"), press(THIS)),
      board: [["pertama", open("Resep sup Nenek")], ["salah", then(open("Tambah kentang"), press(THIS))], ["benar", then(open("Rapikan judul"), press(THIS))]] },
    { id: "teori", cards: 3, next: "Susun perintah" },
    { id: "garam-kembali", hint: true, wrong: then(line(EARLY), line(ADD), line(BACK), script), right: then(back(EARLY), back(BACK), back(ADD), line(GOOD), line(ADD), line(BACK), script) },
    { id: "belum-commit", hint: true, wrong: then(command("git restore belanja.txt"), inSight("Perubahan yang tadi hilang")), right: then(press("Coba lagi"), pieces("git", "status"), press("Jalankan"), inSight("modified:"), pieces("git", "diff"), press("Jalankan"), inSight("+daun bawang")),
      board: [["status", command("git status")], ["hilang", command("git restore belanja.txt")], ["benar", then(press("Coba lagi"), command("git diff"))]] },
    { id: "jam-latihan", hint: true, wrong: false, why: "Every command is a try here. An old version that is too old is told about, and another can be taken.",
      right: then(pieces("git", "log", "--oneline"), press("Jalankan"), inSight("18b262a"), pieces("git", "restore", "--source=", "5339d0d", "jadwal.txt"), press("Jalankan"), command("git diff 18b262a 14ca06d"), inSight("-jam 16"),
        pieces("git", "restore", "--source=", "18b262a", "jadwal.txt"), press("Jalankan"), command("git add jadwal.txt"), pieces("git", "commit", "-m", '"Jam kembali 16"'), press("Jalankan")),
      board: [["log", command("git log --oneline")], ["banding", command("git diff 18b262a 14ca06d")], ["terlalu lama", command("git restore --source=5339d0d jadwal.txt")], ["benar", then(command("git restore --source=18b262a jadwal.txt"), command("git add jadwal.txt"), command('git commit -m "Jam kembali 16"'))]] },
    { id: "ingat-lagi", recall: { "menampilkan daftar commit": "git log", "lebih lama daripada": "2", "garam di versi baru": "11", "berapa commit yang ada": "4" } },
  ],
};
