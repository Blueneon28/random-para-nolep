import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card as Playing, Cards } from "./Kartu";
import { type Card, Try } from "./Teori";
import css from "./mencari.module.css";

const ROW = [3, 8, 12, 17, 25, 31, 36];
const HALVES: Record<string, { said: string; from: number; to: number; middle: number }> = {
  Awal: { said: "kiri 0, kanan 6, tengah 3", from: 0, to: 6, middle: 3 },
  "Sesudah melihat 17": { said: "kiri 4, kanan 6, tengah 5", from: 4, to: 6, middle: 5 },
};
const halved = ({ from, to, middle }: { from: number; to: number; middle: number }) => ROW.map((value, i): Playing => ({ value, is: i < from ? "out" : i === middle ? "here" : undefined, marks: [...(i === from ? ["kiri"] : []), ...(i === middle ? ["tengah"] : []), ...(i === to ? ["kanan"] : [])] }));

export const searchCards: Card[] = [
  {
    name: "Satu per satu",
    text: "Cara paling sederhana: lihat dari depan sampai ketemu. Fungsinya mengembalikan indeksnya, atau -1 kalau tidak ada.",
    code: <Js code="if (daftar[i] === dicari) { return i; }" />,
    rule: "Bisa dipakai di daftar apa pun, urut atau tidak. Paling lama: semua isi dilihat. Indeks tidak pernah kurang dari 0, jadi -1 tidak mungkin tertukar.",
    Demo: () => <Try label="Mencari di [8, 3, 5]" options={[["Mencari 5 di [8, 3, 5]. Dilihat 3 kali. Kembali: 2.", "5"], ["Mencari 8 di [8, 3, 5]. Dilihat 1 kali. Kembali: 0.", "8"], ["Mencari 9 di [8, 3, 5]. Dilihat 3 kali. Kembali: -1.", "9"]]}>{(told) => <p>{told}</p>}</Try>,
  },
  {
    name: "Belah dua",
    text: <>Di daftar yang urut, lihat yang tengah, lalu buang setengah yang tidak mungkin. Ulangi sampai ketemu atau habis. Namanya <span lang="en">binary search</span>.</>,
    code: <Js code="if (daftar[tengah] < dicari) { kiri = tengah + 1; }" />,
    rule: "Di tiap [iterasi], kiri dan kanan menandai kartu yang masih mungkin. Tengah sudah dilihat, jadi ikut dibuang.",
    Demo: () => <Try label="Mencari 31 di 7 kartu" options={Object.keys(HALVES).map((name) => [name, name])}>{(name) => <div className={css.shown}><Cards label={`Mencari 31: ${HALVES[name]!.said}`} cards={halved(HALVES[name]!)} places /><p>{HALVES[name]!.said}</p></div>}</Try>,
  },
  {
    name: "Harus urut",
    text: "Kalau daftarnya tidak urut, yang dibuang bisa saja berisi yang kamu cari.",
    code: <Js code="[31, 3, 17]" />,
    rule: "Daftarnya tidak urut? Lihat satu per satu, atau urutkan dulu.",
    Demo: () => <Try label="Binary search mencari 31" options={[["Mencari 31. Tengahnya 17, jadi ke kanan. Ketemu.", "[3, 17, 31]"], ["Mencari 31. Tengahnya 3, jadi ke kanan. Padahal 31 ada di kiri, dan sudah terbuang.", "[31, 3, 17]"]]}>{(told) => <p>{told}</p>}</Try>,
  },
];

export const searchQuestions: Question[] = [
  { ask: "Fungsi cari mengembalikan indeks. Angka berapa yang tampil di layar?", code: "function cari(daftar, dicari) {\n  for (let i = 0; i < daftar.length; i++) {\n    if (daftar[i] === dicari) { return i; }\n  }\n  return -1;\n}\nconsole.log(cari([4, 9, 6], 9));", answer: "1", also: ["satu", "angka1"], fact: "indeks isi yang dicari", card: 0 },
  { ask: "Binary search mencari 31 di array ini. Angka berapa yang dilihat pertama kali?", code: "let daftar = [2, 5, 9, 14, 20, 31, 40];", answer: "14", also: ["empatbelas", "angka14"], fact: "isi yang paling tengah", card: 1 },
  { ask: "Binary search mencari 31 dan sudah melihat 14. Tinggal berapa angka yang masih mungkin?", code: "let daftar = [2, 5, 9, 14, 20, 31, 40];", answer: "3", also: ["tiga", "3angka", "tigaangka"], fact: "sisa di sebelah kanan", card: 1 },
  { ask: "Binary search cuma bisa dipakai kalau isi array-nya sudah … Isi titik-titiknya, satu kata.", answer: "urut", also: ["terurut", "berurutan", "berurut", "diurutkan", "diurut", "sorted"], fact: "syarat binary search", card: 2 },
];
