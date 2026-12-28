import { type FormEvent, type ReactNode, useState } from "react";
import { Pane } from "../learning/Pane";
import { Code, Line } from "../toys/Code";
import { useLatest } from "../toys/git/Terminal";
import { Js } from "../toys/Program";
import { type Step, trace, valueOf } from "../toys/run";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { type Judge, shownBy, WriteIt } from "./Jalankan";
import { GuessIt } from "./Latih";
import { Scene, type SceneProps } from "./Scene";
import { bare, idle, told } from "./sebab";
import { ReadTheory } from "./Teori";
import css from "./telusur.module.css";
import { traceQuestions } from "./teori-telusur";

const SwapScores = (props: SceneProps) => (
  <GuessIt {...props} id="tukar-skor" title="Skor yang tertukar" file="skor.js"
    code={"let dini = 3;\nlet raka = 5;\ndini = raka;\nraka = dini;\nconsole.log(dini + \" dan \" + raka);"}
    ask="Skor Dini 3 dan skor Raka 5, tapi tercatat terbalik. Baris 3 dan 4 mencoba menukarnya."
    todo="Tebak yang muncul di layar."
    guesses={[
      { text: "3 dan 5", no: "Baris 3 mengganti isi dini jadi 5.", belief: ["Menulis dini = raka tidak mengubah isi dini", "Isi yang di kanan masuk ke nama yang di kiri"] },
      { text: "5 dan 3", no: "Itu maunya. Tapi sesudah baris 3, dini sudah 5, dan angka 3 hilang.", belief: ["Dua baris itu menukar bersamaan", "Baris jalan satu per satu, dan baris 4 memakai isi yang baru"] },
      { text: "5 dan 5" },
    ]}
    done={<p><b>Pas.</b> Baris 3 menghapus angka 3. Baris 4 lalu mengambil isi dini yang sekarang, yaitu 5.</p>} />
);

/** A program to read by hand. The line it stands at is marked, and with `onPick` every line can be pressed. */
function Listing({ file, code, at, onPick, busy }: { file: string; code: string; at?: number; onPick?: (line: number) => void; busy?: boolean }) {
  return (
    <Code title={file} still={!onPick}>
      {code.split("\n").map((line, i) => onPick
        ? <button type="button" key={i} className={at === i + 1 ? "line hot" : "line"} disabled={busy} aria-label={`Baris ${i + 1}: ${line.trim()}`} onClick={() => onPick(i + 1)}><Js code={line} /></button>
        : <Line key={i} hot={at === i + 1} indent={line.search(/\S|$/) / 2}><Js code={line.trimStart()} /></Line>)}
    </Code>
  );
}

/** Rows of a trace. The first cell names the line or the round, and a cell may hold a field. */
const Trace = ({ caption, head, rows }: { caption: string; head: string[]; rows: { name: ReactNode; cells: ReactNode[]; fresh?: number }[] }) => (
  <table><caption>{caption}</caption>
    <thead><tr>{head.map((one) => <th key={one} scope="col">{one}</th>)}</tr></thead>
    <tbody>{rows.map(({ name, cells, fresh }, i) => <tr key={i}><th scope="row">{name}</th>{cells.map((cell, k) => <td key={k} data-new={fresh === k || undefined}>{cell}</td>)}</tr>)}</tbody>
  </table>
);
type FieldProps = { label: string; value: string; wrong?: boolean; form: string; onChange: (value: string) => void; first?: boolean };
const Field = ({ label, value, wrong, form, onChange, first }: FieldProps) => (
  <input form={form} aria-label={label} aria-invalid={wrong || undefined} autoFocus={first} value={value} inputMode="numeric" maxLength={5} autoComplete="off" onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))} />
);
/** Enter in a field does the same as the button below. */
const Sheet = ({ id, onSend, latest, children }: { id: string; onSend: () => void; latest: ReturnType<typeof useLatest>; children: ReactNode }) => (
  <Pane className="stack" label="Tabel jejak"><div ref={latest} data-machine="" className={css.trace}>
    <form id={id} hidden onSubmit={(event: FormEvent) => { event.preventDefault(); onSend(); }} />{children}
  </div></Pane>
);

