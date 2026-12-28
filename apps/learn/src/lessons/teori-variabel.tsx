import { Box } from "../toys/Machine";
import { Tag } from "../toys/Code";
import { Left, Right, Sides } from "../toys/Sides";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const variableCards: Card[] = [
  {
    name: "Nama untuk nilai",
    text: "[Variabel] itu nama untuk satu nilai. Program mengingat nilainya, dan kamu memanggilnya lewat nama itu.",
    code: <><Tag>let</Tag> uang = 10000;</>,
    rule: <><code>let</code> dipakai sekali saja, waktu namanya dibuat. Angkanya ditulis tanpa titik.</>,
    Demo: () => <Try label="Isi variabel" options={[["10000", "let uang = 10000;"], ["500", "let uang = 500;"]]}>{(value) => <Box name="uang" value={Number(value)} />}</Try>,
  },
  {
    name: "Mengganti isinya",
    text: <Sides text="Yang di kanan tanda = dihitung dulu, memakai isi yang lama. Hasilnya baru masuk ke nama di kiri." />,
    code: <Sides text="uang = uang - 3000;" />,
    rule: <>Tanda = artinya “masukkan ke”. Bacanya dari belakang: <Right>uang dikurangi 3000</Right>, masukkan ke <Left>uang</Left>.</>,
    Demo: () => <Try label="Sebelum dan sesudah" options={[["10000", "Sebelum baris itu"], ["7000", "Sesudah baris itu"]]}>{(value) => <Box name="uang" value={Number(value)} touched={value === "7000"} />}</Try>,
  },
  {
    name: "Menampilkan isinya",
    text: <><code>console.log</code> menampilkan isi variabel di layar. Tanpa itu programnya tetap jalan, tapi tidak ada yang kelihatan.</>,
    code: <>console.log(uang);</>,
    rule: <>Namanya harus sama persis. <code>uang</code> dan <code>Uang</code> itu dua nama yang berbeda.</>,
    Demo: () => <Try label="Yang tampil" options={[["7000", "console.log(uang);"], ["uang", 'console.log("uang");']]}>{(shown) => <p>Di layar: <b>{shown}</b></p>}</Try>,
  },
];

export const variableQuestions: Question[] = [
  { ask: "Kata apa yang ditulis waktu membuat variabel?", answer: "let", fact: "membuat variabel", card: 0 },
  { ask: "Sesudah program ini jalan, berapa isi uang?", code: "let uang = 5;\nuang = 8;", answer: "8", fact: "isi baru menggantikan yang lama", card: 1 },
  { ask: "Sisi mana dari tanda = yang dihitung dulu, kiri atau kanan?", code: "uang = uang - 2;", sides: true, answer: "kanan", fact: "sisi yang dihitung dulu", card: 1 },
  { ask: "Berapa kali let ditulis untuk satu variabel?", answer: "1", also: ["sekali", "satu", "1x", "satukali", "1kali"], fact: "let untuk satu variabel", card: 0 },
];
