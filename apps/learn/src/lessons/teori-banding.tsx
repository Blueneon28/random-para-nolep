import { Istilah } from "../Istilah";
import { Box } from "../toys/Machine";
import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { shows } from "./Latih";
import { type Card, Try } from "./Teori";

export const compareCards: Card[] = [
  {
    name: "true atau false",
    text: <>Hasil perbandingan selalu true atau false. Tipe untuk dua nilai itu disebut <Istilah word="boolean" />.</>,
    code: <Js code="let cukup = uang >= 12000;" />,
    rule: "true dan false ditulis tanpa tanda kutip, huruf kecil semua. Hasilnya bisa disimpan di variabel, seperti angka.",
    Demo: () => <Try label="Isi cukup, kalau uangnya" options={[["10000", "uang 10000"], ["12000", "uang 12000"], ["15000", "uang 15000"]]}>{(money) => <Box name="cukup" value={Number(money) >= 12000} />}</Try>,
  },
  {
    name: "Yang pas dihitung atau tidak",
    text: <><code>{"<"}</code> artinya kurang dari, dan <code>{">"}</code> artinya lebih dari. Tambahkan = di belakangnya kalau nilai yang sama juga dihitung.</>,
    code: <Js code="console.log(5 <= 5);" />,
    rule: "Urutannya >= dan <=, dengan = di belakang. Hitungan di kedua sisi dikerjakan dulu, baru dibandingkan.",
    Demo: shows("Kalau nilainya sama", [["5 < 5", "false"], ["5 <= 5", "true"], ["5 > 5", "false"], ["5 >= 5", "true"]]),
  },
  {
    name: "Mengisi atau menanyakan",
    text: <>Satu tanda = mengisi variabel. Tiga tanda, <code>===</code>, menanyakan apakah dua nilai sama, termasuk tipenya.</>,
    code: <Js code="console.log(skor === 10);" />,
    rule: "Menanyakan tidak mengubah isi variabelnya. Teks juga bisa dibandingkan, dan huruf besar kecilnya dibedakan.",
    Demo: () => <Try label="Artinya" options={[["Isi skor diganti jadi 10.", "skor = 10;"], ["Apakah isi skor 10? Hasilnya true atau false.", "skor === 10"], ["false. Yang kiri teks, yang kanan angka.", '"10" === 10'], ["true. Teksnya sama persis.", '"Raka" === "Raka"']]}>{(means) => <p>{means}</p>}</Try>,
  },
];

export const compareQuestions: Question[] = [
  { ask: "Apa yang tampil di layar?", code: "console.log(7 >= 7);", answer: "true", fact: "yang sama juga dihitung", card: 1 },
  { ask: "Tulis yang ditampilkan program ini.", code: 'console.log("5" === 5);', answer: "false", fact: "teks dan angka beda tipe", card: 2 },
  { ask: "Berapa isi x di akhir program?", code: "let x = 3;\nlet sama = x === 8;", answer: "3", also: ["tiga"], fact: "menanyakan tidak mengubah isinya", card: 2 },
  { ask: "Apa nama tipe untuk true dan false?", answer: "boolean", also: ["bool"], fact: "tipe untuk true dan false", card: 0 },
];
