import { Js } from "../toys/Program";
import { Sides } from "../toys/Sides";
import { After } from "./bantu";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const MOCI = 'let moci = { nama: "Moci", umur: 3, berat: 5 };', CATS = 'let kucing = [{ nama: "Moci", umur: 3 }, { nama: "Oyen", umur: 2 }];';

/** Where three buttons beside each other may break on a phone, so no name is cut in two. */
const BREAK = "\u200b";

export const objectCards: Card[] = [
  {
    name: "Tiap nilai punya nama",
    text: "[Objek] mengumpulkan beberapa nilai tentang satu hal, ditulis di dalam kurung kurawal. Tiap pasang nama dan nilai di dalamnya disebut [properti].",
    code: <Js code={MOCI} />,
    rule: "Nama dan nilainya dipisah titik dua. Antar properti dipisah koma.",
    Demo: () => <Try label="Cara menyimpan" options={[["array", "Array"], ["objek", "Objek"]]}>{(way) => way === "array" ? <><After code={'let moci = ["Moci", 3, 5];'} /><p>3 itu umur atau berat?</p></> : <After code={MOCI} />}</Try>,
  },
  {
    name: "Titik memilih satu",
    text: "Tulis nama objeknya, titik, lalu nama propertinya. Dengan cara yang sama isinya bisa diganti. Properti lain tetap.",
    code: <Sides text="moci.umur = 4;" />,
    rule: "Isi array dipilih lewat indeks. Isi objek dipilih lewat nama.",
    Demo: () => <Try label="Sebelum dan sesudah" options={[[MOCI, "Sebelum baris itu"], [`${MOCI}\nmoci.umur = 4;`, "Sesudah baris itu"]]}>{(code) => <After code={code} />}</Try>,
  },
  {
    name: "Array berisi objek",
    text: "Isi array boleh objek. Pilih dulu objeknya lewat indeks, lalu propertinya lewat titik.",
    code: <Js code="kucing[1].nama" />,
    rule: "Bacanya dari kiri: array kucing, isi di indeks 1, lalu namanya.",
    Demo: () => <Try label="Yang terpilih" options={[["Moci", `kucing[0]${BREAK}.nama`], ["Oyen", `kucing[1]${BREAK}.nama`], ["2", `kucing[1]${BREAK}.umur`]]}>{(value) => <><After code={CATS} /><p>Yang terpilih: <b>{value}</b></p></>}</Try>,
  },
];

export const objectQuestions: Question[] = [
  { ask: "Apa yang tampil di layar?", code: 'let buku = { judul: "Hujan", halaman: 40 };\nbuku.halaman = 52;\nconsole.log(buku.judul);', answer: "hujan", fact: "properti yang tidak disebut tetap", card: 1 },
  { ask: "Berapa isi buku.halaman sesudah program ini jalan?", code: 'let buku = { judul: "Hujan", halaman: 40 };\nbuku.halaman = 52;', answer: "52", fact: "isi baru sesudah properti diganti", card: 1 },
  { ask: "Judul apa yang tampil di layar?", code: 'let rak = [{ judul: "Hujan" }, { judul: "Laut" }];\nconsole.log(rak[1].judul);', answer: "laut", fact: "judul milik objek di indeks 1", card: 2 },
  { ask: "Tanda apa yang ditulis di antara nama objek dan nama propertinya, supaya satu isinya terpilih?", answer: "titik", also: ["."], fact: "tanda di antara nama objek dan propertinya", card: 1 },
];