const SWAP = "let dini = 3;\nlet raka = 5;\nlet simpan = dini;\ndini = raka;\nraka = simpan;";
/** One field for each line that still has to be read, with what helps when it is wrong. */
const HOLES = [
  { line: 3, name: "simpan", cell: 2, want: "3", before: ["3", "5", "-"], no: "Baris 3 menyalin isi dini. Lihat isi dini di baris tabel sebelumnya." },
  { line: 4, name: "dini", cell: 0, want: "5", before: ["", "5", "3"], no: "Baris 4 menyalin isi raka ke dini. raka masih 5." },
  { line: 5, name: "raka", cell: 1, want: "3", before: ["5", "", "3"], no: "Baris 5 mengambil dari simpan, bukan dari dini. Isi simpan masih 3." },
];
function FillSwap(props: SceneProps) {
  const [at, setAt] = useState(0), [typed, type] = useState(""), [miss, setMiss] = useState(false);
  const hole = HOLES[at], solved = !hole, latest = useLatest(`${at} ${miss}`);
  const check = () => {
    if (!hole || !typed) return;
    if (typed !== hole.want) return setMiss(true);
    setAt(at + 1); type(""); setMiss(false);
  };
  const rows = [{ name: 1, cells: ["3", "-", "-"], fresh: 0 }, { name: 2, cells: ["3", "5", "-"], fresh: 1 },
    ...HOLES.slice(0, at + 1).map((one, i): { name: number; cells: ReactNode[]; fresh?: number } => ({ name: one.line, fresh: one.cell, cells: one.before.map((cell, k) => k !== one.cell ? cell : i < at ? one.want
      : <Field key={one.line} form="isi-tukar" first={at > 0} label={`Isi ${one.name} sesudah baris ${one.line}`} value={typed} wrong={miss} onChange={(value) => { type(value); setMiss(false); }} />) }))];
  return (
    <Scene {...props} id="tabel-tukar" title="Tukar yang benar" solved={solved} miss={miss}
      ask="Kali ini angka 3 disimpan dulu di variabel simpan. Tabel ini mencatat isi tiap variabel sesudah tiap baris. Tanda - artinya variabelnya belum dibuat."
      todo="Isi kotak yang kosong, mulai dari atas."
      hints={["Lihat nama di kanan tanda =, lalu cari isinya di baris tabel sebelumnya."]}
      action={solved ? undefined : <ActionButton disabled={!typed || miss} onClick={check}>Cek</ActionButton>}
      say={solved ? <p><b>Tertukar.</b> dini 5 dan raka 3. Angka 3 selamat karena disimpan sebelum isi dini diganti.</p> : miss ? <p>{hole!.no}</p> : undefined}>
      <Listing file="tukar.js" code={SWAP} at={hole?.line} />
      <Sheet id="isi-tukar" onSend={check} latest={latest}><Trace caption="Isi tiap variabel" head={["Sesudah baris", "dini", "raka", "simpan"]} rows={rows} /></Sheet>
    </Scene>
  );
}

const TraceTheory = (props: SceneProps) => <ReadTheory {...props} then="Telusuri loop" />;

const STARS = "let n = 1;\nlet total = 0;\nwhile (n <= 3) {\n  total = total + n;\n  n = n + 1;\n}\nconsole.log(total);";
/** What `total` was and what `n` was at the start of the round, and which slip gives the number that was filled in. */
const total = (was: number, n: number) => (given: string) => given === String(was + n + 1) ? "Baris 4 memakai n sebelum ditambah. Ambil n dari akhir iterasi sebelumnya."
  : given === String(n) ? `Baris 4 menambah n ke total yang lama. total sebelumnya ${was}.` : `Di awal iterasi ini total ${was} dan n ${n}. Baris 4 menjumlahkan keduanya.`;
