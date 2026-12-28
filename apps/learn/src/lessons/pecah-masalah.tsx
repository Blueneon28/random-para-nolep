import { useState } from "react";
import { Istilah } from "../Istilah";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Code, Line } from "../toys/Code";
import { Machine } from "../toys/Machine";
import { Js, Program } from "../toys/Program";
import { functionsIn, result, valueOf } from "../toys/run";
import { useRun } from "../toys/useRun";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { type Fill, FillIt } from "./Isian";
import { Goals, type Judge, lastOf, useSight, WriteIt } from "./Jalankan";
import { Scene, type SceneProps } from "./Scene";
import { bare, counterOf, inLoop, sentTo } from "./sebab";
import { ReadTheory } from "./Teori";
import { splitQuestions } from "./teori-pecah-masalah";
import css from "./pecah-masalah.module.css";

const LESSON = "pecah-masalah";
const SNACKS = [["Donat", 3000], ["Es buah", 5000], ["Mi goreng", 8000]] as const;
/** Counts wrong on purpose: the snack that costs exactly 5000 is left out. */
const TOO_FEW = "let harga = [3000, 5000, 8000];\nlet jumlah = 0;\nfor (let i = 0; i < harga.length; i++) {\n  if (harga[i] < 5000) { jumlah = jumlah + 1; }\n}\nconsole.log(jumlah);";
const COUNTS: Record<string, string | undefined> = { 1: "Yang harganya tepat 5000 juga dihitung.", 2: undefined, 3: "8000 lebih mahal dari 5000." };
/** Counted by hand first. Only then a program comes that counts something else, so its mistake is noticed. */
function CountByHand(props: SceneProps) {
  const [picked, pick] = useState<string>(), run = useRun(TOO_FEW), right = picked === "2", solved = right && run.ended;
  useSight(run, solved);
  const choose = (count: string) => {
    if (right) return;
    pick(count);
    if (count === "2") run.play();
    journal.add({ lesson: LESSON, scene: "hitung-tangan", kind: "guess", ok: count === "2", ...(count === "1" && { thought: "“5000 atau kurang” berarti di bawah 5000", truth: "Yang tepat 5000 ikut dihitung" }) });
  };
  return (
    <Scene {...props} guess id="hitung-tangan" title="Uang Dini 5000" solved={solved} miss={!!picked && !right}
      ask="Dini mau tahu ada berapa jajanan yang harganya 5000 atau kurang." todo="Hitung sendiri dulu. Berapa jawabannya?"
      say={solved ? <p><b>Pas, 2.</b> Tapi program ini menampilkan 1. Tanda &lt; tidak menghitung yang tepat 5000. Karena sudah menghitung sendiri, kamu langsung tahu programnya salah.</p> : picked && !right ? <p>{COUNTS[picked]}</p> : undefined}>
      <Pane className="case" label={right ? "Isi memori dan layar" : "Jajanan dan harganya"}>
        {right ? <Machine run={run} auto /> : <ul className={css.snacks}>{SNACKS.map(([name, price]) => <li key={name}><span>{name}</span><b>{price}</b></li>)}</ul>}
      </Pane>
      <div className="stack">
        {right && <Program title="jajan.js" code={TOO_FEW} run={run} />}
        <div className="options three" role="group" aria-label="Pilih jawabanmu">{Object.keys(COUNTS).map((count) => <button type="button" key={count} aria-pressed={picked === count} onClick={() => choose(count)}>{count}</button>)}</div>
      </div>
    </Scene>
  );
}

