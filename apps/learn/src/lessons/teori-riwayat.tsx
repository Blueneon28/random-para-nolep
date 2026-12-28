import { Istilah } from "../Istilah";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

export const historyCards: Card[] = [
  {
    name: "Daftar commit",
    text: <><code>git log --oneline</code> menampilkan daftar <Istilah word="commit" />, yang terbaru paling atas. Tiap baris berisi nomor dan pesannya.</>,
    code: "git log --oneline",
    rule: <>Tulisan (HEAD -&gt; main) menandai commit tempat kamu berada sekarang.</>,
    Demo: () => <Try label="Commit e7f0833" options={[["short", "git log --oneline"], ["long", "git log"]]}>{(kind) => kind === "short" ? <p>e7f0833 Rapikan judul</p> : <><p>Author: <b>Raka</b></p><p>Date: Sat Dec 26 09:06:00 2026 +0700</p><p>Rapikan judul</p></>}</Try>,
  },
  {
    name: "Baris yang berubah",
    text: <><code>git diff</code> dengan dua nomor membandingkan dua commit. Tulis yang lama dulu, baru yang baru.</>,
    code: "git diff 85c8f51 e7f0833",
    rule: <>Tanpa nomor, <code>git diff</code> memperlihatkan perubahan di folder yang belum masuk staging.</>,
    Demo: () => <Try label="Urutan nomornya" options={[["1 11", "git diff 85c8f51 e7f0833"], ["11 1", "git diff e7f0833 85c8f51"]]}>{(pair) => { const [old, now] = pair.split(" "); return <><p>-garam {old} sendok</p><p>+garam {now} sendok</p></>; }}</Try>,
  },
  {
    name: "Mengambil versi lama",
    text: <><code>git restore --source=</code> diikuti nomor commit dan nama file. Isi file di folder diganti dengan versi dari commit itu, dan semua commit tetap ada.</>,
    code: "git restore --source=85c8f51 sup.txt",
    rule: <>Seluruh isi file ikut kembali. Perubahan di file itu yang belum di-commit akan hilang, jadi cek <code>git status</code> dulu.</>,
    Demo: () => <Try label="sup.txt sesudah diambil dari" options={[["4", "85c8f51"], ["3", "72fc2b2"]]}>{(potato) => <><p>kentang {potato}</p><p>garam 1 sendok</p></>}</Try>,
  },
];

export const historyQuestions: Question[] = [
  { ask: "Lengkapi perintah yang menampilkan daftar commit.", code: "git ____ --oneline", answer: "log", also: ["gitlog", "gitlog--oneline", "log--oneline"], fact: "melihat daftar commit", card: 0 },
  { ask: "Berapa commit yang lebih lama daripada Rapikan judul?", code: "c87f030 Catat belanjaan\ne7f0833 Rapikan judul\n85c8f51 Tambah kentang\n72fc2b2 Resep sup Nenek", message: true, answer: "2", also: ["dua", "2commit", "duacommit"], fact: "yang lama ada di bawah", card: 0 },
  { ask: "Berapa sendok garam di versi baru?", code: "-garam 1 sendok\n+garam 11 sendok", message: true, answer: "11", also: ["sebelas", "11sendok"], fact: "baris + ada di versi baru", card: 1 },
  { ask: "Riwayatnya berisi 4 commit. Sesudah perintah ini jalan, berapa commit yang ada di riwayat?", code: "git restore --source=85c8f51 sup.txt", answer: "4", also: ["empat", "4commit"], fact: "riwayat tetap sesudah restore", card: 2 },
];
