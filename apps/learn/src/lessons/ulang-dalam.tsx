import { type ReactNode, useState } from "react";
import { Istilah } from "../Istilah";
import { Amount } from "../toys/Code";
import { Js } from "../toys/Program";
import { valueOf } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, idle, told } from "./sebab";
import { ReadTheory } from "./Teori";
import { nestedQuestions } from "./teori-ulang-dalam";

const same = (shown: string[], want: string[]) => shown.join("\n") === want.join("\n");

const SeatNumbers = (props: SceneProps) => (
  <GuessIt {...props} id="nomor-kursi" title="Nomor kursi" file="kursi.js"
    code={"for (let meja = 1; meja <= 2; meja++) {\n  for (let kursi = 1; kursi <= 3; kursi++) {\n    console.log(meja + \"-\" + kursi);\n  }\n}"}
    ask={<>Bu Sri menomori 3 kursi di tiap meja. Loop kursi ada di dalam {"{\u00a0}"} milik loop meja, jadi tiap <Istilah word="iterasi" /> meja menjalankan loop kursi dari awal sampai selesai.</>}
    todo="Sesudah 1-3 tampil, nomor apa yang tampil berikutnya?"
    guesses={[
      { text: "1-4", no: "Waktu kursi jadi 4, syarat kursi <= 3 false. Loop kursi selesai, dan giliran meja yang maju.", belief: ["Hitungan kursi terus naik", "Loop dalam berhenti waktu syaratnya false"] },
      { text: "2-1" },
      { text: "2-3", no: "Di meja 2, loop kursi dimulai lagi dari let kursi = 1. Jadi 2-1 dulu.", belief: ["Loop dalam ingat angka terakhirnya", "Tiap iterasi loop luar, loop dalam mulai dari awal"] },
    ]}
    done={<p><b>Pas.</b> Loop kursi selesai di 3. Meja maju ke 2, lalu loop kursi mulai lagi dari 1.</p>} />
);

function SetChairs(props: SceneProps) {
  const [rows, setRows] = useState(2), [seats, setSeats] = useState(2);
  return (
    <TuneIt {...props} id="tata-kursi" title="Menata kursi" file="pentas.js"
      code={`for (let deret = 1; deret <= ${rows}; deret++) {\n  let isi = "";\n  for (let kursi = 1; kursi <= ${seats}; kursi++) {\n    isi = isi + "o";\n  }\n  console.log(isi);\n}`}
      own={{
        1: <><Js code="for (let deret = 1; deret <= " /><Amount label="banyaknya deret" unit="" value={rows} min={1} max={6} step={1} onChange={setRows} /><Js code="; deret++) {" /></>,
        3: <><Js code="for (let kursi = 1; kursi <= " /><Amount label="kursi di tiap deret" unit="" value={seats} min={1} max={6} step={1} onChange={setSeats} /><Js code="; kursi++) {" /></>,
      }}
      judge={(code) => {
        const shown = shownBy(code);
        return { goals: [["Ada 3 deret", shown.length === 3], ["Tiap deret berisi 4 kursi", shown.length > 0 && shown.every((one) => one.length === 4)]],
          wrong: rows === 4 && seats === 3 ? "Jadinya 4 deret berisi 3. Angkanya tertukar: banyaknya deret diatur loop luar." : `Sekarang ada ${rows} deret, masing-masing ${seats} kursi.` };
      }}
      ask="Satu huruf o adalah satu kursi. Baris 4 menambah satu kursi ke isi, dan baris 6 menampilkan satu deret yang sudah penuh."
      todo="Ubah dua angkanya sampai ada 3 deret yang masing-masing berisi 4 kursi, lalu jalankan."
      hints={["Baris 6 menampilkan satu deret kursi. Loop mana yang mengulang baris 6?", "Angka di baris 1 mengatur banyaknya deret, angka di baris 3 mengatur kursinya."]}
      done={<p><b>Tertata.</b> Loop luar mengatur banyaknya deret, loop dalam mengatur isi tiap deret.</p>} />
  );
}

const NestedTheory = (props: SceneProps) => <ReadTheory {...props} then="Taruh barisnya" />;