const SENT: Record<string, string | undefined> = { harga: "Uangnya juga berbeda tiap hari. Fungsinya tahu dari mana?", uang: "Daftar harganya juga berbeda tiap hari. Fungsinya tahu dari mana?", "harga, uang": undefined };
const GIVEN: Record<string, string | undefined> = { "daftar jajanannya": "Yang diminta jumlahnya, bukan jajanannya satu per satu.", "satu angka": undefined, "true atau false": "Itu menjawab “cukup atau tidak”. Yang diminta “berapa”." };
/** What goes in and what comes back, decided while there is no code yet. So nothing runs here. */
function InAndOut(props: SceneProps) {
  const [sent, send] = useState<string>(), [given, give] = useState<string>(), [checked, check] = useState(false);
  const ready = !!sent && !!given, wrong = ready ? SENT[sent] ?? GIVEN[given] : undefined, solved = checked && !wrong;
  const choose = (set: (one: string) => void) => (one: string) => { if (solved) return; check(false); set(one); };
  const judge = () => {
    check(true);
    journal.add({ lesson: LESSON, scene: "masuk-dan-kembali", kind: "guess", ok: !wrong, ...(wrong && { thought: `Masuk: ${sent}. Kembali: ${given}`, truth: "Masuk: harga dan uang. Kembali: satu angka" }) });
  };
  const group = (name: string, all: Record<string, string | undefined>, now: string | undefined, set: (one: string) => void) => (
    <div className="options three" role="group" aria-label={name}>{Object.keys(all).map((one) => <button type="button" key={one} aria-pressed={now === one} onClick={() => choose(set)(one)}>{one}</button>)}</div>
  );
  return (
    <Scene {...props} guess id="masuk-dan-kembali" title="Apa yang masuk, apa yang kembali?" solved={solved} miss={checked && !solved}
      ask="Dini mau satu fungsi untuk menghitung jajanan yang uangnya cukup. Daftar harga dan uangnya bisa berbeda tiap hari." todo="Pilih yang dikirim ke fungsi dan yang dikembalikan, lalu cek."
      action={solved ? undefined : <ActionButton disabled={!ready} onClick={judge}>Cek</ActionButton>}
      hints={["Apa saja yang bisa berbeda tiap hari?", "Kata “menghitung” meminta hasil berupa apa?"]}
      say={<><Goals list={[["Semua yang berbeda tiap hari ikut dikirim", checked && !SENT[sent!]], ["Hasilnya menjawab “berapa”", checked && !GIVEN[given!]]]} />
        {solved ? <p><b>Jelas sekarang.</b> <code>function cukup(harga, uang)</code>, dan yang kembali satu angka. Kodenya belum ada, tapi bentuknya sudah pasti.</p> : checked && <p>{wrong}</p>}</>}>
      <Code title="jajan.js" still>
        <Line hot={!!sent}><Js code={`function cukup(${sent ?? " "}) {`} /></Line>
        <Line hot={!!given} indent={1}><Js code={`// kembali: ${given ?? "?"}`} /></Line>
        <Line><Js code="}" /></Line>
      </Code>
      {/* Once it is settled the choices make room for the reply, or that would cover the task on a small phone. */}
      <div className="desk">{solved ? <p>Masuk: {sent}. Kembali: {given}.</p> : <>
        <p>Yang dikirim</p>{group("Yang dikirim", SENT, sent, send)}
        <p>Yang dikembalikan</p>{group("Yang dikembalikan", GIVEN, given, give)}
      </>}</div>
    </Scene>
  );
}

const SplitTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun langkahnya" />;

