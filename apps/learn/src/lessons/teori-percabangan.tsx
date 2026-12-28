import { Istilah } from "../Istilah";
import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { says } from "./Latih";
import type { Card } from "./Teori";

export const branchCards: Card[] = [
  {
    name: "if dan else",
    text: <><code>if</code> memeriksa syarat di dalam ( ). Kalau true, isi {"{ }"} miliknya jalan. Kalau false, isi {"{ }"} milik <code>else</code> yang jalan. Memilih seperti ini disebut <Istilah word="percabangan" />.</>,
    code: <Js code={'if (uang >= 12000) {\n  console.log("Beli es buah");\n} else {\n  console.log("Beli es teh");\n}'} />,
    rule: "else tidak punya syarat. Ia menangkap semua yang tersisa.",
    Demo: says("Isi uang", [["10000", "10000 >= 12000 itu false. Yang jalan isi else."], ["12000", "12000 >= 12000 itu true. Yang jalan isi if."]]),
  },
  {
    name: "Cabang pertama yang true",
    text: <><code>else if</code> menambah syarat lain. Program memeriksa dari atas, menjalankan cabang pertama yang syaratnya true, lalu melewati sisanya.</>,
    code: <Js code={'if (poin >= 100) {\n  console.log("emas");\n} else if (poin >= 50) {\n  console.log("perak");\n} else {\n  console.log("coba lagi");\n}'} />,
    rule: "Taruh syarat yang paling ketat di atas. Kalau poin >= 50 diperiksa duluan, poin 120 dapat perak.",
    Demo: says("Isi poin", [["120", "emas. Syarat berikutnya tidak diperiksa."], ["60", "perak. Syarat pertama false, yang kedua true."], ["20", "coba lagi. Dua-duanya false."]]),
  },
  {
    name: "Boleh tanpa else",
    text: <>Tanpa <code>else</code>, syarat yang false membuat isi {"{ }"} dilewati, lalu program lanjut ke bawahnya.</>,
    code: <Js code={'if (uang < 5000) { console.log("Hemat, ya"); }'} />,
    rule: "Isinya boleh beberapa baris, juga yang mengganti isi variabel. Dua if yang terpisah diperiksa dua-duanya.",
    Demo: says("Isi uang", [["3000", "Di layar: Hemat, ya"], ["9000", "Tidak ada yang tampil dari baris ini."]]),
  },
];

export const branchQuestions: Question[] = [
  { ask: "Huruf apa yang tampil di layar?", code: 'let n = 5;\nif (n > 8) {\n  console.log("a");\n} else {\n  console.log("b");\n}', answer: "b", fact: "syaratnya false, jadi isi else yang jalan", card: 0 },
  { ask: "Tulis huruf yang ditampilkan program ini.", code: 'let n = 9;\nif (n > 3) {\n  console.log("a");\n} else if (n > 5) {\n  console.log("b");\n}', answer: "a", fact: "cabang pertama yang true, sisanya dilewati", card: 1 },
  { ask: "Berapa huruf yang tampil di layar?", code: 'let n = 2;\nif (n === 3) {\n  console.log("a");\n}\nconsole.log("b");\nconsole.log("c");', answer: "2", also: ["dua", "2huruf", "duahuruf"], fact: "isi if dilewati, b dan c tetap tampil", card: 2 },
  { ask: "Angka berapa yang tampil di layar?", code: "let n = 12;\nif (n > 5) {\n  n = n - 4;\n}\nif (n > 5) {\n  n = n - 4;\n}\nconsole.log(n);", answer: "4", also: ["empat"], fact: "dua if terpisah diperiksa dua-duanya", card: 2 },
];
