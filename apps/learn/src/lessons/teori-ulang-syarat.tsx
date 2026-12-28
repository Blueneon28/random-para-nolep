import { Istilah } from "../Istilah";
import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const whileCards: Card[] = [
  {
    name: "Diulang selama true",
    text: <><code>while</code> memeriksa syaratnya dulu. Kalau true, isi {"{\u00a0}"} dijalankan sekali, lalu program naik lagi ke syarat. Satu kali jalan itu disebut <Istilah word="iterasi" />.</>,
    code: <Js code={"while (tabungan < 12000) {\n  tabungan = tabungan + 5000;\n}"} />,
    rule: "Syarat diperiksa sebelum tiap iterasi. Kalau dari awal sudah false, isinya tidak pernah jalan.",
    Demo: () => <Try label="Isi tabungan" options={[["10000", "10000"], ["15000", "15000"]]}>{(value) => (
      <p>{value === "10000" ? <><b>10000 &lt; 12000 itu true.</b> Isi {"{\u00a0}"} dijalankan lagi.</> : <><b>15000 &lt; 12000 itu false.</b> Program lanjut ke bawah {"}"}.</>}</p>
    )}</Try>,
  },
  {
    name: "Harus ada yang berubah",
    text: "Isi loop harus mengubah nilai yang dipakai syaratnya, sampai syarat itu jadi false. Kalau tidak, loop-nya tidak pernah berhenti. Namanya infinite loop.",
    code: <Js code="ikan = ikan - 2;" />,
    rule: "Sebelum menjalankan, tunjuk baris yang nanti membuat syaratnya false.",
    Demo: () => <Try label="Isi ikan, dengan syarat ikan > 0" options={[["kurang", "ikan = ikan - 2;"], ["tambah", "ikan = ikan + 2;"]]}>{(way) => (
      <><p>Syaratnya ikan &gt; 0.</p><p>{way === "kurang" ? <><b>6, 4, 2, 0.</b> Berhenti.</> : <><b>6, 8, 10, 12, dan seterusnya.</b> Tidak berhenti.</>}</p></>
    )}</Try>,
  },
  {
    name: "for, kalau jumlahnya sudah diketahui",
    text: <><code>for</code> mengumpulkan tiga hal di satu baris: nilai awal, syarat, dan yang dilakukan sesudah tiap iterasi. <code>i++</code> artinya i ditambah 1.</>,
    code: <Js code={"for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}"} />,
    rule: "Sudah tahu berapa kali? Pakai for. Cuma tahu kapan harus berhenti? Pakai while.",
    Demo: () => <Try label="Kapan bagian ini jalan" options={[["awal", "let i = 1"], ["syarat", "i <= 3"], ["naik", "i++"]]}>{(part) => (
      <p>{part === "awal" ? "Sekali saja, paling awal." : part === "syarat" ? "Sebelum tiap iterasi. Kalau false, loop selesai." : "Sesudah tiap iterasi. i jadi 2, 3, lalu 4."}</p>
    )}</Try>,
  },
];

export const whileQuestions: Question[] = [
  { ask: "Sesudah program ini jalan, berapa isi n?", code: "let n = 1;\nwhile (n < 10) {\n  n = n * 2;\n}", answer: "16", fact: "isi n waktu syaratnya jadi false", card: 0 },
  { ask: "Berapa kali n = n + 1 dijalankan?", code: "let n = 5;\nwhile (n < 3) {\n  n = n + 1;\n}", answer: "0", also: ["nol", "0kali", "nolkali", "0x", "tidakpernah"], fact: "dari awal syaratnya sudah false", card: 0 },
  { ask: "Berapa kali hai tampil di layar?", code: "for (let i = 1; i <= 4; i++) {\n  console.log(\"hai\");\n}", answer: "4", also: ["empat", "4kali", "4x", "empatkali"], fact: "dari 1 sampai 4, termasuk 4", card: 2 },
  { ask: "Apakah loop ini bisa berhenti sendiri, ya atau tidak?", code: "let n = 3;\nwhile (n > 0) {\n  n = n + 1;\n}", answer: "tidak", also: ["nggak", "enggak", "gak", "ga", "ngga", "engga", "tak"], fact: "nilainya menjauh dari batas", card: 1 },
];