const STEPS: Fill[] = [
  { say: "Bagi total dengan banyaknya nilai", code: "let hasil = total / nilai.length;" }, { say: "Kembalikan hasilnya", code: "return hasil;" },
  { say: "Mulai total dari 0", code: "let total = 0;" }, { say: "Tambahkan tiap nilai ke total", code: "for (let i = 0; i < nilai.length; i++) { total = total + nilai[i]; }" },
];
const mean: Judge = (code) => {
  const whole = STEPS.every((one) => code.includes(one.code)), { printed, error } = result(code), early = error?.real?.text.includes("'hasil'");
  return {
    goals: [["Keempat langkah terpakai", whole], ["Layar menampilkan 8", printed.at(-1) === "8"]],
    wrong: error && early ? <><b>Baris {error.line}.</b> {error.text} Kembalikan hasilnya paling akhir.</> : error ? undefined
      : !whole ? "Masih ada langkah yang belum dipakai." : printed.at(-1) === "0" ? "Layar menampilkan 0. Waktu dibagi, total masih kosong." : `Layar menampilkan ${printed.at(-1)}, sedangkan hitungan tanganmu 8.`,
  };
};
const Average = (props: SceneProps) => (
  <FillIt {...props} id="rata-rata-raka" title="Rata-rata nilai Raka" file="rata.js" fills={STEPS} judge={mean} empty="langkah yang kamu pilih" label="Langkah yang bisa dipakai"
    lines={["function rata(nilai) {", 1, 1, 1, 1, "}", "console.log(rata([7, 8, 9]));"]}
    ask="Rata-rata itu semua nilai dijumlahkan, lalu dibagi banyaknya nilai. Untuk 7, 8, 9: 24 dibagi 3, jadi 8." todo="Ketuk keempat langkahnya sampai layar menampilkan 8, lalu jalankan."
    hints={["Ikuti hitungan tangan di atas. Apa yang kamu lakukan sebelum membagi?"]}
    done={<p><b>Pas, sama dengan hitungan tangan.</b> Empat kalimat, empat baris kode.</p>} />
);

const ENOUGH = "function cukup(harga, uang) {\n  let jumlah = 0;\n  for (let i = 0; i < harga.length; i++) {\n    \n  }\n  return jumlah;\n}\nconsole.log(cukup([3000, 5000, 8000], 5000));";
const enough: Judge = (code) => {
  const shown = lastOf(code), four = valueOf(code, "cukup([1000, 2000, 9000, 4000], 4000)"), right = shown === "2", of = (list: number[], uang: number) => valueOf(code, `cukup([${list.join(", ")}], ${uang})`);
  const others = four === 3 && of([4500, 1000], 4000) === 1 && of([9000], 4000) === 0 && of([1000], 4000) === 1, same = of([9, 9], 5), text = bare(code), loop = inLoop(code);
  const whole = /\bif\s*\(\s*(?:harga\s*[<>]|[^)]*[<>]=?\s*harga\s*\))/.test(code);
  return {
    goals: [["Layar menampilkan 2", right], ["Benar juga untuk daftar dan uang lain", right && others]],
    wrong: whole ? "Itu membandingkan seluruh array. Ambil satu harga dengan indeks."
      : shown === "0" ? "Belum ada yang dihitung. Tambah jumlah waktu uangnya cukup."
      : /\bjumlah\s*(?:\+=|=\s*jumlah\s*\+)\s*harga\s*\[|\]\s*\+\s*jumlah\b/.test(text) ? "Itu menjumlahkan harganya. Yang dihitung banyaknya, jadi tambah 1."
      : shown === "3" ? /\bif\b/.test(text) ? "Semua ikut dihitung. Cek syarat di dalam if." : "Semua ikut dihitung. Pakai if supaya cuma yang cukup."
      : /\breturn\b/.test(loop) ? `Layar menampilkan ${shown}. Ada return di dalam loop, jadi fungsinya selesai sebelum semua harga dilihat.`
      : /\bjumlah\s*=\s*1\s*[;}]/.test(`${loop};`) ? "jumlah selalu diisi 1, belum ditambah. Pakai jumlah = jumlah + 1."
      : shown === "1" && four === 2 ? "Hitungan tanganmu 2. Harga yang tepat 5000 belum ikut."
      : shown === "1" && four === 1 && same === 2 ? "Yang terhitung malah yang kemahalan."
      : shown === "1" && four === 1 && /===/.test(loop) ? "Yang terhitung cuma harga yang tepat sama dengan uang. Yang lebih murah juga cukup."
      : right ? /harga\s*\[[^\]]*\]\s*[<>]=?\s*\d/.test(loop) ? "Benar untuk uang 5000 saja. Bandingkan dengan uang." : "Cocok untuk contoh ini, tapi belum untuk daftar lain. Tambah jumlah 1 tiap kali harganya sama dengan uang atau kurang."
      : `Layar menampilkan ${shown}, sedangkan hitungan tanganmu 2.`,
    ...(shown === "1" && four === 2 && { belief: ["“5000 atau kurang” berarti di bawah 5000", "Yang tepat di batasnya ikut dihitung"] }),
    ...(right && !others && { belief: ["Cukup benar untuk satu contoh", "Fungsinya harus benar untuk daftar dan uang lain juga"] }),
  };
};
const CountEnough = (props: SceneProps) => (
  <WriteIt {...props} id="cukup-uangnya" title="Hitung yang cukup" file="jajan.js" start={ENOUGH} judge={enough} words={["if ( )", { label: "harga[i]", put: "harga[i]" }]} signs={["<", "<=", ">", "=", "+", ";"]} names={["1"]}
    ask="Tinggal satu langkah: kalau harganya sama dengan uang atau kurang, tambah jumlahnya 1." todo="Tulis langkah itu di dalam [loop]."
    hints={["Satu harga di dalam loop ditulis harga[i].", "“Sama dengan atau kurang” ditulis <=.", "if (harga[i] <= uang) { jumlah = jumlah + 1; }"]}
    done={<p><b>Dua, sama dengan hitunganmu.</b> Yang tepat 5000 sekarang ikut.</p>} />
);