const COUNT = "Baris 5 menambah n dengan 1 di tiap iterasi, juga di yang terakhir.";
/** In the order of the table, so the reply is about the first one that is wrong. */
const STAR_FIELDS = [
  { id: "total2", label: "total di akhir iterasi 2", want: "3", no: total(1, 2) }, { id: "n2", label: "n di akhir iterasi 2", want: "3", no: COUNT },
  { id: "total3", label: "total di akhir iterasi 3", want: "6", no: total(3, 3) }, { id: "n3", label: "n di akhir iterasi 3", want: "4", no: COUNT },
  { id: "syarat", label: "Sesudah iterasi 3, hasil n <= 3:", want: "false", no: "Masukkan isi n di akhir iterasi 3 ke n <= 3." },
  { id: "layar", label: "Yang tampil di layar:", want: "6", no: "Baris 7 menampilkan total, yang isinya ada di baris tabel terakhir." },
] as const;
type StarField = (typeof STAR_FIELDS)[number]["id"];
function TraceLoop(props: SceneProps) {
  const [typed, type] = useState<Partial<Record<StarField, string>>>({}), [checked, check] = useState<Partial<Record<StarField, string>>>();
  const off = checked ? STAR_FIELDS.filter(({ id, want }) => checked[id] !== want) : [], solved = !!checked && !off.length;
  // What has been changed since the check is not wrong any more, until it is checked again.
  const wrong = (id: StarField) => off.some((one) => one.id === id) && typed[id] === checked![id], miss = off.length > 0 && typed === checked, latest = useLatest(`${miss} ${solved}`);
  const full = STAR_FIELDS.every(({ id }) => typed[id]), send = () => { if (full && !solved) check(typed); };
  const field = (id: StarField) => solved ? STAR_FIELDS.find((one) => one.id === id)!.want
    : <Field form="isi-bintang" label={STAR_FIELDS.find((one) => one.id === id)!.label.replace(":", "")} value={typed[id] ?? ""} wrong={wrong(id)} onChange={(value) => type({ ...typed, [id]: value })} />;
  return (
    <Scene {...props} id="jumlah-bintang" title="Bintang Moci" solved={solved} miss={miss}
      ask="Moci mengambil 1 bintang, lalu 2, lalu 3. Tabelnya mencatat isi variabel di akhir tiap iterasi."
      todo="Lengkapi tabelnya, hasil syaratnya, dan yang tampil di layar. Lalu pencet Cek."
      hints={["Di iterasi 2, n mulai dari 2 dan total mulai dari 1.", "Iterasi 2: total = 1 + 2, lalu n = 2 + 1."]}
      action={solved ? undefined : <ActionButton disabled={!full || miss} onClick={send}>Cek</ActionButton>}
      say={solved ? <p><b>Tabelmu sama dengan jalannya program.</b> n berakhir di 4, bukan 3, karena ditambah dulu sebelum syaratnya diperiksa.</p> : miss ? <p>{typeof off[0]!.no === "string" ? off[0]!.no : off[0]!.no(checked![off[0]!.id]!)}</p> : undefined}>
      <Listing file="bintang.js" code={STARS} />
      <Sheet id="isi-bintang" onSend={send} latest={latest}>
        <Trace caption="Isi variabel di akhir tiap iterasi" head={["Iterasi", "total", "n"]} rows={[{ name: 1, cells: ["1", "2"] }, { name: 2, cells: [field("total2"), field("n2")] }, { name: 3, cells: [field("total3"), field("n3")] }]} />
        <div className={css.asked} role="group" aria-label="Hasil n <= 3 sesudah iterasi 3"><span>Sesudah iterasi 3, hasil <code>n &lt;= 3</code>:</span>
          {solved ? <b>false</b> : <div data-wrong={wrong("syarat") || undefined}>{["true", "false"].map((one) => <button type="button" key={one} aria-pressed={typed.syarat === one} onClick={() => type({ ...typed, syarat: one })}>{one}</button>)}</div>}</div>
        <div className={css.asked}><span>Yang tampil di layar:</span>{solved ? <b>6</b> : field("layar")}</div>
      </Sheet>
    </Scene>
  );
}

