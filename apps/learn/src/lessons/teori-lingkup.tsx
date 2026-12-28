import { Istilah } from "../Istilah";
import { Js } from "../toys/Program";
import { says } from "./bantu";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const scopeCards: Card[] = [
  {
    name: "Cuma dikenal di dalam",
    text: <>Variabel yang dibuat di dalam fungsi cuma dikenal di dalam {"{ }"} fungsi itu. Bagian program tempat sebuah nama dikenal disebut <Istilah word="scope" />. Parameter juga begitu.</>,
    code: <Js code={"function jajan() {\n  let uang = 3000;\n}"} />,
    rule: "Cari let-nya. Nama itu dikenal di dalam { } tempat let ditulis.",
    Demo: () => <Try label="Menampilkan uang yang dibuat di dalam jajan" options={[["dalam", "Dari dalam jajan"], ["luar", "Dari luar jajan"]]}>{(from) => <><p>{from === "dalam" ? <b>3000</b> : <><b>Berhenti.</b> uang tidak dikenal di sini.</>}</p><p>Di luar jajan tidak ada variabel uang lain.</p></>}</Try>,
  },
  {
    name: "Dari dalam bisa melihat ke luar",
    text: "Fungsi bisa membaca dan mengganti variabel yang dibuat di luarnya. Sebaliknya tidak bisa: yang di luar tidak mengenal yang di dalam.",
    code: <Js code={"let skor = 10;\nfunction tambah() {\n  skor = 15;\n}"} />,
    rule: "Dengan let, kamu membuat yang baru. Tanpa let, kamu memakai yang sudah ada.",
    Demo: says("Isi baris 3, lalu tambah(); dipanggil", [["let skor = 15;", "skor di baris 1 tetap 10."], ["skor = 15;", "skor di baris 1 jadi 15."]]),
  },
  {
    name: "Baru lagi di tiap panggilan",
    text: "Tiap kali fungsi dipanggil, variabel di dalamnya dibuat baru dari awal. Isi dari panggilan sebelumnya tidak diingat.",
    code: <Js code={"function bintang() {\n  let skor = 0;\n  skor = skor + 10;\n  console.log(skor);\n}"} />,
    rule: "Mau diingat antar panggilan? Buat di luar fungsi. Mau dipakai sekali saja? Buat di dalam.",
    Demo: says("Letak let skor = 0, lalu bintang(); dipanggil dua kali", [["Di dalam bintang", "10, lalu 10"], ["Di luar bintang", "10, lalu 20"]]),
  },
];

export const scopeQuestions: Question[] = [
  { ask: "Berapa isi a yang tampil di layar?", code: "let a = 4;\nfunction f() {\n  let a = 9;\n}\nf();\nconsole.log(a);", answer: "4", also: ["empat"], fact: "dengan let, yang di luar tidak berubah", card: 1 },
  { ask: "Berapa isi b yang tampil di layar?", code: "let b = 1;\nfunction f() {\n  b = 5;\n}\nf();\nconsole.log(b);", answer: "5", also: ["lima"], fact: "tanpa let, yang di luar diganti", card: 1 },
  { ask: "Apakah angka 3 tampil di layar, ya atau tidak?", code: "function f() {\n  let x = 3;\n}\nf();\nconsole.log(x);", answer: "tidak", also: ["nggak", "enggak", "gak", "ga", "ngga", "engga", "tak"], fact: "x tidak dikenal di luar f", card: 0 },
  { ask: "Angka berapa yang tampil di layar?", code: "function hitung() {\n  let n = 0;\n  n = n + 1;\n  return n;\n}\nhitung();\nhitung();\nconsole.log(hitung());", answer: "1", also: ["satu"], fact: "n dibuat baru di tiap panggilan", card: 2 },
];
