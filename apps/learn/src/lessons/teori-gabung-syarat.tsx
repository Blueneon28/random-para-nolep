import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { shows } from "./Latih";
import type { Card } from "./Teori";

export const joinCards: Card[] = [
  {
    name: "&& artinya dan",
    text: <>Tiap hal yang harus dipenuhi disebut syarat. <code>&&</code> menggabungkan dua syarat, dan hasilnya true cuma kalau dua-duanya true.</>,
    code: <Js code="console.log(umur >= 7 && umur <= 12);" />,
    rule: "Tulis perbandingan yang lengkap di kedua sisi. Nama variabelnya ditulis lagi.",
    Demo: shows("Hasil &&", [["true && true", "true"], ["true && false", "false"], ["false && false", "false"]]),
  },
  {
    name: "|| artinya atau",
    text: <>Hasil <code>||</code> true kalau paling sedikit satu sisinya true. Kalau dua-duanya true, hasilnya juga true.</>,
    code: <Js code={'console.log(hari === "Sabtu" || hari === "Minggu");'} />,
    rule: "Kalau && dan || dicampur, bungkus yang harus digabung dulu dengan ( ).",
    Demo: shows("Hasil ||", [["true || true", "true"], ["true || false", "true"], ["false || false", "false"]]),
  },
  {
    name: "! artinya bukan",
    text: <><code>!</code> membalik jawaban. true jadi false, dan false jadi true.</>,
    code: <Js code="console.log(!hujan);" />,
    rule: "! ditulis tepat di depan yang dibalik. Untuk membalik perbandingan, bungkus dulu dengan ( ).",
    Demo: shows("Hasil !", [["!true", "false"], ["!false", "true"], ["!(5 > 3)", "false"]]),
  },
];

export const joinQuestions: Question[] = [
  { ask: "Apa yang tampil di layar?", code: "console.log(true || true);", answer: "true", fact: "dua-duanya true juga boleh", card: 1 },
  { ask: "Tulis yang ditampilkan program ini.", code: "console.log(!(5 > 2));", answer: "false", fact: "true yang dibalik", card: 2 },
  { ask: "n diisi bilangan bulat. Berapa isi n paling besar yang masih menampilkan true?", code: "let n = 4;\nconsole.log(n >= 3 && n < 6);", answer: "5", also: ["lima"], fact: "kedua syarat harus true, dan 6 < 6 itu false", card: 0 },
  { ask: "Tulis tanda untuk “dan” di antara dua syarat.", answer: "&&", fact: "menggabungkan dua syarat yang wajib", card: 0 },
];
