import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { shows } from "./Latih";
import { type Card, Try } from "./Teori";

export const typeCards: Card[] = [
  {
    name: "Teks pakai tanda kutip",
    text: "Tiap nilai punya [tipe]. Yang ditulis di dalam tanda kutip itu teks. Angka ditulis tanpa tanda kutip, jadi bisa dihitung.",
    code: <Js code={'let nama = "Dini";'} />,
    rule: "Tanda kutipnya tidak ikut tampil di layar. Kata tanpa tanda kutip dibaca sebagai nama variabel. Di kode orang, teks sering disebut string.",
    Demo: () => <Try label="Tipe nilainya" options={[["Angka.", "2"], ["Teks, walaupun isinya angka.", '"2"'], ["Teks.", '"Dini"'], ["Teks kosong. Tipenya teks, isinya belum ada.", '""']]}>{(type) => <p>{type}</p>}</Try>,
  },
  {
    name: "Dijumlahkan atau disambung",
    text: "Kalau kedua sisinya angka, + menjumlahkan. Kalau salah satunya teks, + menyambung, dan hasilnya teks.",
    code: <Js code={'console.log("Total " + 5000);'} />,
    rule: "+ dikerjakan dari kiri. Yang di dalam ( ) selalu duluan, dan * lebih dulu dari +.",
    Demo: shows("Yang tampil di layar", [["2 + 3", "5"], ['"2" + 3', "23"], ['"Total " + 2 + 3', "Total 23"], ['"Total " + (2 + 3)', "Total 5"]]),
  },
  {
    name: "Mengubah tipenya",
    text: <><code>Number</code> mengubah teks berisi angka jadi angka. <code>String</code> mengubah angka jadi teks.</>,
    code: <Js code={'console.log(Number("2") + 3);'} />,
    rule: <>Isi yang bukan angka tidak bisa diubah. Hasilnya <code>NaN</code>, singkatan dari <span lang="en">not a number</span>, artinya bukan angka.</>,
    Demo: shows("Yang tampil di layar", [['Number("2") + 3', "5"], ["String(2) + 3", "23"], ['Number("dua")', "NaN"]]),
  },
];

export const typeQuestions: Question[] = [
  { ask: "Apa yang tampil di layar?", code: 'console.log("3" + "4");', answer: "34", fact: "teks disambung, bukan dijumlahkan", card: 1 },
  { ask: "Isi pin itu angka atau teks?", code: 'let pin = "123";', answer: "teks", also: ["text", "string", "tulisan"], fact: "ada tanda kutipnya", card: 0 },
  { ask: "Tulis yang ditampilkan program ini.", code: 'console.log("a" + 1 + 2);', answer: "a12", fact: "dikerjakan dari kiri, jadi semuanya disambung", card: 1 },
  { ask: "Angka berapa yang tampil di layar?", code: 'console.log(Number("3") + 4);', answer: "7", also: ["tujuh"], fact: "diubah jadi angka dulu", card: 2 },
];