const TABLES = ["for (let meja = 1; meja <= 2; meja++) {", "  for (let kursi = 1; kursi <= 3; kursi++) {", "    console.log(\"kursi \" + kursi);", "  }", "}"];
/** After which line it may go, how deep it stands there, and what comes of it. Named by that line, since the numbers move once it is in. */
const PLACES: { after: number; deep: number; under: ReactNode; no?: string }[] = [
  { after: 1, deep: 1, under: <code>for (let meja ...)</code>, no: "“meja siap” tampil duluan, padahal kursinya belum ditata." },
  { after: 3, deep: 2, under: <code>console.log("kursi " + kursi)</code>, no: "Itu di dalam loop kursi, jadi tampil sesudah tiap kursi, 6 kali." },
  { after: 4, deep: 1, under: <><code>{"}"}</code> yang pertama</> },
  { after: 5, deep: 0, under: <><code>{"}"}</code> yang terakhir</>, no: "Itu di luar kedua loop, jadi tampil sekali saja di paling akhir." },
];
function TableReady(props: SceneProps) {
  const [at, put] = useState<(typeof PLACES)[number]>();
  const code = at ? [...TABLES.slice(0, at.after), `${"  ".repeat(at.deep)}console.log("meja siap");`, ...TABLES.slice(at.after)] : TABLES;
  return (
    <TuneIt {...props} id="meja-siap" title="Meja siap" file="meja.js" code={code.join("\n")} ready={!!at} label="Tempat untuk baris meja siap"
      knobs={PLACES.filter((one) => one !== at).map((one) => ({ id: String(one.after), text: <span>Di bawah {one.under}</span>, turn: () => put(one) }))}
      judge={(text) => {
        const shown = shownBy(text), ready = shown.flatMap((one, i) => one === "meja siap" ? [shown[i - 1]] : []);
        return { goals: [["Tampil sekali untuk tiap meja", ready.length === 2], ["Tampil sesudah kursi 3", ready.length > 0 && ready.every((one) => one === "kursi 3")]], wrong: at?.no };
      }}
      ask="Bu Sri bilang “meja siap” tiap kali ketiga kursi di satu meja sudah ditata."
      todo="Pilih tempat untuk baris “meja siap”, lalu jalankan."
      hints={["Baris ini untuk tiap meja, bukan tiap kursi.", "Waktu “meja siap” tampil, loop kursi harus sudah selesai dan loop meja belum. Tiap } sejajar dengan for yang ditutupnya."]}
      done={<p><b>Di situ tempatnya.</b> Loop kursi sudah selesai, tapi meja belum maju.</p>} />
  );
}

const fence: Judge = (code) => {
  const wall = (panjang: number) => Array(2).fill("#".repeat(panjang)), of = (panjang: number) => shownBy(code, { panjang }), shown = shownBy(code), four = same(of(4), wall(4)), seven = same(of(7), wall(7)), long = valueOf(code, "panjang");
  return {
    goals: [["Panjang 4 menampilkan dua tingkat ####", four], ["Panjang 7 menampilkan dua tingkat #######", seven]],
    wrong: four && idle(code, "panjang") ? "Benar untuk panjang 4, tapi untuk panjang 7 tetap 4. Pakai variabel panjang."
      : four ? `Benar untuk panjang 4. Kalau panjangnya 7, yang tampil ${told(of(7))}, harusnya dua tingkat #######.`
      : same(shown, wall(4)) && long !== 4 ? `Layarnya sudah ####, tapi panjang di programmu bukan 4 lagi. Kalau panjangnya 4, yang tampil ${told(of(4))}.`
      : same(shown, ["###", "###"]) && /=\s*1\s*;\s*(\w+)\s*<\s*(panjang|4)\s*;/.test(code) ? "Tiap tingkat baru berisi 3. Di angka terakhir syaratnya sudah false. Cek tanda <."
      : !shown.length ? "Belum ada yang tampil. Harusnya dua tingkat berisi ####."
      : `Yang tampil ${told(shown)}. Harusnya dua tingkat berisi ####. Cek jalannya dengan Selangkah.`,
  };
};
const BuildFence = (props: SceneProps) => (
  <WriteIt {...props} id="pagar-kakek" title="Pagar Kakek" file="pagar.js" judge={fence}
    start={"let panjang = 4;\nfor (let tingkat = 1; tingkat <= 2; tingkat++) {\n  let isi = \"\";\n\n    isi = isi + \"#\";\n  }\n  console.log(isi);\n}"}
    words={[{ label: "for ( )", put: "for () {", back: 3 }, "let"]} names={["i"]} signs={["=", "<", "<=", "++", ";", "{", "}"]}
    ask="Pagar Kakek dua tingkat. Panjang tiap tingkat ada di variabel panjang."
    todo="Tulis baris 4 supaya tiap tingkat berisi # sebanyak panjang."
    hints={["Baris 4 membuka loop dalam. Bentuknya sama dengan baris 2.", "Beri nama lain, misalnya i, dan pakai panjang di syaratnya.", "for (let i = 1; i <= panjang; i++) {"]}
    done={<p><b>Pagarnya jadi.</b> Ganti panjangnya, dan kedua tingkat ikut.</p>} />
);

