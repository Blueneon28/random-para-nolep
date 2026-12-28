import { Js } from "../toys/Program";
import { Sides } from "../toys/Sides";
import { After } from "./bantu";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const THREE = 'let belanja = ["beras", "telur", "gula"];', APART = 'let barang1 = "beras";\nlet barang2 = "telur";\nlet barang3 = "gula";';

export const arrayCards: Card[] = [
  {
    name: "Satu nama, banyak isi",
    text: "[Array] menyimpan banyak nilai di satu nama, berurutan. Isinya ditulis di dalam kurung siku dan dipisah koma.",
    code: <Js code={THREE} />,
    rule: "Barangnya bertambah? Namanya tetap satu.",
    Demo: () => <Try label="Cara menyimpan" options={[[APART, "Tiga variabel"], [THREE, "Satu array"]]}>{(code) => <After code={code} />}</Try>,
  },
  {
    name: "Nomornya mulai dari 0",
    text: "Nomor tiap isi disebut [indeks]. Yang paling depan 0, karena indeks menghitung berapa langkah dari depan. Lewat indeks, satu isi bisa diambil atau diganti.",
    code: <Sides text={'belanja[1] = "kopi";'} />,
    rule: "belanja[1] itu barang kedua. Dari depan, maju satu langkah.",
    Demo: () => <Try label="Sebelum dan sesudah" options={[[THREE, "Sebelum baris itu"], [`${THREE}\nbelanja[1] = "kopi";`, "Sesudah baris itu"]]}>{(code) => <After code={code} />}</Try>,
  },
  {
    name: "Menambah dan menghitung",
    text: <><code>push</code> menaruh isi baru di ujung belakang. <code>length</code> memberi tahu jumlah isinya.</>,
    code: <Js code={'belanja.push("teh");'} />,
    rule: <><code>length</code> itu jumlah isi. Indeks terakhirnya selalu satu kurang dari itu.</>,
    Demo: () => <Try label="Isi belanja" options={[[THREE, "Sebelum push"], [`${THREE}\nbelanja.push("teh");`, "Sesudah push"]]}>{(code) => <><After code={code} /><p>belanja.length: <b>{code === THREE ? 3 : 4}</b></p></>}</Try>,
  },
  {
    name: "Semua isi kebagian",
    text: "Pakai [loop] untuk mengunjungi semua isi. Nilai i naik satu tiap [iterasi], jadi i bisa dipakai sebagai indeks.",
    code: <Js code={"for (let i = 0; i < belanja.length; i++) {\n  console.log(i);\n}"} />,
    rule: "Pakai <, bukan <=. Kalau length-nya 3, indeks terakhirnya 2.",
    Demo: () => <Try label="Isi i" options={[["beras", "i = 0"], ["telur", "i = 1"], ["gula", "i = 2"]]}>{(item) => <p>belanja[{["beras", "telur", "gula"].indexOf(item)}] itu <b>{item}</b></p>}</Try>,
  },
];

const PETS = 'let hewan = ["kucing", "ayam", "ikan"];';
export const arrayQuestions: Question[] = [
  { ask: "Apa yang tampil di layar?", code: `${PETS}\nconsole.log(hewan[0]);`, answer: "kucing", fact: "isi di indeks 0", card: 1 },
  { ask: "hewan.length menghasilkan angka berapa?", code: PETS, answer: "3", also: ["tiga"], fact: "jumlah isi array itu", card: 2 },
  { ask: "Indeks berapa yang menunjuk ikan?", code: PETS, answer: "2", also: ["dua", "hewan[2]"], fact: "indeks isi ketiga", card: 1 },
  { ask: "Kata apa di kode yang menambah isi di ujung belakang array?", answer: "push", also: [".push", "push()", ".push()", "push(", "hewan.push", "belanja.push"], fact: "menambah isi di belakang", card: 2 },
];