const SAVED = "let lama = 4;\nlet hari = 1;\nlet total = 0;\nwhile (hari < lama) {\n  total = total + 5000;\n  hari = hari + 1;\n}\nconsole.log(total);";
const savings: Judge = (code) => {
  const of = (lama: number) => shownBy(code, { lama }), is = (lama: number, want: string) => of(lama).join() === want, four = is(4, "20000"), six = is(6, "30000"), none = is(0, "0"), shown = shownBy(code), long = valueOf(code, "lama");
  const patched = is(0, "5000") && /\btotal\s*=\s*5000\s*;/.test(code);
  return {
    goals: [["4 hari jadi 20000", four], ["6 hari jadi 30000", six], ["0 hari jadi 0", none]],
    wrong: four && !six && idle(code, "lama") ? "Benar untuk 4 hari, tapi 6 hari tetap 20000. Variabel lama belum dipakai di programmu."
      : four && !six ? `Benar untuk 4 hari. Kalau lama 6, yang tampil ${told(of(6))}, harusnya 30000.`
      : four && patched ? "Untuk 4 hari benar, tapi 0 hari jadi 5000. Raka belum menabung, tapi sudah punya uang. Yang salah bukan nilai awal total."
      : four ? `Benar untuk 4 hari. Kalau lama 0, yang tampil ${told(of(0))}, harusnya 0, karena Raka belum menabung.`
      : shown.join() === "20000" && long !== 4 ? `Layarnya sudah 20000, tapi lama di programmu bukan 4 lagi. Kalau lama 4, yang tampil ${told(of(4))}.`
      : shown.join() === "15000" && /\bwhile\b|\bfor\b/.test(bare(code)) ? "Masih kurang 5000. Berapa isi hari waktu loop-nya berhenti?"
      : shown.length ? `Layar menampilkan ${told(shown)}, harusnya cuma 20000.`
      : /\bconsole\.log\b/.test(bare(code)) ? "console.log di programmu belum pernah jalan, jadi layarnya masih kosong." : "Belum ada yang ditampilkan. Baris console.log(total); jangan dihapus.",
    ...(four && six && patched && { belief: ["Hasil yang kurang cukup ditambal di awal", "Cari langkah yang hilang, lalu betulkan penyebabnya"] }),
  };
};
const MissingDay = (props: SceneProps) => (
  <WriteIt {...props} id="tabungan-kurang" title="Kurang 5000" file="tabungan.js" start={SAVED} judge={savings}
    words={["let"]} signs={["<", "<=", "=", "+", "-", ";"]}
    ask="Raka menabung 5000 tiap hari selama 4 hari. Harusnya 20000, tapi layarnya menampilkan 15000."
    todo="Telusuri dulu, betulkan programnya, lalu jalankan."
    hints={["Hitung iterasinya. 15000 itu berapa kali menabung?", "Waktu hari 4, syarat hari < lama hasilnya apa?", "Hari keempat juga harus ikut, jadi syaratnya hari <= lama."]}
    done={<p><b>Ketemu.</b> Iterasi keempat tadi tidak pernah jalan, karena 4 &lt; 4 itu false.</p>} />
);

