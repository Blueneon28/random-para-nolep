import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const traceCards: Card[] = [
  {
    name: "Tabel jejak",
    text: "Menelusuri program, atau [tracing], artinya kamu yang menjalankan programnya: baris demi baris, sambil mencatat isi tiap variabel. Catatannya disebut tabel jejak.",
    code: <Js code="dini = raka;" />,
    rule: "Pakai isi di baris tabel terakhir, bukan isi waktu variabelnya dibuat.",
    Demo: () => <Try label="Isi dini, kalau raka 5" options={[["3", "Sebelum baris itu"], ["5", "Sesudah baris itu"]]}>{(value) => <><p>raka berisi 5.</p><p>dini berisi <b>{value}</b>.</p></>}</Try>,
  },
  {
    name: "Loop dibaca naik lagi",
    text: "Sesudah baris terakhir di dalam loop, program naik lagi ke syaratnya. Tanda } cuma penutup, jadi tidak dicatat.",
    code: <Js code={"while (n <= 3) {\n  n = n + 1;\n}"} />,
    rule: "Catat juga syarat yang hasilnya false. Di situ program lompat ke bawah }.",
    Demo: () => <Try label="Isi n waktu syaratnya diperiksa" options={[["3", "n berisi 3"], ["4", "n berisi 4"]]}>{(n) => <p>{n === "3" ? <><b>3 &lt;= 3 itu true.</b> Isi loop jalan sekali lagi.</> : <><b>4 &lt;= 3 itu false.</b> Lompat ke bawah {"}"}.</>}</p>}</Try>,
  },
  {
    name: "Cari yang pertama meleset",
    text: "Tulis dulu hasil yang kamu harapkan di tiap [iterasi], lalu bandingkan dengan tabel jejaknya. Baris pertama yang berbeda menunjukkan letak salahnya.",
    code: <Js code={"while (hari < lama) {\n  total = total + 5000;\n  hari = hari + 1;\n}"} />,
    rule: "Mulai dari atas. Yang di bawahnya sering cuma ikut salah.",
    Demo: () => <Try label="Tabungan 5000 sehari, 3 hari" options={[["mau", "Harapan"], ["nyata", "Tabel jejak"]]}>{(which) => <><p>Tabungan 5000 sehari, 3 hari:</p>{which === "mau" ? <p><b>5000, 10000, 15000</b></p> : <><p><b>5000, 10000</b>, lalu loop berhenti.</p><p>Yang meleset iterasi ketiga: ia tidak pernah jalan.</p></>}</>}</Try>,
  },
];

export const traceQuestions: Question[] = [
  { ask: "Berapa isi b di akhir program?", code: "let a = 2;\nlet b = 7;\na = b;\nb = a;", answer: "7", also: ["tujuh"], fact: "baris terakhir memakai isi a yang baru", card: 0 },
  { ask: "Berapa isi x di akhir program?", code: "let x = 10;\nwhile (x > 4) {\n  x = x - 3;\n}", answer: "4", also: ["empat"], fact: "10, 7, lalu 4", card: 1 },
  { ask: "Sesudah baris 3 selesai, syarat di baris berapa yang diperiksa?", code: "let x = 10;\nwhile (x > 4) {\n  x = x - 3;\n}", answer: "2", also: ["dua", "baris2", "barisdua"], fact: "program naik lagi ke syarat", card: 1 },
  { ask: "Berapa isi n sesudah loop selesai?", code: "let n = 1;\nlet t = 0;\nwhile (n <= 2) {\n  t = t + n;\n  n = n + 1;\n}", answer: "3", also: ["tiga"], fact: "n melewati batas dulu, baru loop berhenti", card: 1 },
];