const times = (baris: number, kolom: number) => Array.from({ length: baris }, (_, i) => Array.from({ length: kolom }, (_, j) => (i + 1) * (j + 1)).join(" "));
/** What a line shows, whatever spaces stand around its numbers. */
const tidy = (shown: string[]) => shown.map((one) => one.trim().split(/\s+/).join(" "));
const TABLE = times(3, 4);
/** What is shown when the text is shown again after each number. */
const GROWING = TABLE.flatMap((one) => one.split(" ").map((_, i, all) => all.slice(0, i + 1).join(" ")));
const table: Judge = (code) => {
  const shown = tidy(shownBy(code)), right = same(shown, TABLE), small = tidy(shownBy(code, { baris: 2, kolom: 5 })), other = same(small, times(2, 5));
  const off = TABLE.findIndex((one, i) => one !== shown[i]), spare = ["baris", "kolom"].filter((one) => idle(code, one));
  return {
    goals: [["Ada 3 baris tabel, masing-masing 4 angka", shown.length === 3 && shown.every((one) => one.split(" ").length === 4)], ["Isinya hasil perkalian", right], ["Ukuran 2 baris tabel dan 5 kolom juga benar", right && other]],
    wrong: right && spare.length ? `Benar untuk 3 baris tabel dan 4 kolom, tapi belum untuk ukuran lain. Variabel ${spare.join(" dan ")} belum dipakai di programmu.`
      : right ? `Benar untuk 3 baris tabel dan 4 kolom. Kalau ukurannya 2 baris tabel dan 5 kolom, yang tampil ${told(small)}.`
      : !shown.length ? /\bconsole\.log\b/.test(bare(code)) ? "console.log di programmu belum pernah jalan, jadi layarnya masih kosong." : "Belum ada yang ditampilkan. Tampilkan tiap baris tabel dengan console.log."
      : same(shown, TABLE.map((one) => one.replaceAll(" ", ""))) ? "Angkanya menempel. Sambung \" \" sesudah tiap angka."
      : same(shown, TABLE.flatMap((one) => one.split(" "))) ? "Tiap angka tampil sendiri. Kumpulkan dulu satu baris tabel di satu teks, lalu tampilkan sekali."
      : same(shown, GROWING) ? "Baris tabelnya tampil lagi tiap bertambah satu angka. Tampilkan sekali saja, sesudah satu baris tabel penuh."
      : same(shown, TABLE.map((_, i) => TABLE.slice(0, i + 1).join(" "))) ? "Baris tabel ke-2 masih membawa isi baris tabel ke-1. Kosongkan teksnya sebelum mulai baris tabel yang baru."
      : off < 0 ? `Layar menampilkan ${shown.length} baris tabel, harusnya 3.`
      : `Baris tabel ke-${off + 1} seharusnya ${TABLE[off]}, tapi ${shown[off] === undefined ? "belum tampil" : `tampil ${shown[off] || "kosong"}`}.`,
  };
};
/** A whole loop around an empty line, with the cursor where its limit goes. */
const loop = (name: string) => { const rest = `; ${name}++) {\n  \n}`; return { label: `for ${name}`, put: `for (let ${name} = 1; ${name} <= ${rest}`, back: rest.length }; };
const TimesTable = (props: SceneProps) => (
  <WriteIt {...props} id="tabel-kali" title="Tabel perkalian Dini" file="tabel.js" start={"let baris = 3;\nlet kolom = 4;\n"} judge={table} want={<pre>{TABLE.join("\n")}</pre>}
    words={[loop("i"), loop("j"), "let", "console.log( )"]} names={["i", "j"]} signs={["=", "+", "*", '""', '" "', ";", "{", "}"]}
    ask="Dini mau membuat tabel perkalian. Isinya nomor baris tabel dikali nomor kolom."
    todo="Lanjutkan programnya sampai layarnya sama dengan tabel yang diminta. Pisahkan angkanya dengan spasi."
    hints={["Loop luar untuk baris tabel, loop dalam untuk kolom.", "Di awal tiap baris tabel, buat teks kosong: let isi = \"\";", "Di loop dalam: isi = isi + i * j + \" \";", "Sesudah loop dalam ditutup, tampilkan isi."]}
    done={<p><b>Satu tabel penuh.</b> Ubah baris dan kolomnya, tabelnya ikut.</p>} />
);

const NestedRecall = (props: SceneProps) => <Recall {...props} asked={nestedQuestions} />;

export const scenes = [SeatNumbers, SetChairs, NestedTheory, TableReady, BuildFence, TimesTable, NestedRecall];
export { nestedCards as theory } from "./teori-ulang-dalam";
