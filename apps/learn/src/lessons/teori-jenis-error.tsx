import { Js } from "../toys/Program";
import type { Question } from "./Ingat";
import { says } from "./Latih";
import type { Card } from "./Teori";

/** Code that does not work says so itself, so nobody copies it. */
const Wrong = ({ code }: { code: string }) => <Js code={`// contoh yang salah\n${code}`} />;

export const errorCards: Card[] = [
  {
    name: "Tidak bisa dibaca",
    text: "Kurung, tanda kutip atau kata yang salah tulis membuat program tidak bisa dibaca. Tidak ada satu baris pun yang jalan. Namanya syntax error.",
    code: <Wrong code={'console.log("Layani tamu";'} />,
    rule: "Yang tampil cuma pesan error? Cek kurung dan tanda kutip dulu.",
    Demo: says("Baris 2", [['console.log("Layani tamu";', "Programnya tidak jalan sama sekali. Yang tampil cuma pesan errornya."], ['console.log("Layani tamu");', "Buka toko, Layani tamu, Tutup toko."]]),
  },
  {
    name: "Berhenti di tengah",
    text: "Tulisannya benar, tapi ada langkah yang tidak bisa dikerjakan, misalnya memakai nama yang belum dibuat. Baris di atasnya sudah jalan, dan baris di bawahnya tidak sempat. Namanya runtime error.",
    code: <Js code={'console.log("Buka toko");\nconsole.log(tamu); // salah\nconsole.log("Tutup toko");'} />,
    rule: "Sebagian tampil, lalu ada pesan error? Lihat baris tempat berhentinya.",
    Demo: says("Yang jalan", [["Baris 1", "Jalan. Buka toko tampil."], ["Baris 2", "Berhenti di sini, karena tamu belum dibuat."], ["Baris 3", "Tidak sempat jalan."]]),
  },
  {
    name: "Jalan, tapi hasilnya salah",
    text: "Semua baris jalan dan tidak ada pesan error, tapi hasilnya bukan yang kamu mau. Komputer mengerjakan yang tertulis, dan tidak tahu maksudmu. Namanya logic error.",
    code: <Js code="console.log(4000 + 3);" />,
    rule: "Tidak ada pesan error belum tentu benar. Hitung sendiri dulu, lalu bandingkan.",
    Demo: says("Harga 3 teh, masing-masing 4000", [["4000 + 3", "4003. Tidak ada pesan apa pun."], ["4000 * 3", "12000. Ini yang dimaksud."]]),
  },
];

export const errorQuestions: Question[] = [
  { ask: "Berapa kata yang sempat tampil sebelum pesan error?", code: 'console.log("satu");\nconsole.log("dua";', answer: "0", also: ["nol", "tidakada", "kosong"], fact: "syntax error: program tidak mulai", card: 0 },
  { ask: "Kata apa yang tampil tepat sebelum pesan error?", code: 'console.log("satu");\nconsole.log("dua");\nconsole.log(tiga);\nconsole.log("empat");', answer: "dua", fact: "berhenti di baris yang memakai nama tak dikenal", card: 1 },
  { ask: "Maunya 4 tambah 3. Apakah muncul pesan error, ya atau tidak?", code: "let a = 4;\nlet b = 3;\nconsole.log(a - b);", answer: "tidak", also: ["nggak", "enggak", "gak", "ga", "ngga", "engga", "tak"], fact: "logic error tidak memberi pesan", card: 2 },
  { ask: "Umurnya 9, tahun depan harusnya 10. Angka berapa yang malah tampil?", code: 'let umur = "9";\nconsole.log(umur + 1);', answer: "91", fact: "teks ditambah angka jadi disambung", card: 2 },
];
