import { Js } from "../toys/Program";
import { trace } from "../toys/run";
import { After, Moment, Pointing } from "./bantu";
import type { Question } from "./Ingat";
import { type Card, Try } from "./Teori";

const { steps } = trace('function kartuBaru() {\n  let kartu = { nama: "Moci" };\n  return kartu;\n}\nlet moci = kartuBaru();');
const HELD = 'let moci = { nama: "Moci" };', photos = (many: string) => ["let riwayat = [];", ...Array.from({ length: Number(many) }, (_, i) => `riwayat.push({ foto: ${i + 1} });`)].join("\n");

export const heapCards: Card[] = [
  {
    name: "Tempat di luar stack",
    text: "Array dan objek ditaruh di bagian memori yang namanya [heap]. Yang ada di stack cuma referensinya.",
    code: <Js code={'let kartu = { nama: "Moci" };'} />,
    rule: "Fungsinya selesai, variabelnya dibuang. Objeknya bertahan selama masih bisa dicapai.",
    Demo: () => <Try label="Waktu" options={[["2", "Fungsi kartuBaru sedang jalan"], ["5", "Sesudah return"]]}>{(line) => <Moment step={steps.filter((step) => step.line === Number(line)).at(-1)} apart />}</Try>,
  },
  {
    name: "Siapa yang membuang?",
    text: "Data di heap yang sudah tidak bisa dicapai program akan dicari dan dibuang otomatis. Ini namanya garbage collection.",
    code: <Js code="moci = null;" />,
    rule: "Kapan persisnya dibuang, bukan programmu yang menentukan. Tugasmu cuma melepas yang tidak dipakai.",
    Demo: () => <Try label="Panah ke kartu Moci" options={[[HELD, "Masih ada"], [`${HELD}\nmoci = null;`, "Sudah tidak ada"]]}>{(code) => <><p><b>{code === HELD ? "Disimpan" : "Boleh dibuang"}</b></p><Pointing code={code} lost /></>}</Try>,
  },
  {
    name: "Lupa melepas",
    text: "Data yang tidak dipakai tapi masih ditunjuk tidak akan dibuang. Kalau bertambah terus, [RAM] makin penuh. Ini namanya memory leak.",
    code: <Js code="riwayat.push(foto);" />,
    rule: "Array juga menunjuk ke isinya. Selama array-nya masih dipakai, semua objek di dalamnya ikut bertahan.",
    Demo: () => <Try label="Buka foto" options={[["1", "1 foto"], ["3", "3 foto"], ["6", "6 foto"]]}>{(many) => <><After code={photos(many)} /><p>Semuanya masih ditunjuk riwayat, jadi tidak ada yang dibuang.</p></>}</Try>,
  },
];

export const heapQuestions: Question[] = [
  { ask: "Berapa umur yang tampil di layar?", code: "function kartuBaru() {\n  let k = { umur: 3 };\n  return k;\n}\nlet m = kartuBaru();\nconsole.log(m.umur);", answer: "3", also: ["tiga"], fact: "objek dari fungsi yang sudah selesai", card: 0 },
  { ask: "Sesudah program ini jalan, berapa nama yang masih menunjuk ke objek itu?", code: "let a = { umur: 5 };\nlet b = a;\na = null;", answer: "1", also: ["satu"], fact: "nama yang tersisa sesudah satu dikosongkan", card: 1 },
  { ask: "Berapa objek yang dibuat program ini?", code: "function kartuBaru() {\n  return { skor: 0 };\n}\nlet a = kartuBaru();\nlet b = kartuBaru();", answer: "2", also: ["dua"], fact: "tiap { } yang jalan membuat objek baru", card: 0 },
  { ask: "Apa nama bagian memori tempat array dan objek ditaruh?", answer: "heap", fact: "tempat array dan objek", card: 0 },
];
