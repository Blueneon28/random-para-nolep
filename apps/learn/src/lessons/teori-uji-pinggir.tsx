import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { says } from "./Latih";
import type { Card } from "./Teori";

export const edgeCards: Card[] = [
  {
    name: "Coba pinggirnya",
    text: "Bug sering bersembunyi di nilai paling pinggir: kosong, cuma satu, nol, atau pas di batas. Nilai seperti ini namanya edge case.",
    code: <Js code="bayar(20000)" />,
    rule: "Ada batas di aturannya? Coba tepat di batas, satu sebelum, dan satu sesudahnya.",
    Demo: says("Aturan: 20000 atau lebih dipotong 2000. Kodenya memakai >", [["15000", "15000. Benar."], ["20000", "20000. Harusnya 18000."], ["30000", "28000. Benar."]]),
  },
  {
    name: "Tentukan jawabannya dulu",
    text: "Sebelum menjalankan, tulis dulu hasil yang benar menurut aturannya. Kalau tidak, hasil yang salah gampang dianggap wajar.",
    code: <Js code="console.log(terakhir([]));" />,
    rule: "Hasil yang benar datang dari aturan, bukan dari programnya.",
    Demo: says("Pesanan terakhir dari array kosong", [["Tanpa rencana", "undefined. Hmm, mungkin memang begitu?"], ["Dengan rencana", "Harusnya “kosong”, tapi tampil undefined. Berarti salah."]]),
  },
  {
    name: "Yang perlu dicoba",
    text: "Untuk array: kosong, satu isi, lalu beberapa isi. Untuk angka: 0, pas di batas, dan yang paling besar yang mungkin dikirim.",
    code: <Js code="terakhir([])" />,
    rule: "Satu contoh biasa ditambah semua pinggirnya lebih berguna daripada sepuluh contoh biasa.",
    Demo: says("Yang dikirim", [['["teh", "kopi"]', "Biasa."], ['["teh"]', "Pinggir: cuma satu."], ["[]", "Pinggir: kosong."]]),
  },
];

export const edgeQuestions: Question[] = [
  { ask: "Aturannya umur 12 atau lebih bayar 5000. Umur berapa yang hasilnya salah?", code: "function tiket(umur) {\n  if (umur > 12) {\n    return 5000;\n  }\n  return 3000;\n}", answer: "12", also: ["duabelas", "12tahun", "umur12", "umurduabelas"], fact: "pas di batas", card: 0 },
  { ask: "Apa yang tampil di layar?", code: "let a = [];\nconsole.log(a[0]);", answer: "undefined", fact: "array kosong tidak punya isi", card: 2 },
  { ask: "Berapa kali hai tampil di layar?", code: 'let a = [];\nfor (let i = 0; i < a.length; i++) {\n  console.log("hai");\n}', answer: "0", also: ["nol", "0kali", "nolkali", "0x", "tidakpernah"], fact: "loop di array kosong tidak pernah jalan", card: 2 },
];
