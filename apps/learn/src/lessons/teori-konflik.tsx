import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const TORN = "<<<<<<< HEAD\ngaram 2 sendok\n=======\ngaram 3 sendok\n>>>>>>> raka";
export const conflictCards: Card[] = [
  {
    name: "Kapan terjadi",
    text: <><Istilah word="Konflik" /> terjadi waktu <Istilah word="merge" />, kalau dua <Istilah word="branch" /> mengubah baris yang sama atau bersebelahan dengan isi berbeda. Git berhenti dan menunggu kamu.</>,
    code: "CONFLICT (content): Merge conflict in sup.txt",
    rule: <>Dua commit-nya masih ada di riwayat. Belum ada yang hilang.</>,
    Demo: () => <Try label="Dini mengubah garam, Raka mengubah" options={[["Konflik, kalau isinya berbeda.", "Raka mengubah garam juga"], ["Digabungkan sendiri oleh Git.", "Raka mengubah air, tiga baris di atasnya"]]}>{(what) => <><p>Dini mengubah garam.</p><p><b>{what}</b></p></>}</Try>,
  },
  {
    name: "Membaca tandanya",
    text: <>Di antara &lt;&lt;&lt;&lt;&lt;&lt;&lt; dan ======= ada isi branch yang sedang kamu pakai. Di antara ======= dan &gt;&gt;&gt;&gt;&gt;&gt;&gt; ada isi branch yang dibawa masuk.</>,
    code: TORN,
    rule: <>HEAD berarti tempatmu sekarang. Nama di belakang &gt;&gt;&gt;&gt;&gt;&gt;&gt; itu branch yang dibawa masuk.</>,
    Demo: () => <Try label="Isi dari" options={[["garam 2 sendok", "main, tempatmu sekarang"], ["garam 3 sendok", "raka, yang dibawa masuk"]]}>{(line) => <p>{line}</p>}</Try>,
  },
  {
    name: "Sampai selesai",
    text: <>Ubah file-nya sampai isinya benar dan tandanya hilang. Sesudah itu <code>git add</code>, lalu <code>git commit</code>.</>,
    code: 'git add sup.txt\ngit commit -m "Pakai garam 3 sendok"',
    rule: <>Belum siap memilih? <code>git merge --abort</code> mengembalikan keadaan sebelum merge.</>,
    Demo: () => <Try label="sup.txt sesudah" options={[["2", "git merge --abort"], ["3", "Pilih 3, add, commit"]]}>{(spoons) => <><p>garam {spoons} sendok</p><p>{spoons === "2" ? "Seperti sebelum merge." : "Konfliknya selesai."}</p></>}</Try>,
  },
];

export const conflictQuestions: Question[] = [
  { ask: "Kamu di main. Berapa sendok garam versi main?", code: TORN, message: true, answer: "2", also: ["dua", "2sendok", "duasendok", "garam2sendok"], fact: "bagian atas itu tempatmu sekarang", card: 1 },
  { ask: "Lengkapi perintah yang membatalkan merge.", code: "git merge ____", answer: "--abort", also: ["abort", "gitmerge--abort", "merge--abort"], fact: "kembali ke sebelum merge", card: 2 },
  { ask: "sup.txt sudah bersih dari tanda. Lengkapi perintah yang dijalankan sebelum git commit.", code: "git ____ sup.txt", answer: "add", also: ["gitadd", "addsup.txt", "gitaddsup.txt"], fact: "menandai konfliknya selesai", card: 2 },
  { ask: "Berapa baris tanda yang harus dibuang dari sini?", code: TORN, message: true, answer: "3", also: ["tiga", "3baris", "tigabaris"], fact: "tanda dari Git", card: 1 },
];
