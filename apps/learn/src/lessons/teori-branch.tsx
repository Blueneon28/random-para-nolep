import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const branchCards: Card[] = [
  {
    name: "Garis commit sendiri",
    text: <>Tiap <Istilah word="branch" /> punya garis commit sendiri. <code>git switch -c</code> membuat branch baru dari tempatmu sekarang, lalu pindah ke sana.</>,
    code: "git switch -c pedas",
    rule: <>Huruf <code>-c</code> dari create, artinya buat. Dipakai sekali, waktu branch-nya belum ada.</>,
    Demo: () => <Try label="Commit di branch" options={[["main", "main"], ["pedas", "pedas"]]}>{(name) => <><p>Resep sup Nenek</p>{name === "pedas" && <p>Tambah cabai</p>}</>}</Try>,
  },
  {
    name: "Pindah branch",
    text: <><code>git switch</code> memindahkanmu ke branch lain. Isi folder diganti dengan commit terakhir di branch itu.</>,
    code: "git switch main",
    rule: <>Commit dulu sebelum pindah. Perubahan yang belum di-commit bisa ikut terbawa ke branch tujuan.</>,
    Demo: () => <Try label="Baris terakhir sup.txt" options={[["garam 1 sendok", "git switch main"], ["cabai 5", "git switch pedas"]]}>{(line) => <p>Baris terakhir sup.txt: <b>{line}</b></p>}</Try>,
  },
  {
    name: "Kamu ada di mana",
    text: <><code>git branch</code> menampilkan semua branch. Tanda * ada di depan branch yang sedang kamu pakai.</>,
    code: "git branch",
    rule: <>Cek tanda * sebelum commit, supaya commit-nya masuk ke branch yang benar.</>,
    Demo: () => <Try label="Commit berikutnya masuk ke" options={[["main", "* main"], ["pedas", "* pedas"]]}>{(name) => <p>Commit berikutnya masuk ke <b>{name}</b></p>}</Try>,
  },
];

export const branchQuestions: Question[] = [
  { ask: "Lengkapi perintah untuk pindah ke main.", code: "git ____ main", answer: "switch", also: ["gitswitch", "gitswitchmain", "switchmain"], fact: "pindah branch", card: 1 },
  { ask: "Lengkapi perintah yang membuat branch pedas dan langsung pindah ke sana.", code: "git switch ____ pedas", answer: "-c", also: ["c", "--create", "gitswitch-c", "switch-c"], fact: "membuat branch baru", card: 0 },
  { ask: "Commit berikutnya masuk ke branch apa?", code: "  main\n* manis\n  pedas", message: true, answer: "manis", also: ["*manis", "branchmanis"], fact: "tanda * di git branch", card: 2 },
  { ask: "Cabai di-commit di branch pedas, dan main belum pernah punya cabai. Sesudah perintah ini jalan, berapa baris cabai di sup.txt?", code: "git switch main", answer: "0", also: ["nol", "tidakada", "gakada", "nggakada", "kosong"], fact: "isi folder mengikuti branch", card: 1 },
];
