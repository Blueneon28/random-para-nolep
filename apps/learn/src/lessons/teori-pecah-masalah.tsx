import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const splitCards: Card[] = [
  {
    name: "Masuk dan kembali",
    text: <>Mulai dari dua pertanyaan: apa yang harus diketahui fungsi ini, dan apa yang dikembalikannya? Yang pertama jadi parameter, yang kedua jadi <code>return</code>.</>,
    code: <Js code="function cukup(harga, uang) {" />,
    rule: "Yang bisa berbeda tiap kali dipakai, jadikan parameter.",
    Demo: () => <Try label="Permintaan" options={[["Masuk: harga, uang. Kembali: angka.", "Berapa jajanan yang cukup?"], ["Masuk: harga, uang. Kembali: true atau false.", "Apakah uangnya cukup?"], ["Masuk: harga. Kembali: harga.", "Mana yang paling mahal?"]]}>{(shape) => <p>{shape}</p>}</Try>,
  },
  {
    name: "Contoh kecil dulu",
    text: "Tulis satu contoh yang kecil dan hitung hasilnya dengan tangan. Sesudah programnya jadi, hasilnya harus sama.",
    code: <Js code="cukup([3000, 5000, 8000], 5000)" />,
    rule: "Pilih contoh yang punya angka tepat di batasnya. Di situ salahnya sering bersembunyi.",
    Demo: () => <Try label="Contohnya" options={[["Dengan < hasilnya 1, dengan <= hasilnya 1. Salahnya tidak kelihatan.", "3000 dan 8000"], ["Dengan < hasilnya 1, dengan <= hasilnya 2. Salahnya kelihatan.", "3000, 5000 dan 8000"]]}>{(told) => <p>{told}</p>}</Try>,
  },
  {
    name: "Satu langkah, satu kalimat",
    text: "Tulis langkahnya dengan kalimat biasa sampai tiap kalimat gampang jadi kode. Urutan langkah yang jelas untuk menyelesaikan satu masalah disebut [algoritma].",
    code: <Js code="if (harga[i] <= uang) { jumlah = jumlah + 1; }" />,
    rule: "Kalau satu kalimat masih susah ditulis, pecah lagi.",
    Demo: () => <Try label="Langkahnya" options={[["let jumlah = 0;", "Mulai hitungan dari 0"], ["for (let i = 0; i < harga.length; i++) {", "Lihat tiap harga"], ["if (harga[i] <= uang) { jumlah = jumlah + 1; }", "Kalau uangnya cukup, tambah 1"], ["return jumlah;", "Kembalikan hitungannya"]]}>{(line) => <p><b>{line}</b></p>}</Try>,
  },
];

export const splitQuestions: Question[] = [
  { ask: "Berapa nilai yang harus dikirim waktu memanggil fungsi ini?", code: "function ongkos(jarak, berat) {\n  return jarak * 1000 + berat * 500;\n}", answer: "2", also: ["dua"], fact: "satu untuk tiap parameter", card: 0 },
  { ask: "Angka berapa yang tampil di layar?", code: "let nilai = [5, 9, 5, 2];\nlet jumlah = 0;\nfor (let i = 0; i < nilai.length; i++) {\n  if (nilai[i] <= 5) { jumlah = jumlah + 1; }\n}\nconsole.log(jumlah);", answer: "3", also: ["tiga"], fact: "yang tepat di batas ikut dihitung", card: 1 },
  { ask: "Berapa isi paling yang tampil di layar?", code: "let nilai = [4, 9, 6];\nlet paling = nilai[0];\nfor (let i = 1; i < nilai.length; i++) {\n  if (nilai[i] > paling) { paling = nilai[i]; }\n}\nconsole.log(paling);", answer: "9", also: ["sembilan"], fact: "yang paling besar sejauh ini", card: 2 },
  { ask: "Apa sebutan urutan langkah yang jelas untuk menyelesaikan satu masalah?", answer: "algoritma", also: ["algorithm", "algoritme"], fact: "langkah untuk menyelesaikan masalah", card: 2 },
];
