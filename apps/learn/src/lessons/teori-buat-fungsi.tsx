import { Js } from "../toys/Program";
import { says } from "./bantu";
import type { Question } from "./Ingat";
import type { Card } from "./Teori";

export const makeFunctionCards: Card[] = [
  {
    name: "Satu nama untuk beberapa langkah",
    text: <>Fungsi itu langkah-langkah yang disimpan dengan satu nama. Dibuatnya dengan <code>function</code>, lalu namanya, ( ), dan isinya di dalam {"{ }"}.</>,
    code: <Js code={'function salam() {\n  console.log("Halo, Nenek!");\n}'} />,
    rule: "Isinya boleh baris apa pun yang sudah kamu kenal, juga yang mengganti isi variabel di atasnya.",
    Demo: says("Bagian mana", [["function", "Memberi tahu bahwa ini membuat fungsi."], ["salam", "Namanya. Kamu yang menentukan."], ['console.log("Halo, Nenek!");', "Langkah yang disimpan, di dalam { }."]]),
  },
  {
    name: "Dibuat belum berarti jalan",
    text: "Fungsi jalan waktu dipanggil, yaitu waktu namanya ditulis dengan ( ). Dipanggil tiga kali, jalannya tiga kali.",
    code: <Js code="salam();" />,
    rule: <>Tanda ( ) yang memanggilnya. <code>salam;</code> tanpa kurung tidak menjalankan apa-apa.</>,
    Demo: says("Yang ditulis di bawah fungsinya", [["Tanpa memanggil", "Layar kosong."], ["salam;", "Layar kosong."], ["salam();", "Halo, Nenek!"]]),
  },
  {
    name: "Selesai, lalu kembali",
    text: "Waktu dipanggil, program masuk ke isi fungsinya. Sesudah isinya selesai, program kembali ke tempat memanggil dan lanjut ke bawahnya.",
    code: <Js code={'salam();\nconsole.log("Duduk, Nek");'} />,
    rule: "Membaca program yang punya fungsi: mulai dari baris di luar fungsi, lalu masuk waktu ada panggilan.",
    Demo: says("Urutan jalannya", [["Langkah 1", "salam(); dipanggil."], ["Langkah 2", "Isi salam jalan. Layar: Halo, Nenek!"], ["Langkah 3", "Kembali, lalu baris di bawahnya. Layar: Duduk, Nek"]]),
  },
];

export const makeFunctionQuestions: Question[] = [
  { ask: "Kata apa yang ditulis di kode waktu membuat fungsi?", answer: "function", fact: "membuat fungsi", card: 0 },
  { ask: "Berapa kali hai tampil di layar?", code: 'function a() {\n  console.log("hai");\n}\nconsole.log("oke");', answer: "0", also: ["nol", "0kali", "nolkali", "0x"], fact: "dibuat, tapi tidak dipanggil", card: 1 },
  { ask: "Angka berapa yang tampil di layar?", code: "let n = 1;\nfunction dobel() {\n  n = n * 2;\n}\ndobel();\ndobel();\ndobel();\nconsole.log(n);", answer: "8", also: ["delapan"], fact: "tiga panggilan: 2, 4, 8", card: 1 },
  { ask: "Tulis kode yang memanggil fungsi ini.", code: 'function lapor() {\n  console.log("siap");\n}', answer: "lapor()", also: ["lapor();"], fact: "nama dengan ( ) memanggil fungsi", card: 1 },
];