const dearest: Judge = (code) => {
  const made = functionsIn(code).includes("termahal"), of = (list: number[]) => (made ? valueOf(code, `termahal([${list.join(", ")}])`) : undefined);
  const first = of([4000, 15000, 7000]), down = of([9000, 3000, 5000]), up = of([1000, 2000, 3000]), all = first === 15000 && down === 9000 && up === 3000 && of([2000]) === 2000 && of([2000, 1000, 5000, 6000, 3000]) === 6000, shown = lastOf(code);
  // Tells apart what looks the same for the three prices of the task: where the loop ends, and where the function does.
  const long = of([2000, 1000, 5000, 6000, 3000]), loop = inLoop(code), leaves = /\breturn\b/.test(loop), i = counterOf(code);
  const place = !!i && typeof first === "number" && first < 3 && new RegExp(`(?:=|\\breturn)\\s*${i}\\s*[;}]`).test(`${loop};`);
  const back = bare(code).match(/\breturn\s+(\w+)\s*[;}]/)?.[1];
  const missed = ([[[9000, 3000, 5000], down], [[1000, 2000, 3000], up], [[2000], of([2000])], [[2000, 1000, 5000, 6000, 3000], long]] as const).find(([list, got]) => got !== Math.max(...list));
  return {
    goals: [["Fungsi termahal", made], ["Layar: 15000", shown === "15000" && sentTo(code, "termahal").includes("[4000, 15000, 7000]")], ["Daftar lain juga benar", all]],
    wrong: !made ? "Buat fungsinya dulu, dengan nama termahal."
      : all ? "Fungsinya sudah benar. Tampilkan hasilnya untuk [4000, 15000, 7000]."
      : first === undefined ? /\breturn\s+\w/.test(bare(code)) ? "Fungsinya mengembalikan undefined. Cek apa yang ditulis sesudah return." : "Fungsinya belum mengembalikan apa-apa."
      : Array.isArray(first) ? "Fungsinya mengembalikan seluruh daftarnya. Yang diminta satu harga."
      : first === 15000 && down === 15000 ? "Benar untuk daftar ini saja. Cari dari isi harga."
      : first === 15000 && down === 3000 && up === 2000 ? "Kebetulan yang termahal ada di indeks 1. Di daftar lain letaknya bisa berbeda, jadi bandingkan semuanya."
      : first === 15000 && up === 2000 && leaves ? long === 5000 ? "Kebetulan benar. Fungsinya selesai begitu bertemu harga yang lebih mahal, sebelum melihat 7000. Taruh return sesudah loop."
        : <>Kebetulan benar. Fungsinya selesai di <Istilah word="iterasi" /> pertama, sebelum melihat 7000. Taruh return sesudah loop.</>
      : first === 15000 && up === 2000 && long === 6000 ? "Cocok untuk daftar ini, tapi harga terakhir belum ikut dibandingkan. Cek batas loop-nya."
      : first === 15000 && down === 9000 && up === 3000 && loop && !/\blength\b/.test(bare(code)) ? "Benar untuk tiga harga saja. Pakai harga.length, supaya harga keempat juga ikut dibandingkan."
      : first === 15000 && missed ? `Cocok untuk daftar ini, tapi untuk [${missed[0].join(", ")}] hasilnya ${missed[1] ?? "undefined"}. Harusnya ${Math.max(...missed[0])}.`
      : place ? `${first} itu indeks. ${back && new RegExp(`\\bharga\\s*\\[\\s*${back}\\s*\\]`).test(bare(code)) ? `Kembalikan harganya, yaitu harga[${back}].` : `Simpan harganya, yaitu harga[${i}].`}`
      : first === 4000 && down === 9000 ? leaves ? "Fungsinya selesai di iterasi pertama, sebelum sampai ke 15000. Taruh return sesudah loop." : /\bif\b/.test(loop) && back && back !== i ? `Itu harga pertama. Isi ${back} belum pernah diganti.` : "Itu harga pertama. Bandingkan juga dengan harga sesudahnya."
      : first === 4000 && down === 3000 ? "Itu yang paling murah."
      : first === 7000 && down === 5000 ? /\bpaling\s*=/.test(loop) ? "7000 itu harga terakhir. Ganti paling cuma kalau harganya lebih mahal." : "7000 itu harga terakhir. Bandingkan semua harganya."
      : first === 7000 && />\s*harga\s*\[\s*0\s*\]|harga\s*\[\s*0\s*\]\s*</.test(loop) ? "Tiap harga dibandingkan dengan yang pertama. Bandingkan dengan paling, yang paling mahal sejauh ini."
      : `Untuk [4000, 15000, 7000] fungsinya mengembalikan ${first}, bukan 15000.`,
    ...(shown === "15000" && !all && { belief: ["Program yang hasilnya cocok pasti benar", "Coba juga daftar lain, dengan yang termahal di tempat lain"] }),
  };
};
const MostExpensive = (props: SceneProps) => (
  <WriteIt {...props} id="paling-mahal" title="Yang paling mahal" file="termahal.js" start="" judge={dearest} words={["function ( )", "let", "for ( )", "if ( )", "return", "console.log( )", ".length"]} signs={["=", "<", ">", "( )", "[ ]", ",", ";"]}
    ask="Bu Sri mau tahu harga paling mahal di daftarnya. Daftarnya selalu berisi paling sedikit satu harga." todo="Buat fungsi termahal(harga) yang mengembalikan harga paling mahal. Lalu tampilkan untuk [4000, 15000, 7000]."
    hints={["Bayangkan melihat kartu harga satu per satu. Yang perlu kamu ingat cuma satu: yang paling mahal sejauh ini.", "Mulai dari harga pertama. Dengan loop, bandingkan tiap harga. Kalau lebih mahal, ingat yang itu.", "Di dalam loop: if (harga[i] > paling) { paling = harga[i]; }"]}
    done={<p><b><Istilah word="Algoritma" /> pertamamu jadi.</b> Ingat satu, bandingkan dengan sisanya, ganti kalau ada yang lebih mahal.</p>} />
);

const SplitRecall = (props: SceneProps) => <Recall {...props} asked={splitQuestions} />;

export const scenes = [CountByHand, InAndOut, SplitTheory, Average, CountEnough, MostExpensive, SplitRecall];
export { splitCards as theory } from "./teori-pecah-masalah";
