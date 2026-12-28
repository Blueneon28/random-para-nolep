import type { Question } from "./Ingat";
import { says } from "./Latih";
import { Message } from "./Pesan";
import { type Card, Try } from "./Teori";

export const messageCards: Card[] = [
  {
    name: "Jenis, sebab, letak",
    text: "Baris pertama berisi jenis error dan penjelasannya. Di bawahnya ada letaknya: nama program, titik dua, lalu nomor baris.",
    code: <Message>{"ReferenceError: teh is not defined\n    at warung.js:3"}</Message>,
    rule: "Baca penjelasannya, lihat nomornya, lalu buka baris itu.",
    Demo: () => <Try label="Kalimat yang sama di HP lain" options={[["ReferenceError: teh is not defined", "Chrome"], ["ReferenceError: Can't find variable: teh", "Safari"]]}>{(text) => <><Message>{text}</Message><p>Kalimatnya bisa berbeda, jenisnya sama.</p></>}</Try>,
  },
  {
    name: "Tiga jenis yang paling sering",
    text: <><code>SyntaxError</code>: tulisannya tidak bisa dibaca. <code>ReferenceError</code>: ada nama yang tidak dikenal. <code>TypeError</code>: nilainya ada, tapi dipakai dengan cara yang tidak cocok.</>,
    code: <Message>ReferenceError</Message>,
    rule: "SyntaxError? Cek kurung dan kutip. ReferenceError? Cek ejaan dan let-nya. TypeError? Cek isi variabelnya.",
    Demo: says("Yang ditulis", [['console.log("Halo";', "SyntaxError: missing ) after argument list"], ["console.log(teh);", "ReferenceError: teh is not defined"], ["salam();", "TypeError: salam is not a function. Isi salam teks, bukan fungsi."]]),
  },
  {
    name: "Siapa yang memanggil",
    text: "Kalau berhentinya di dalam fungsi, daftar at jadi lebih panjang. Yang paling atas tempat berhentinya. Di bawahnya tempat fungsi itu dipanggil, dan seterusnya.",
    code: <Message>{"ReferenceError: jumlah is not defined\n    at hitung (warung.js:3)\n    at pesan (warung.js:6)\n    at warung.js:8"}</Message>,
    rule: "Baca dari atas ke bawah. Kalau baris paling atas tidak salah, turun ke yang memanggilnya.",
    Demo: says("Artinya", [["at hitung (warung.js:3)", "Berhenti di baris 3, di dalam hitung."], ["at pesan (warung.js:6)", "hitung dipanggil dari baris 6, di dalam pesan."], ["at warung.js:8", "pesan dipanggil dari baris 8, di luar fungsi."]]),
  },
];

export const messageQuestions: Question[] = [
  { ask: "Program berhenti di baris berapa?", code: "ReferenceError: roti is not defined\n    at warung.js:4", message: true, answer: "4", also: ["empat", "baris4", "bariske-4"], fact: "angka di belakang titik dua", card: 0 },
  { ask: "Nama apa yang dipanggil, padahal bukan fungsi?", code: "TypeError: sapa is not a function\n    at warung.js:2", message: true, answer: "sapa", also: ["sapa()"], fact: "is not a function: bukan fungsi", card: 1 },
  { ask: "Fungsi bayar dipanggil dari baris berapa?", code: "ReferenceError: uang is not defined\n    at bayar (kasir.js:3)\n    at kasir.js:7", message: true, answer: "7", also: ["tujuh", "baris7", "bariske-7"], fact: "baris at di bawahnya: yang memanggil", card: 2 },
  { ask: "Jenis error apa yang muncul kalau kurung tutupnya kurang?", answer: "SyntaxError", also: ["syntax", "sintaks", "sintakserror"], fact: "tulisannya tidak bisa dibaca", card: 1 },
];
