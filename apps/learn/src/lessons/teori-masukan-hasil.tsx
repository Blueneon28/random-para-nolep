import { Istilah } from "../Istilah";
import { Js } from "../toys/Program";
import { says } from "./bantu";
import type { Question } from "./Ingat";
import type { Card } from "./Teori";

export const giveBackCards: Card[] = [
  {
    name: "Nilai yang dikirim",
    text: <>Nama di dalam ( ) waktu fungsi dibuat disebut <Istilah word="parameter" />. Nilai yang dikirim waktu fungsinya dipanggil disebut <Istilah word="argumen" />.</>,
    code: <Js code={"function kembalian(uang, harga) {\n  return uang - harga;\n}"} />,
    rule: "Argumen pertama masuk ke parameter pertama, yang kedua ke yang kedua. Urutannya menentukan.",
    Demo: says("Panggilannya", [["kembalian(20000, 12000)", "uang 20000, harga 12000"], ["kembalian(12000, 20000)", "uang 12000, harga 20000"]]),
  },
  {
    name: "Hasil yang dikembalikan",
    text: <><code>return</code> mengirim sebuah nilai kembali ke tempat fungsinya dipanggil. Nilai itu bisa disimpan, dihitung lagi, atau ditampilkan.</>,
    code: <Js code="let sisa = kembalian(20000, 12000);" />,
    rule: "Sesudah return, fungsinya selesai. Baris di bawah return di dalam fungsi itu tidak jalan.",
    Demo: says("Dipakai untuk apa", [["let sisa = kembalian(20000, 12000);", "sisa berisi 8000."], ["kembalian(20000, 12000) + 500", "Hasilnya 8500. Boleh disimpan atau ditampilkan."]]),
  },
  {
    name: "return bukan console.log",
    text: <><code>console.log</code> cuma menampilkan di layar. Program tidak menerima nilainya. Kalau fungsi selesai tanpa <code>return</code>, yang diterima adalah <code>undefined</code>, artinya tidak ada nilai.</>,
    code: <Js code="return uang - harga;" />,
    rule: "Mau dilihat orang? console.log. Mau dipakai program lagi? return.",
    Demo: says("Isi fungsinya, lalu let sisa = kembalian(20000, 12000)", [["return uang - harga;", "Layar kosong. sisa berisi 8000."], ["console.log(uang - harga);", "Layar menampilkan 8000. sisa berisi undefined."]]),
  },
];

export const giveBackQuestions: Question[] = [
  { ask: "Angka berapa yang tampil di layar?", code: "function f(n) {\n  return n + 3;\n}\nconsole.log(f(4));", answer: "7", also: ["tujuh"], fact: "argumen 4 masuk ke n", card: 1 },
  { ask: "Waktu f dipanggil di baris 4, berapa isi b?", code: "function f(a, b) {\n  return a - b;\n}\nf(9, 2);", answer: "2", also: ["dua"], fact: "argumen kedua masuk ke parameter kedua", card: 0 },
  { ask: "Kata apa di kode yang mengirim nilai kembali dari fungsi?", answer: "return", fact: "mengembalikan nilai", card: 1 },
  { ask: "Berapa kali hai tampil di layar?", code: 'function g(n) {\n  return n;\n  console.log("hai");\n}\ng(1);', answer: "0", also: ["nol", "0kali", "nolkali", "0x"], fact: "sesudah return, fungsinya selesai", card: 1 },
];
