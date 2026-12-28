import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card as Playing, Cards } from "./Kartu";
import { type Card, Try } from "./Teori";
import css from "./mengurutkan.module.css";

type Shown = { cards: Playing[]; said: string };
/** A row of cards with a sentence under it, one for each button. */
const rows = (label: string, all: Record<string, Shown>) => () => <Try label={label} options={Object.keys(all).map((name) => [name, name])}>{(name) => <div className={css.shown}><Cards label={`${label}: ${name}`} cards={all[name]!.cards} places /><p>{all[name]!.said}</p></div>}</Try>;
const done = (count: number, ...values: number[]) => values.map((value, i): Playing => ({ value, is: i < count ? "done" : undefined }));

export const sortCards: Card[] = [
  {
    name: "Yang paling kecil ke depan",
    text: "Cari isi yang paling kecil, lalu tukar dengan yang paling depan. Yang di depan sekarang sudah beres. terkecil itu fungsi yang nanti kamu tulis sendiri.",
    code: <Js code="let letak = terkecil(nilai, 0);" />,
    rule: "Yang dicari letaknya, yaitu indeksnya. Untuk menukar, kita harus tahu dua tempat.",
    Demo: rows("Isi nilai", {
      Awal: { cards: [7, 3, 9, 1].map((value, i) => ({ value, is: i === 3 ? "here" : undefined })), said: "1 yang paling kecil, di indeks 3." },
      "Sesudah ditukar": { cards: done(1, 1, 3, 9, 7), said: "1 dan 7 bertukar. 1 sudah beres." },
    }),
  },
  {
    name: "Menukar dua isi",
    text: "Begitu sebuah tempat diisi, isi lamanya hilang. Simpan dulu isi yang mau ditimpa.",
    code: <Js code="let simpan = nilai[0];" />,
    rule: "Menukar butuh tiga baris: simpan, timpa, lalu taruh yang disimpan.",
    Demo: rows("Isi dan simpan", {
      "1. Simpan": { cards: [{ value: 7, is: "here" }, { value: 3 }], said: "simpan berisi 7." },
      "2. Timpa": { cards: [{ value: 3, is: "here" }, { value: 3 }], said: "Tempat depan ditimpa 3. simpan masih berisi 7." },
      "3. Taruh": { cards: [{ value: 3 }, { value: 7, is: "here" }], said: "7 dari simpan ditaruh di belakang." },
    }),
  },
  {
    name: "Ulangi untuk sisanya",
    text: <>Geser depan satu tempat, lalu lakukan lagi untuk yang belum beres. Cara mengurutkan ini namanya <span lang="en">selection sort</span>.</>,
    code: <Js code="for (let depan = 0; depan < nilai.length; depan++) {" />,
    rule: "Sesudah iterasi ke-3, tiga isi paling depan sudah pasti beres.",
    Demo: rows("Sesudah iterasi ke", {
      1: { cards: done(1, 1, 3, 9, 7), said: "1 dan 7 bertukar." },
      2: { cards: done(2, 1, 3, 9, 7), said: "3 sudah di tempatnya." },
      3: { cards: done(3, 1, 3, 7, 9), said: "7 dan 9 bertukar." },
    }),
  },
];

export const sortQuestions: Question[] = [
  { ask: "Selection sort mengurutkan array ini dari kecil ke besar. Angka berapa yang ada di paling depan sesudah satu iterasi?", code: "let nilai = [5, 2, 8, 1];", answer: "1", also: ["satu", "angka1"], fact: "yang paling kecil ke depan", card: 0 },
  { ask: "Selection sort mengurutkan array ini dari kecil ke besar. Angka berapa yang ada di paling belakang sesudah satu iterasi?", code: "let nilai = [5, 2, 8, 1];", answer: "5", also: ["lima", "angka5"], fact: "bertukar tempat dengan yang paling kecil", card: 0 },
  { ask: "Selection sort mengurutkan 6 kartu. Sesudah iterasi ke-4, berapa kartu yang sudah pasti beres?", answer: "4", also: ["empat", "4kartu", "empatkartu"], fact: "satu tempat beres tiap iterasi", card: 2 },
  { ask: "Berapa isi b yang tampil di layar?", code: "let a = 4;\nlet b = 6;\na = b;\nb = a;\nconsole.log(b);", answer: "6", also: ["enam"], fact: "isi a ditimpa sebelum disimpan", card: 1 },
];
