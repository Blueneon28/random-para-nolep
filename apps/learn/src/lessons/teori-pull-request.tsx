import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const proposalCards: Card[] = [
  {
    name: "Mengusulkan",
    text: <>Pull request adalah usul di GitHub untuk menggabungkan satu <Istilah word="branch" /> ke main. Kirim dulu branch-nya, lalu buka usulnya di GitHub.</>,
    code: "git push -u origin cabai",
    rule: <><code>origin</code> itu nama pendek untuk alamat repo di GitHub. Tulisan <code>-u origin cabai</code> dipakai di push pertama sebuah branch. Sesudah itu cukup <code>git push</code>.</>,
    Demo: () => <Try label="Isi main" options={[["Belum berubah.", "Usulnya terbuka"], ["Berisi commit dari branch cabai.", "Usulnya digabung"]]}>{(what) => <p>Isi main: <b>{what}</b></p>}</Try>,
  },
  {
    name: "Ditanggapi",
    text: <>Orang lain melakukan <Istilah word="review" />, yaitu membaca baris yang berubah lalu menyetujui atau meminta perbaikan.</>,
    code: 'git commit -m "Kurangi cabai"\ngit push',
    rule: <>Perbaiki di branch yang sama. Commit barunya otomatis muncul di pull request yang sama.</>,
    Demo: () => <Try label="Isi pull request" options={[["1", "Sebelum push"], ["2", "Sesudah push"]]}>{(many) => <><p>{many} commit:</p><p>Tambah cabai</p>{many === "2" && <p>Kurangi cabai</p>}</>}</Try>,
  },
  {
    name: "Digabung",
    text: <>Tombol Merge pull request menjalankan <Istilah word="merge" /> di GitHub. Laptop semua orang belum berubah sampai mereka menjalankan <code>git pull</code>.</>,
    code: "git switch main\ngit pull",
    rule: <>Mulai usul berikutnya dari main yang sudah di-pull.</>,
    Demo: () => <Try label="main di laptopmu, sesudah usulnya digabung" options={[["Belum ada cabai.", "Sebelum git pull"], ["Ada cabai.", "Sesudah git pull"]]}>{(what) => <p>{what}</p>}</Try>,
  },
];

export const proposalQuestions: Question[] = [
  { ask: "Pull request-nya terbuka dan belum digabung. Berapa commit dari usul itu yang sudah ada di main?", answer: "0", also: ["nol", "belumada", "tidakada", "kosong"], fact: "main menunggu usulnya digabung", card: 0 },
  { ask: "Nenek minta perbaikan untuk usul ini. Commit perbaikannya dikirim ke branch apa?", code: "Tambah cabai\ncabai -> main", message: true, answer: "cabai", also: ["branchcabai", "origincabai"], fact: "perbaikan masuk ke branch yang sama", card: 1 },
  { ask: "Usulmu sudah digabung di GitHub. Lengkapi perintah supaya main di laptopmu ikut baru.", code: "git switch main\ngit ____", answer: "pull", also: ["gitpull"], fact: "laptop perlu mengambil", card: 2 },
  { ask: "Lengkapi perintah untuk push pertama branch cabai.", code: "git push ____ origin cabai", answer: "-u", also: ["u", "--set-upstream"], fact: "push pertama sebuah branch", card: 0 },
];
