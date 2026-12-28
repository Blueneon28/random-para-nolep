import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const commitCards: Card[] = [
  {
    name: "Folder yang punya riwayat",
    text: <><code>git init</code> membuat folder jadi <Istilah word="repo" />, yaitu folder yang punya riwayat. Tiap versi yang masuk riwayat disebut <Istilah word="commit" />.</>,
    code: "git init",
    rule: <><code>git init</code> cukup sekali untuk satu folder. Commit baru tidak menghapus commit lama.</>,
    Demo: () => <Try label="Riwayat sup.txt" options={[["2", "5337d50 Tambah garam"], ["1", "6bca89e Resep sup"]]}>{(spoons) => <p>Isi sup.txt di commit itu: <b>garam {spoons} sendok</b></p>}</Try>,
  },
  {
    name: "Pilih dulu, baru commit",
    text: <><code>git add</code> menaruh perubahan di <Istilah word="staging" />, yaitu tempat Yang disiapkan tadi. <code>git commit</code> memasukkan isi staging ke riwayat, dan <code>-m</code> diikuti pesan singkat tentang perubahannya.</>,
    code: 'git add sup.txt\ngit commit -m "Tambah garam"',
    rule: <>Titik di <code>git add .</code> berarti semua file di folder. Sebut namanya kalau cuma mau satu.</>,
    Demo: () => <Try label="Yang masuk staging" options={[["sup.txt", "git add sup.txt"], ["sup.txt dan belanja.txt", "git add ."]]}>{(files) => <><p>sup.txt dan belanja.txt sama-sama berubah.</p><p>Yang masuk staging: <b>{files}</b></p></>}</Try>,
  },
  {
    name: "Tanya dulu ke Git",
    text: <><code>git status</code> memberi tahu letak tiap perubahan. Perintah ini tidak mengubah apa-apa, jadi aman dijalankan kapan saja.</>,
    code: "git status",
    rule: <>Bingung mau apa? Jalankan <code>git status</code>, lalu cari nama file-nya.</>,
    Demo: () => <Try label="Artinya" options={[["Sudah di staging, ikut commit berikutnya.", "Changes to be committed"], ["Berubah di folder, belum di staging.", "Changes not staged for commit"], ["File baru yang belum pernah di-add.", "Untracked files"]]}>{(means) => <p>{means}</p>}</Try>,
  },
];

export const commitQuestions: Question[] = [
  { ask: "Lengkapi perintah yang membuat folder biasa jadi repo.", code: "git ____", answer: "init", also: ["gitinit"], fact: "membuat repo", card: 0 },
  { ask: "Lengkapi perintah yang menaruh sup.txt di staging.", code: "git ____ sup.txt", answer: "add", also: ["gitadd", "gitaddsup.txt", "addsup.txt"], fact: "mengisi staging", card: 1 },
  { ask: "sup.txt dan belanja.txt sama-sama berubah, dan staging masih kosong. Berapa file yang masuk commit ini?", code: 'git add sup.txt\ngit commit -m "Ubah resep"', answer: "1", also: ["satu", "1file", "satufile"], fact: "file di commit, sesuai yang di-add", card: 1 },
  { ask: "Lengkapi perintah yang memberi tahu file mana yang belum di staging.", code: "git ____", answer: "status", also: ["gitstatus"], fact: "melihat letak perubahan", card: 2 },
];
