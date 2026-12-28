import { useEffect, useRef, useState } from "react";
import { Frame, Moves, Reply, Task } from "../learning/Frame";
import { Pane } from "../learning/Pane";
import { Editor, Keys } from "../toys/Editor";
import { Machine, Memory, type View } from "../toys/Machine";
import { Program, Ready } from "../toys/Program";
import { RunButton } from "../toys/RunButton";
import { keysIn, namesIn, stepAt } from "../toys/run";
import { useRun } from "../toys/useRun";
import css from "./Gallery.module.css";

/** `to` is the step to open on, counted from the end when it is below zero. */
const SHOWN: Record<string, { code: string; to: number; view?: View; deep?: number; before?: string }> = {
  Syarat: { code: 'let uang = 5000;\nlet lapar = false;\nif (uang >= 3000 && lapar) {\n  console.log("Beli roti");\n} else {\n  console.log("Simpan dulu");\n}', to: 2 },
  Fungsi: { code: "let uang = 9000;\nfunction ongkir(jarak) {\n  let uang = jarak * 2000;\n  return uang;\n}\nlet total = ongkir(3);\nconsole.log(total);", to: 4 },
  "Array dan objek": { code: 'let belanja = ["beras", "telur"];\nlet moci = {nama: "Moci", umur: 3};\nlet menu = [{nama: "teh", harga: 4000}, {nama: "kopi", harga: 5000}];\nbelanja.push("gula");\nmoci.umur = 4;\nconsole.log(menu[1].nama);', to: 3 },
  Menunjuk: { code: "let dini = [1, 2];\nlet raka = dini;\nraka.push(3);\ndini = {isi: raka};\nraka = 0;\ndini = null;", to: 3, view: { apart: true, lost: true } },
  "Dibawa pulang": { code: 'function buat(nama) {\n  let kucing = {nama: nama};\n  return kucing;\n}\nlet a = buat("Moci");\nlet b = a;\na = buat("Oren");', to: 8, view: { apart: true, lost: true, bare: true } },
  "Indeks ditandai": { code: "let daftar = [3, 8, 17, 25, 31];\nlet kiri = 0;\nlet kanan = daftar.length - 1;\nwhile (kiri < kanan) {\n  let tengah = setengah(kiri + kanan);\n  if (daftar[tengah] < 31) { kiri = tengah + 1; }\n  else { kanan = tengah; }\n}\nconsole.log(kiri);", to: 6, view: { marks: { daftar: ["kiri", "tengah", "kanan"] } }, before: "function setengah(angka) {\n  return (angka - angka % 2) / 2;\n}" },
  "Tumpukan penuh": { code: "function mundur(n) {\n  mundur(n - 1);\n}\nmundur(3);", to: -1, view: { original: "mundur.js", height: true, bare: true }, deep: 8 },
  "Loop tanpa akhir": { code: 'let i = 0;\nwhile (i < 3) {\n  console.log("nyam");\n}', to: -1 },
};

function Shown({ state }: { state: string }) {
  const { code, to, view, deep, before } = SHOWN[state]!, run = useRun(code, { deep, before });
  const want = to < 0 ? run.stops + to : to;
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    if (run.at >= want) opened.current = true;
    else if (to < 0) run.last();
    else run.next();
  }, [run.at]);
  return (
    <Frame title={state} solved={false} task={<Task ask="Program ini berhenti di tengah." todo="Pencet Baris berikutnya untuk meneruskan." />} reply={<Reply>{run.broke && <p><b>Baris {run.broke.line}.</b> {run.broke.text}</p>}</Reply>} moves={<Moves solved={false} next="Lanjut" onNext={() => {}} action={<RunButton run={run} />} />}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} {...view} /></Pane>
      {before ? <div className="stack"><Ready code={before} says="setengah(angka) membagi dua, dan membuang angka di belakang koma." /><Program title="contoh.js" code={code} run={run} /></div> : <Program title="contoh.js" code={code} run={run} />}
    </Frame>
  );
}
const START = "let i = 0;\n\n";
function Writing() {
  const [code, write] = useState(START), run = useRun(code), file = "loop.js";
  return (
    <Frame title="Menulis" solved={false} task={<Task ask="Tombol yang bisa ditawarkan sebuah materi." todo="Susun programnya." />} reply={<Reply>{run.broke && <p><b>Baris {run.broke.line}.</b> {run.broke.text}</p>}</Reply>} moves={<Moves solved={false} next="Lanjut" onNext={() => {}} action={<RunButton run={run} />} />}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} slim /></Pane>
      <section className="files" aria-label="Kode" data-keys>
        <div className="tabs"><span>{file}</span></div>
        <Keys title={file} names={[...namesIn(code), ...keysIn(code).map((one) => `.${one}`)]} onBack={run.at < 0 ? undefined : run.reset}
          words={["let", "for ( )", "if ( )", "return"]} signs={["=", "===", "<", "++", "( )", ";"]} />
        <div className="sheet"><Editor title={file} value={code} onChange={write} /></div>
      </section>
    </Frame>
  );
}
const MEMORY = "let dini = [1, 2];\nlet raka = dini;\nraka.push(3);";
/** A question about the memory before anything has run. */
const Still = () => (
  <Frame title="Memori yang diam" solved={false} task={<Task guess ask="Ini isi memorinya sesudah baris 2." todo="Tebak isi dini sesudah baris 3." />} reply={<Reply />} moves={<Moves solved={false} next="Lanjut" onNext={() => {}} />}>
    <Pane className="case" label="Isi memori"><Memory step={stepAt(MEMORY, 2)} apart /></Pane>
    <Program title="contoh.js" code={MEMORY} />
  </Frame>
);

/** What a programming lesson is made of, each at a moment worth looking at. Nothing is written down here. */
export const ProgramExample = ({ state }: { state: string }) => <div className={css.exercise}><div className="play"><main>{state === "Menulis" ? <Writing /> : state === "Memori diam" ? <Still /> : <Shown key={state} state={state} />}</main></div></div>;
