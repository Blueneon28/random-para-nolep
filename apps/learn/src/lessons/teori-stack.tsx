import { Js } from "../toys/Program";
import { type Step, trace } from "../toys/run";
import type { Question } from "./Ingat";
import css from "./stack.module.css";
import { type Card, Try } from "./Teori";

const { steps } = trace("function hitung(n) {\n  console.log(n);\n  if (n > 1) {\n    hitung(n - 1);\n  }\n}\nhitung(3);");
const high = (calls: number) => steps.find((step) => step.calls.length === calls + 1), top = steps.map((step) => step.calls.length).lastIndexOf(4);
/** The program alone again, which the engine has no line of its own for. */
const empty: Step = { ...steps.at(-1)!, calls: steps.at(-1)!.calls.slice(0, 1) };
/** The calls at one step, the one that runs on top, each on a line of its own. */
const Pile = ({ step, more }: { step: Step; /** Said between the program and the calls that are too many to draw. */ more?: string }) => (
  <ol className={css.pile}>{step.calls.map(({ name, holds }, i) => (
    <li key={i} data-runs={i === step.calls.length - 1 || undefined}>{name}{i > 0 && holds.map((one) => ` ${one.name} = ${one.value}`)}<span>{i === step.calls.length - 1 ? "sedang jalan" : "menunggu"}</span></li>
  )).concat(more ? [<li key="more"><span>{more}</span></li>] : []).reverse()}</ol>
);
const endless = trace("function lagi() {\n  lagi();\n}\nlagi();", {}, { deep: 3 }).steps.at(-1)!;

export const stackCards: Card[] = [
  {
    name: "Panggilan ditumpuk",
    text: "Tiap panggilan fungsi ditaruh di atas tumpukan, bersama variabelnya dan ke mana ia harus kembali. Tumpukan ini namanya [stack].",
    code: <Js code="hitung(3);" />,
    rule: "Yang paling atas yang sedang jalan. Yang di bawahnya menunggu.",
    Demo: () => <Try label="Isi stack" options={[["1", "hitung(3)"], ["2", "Lalu hitung(2)"], ["3", "Lalu hitung(1)"]]}>{(calls) => <Pile step={high(Number(calls))!} />}</Try>,
  },
  {
    name: "Yang terakhir masuk, keluar duluan",
    text: "Begitu fungsi selesai, ia dibuang dari stack bersama variabelnya. Yang di bawahnya lanjut dari tempat ia menunggu.",
    code: <Js code="return;" />,
    rule: "return langsung menyelesaikan fungsinya, juga kalau di bawahnya masih ada baris.",
    Demo: () => <Try label="Isi stack" options={[["before", "Sebelum hitung(1) selesai"], ["after", "Sesudahnya"], ["end", "Sesudah semuanya selesai"]]}>{(when) => when === "end" ? <Pile step={empty} /> : <Pile step={steps[when === "before" ? top : top + 1]!} />}</Try>,
  },
  {
    name: "Stack bisa penuh",
    text: "Stack cuma mendapat sebagian kecil [RAM]. Fungsi yang terus memanggil dirinya sendiri membuatnya penuh, lalu programnya berhenti. Ini namanya stack overflow.",
    code: <Js code={"function lagi() {\n  lagi();\n}\nlagi();"} />,
    rule: "Fungsi yang memanggil dirinya sendiri butuh if yang membuatnya berhenti.",
    Demo: () => <Try label="Pakai if?" options={[["tanpa", "Tanpa if"], ["pakai", "Pakai if"]]}>{(way) => way === "tanpa" ? <><p><b>Stack overflow.</b> Program berhenti.</p><Pile step={endless} more="terus bertambah" /></> : <><p>Cuma tiga panggilan, lalu habis lagi.</p><Pile step={high(3)!} /></>}</Try>,
  },
];

const DOOR = 'function pintu() {\n  console.log("pintu");\n}\nfunction rumah() {\n  pintu();\n  console.log("rumah");\n}\nrumah();';
export const stackQuestions: Question[] = [
  { ask: "Kata apa yang tampil lebih dulu?", code: DOOR, answer: "pintu", fact: "yang dipanggil selesai duluan", card: 1 },
  { ask: "Waktu pintu sedang jalan, fungsi apa yang menunggu tepat di bawahnya di stack?", code: DOOR, answer: "rumah", also: ["rumah()"], fact: "yang memanggil menunggu di bawah", card: 0 },
  { ask: "Angka berapa yang tampil lebih dulu?", code: "function naik(n) {\n  if (n > 1) { naik(n - 1); }\n  console.log(n);\n}\nnaik(2);", answer: "1", also: ["satu"], fact: "panggilan paling atas selesai duluan", card: 1 },
  { ask: "Apa nama tumpukan tempat panggilan fungsi ditaruh?", answer: "stack", also: ["callstack"], fact: "tumpukan panggilan fungsi", card: 0 },
];
