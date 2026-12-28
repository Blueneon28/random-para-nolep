import { Js } from "../toys/Program";
import { After, Pointing } from "./bantu";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const NUMBER = "let a = 5;\nlet b = a;", ONE = "let dini = { skor: 5 };\nlet raka = dini;", TWO = "let dini = { skor: 5 };\nlet raka = { skor: dini.skor };", LIST = 'let dini = ["Kopi"];\nlet raka = [];';

export const referenceCards: Card[] = [
  {
    name: "Angka disalin",
    text: "Kalau isinya angka, tanda = menyalin angkanya. Sesudah itu dua nama punya nilainya masing-masing, seperti dua kotak dengan dua alamat.",
    code: <Js code={`${NUMBER}\nb = 8;\nconsole.log(a);`} />,
    rule: "Teks, true dan false juga begitu.",
    Demo: () => <Try label="Isi a dan b" options={[[NUMBER, "let b = a;"], [`${NUMBER}\nb = 8;`, "b = 8;"]]}>{(code) => <After code={code} />}</Try>,
  },
  {
    name: "Array dan objek ditunjuk",
    text: "Kalau isinya array atau objek, yang disimpan di sebuah nama cuma penunjuknya. Penunjuk itu disebut [referensi]. Tanda = menyalin referensinya, jadi dua nama sampai ke tempat yang sama.",
    code: <Js code="let raka = dini;" />,
    rule: "Hitung berapa kali [ ] atau { } ditulis. Tanda = saja tidak membuat array atau objek baru.",
    Demo: () => <Try label="Yang terjadi" options={[[ONE, "let raka = dini;"], [`${ONE}\nraka.skor = 9;`, "raka.skor = 9;"], [`${ONE}\nraka = { skor: 9 };`, "raka = { skor: 9 };"]]}>{(code) => <Pointing code={code} />}</Try>,
  },
  {
    name: "Membuat salinan sungguhan",
    text: "Mau yang benar-benar terpisah? Buat objek atau array baru, lalu isi dari yang lama.",
    code: <Js code="let raka = { skor: dini.skor };" />,
    rule: "Yang disalin dini.skor, yaitu angkanya. Karena itu dua objeknya berdiri sendiri.",
    Demo: () => <Try label="Baris 2" options={[[ONE, "let raka = dini;"], [TWO, "let raka = { skor: dini.skor };"], [LIST, "let raka = [];"]]}>{(code) => code === LIST ? <Pointing code={code} />
      : <><Pointing code={`${code}\nraka.skor = 9;`} /><p>Sesudah raka.skor = 9; skor dini: <b>{code === ONE ? 9 : 5}</b></p></>}</Try>,
  },
];

export const referenceQuestions: Question[] = [
  { ask: "Angka berapa yang tampil di layar?", code: "let a = 4;\nlet b = a;\nb = 7;\nconsole.log(a);", answer: "4", also: ["empat"], fact: "angka yang disalin berdiri sendiri", card: 0 },
  { ask: "Berapa skor yang tampil di layar?", code: "let a = { skor: 5 };\nlet b = a;\nb.skor = 8;\nconsole.log(a.skor);", answer: "8", also: ["delapan"], fact: "satu objek dengan dua nama", card: 1 },
  { ask: "Berapa umur yang tampil di layar?", code: "let a = { umur: 3 };\nlet b = { umur: a.umur };\nb.umur = 6;\nconsole.log(a.umur);", answer: "3", also: ["tiga"], fact: "objek baru yang diisi dari yang lama", card: 2 },
  { ask: "Ada berapa array sesudah program ini jalan?", code: 'let dini = ["Kopi"];\nlet raka = dini;', answer: "1", also: ["satu"], fact: "tanda = tidak membuat array baru", card: 1 },
];
