import { useState } from "react";
import { Istilah } from "../Istilah";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Js } from "../toys/Program";
import { functionsIn, type Plain, result, trace, uses, valueOf } from "../toys/run";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { Goals, type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import { useReply } from "./Pesan";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { edgeQuestions } from "./teori-uji-pinggir";
import css from "./uji-pinggir.module.css";

const EMPTY = { label: '"kosong"', put: '"kosong"' };

const LastOrder = (props: SceneProps) => (
  <GuessIt {...props} id="daftar-kosong" title="Pesanan terakhir" file="pesanan.js" code={'function terakhir(daftar) {\n  return daftar[daftar.length - 1];\n}\nconsole.log(terakhir(["teh", "kopi"]));\nconsole.log(terakhir([]));'}
    ask="terakhir mengambil isi paling belakang dari sebuah [array]. Baris 5 mengirim array kosong: tidak ada isinya di [indeks] mana pun." todo="Tebak yang ditampilkan baris 5."
    guesses={[
      { text: "kopi", no: "Tiap panggilan mendapat array-nya sendiri. Yang di baris 5 kosong.", belief: ["Fungsi ingat nilai dari panggilan sebelumnya", "Tiap panggilan memakai nilai yang dikirim saat itu"] },
      { text: "undefined" },
      { text: "0", no: "Length-nya memang 0, tapi yang dikembalikan isi di indeks length - 1.", belief: ["Array kosong menghasilkan 0", "Mengambil isi yang tidak ada menghasilkan undefined"] },
    ]}
    done={<p><b>Pas.</b> Length-nya 0, jadi yang diambil indeks -1. Di sana tidak ada isinya, dan hasilnya undefined.</p>} />
);

const SPENT: Record<number, string> = {
  15000: "Hasilnya 15000, dan itu benar: belum sampai 20000. Salahnya belum kelihatan.",
  20000: "",
  30000: "Hasilnya 28000, dan itu benar. Nilai yang jauh dari batas tidak membongkar apa-apa.",
};
function RightOnTheLine(props: SceneProps) {
  const [spent, spend] = useState<number>();
  const judge: Judge = (code) => { const shown = lastOf(code); return { goals: [["Hasilnya berbeda dari aturan", !!spent && shown !== undefined && Number(shown) !== (spent >= 20000 ? spent - 2000 : spent)]], wrong: spent && SPENT[spent] }; };
  return (
    <TuneIt {...props} id="pas-di-batas" title="Potongan belanja" file="kasir.js" ready={!!spent} judge={judge} label="Nilai yang dicoba"
      code={`function bayar(belanja) {\n  if (belanja > 20000) {\n    return belanja - 2000;\n  }\n  return belanja;\n}\n${spent ? `console.log(bayar(${spent}));` : "// pilih nilai yang dicoba"}`}
      knobs={Object.keys(SPENT).map(Number).map((one) => ({ id: String(one), text: `Coba ${one}`, on: spent === one, turn: () => spend(one) }))}
      ask="Aturan Bu Sri: belanja 20000 atau lebih dipotong 2000. Ada satu nilai di bawah ini yang hasilnya melanggar aturan itu." todo="Pilih nilai yang membongkar salahnya, lalu jalankan."
      hints={["Hitung dulu hasil yang benar untuk tiap nilai, dari aturannya.", "Lihat tanda di baris 2. Nilai mana yang diperlakukan berbeda oleh > dan >=?"]}
      done={<p><b>Ketahuan.</b> 20000 harusnya dipotong jadi 18000. Kodenya memakai {">"}, jadi yang pas di batas tidak ikut. Harusnya {">="}.</p>} />
  );
}

const EdgeTheory = (props: SceneProps) => <ReadTheory {...props} then="Pilih ujinya" />;

const COUNTS = [0, 1, 2, 3, 10], MOST = 3;
const fee = (count: number) => (count === 0 || count >= 3 ? 0 : 5000);
/** Three real programs, each with one bug. `line` is shown once all three are caught. */
const RAKA = [
  { name: "A", code: "function ongkir(barang) {\n  if (barang === 0) { return 0; }\n  if (barang > 3) { return 0; }\n  return 5000;\n}", line: "if (barang > 3) { return 0; }", why: "Harusnya >= 3." },
  { name: "B", code: "function ongkir(barang) {\n  if (barang >= 3) { return 0; }\n  return 5000;\n}", line: "return 5000;", why: "0 barang ikut sampai ke sini, karena tidak ada if yang memeriksa 0." },
  { name: "C", code: "function ongkir(barang) {\n  if (barang === 0) { return 0; }\n  if (barang >= 2) { return 0; }\n  return 5000;\n}", line: "if (barang >= 2) { return 0; }", why: "Harusnya >= 3." },
];
const answerOf = (code: string, count: number) => valueOf(code, `ongkir(${count})`);
/** The programs stay hidden until the end: the values have to come from the rule. */
function ThreeTests(props: SceneProps) {
  const [chosen, choose] = useState<number[]>([]), [tested, test] = useState<number[]>();
  useReply(String(tested));
  const caught = RAKA.map(({ code }) => !!tested?.some((count) => answerOf(code, count) !== fee(count))), solved = caught.every(Boolean), missed = RAKA.filter((_, i) => !caught[i]).map((one) => one.name);
  const turn = (count: number) => { test(undefined); choose(chosen.includes(count) ? chosen.filter((one) => one !== count) : [...chosen, count].sort((a, b) => a - b)); };
  const idle = tested?.filter((count) => count === 1 || count === 10);
  const check = () => { test(chosen); journal.add({ lesson: props.lesson, scene: "tiga-uji", kind: "guess", ok: RAKA.every(({ code }) => chosen.some((count) => answerOf(code, count) !== fee(count))) }); };
  return (
    <Scene {...props} guess id="tiga-uji" title="Tiga program Raka" solved={solved} miss={!!tested && !solved}
      ask="Aturan ongkos kirim: 0 barang gratis karena tidak ada yang dikirim, 1 atau 2 barang 5000, dan 3 barang atau lebih gratis." todo="Pilih tiga jumlah barang yang membongkar bug di ketiga program, lalu pencet “Uji ketiganya”."
      action={solved ? undefined : <ActionButton disabled={chosen.length !== MOST || !!tested} onClick={check}>Uji ketiganya</ActionButton>}
      hints={["Di mana ongkosnya berubah? Itu batasnya.", "Ongkosnya berubah antara 2 dan 3. Coba dua-duanya.", "Yang ketiga: nilai yang paling sering dilupakan."]}
      say={<><Goals list={RAKA.map(({ name }, i) => [`Bug di program ${name} ketahuan`, caught[i]!])} />
        {solved ? <p><b>Tiga uji, tiga bug.</b> 0 menangkap yang lupa kosong. 2 dan 3 menangkap yang salah di batas.</p>
          : tested && <p>Program {missed.join(" dan ")} lolos, padahal ada bug-nya. Di {idle!.join(" dan ")} barang ketiga program benar.{!(tested.includes(2) && tested.includes(3)) && " Batasnya ada di antara 2 dan 3."}{!tested.includes(0) && " Nilai yang paling sering dilupakan belum kamu coba."} Lepas satu dulu untuk mengganti.</p>}</>}>
      <Pane className="case" label="Hasil uji"><div data-machine="" className={css.sheet}>
        {tested ? <table className={css.table}><thead><tr><th scope="col">Barang</th>{RAKA.map(({ name }) => <th scope="col" key={name} aria-label={`Program ${name}`}>{name}</th>)}</tr></thead>
          <tbody>{tested.map((count) => <tr key={count}><th scope="row">{count}</th>{RAKA.map(({ name, code }) => { const gives = answerOf(code, count), broken = gives !== fee(count); return <td key={name} data-broken={broken || undefined}>{String(gives)}<small>{broken ? `harusnya ${fee(count)}` : "sesuai"}</small></td>; })}</tr>)}</tbody></table>
          : <p>{chosen.length === MOST ? `Sudah ${MOST}. Lepas satu dulu untuk mengganti.` : `Dipilih ${chosen.length} dari ${MOST}. Hasil ujinya muncul di sini.`}</p>}
      </div></Pane>
      {solved ? <Pane className="desk" label="Baris yang salah"><ul className={css.lines}>{RAKA.map(({ name, line, why }) => <li key={name}><b>Program {name}:</b> <code><Js code={line} /></code> {why}</li>)}</ul></Pane>
        : <div className={`options ${css.picks}`} role="group" aria-label="Jumlah barang yang diuji">{COUNTS.map((count) => <button type="button" key={count} aria-pressed={chosen.includes(count)} disabled={chosen.length === MOST && !chosen.includes(count)} onClick={() => turn(count)}>{count} barang</button>)}</div>}
    </Scene>
  );
}

const written = (value: Plain) => (Array.isArray(value) ? `[${value.map((one) => JSON.stringify(one)).join(", ")}]` : String(value));
const quoted = (value: Plain) => (typeof value === "string" ? `“${value}”` : written(value));
/** Whether an if was true when the function got this. Only then can it be said that the if ran. Calls in the program itself do not count. */
const ifRan = (code: string, call: string) => { const all = `${code}\n${call};`, lines = all.split("\n"), { steps } = trace(all), from = steps.findIndex((one) => one.calls[0]!.line === lines.length); return from >= 0 && steps.slice(from).some(({ check, line }) => check?.result && /\bif\b/.test(lines[line - 1]!)); };
/** The bodies of the loops, by their brackets. Texts are blanked out first, so a bracket in one does not count. */
function loopsOf(code: string) {
  const bare = code.replace(/"[^"\n]*"|'[^'\n]*'/g, (text) => " ".repeat(text.length)), end = (from: number, open: string, close: string) => { let deep = 0; for (let i = from; i < bare.length; i++) { if (bare[i] === open) deep++; else if (bare[i] === close && !--deep) return i; } return bare.length; };
  return [...bare.matchAll(/\b(?:for|while)\s*\(/g)].map((one) => { const body = bare.indexOf("{", end(one.index + one[0].length - 1, "(", ")")); return body < 0 ? "" : bare.slice(body, end(body, "{", "}")); });
}
/** What a function gives for each case, and the first one that is not what the rule says. */
function tried(code: string, name: string, cases: [sent: Plain[], want: Plain][]) {
  const gives = cases.map(([sent]) => valueOf(code, `${name}(${written(sent)})`)), off = cases.findIndex(([, want], i) => gives[i] !== want);
  // The function may break only once it is called, and the program itself need not call it.
  const { error } = result(code), broke = error ?? cases.map(([sent]) => result(`${code}\n${name}(${written(sent)});`).error).find(Boolean);
  return { gives, broke, first: off < 0 ? undefined : `Untuk ${written(cases[off]![0])} hasilnya ${quoted(gives[off])}, harusnya ${quoted(cases[off]![1])}.` };
}

const guard: Judge = (code) => {
  const { gives: [none, one, two], broke, first } = tried(code, "terakhir", [[[], "kosong"], [["teh"], "teh"], [["teh", "kopi"], "kopi"]]), empty = none === "kosong";
  const early = empty && one === "kosong" && two === "kopi";
  return {
    goals: [["Array kosong jadi kosong", empty], ['Satu isi, ["teh"], jadi teh', one === "teh"], ['Dua isi, ["teh", "kopi"], jadi kopi', two === "kopi"]],
    wrong: broke ? <><b>Baris {broke.line}.</b> {broke.text}</>
      : empty && one === "kosong" && two === "kosong" ? "Sekarang semuanya jadi “kosong”, juga yang ada isinya. " + (uses(code, "if") ? "Syaratnya harus false kalau ada isinya." : "Pakai if.")
      : early ? "Array yang isinya cuma teh ikut dianggap kosong. Yang kosong length-nya 0."
      : none === undefined && /===\s*\[\s*\]|\[\s*\]\s*===/.test(code) ? "Masih undefined. daftar dan [] itu dua array yang berbeda, walaupun sama-sama kosong. Periksa length-nya."
      : none === undefined && ifRan(code, "terakhir([])") && code.match(/\breturn\b/g)?.length === 1 ? "if-nya jalan, tapi fungsinya belum mengembalikan apa-apa di sana."
      : first,
    ...(early && { belief: ["Satu isi sama saja dengan kosong", "Kosong dan satu isi itu dua pinggir yang berbeda"] }),
  };
};
const NoOrders = (props: SceneProps) => (
  <WriteIt {...props} id="jaga-kosong" title="Kalau belum ada pesanan" file="pesanan.js" judge={guard} words={["if ( )", "return", ".length", EMPTY]} signs={["===", ";"]} names={["0"]}
    start={"function terakhir(daftar) {\n\n  return daftar[daftar.length - 1];\n}\nconsole.log(terakhir([]));"}
    ask="Kalau belum ada pesanan, layar Bu Sri menampilkan undefined. Harusnya “kosong”." todo={'Tulis di baris 2 supaya array kosong menghasilkan teks "kosong".'}
    hints={["Array kosong length-nya berapa?", 'Kalau daftar.length === 0, langsung return "kosong".', 'if (daftar.length === 0) { return "kosong"; }']}
    done={<p><b>Aman.</b> Array kosong sekarang punya jawabannya sendiri, dan yang ada isinya jalan seperti biasa.</p>} />
);

/** The highest stands in the middle, first, at the end and alone, so one fixed place never passes. [3, 5, 8] rises twice, for a return at the first higher one, and [-8, -20, -12] rises after a fall, for looking at the one before only. */
const DEGREES: [number[], Plain][] = [[[4, 9, 6], 9], [[-8, -20, -12], -8], [[3, 5, 8], 8], [[7], 7], [[], "kosong"]];
const fridge: Judge = (code) => {
  const named = functionsIn(code).includes("tertinggi"), { gives, broke, first } = named ? tried(code, "tertinggi", DEGREES) : { gives: [], broke: result(code).error, first: undefined }, [plain, minus, late, single, none] = gives;
  // Lowest and first are the same in [4, 9, 6], and not in [-8, -20, -12].
  const lowest = plain === 4 && minus === -20, stuck = plain === 4 && minus === -8 && late === 3, early = loopsOf(code).some((body) => /\breturn\b/.test(body)), zero = minus === 0 && plain === 9 && /(?<!for\s*\(\s*)\blet\s+\w+\s*=\s*0\s*;/.test(code), prints = plain === undefined && shownBy(`${code}\ntertinggi([4, 9, 6]);`).length > shownBy(code).length;
  return {
    goals: DEGREES.map(([sent, want], i) => [`${written(sent)}: ${written(want)}`, named && gives[i] === want]),
    wrong: broke ? <><b>Baris {broke.line}.</b> {broke.text}</>
      : !named ? "Fungsinya harus bernama tertinggi, dibuat dengan function."
      : prints ? "Fungsinya menampilkan, belum mengembalikan. Pakai return."
      : lowest ? `Yang kembali malah yang paling rendah.${uses(code, "if", "<") ? " Cek arah tanda di if." : ""}`
      : stuck ? <>Yang kembali selalu isi pertama. {early ? <>return-nya ada di dalam <Istilah word="loop" />, jadi fungsinya selesai sebelum semua isi diperiksa. Pindahkan ke bawah {"}"}.</> : !loopsOf(code).length && "Isi yang lain belum diperiksa."}</>
      : zero ? "Untuk [-8, -20, -12] hasilnya 0, padahal 0 tidak ada di array-nya. Mulai dari isi pertama, bukan dari 0."
      : plain === 9 && late === 5 && early ? <>{first} return-nya ada di dalam <Istilah word="loop" />, jadi fungsinya selesai sebelum semua isi diperiksa. Pindahkan ke bawah {"}"}.</>
      : single === undefined && plain !== undefined && early ? <>return-nya ada di dalam <Istilah word="loop" />, dan untuk satu isi loop itu tidak pernah jalan. Pindahkan ke bawah {"}"}.</>
      : plain === 9 && late === 8 && single === 7 && none === undefined ? `Untuk array kosong hasilnya undefined. ${ifRan(code, "tertinggi([])") ? "if-nya jalan, tapi belum mengembalikan apa-apa di sana." : "Periksa length-nya di awal fungsi."}`
      : first,
    ...(zero && { belief: ["Nilai awal 0 selalu aman", "Kalau semua isinya di bawah nol, 0 menang padahal tidak ada"] }),
  };
};
const Fridge = (props: SceneProps) => (
  <WriteIt {...props} id="suhu-kulkas" title="Kulkas Nenek" file="suhu.js" start="" judge={fridge} words={["function ( )", "let", "if ( )", "for ( )", "return", ".length", EMPTY, "console.log( )"]} signs={["[ ]", "=", "===", "<", ">", ",", ";"]} names={["i"]}
    ask="Nenek mencatat suhu kulkasnya di sebuah array. Suhu di bawah nol ditulis dengan minus, misalnya -8, dan -8 lebih tinggi daripada -12." todo={'Buat fungsi tertinggi yang menerima array itu dan mengembalikan suhu paling tinggi. Kalau array-nya kosong, kembalikan teks "kosong".'}
    hints={["Tangani dulu array kosong, seperti di “Kalau belum ada pesanan”.", "Simpan isi pertama: let tinggi = suhu[0];", "Di dalam loop, kalau suhu[i] > tinggi, ganti tinggi dengan suhu[i].", "Sesudah loop, return tinggi;"]}
    done={<p><b>Tahan di semua pinggir.</b> Biasa, minus, satu isi, dan kosong. Fungsi seperti ini yang berani dipakai orang lain.</p>} />
);

const EdgeRecall = (props: SceneProps) => <Recall {...props} asked={edgeQuestions} />;

export const scenes = [LastOrder, RightOnTheLine, EdgeTheory, ThreeTests, NoOrders, Fridge, EdgeRecall];
export { edgeCards as theory } from "./teori-uji-pinggir";
