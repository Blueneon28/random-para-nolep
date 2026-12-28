import { Js } from "../toys/Program";
import { looksOf, WAYS } from "./cara-hitung";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";
import css from "./hitung-langkah.module.css";

const FULL = looksOf("Selection sort", 2000);
/** One scale for every bar, so any two may be compared. The two million of sorting leave the others hardly any width, and that is the lesson. */
const Growth = ({ cards }: { cards: number }) => <>
  <ul className={css.growth}>{WAYS.map((way) => <li key={way}><span>{way}<b>{looksOf(way, cards)}</b></span><i style={{ backgroundSize: `max(3px, ${(looksOf(way, cards) / FULL) * 100}%) 100%` }} /></li>)}</ul>
  <p>Skalanya sama untuk semua. Balok penuh itu {FULL} langkah.</p>
</>;

export const growthCards: Card[] = [
  {
    name: "Hitung langkah, bukan detik",
    text: "Detiknya berbeda di tiap HP. Banyaknya langkah tidak, jadi itu yang dibandingkan.",
    code: <Js code="langkah = langkah + 1;" />,
    rule: "Hitung keadaan yang paling banyak langkahnya, misalnya waktu yang dicari ada di paling belakang.",
    Demo: () => <Try label="Mencari satu per satu di 100 kartu" options={[["1 langkah.", "Ada di depan"], ["50 langkah.", "Di tengah, kartu ke-50"], ["100 langkah. Ini yang dipakai untuk membandingkan.", "Paling belakang"]]}>{(told) => <p>Mencari satu per satu di 100 kartu: <b>{told}</b></p>}</Try>,
  },
  {
    name: "Lihat pertumbuhannya",
    text: "Tanyakan satu hal: kalau datanya dua kali lipat, langkahnya jadi berapa? Pola pertumbuhan ini disebut [kompleksitas].",
    code: <>{"Dari 100 jadi 200 kartu:\nBinary search: 7 jadi 8\nSatu per satu: 100 jadi 200\nSelection sort: 4950 jadi 19900"}</>,
    rule: "Dua kali data: tambah 1, dua kali lipat, atau empat kali lipat.",
    Demo: () => <Try label="Banyaknya kartu" options={["100", "200", "1000", "2000"].map((cards) => [cards, `${cards} kartu`])}>{(cards) => <Growth cards={Number(cards)} />}</Try>,
  },
  {
    name: "Nama pendeknya",
    text: "Pola itu punya tulisan pendek. n berarti banyaknya data. O(n) berarti langkahnya bertambah sebanding dengan n. log n itu berapa kali n bisa dibagi dua sampai tinggal 1. Bacanya: O n, O log n, O n kuadrat.",
    code: "O(log n)   O(n)   O(n²)",
    rule: "n² itu n × n. Selection sort di 1000 kartu butuh 499500 langkah, sekitar setengah dari 1000 × 1000. Setengahnya tidak ditulis, karena polanya tetap sama.",
    Demo: () => <Try label="Tulisannya" options={[["Binary search. Data dua kali lipat, langkah tambah 1.", "O(log n)"], ["Satu per satu. Data dua kali lipat, langkah dua kali lipat.", "O(n)"], ["Selection sort. Data dua kali lipat, langkah sekitar empat kali lipat.", "O(n²)"]]}>{(told) => <p>{told}</p>}</Try>,
  },
];

export const growthQuestions: Question[] = [
  { ask: "Berapa isi langkah yang tampil di layar?", code: "let langkah = 0;\nfor (let i = 0; i < 7; i++) {\n  langkah = langkah + 1;\n}\nconsole.log(langkah);", answer: "7", also: ["tujuh", "7langkah", "tujuhlangkah"], fact: "satu langkah tiap iterasi", card: 0 },
  { ask: "Binary search di 1000 kartu butuh paling banyak 10 langkah. Kalau kartunya 2000, paling banyak berapa langkah?", answer: "11", also: ["sebelas", "11langkah", "sebelaslangkah"], fact: "data dua kali lipat, tambah 1 langkah", card: 1 },
  { ask: "n dari 10 jadi 20. Langkah program ini jadi berapa kali lipat?", code: "let n = 10;\nlet langkah = 0;\nfor (let i = 0; i < n; i++) {\n  langkah = langkah + n;\n}\nconsole.log(langkah);", answer: "4", also: ["empat", "4x", "4kali", "4kalilipat", "empatkali", "empatkalilipat"], fact: "iterasinya dua kali, dan tiap iterasi juga dua kali", card: 1 },
  { ask: "Mencari satu per satu di n kartu ditulis O(…). Isi titik-titiknya.", answer: "n", also: ["o(n)", "(n)"], fact: "langkahnya sebanding dengan banyaknya data", card: 2 },
];
