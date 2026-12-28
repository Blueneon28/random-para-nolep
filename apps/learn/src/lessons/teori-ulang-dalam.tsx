import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const Rows = ({ rows, seats }: { rows: number; seats: number }) => <p><Js code={Array(rows).fill("o".repeat(seats)).join("\n")} /></p>;

export const nestedCards: Card[] = [
  {
    name: "Yang dalam diselesaikan dulu",
    text: "Isi loop luar dijalankan utuh di tiap iterasi, termasuk loop di dalamnya. Loop dalam mulai lagi dari nilai awalnya.",
    code: <Js code={"for (let meja = 1; meja <= 2; meja++) {\n  for (let kursi = 1; kursi <= 3; kursi++) {\n    console.log(meja + \"-\" + kursi);\n  }\n}"} />,
    rule: "Loop luar baru maju sesudah loop dalam selesai.",
    Demo: () => <Try label="Isi meja dan kursi" options={[["1", "Meja 1"], ["2", "Meja 2"]]}>{(table) => <p>Di layar: <b>{[1, 2, 3].map((seat) => `${table}-${seat}`).join(", ")}</b></p>}</Try>,
  },
  {
    name: "Jumlahnya dikalikan",
    text: "Kalau loop luar 3 iterasi dan loop dalam 4 iterasi, isi loop dalam jalan 3 kali 4, yaitu 12 kali.",
    code: <Js code="3 * 4" />,
    rule: "Loop luar untuk deretnya, loop dalam untuk isi tiap deret.",
    Demo: () => <Try label="Ukuran" options={[["3x4", "3 deret, 4 kursi"], ["2x5", "2 deret, 5 kursi"]]}>{(size) => size === "3x4" ? <><Rows rows={3} seats={4} /><p><b>12 kursi</b></p></> : <><Rows rows={2} seats={5} /><p><b>10 kursi</b></p></>}</Try>,
  },
  {
    name: "Letak menentukan berapa kali",
    text: <>Baris kode yang sama bisa jalan sekali, beberapa kali, atau berkali-kali. Yang menentukan ada di dalam {"{\u00a0}"} yang mana.</>,
    code: <Js code="console.log(isi);" />,
    rule: "Tanya dulu: ini untuk tiap kursi, tiap deret, atau sekali saja?",
    Demo: () => <Try label="Letaknya, dengan 3 deret dan 4 kursi" options={[["12", "Di dalam loop dalam"], ["3", "Di loop luar, di bawah loop dalam"], ["1", "Di bawah kedua loop"]]}>{(times) => <><p>Dengan 3 deret dan 4 kursi:</p><p><b>Jalan {times} kali.</b></p></>}</Try>,
  },
];

export const nestedQuestions: Question[] = [
  { ask: "Angka berapa yang tampil di layar?", code: "let n = 0;\nfor (let i = 1; i <= 2; i++) {\n  for (let j = 1; j <= 5; j++) {\n    n = n + 1;\n  }\n}\nconsole.log(n);", answer: "10", also: ["sepuluh"], fact: "2 kali 5", card: 1 },
  { ask: "Berapa kali huruf b tampil di layar?", code: "for (let i = 1; i <= 4; i++) {\n  for (let j = 1; j <= 2; j++) {\n    console.log(\"a\");\n  }\n  console.log(\"b\");\n}", answer: "4", also: ["empat", "4kali", "4x", "empatkali"], fact: "sekali untuk tiap iterasi loop luar", card: 2 },
  { ask: "Apa yang tampil tepat sesudah 1-2?", code: "for (let i = 1; i <= 3; i++) {\n  for (let j = 1; j <= 2; j++) {\n    console.log(i + \"-\" + j);\n  }\n}", answer: "2-1", fact: "loop dalam mulai lagi dari 1", card: 0 },
];
