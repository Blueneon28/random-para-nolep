import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const githubCards: Card[] = [
  {
    name: "Salinan pertama",
    text: <><Istilah word="GitHub" /> menyimpan repo di internet. <code>git clone</code> menyalin repo itu ke laptopmu, lengkap dengan file dan semua commit-nya.</>,
    code: "git clone https://github.com/dini/resep.git",
    rule: <>Clone cukup sekali, waktu laptopmu belum punya repo-nya.</>,
    Demo: () => <Try label="Isi laptop Raka" options={[["before", "Sebelum clone"], ["after", "Sesudah clone"]]}>{(when) => when === "before" ? <p>Belum ada apa-apa.</p> : <><p>Folder resep</p><p>sup.txt</p><p>Commit Resep sup Nenek</p></>}</Try>,
  },
  {
    name: "Mengirim",
    text: <><code>git push</code> mengirim commit yang belum ada di GitHub. Perubahan yang belum di-commit tidak ikut.</>,
    code: "git push",
    rule: <>Jawabannya Everything up-to-date, padahal kamu baru mengubah file? Kemungkinan belum di-commit.</>,
    Demo: () => <Try label="Seledri di GitHub sesudah git push" options={[["Ada.", "Sudah di-commit"], ["Belum ada.", "Baru di-add"]]}>{(what) => <p>Seledri di GitHub: <b>{what}</b></p>}</Try>,
  },
  {
    name: "Mengambil",
    text: <><code>git pull</code> mengambil commit baru dari GitHub, lalu memperbarui isi folder.</>,
    code: "git pull",
    rule: <>Jalankan <code>git pull</code> sebelum mulai mengubah sesuatu, supaya kamu bekerja dari versi terbaru.</>,
    Demo: () => <Try label="sup.txt di laptop Dini" options={[["garam 1 sendok", "Sebelum pull"], ["seledri 1", "Sesudah pull"]]}>{(line) => <p>Baris terakhir sup.txt: <b>{line}</b></p>}</Try>,
  },
];

export const githubQuestions: Question[] = [
  { ask: "Lengkapi perintah yang mengirim commit ke GitHub.", code: "git ____", answer: "push", also: ["gitpush"], fact: "laptop ke GitHub", card: 1 },
  { ask: "Lengkapi perintah yang mengambil commit baru dari GitHub.", code: "git ____", answer: "pull", also: ["gitpull"], fact: "GitHub ke laptop", card: 2 },
  { ask: "Laptopmu belum punya repo-nya. Lengkapi perintah yang menyalinnya.", code: "git ____ https://github.com/dini/resep.git", answer: "clone", also: ["gitclone"], fact: "salinan pertama", card: 0 },
  { ask: "Tiga file berubah. Satu sudah di-commit, dua belum. Berapa file yang perubahannya sampai ke GitHub?", code: "git push", answer: "1", also: ["satu", "1file", "satufile"], fact: "push cuma membawa commit", card: 1 },
];
