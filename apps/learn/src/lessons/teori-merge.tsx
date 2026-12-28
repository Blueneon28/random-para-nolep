import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const mergeCards: Card[] = [
  {
    name: "Bawa ke sini",
    text: <><Istilah word="Merge" /> membawa commit dari branch yang disebut ke <Istilah word="branch" /> yang sedang kamu pakai. Branch yang disebut tidak berubah.</>,
    code: "git switch main\ngit merge pedas",
    rule: <>Pindah dulu ke branch yang mau diubah, baru merge.</>,
    Demo: () => <Try label="Kamu di main, lalu git merge pedas" options={[["Dapat commit dari pedas.", "main"], ["Tetap seperti tadi.", "pedas"]]}>{(what) => <p>{what}</p>}</Try>,
  },
  {
    name: "Commit yang menyatukan",
    text: <>Kalau dua branch sama-sama punya commit baru, Git membuat satu commit yang menyatukan keduanya.</>,
    code: "be1669c Merge branch 'pedas'",
    rule: <>Perubahan di bagian yang berbeda digabungkan sendiri oleh Git.</>,
    Demo: () => <Try label="sup.txt di main" options={[["before", "Sebelum merge"], ["after", "Sesudah merge"]]}>{(when) => <><p>air 3 liter</p>{when === "after" && <p>cabai 5</p>}</>}</Try>,
  },
  {
    name: "Tinggal maju",
    text: <>Kalau main belum punya commit baru sejak branch-nya dibuat, main cukup maju ke commit terakhir di branch itu. Git menyebutnya Fast-forward.</>,
    code: "Fast-forward",
    rule: <>Dua cara ini sama-sama berhasil. Bedanya cuma ada atau tidaknya commit penyatu.</>,
    Demo: () => <Try label="Commit baru di main sejak pedas dibuat" options={[["Fast-forward, tanpa commit tambahan.", "main belum punya commit baru"], ["Dibuat satu commit penyatu.", "main sudah punya commit baru"]]}>{(what) => <p>{what}</p>}</Try>,
  },
];

export const mergeQuestions: Question[] = [
  { ask: "Lengkapi perintah yang membawa commit dari pedas ke branch ini.", code: "git ____ pedas", answer: "merge", also: ["gitmerge", "mergepedas", "gitmergepedas"], fact: "menggabungkan branch", card: 0 },
  { ask: "Branch mana yang berubah sesudah dua perintah ini?", code: "git switch main\ngit merge pedas", answer: "main", also: ["branchmain"], fact: "yang berubah tempatmu berdiri", card: 0 },
  { ask: "Tiap branch punya satu commit baru, dan bagian yang diubah berbeda. Berapa commit penyatu yang dibuat Git?", code: "git merge pedas", answer: "1", also: ["satu", "1commit", "satucommit"], fact: "commit yang menyatukan", card: 1 },
];