const cakes = (kue: number) => `let kue = ${kue};\nlet tamu = 0;\nwhile (kue >= 3) {\n  kue = kue - 3;\n  tamu = tamu + 1;\n}\nconsole.log(kue);`;
const holdOf = (step: Step, name: string) => String(step.calls[0]!.holds.find((one) => one.name === name)?.value ?? "-");
/** What has to be written down for one step: a condition, a name that changed, or what is shown. */
const doneBy = (step: Step) => step.check ? String(step.check.result) : step.line === 7 ? step.printed.at(-1)! : holdOf(step, step.line === 4 || step.line === 1 ? "kue" : "tamu");
const ASKED: Record<number, string> = { 3: "Hasil kue >= 3:", 4: "Isi kue sekarang:", 5: "Isi tamu sekarang:", 7: "Yang tampil di layar:" };
const NOT_IT: Record<number, string> = { 3: "Ganti kue dengan isinya di tabel, lalu bandingkan dengan 3.", 4: "Ambil isi yang terakhir di tabel, lalu kerjakan hitungan di baris itu.", 5: "Ambil isi yang terakhir di tabel, lalu kerjakan hitungan di baris itu.", 7: "Baris 7 menampilkan isi kue yang terakhir." };
/** Why the program does not go to `line` after this step. */
function notThere(last: Step, line: number) {
  const { line: from, check } = last;
  if (from === 2 && line === 4) return "Sebelum isi loop jalan, syaratnya diperiksa dulu.";
  if (from === 4 && (line === 3 || line === 7)) return "Isi loop belum selesai. Masih ada satu baris lagi sebelum }.";
  if (from === 5 && line === 7) return "Loop belum tentu selesai. Program naik dulu ke syaratnya.";
  if (from === 5 && line === 4) return "Sebelum isi loop jalan lagi, syaratnya diperiksa dulu.";
  if (check?.result && line === 7) return "Syaratnya true, jadi isi loop dijalankan.";
  if (check && !check.result && (line === 4 || line === 5)) return "Syaratnya false, jadi isi loop dilewati.";
  return "Itu bukan baris berikutnya. Program jalan ke bawah, dan cuma naik lagi di akhir loop.";
}
/** Rows that stay in sight while someone works. More of them would push the code off a phone. */
const RECENT = 4;
function BeTheComputer(props: SceneProps) {
  const [kue] = useState(() => 6 + Math.floor(Math.random() * 3)), code = cakes(kue), steps = trace(code).steps;
  const [at, setAt] = useState(2), [asks, ask] = useState(false), [typed, type] = useState(""), [told, tell] = useState<{ text: string; miss: boolean }>();
  const last = steps[at - 1]!, next = steps[at], solved = !next, latest = useLatest(`${at} ${asks} ${told?.text}`), left = kue - 6;
  const pick = (line: number) => {
    if (line === 6) return tell({ text: "Tanda } cuma penutup, jadi tidak dicatat. Program naik ke mana sesudah itu?", miss: false });
    if (line !== next!.line) return tell({ text: notThere(last, line), miss: true });
    ask(true); tell(undefined);
  };
  const note = (value: string) => {
    if (!next || !value) return;
    if (value !== doneBy(next)) return tell({ text: NOT_IT[next.line]!, miss: true });
    setAt(at + 1); ask(false); type(""); tell(undefined);
  };
  const done = steps.slice(0, at), shown = solved ? done : done.slice(-RECENT);
  return (
    <Scene {...props} id="kue-nenek" title="Kue Nenek" solved={solved} miss={told?.miss}
      ask={`Nenek punya ${kue} kue, dan tiap tamu dapat 3. Sekarang kamu yang menjalankan programnya.`}
      todo="Ketuk baris yang jalan berikutnya, lalu isi akibatnya. Lanjutkan sampai program selesai."
      hints={asks || solved ? [] : ["Lihat baris terakhir di tabel. Itu baris yang baru saja jalan.",
        last.line === 2 ? "Sebelum isi loop jalan, syaratnya diperiksa dulu." : last.line === 4 ? "Isi loop belum selesai. Masih ada satu baris lagi sebelum }." : last.line === 5 ? "Program naik dulu ke syaratnya." : last.check?.result ? "Syaratnya true, jadi isi loop dijalankan." : "Syaratnya false, jadi isi loop dilewati."]}
      action={solved ? undefined : <ActionButton disabled={!asks || !!next!.check || !typed || !!told?.miss} onClick={() => note(typed)}>Cek</ActionButton>}
      say={solved ? <><ul className="goals"><li data-done>Semua langkah tercatat sampai program selesai</li></ul><p><b>Kamu baru saja jadi komputernya.</b> Dua tamu kebagian, {left ? `dan sisa ${left} kue.` : "dan kuenya habis."}</p></> : told && <p>{told.text}</p>}>
      <Listing file="kue.js" code={code} at={asks ? next!.line : last.line} onPick={solved ? undefined : pick} busy={asks} />
      <Sheet id="isi-kue" onSend={() => note(typed)} latest={latest}>
        <Trace caption={shown.length < done.length ? `Tabel jejak, ${done.length - shown.length} langkah lagi di atas` : "Tabel jejak"} head={["Baris", "kue", "tamu", "Hasil"]}
          rows={shown.map((step) => ({ name: step.line, cells: [holdOf(step, "kue"), holdOf(step, "tamu"), step.check ? String(step.check.result) : step.line === 7 ? `tampil ${step.printed.at(-1)}` : ""], fresh: step.check || step.line === 7 ? 2 : step.line === 5 || step.line === 2 ? 1 : 0 }))} />
        {!solved && (asks ? <div className={css.asked} role="group" aria-label={`Akibat baris ${next!.line}`}><span>Baris {next!.line}. {ASKED[next!.line]}</span>
          {next!.check ? <div>{["true", "false"].map((one) => <button type="button" key={one} onClick={() => note(one)}>{one}</button>)}</div>
            : <Field key={at} first form="isi-kue" label={ASKED[next!.line]!.replace(":", "")} value={typed} wrong={told?.miss} onChange={(value) => { type(value); tell(undefined); }} />}</div>
          : <p className={css.asked}>Baris mana yang jalan sesudah baris {last.line}?</p>)}
      </Sheet>
    </Scene>
  );
}

const TraceRecall = (props: SceneProps) => <Recall {...props} asked={traceQuestions} />;

export const scenes = [SwapScores, FillSwap, TraceTheory, TraceLoop, MissingDay, BeTheComputer, TraceRecall];
export { traceCards as theory } from "./teori-telusur";
