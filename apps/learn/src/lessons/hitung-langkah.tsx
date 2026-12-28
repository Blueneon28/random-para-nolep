import { useEffect, useRef, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { isCalm } from "../lib/settings";
import { Program } from "../toys/Program";
import { functionsIn, result, trace, valueOf } from "../toys/run";
import { ActionButton } from "../ui/controls/Action";
import { added, hasLoop, putInto, returnsInLoop } from "./bukti";
import { looksOf, WAYS, type Way } from "./cara-hitung";
import { Recall } from "./Ingat";
import { Goals, type Judge, lastOf, WriteIt } from "./Jalankan";
import cardCss from "./Kartu.module.css";
import { useReply } from "./Pesan";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { growthQuestions } from "./teori-hitung-langkah";
import css from "./hitung-langkah.module.css";

const LESSON = "hitung-langkah";
/** Hints that belong to one question of a scene. Those that were open close when the next question comes. */
function useHintsOf(question: number, hints: string[]) {
  const [seen, see] = useState(question);
  useEffect(() => see(question), [question]);
  return seen === question ? hints : [];
}
const TWICE: Record<string, { no?: string; belief?: [string, string] }> = {
  11: {},
  20: { no: "Kartunya dua kali lipat, tapi satu langkah sudah membuang setengahnya. Sisanya butuh paling banyak 10.", belief: ["Kartu dua kali lipat, langkah pasti dua kali lipat", "Tergantung caranya. Binary search cuma tambah 1"] },
  1010: { no: "Seribu kartu tambahannya tidak dilihat satu per satu. Satu langkah membuang setengah dari semuanya.", belief: ["Kartu tambahannya dilihat satu per satu", "Satu langkah membuang setengah dari semuanya"] },
};
/** Any guess is really counted, so the number under the second pile comes from the search itself. */
function TwiceTheCards(props: SceneProps) {
  const [picked, pick] = useState<string>(), solved = !!picked && !TWICE[picked]!.no;
  useReply(`${picked}`);
  const choose = (count: string) => {
    if (solved) return;
    pick(count);
    const { no, belief } = TWICE[count]!;
    journal.add({ lesson: LESSON, scene: "dua-ribu-kartu", kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...props} guess id="dua-ribu-kartu" title="Dari 1000 jadi 2000" solved={solved} miss={!!picked && !solved}
      ask="Tiap langkah binary search membuang setengah kartu. Untuk 1000 kartu, paling banyak 10 langkah." todo="Tebak: paling banyak berapa langkah untuk 2000 kartu?"
      say={solved ? <p><b>Cuma tambah 1.</b> Langkah pertama membuang setengahnya, dan sisanya paling banyak 1000 kartu.</p> : picked && <p>{TWICE[picked]!.no}</p>}>
      <Pane className="case" label="Dua tumpukan kartu"><div data-machine="" className={css.piles}>
        <div style={{ width: "50%" }}><p>1000 kartu</p><i /></div><p>Binary search: paling banyak <b>{looksOf("Binary search", 1000)}</b> langkah</p>
        <div><p>2000 kartu</p><i /></div><p>Binary search: paling banyak <b>{picked ? looksOf("Binary search", 2000) : "?"}</b> langkah</p>
      </div></Pane>
      <div className="stack"><div className={`options ${cardCss.abreast}`} role="group" aria-label="Pilih tebakanmu">{Object.keys(TWICE).map((count) => <button type="button" key={count} aria-pressed={picked === count} onClick={() => choose(count)}>{count}</button>)}</div></div>
    </Scene>
  );
}

const COUNTS = [10, 100, 1000];
/** What a wrong way does between the two rows that were asked for. */
const tenfold = (way: Way) => {
  const [before, after] = [looksOf(way, 10), looksOf(way, 100)];
  return `Dari 10 kartu ke 100 kartu, langkahnya dari ${before} ke ${after}. Itu ${way === "Binary search" ? `cuma tambah ${after - before}` : `${after / before} kali lipat`}.`;
};
function TenTimes(props: SceneProps) {
  const [way, take] = useState<Way>(WAYS[0]), [cards, deal] = useState(COUNTS[0]!), [table, fill] = useState<Record<string, number>>({}), [last, mark] = useState(""), [picked, pick] = useState<Way>();
  const has = (one: Way, count: number) => table[`${one} ${count}`] !== undefined;
  // From 10 straight to 1000 the cards themselves are a hundred times as many, and the plain search would look like the answer.
  const filled = WAYS.every((one) => has(one, 10) && has(one, 100)), solved = picked === "Selection sort", key = `${way} ${cards}`;
  const hints = useHintsOf(filled ? 1 : 0, [filled ? "Bandingkan dua angka di kolom yang sama. Yang bawah berapa kali yang atas?" : "Pilih satu cara dan banyaknya kartu, lalu pencet Hitung. Ulangi sampai baris 10 dan 100 penuh."]);
  useReply(`${filled} ${picked}`);
  const count = () => { fill({ ...table, [key]: looksOf(way, cards) }); mark(key); };
  const choose = (one: Way) => {
    if (solved) return;
    pick(one);
    journal.add({ lesson: LESSON, scene: "sepuluh-kali-lipat", kind: "guess", ok: one === "Selection sort", ...(one !== "Selection sort" && { thought: `Langkah ${one} jadi 100 kali lipat`, truth: tenfold(one) }) });
  };
  return (
    <Scene {...props} guess={filled} id="sepuluh-kali-lipat" title="Sepuluh kali lipat" solved={solved} miss={!!picked && !solved} step={filled ? 1 : 0}
      ask="Waktu kartunya jadi 10 kali lipat, langkah tiap cara bertambah dengan pola yang berbeda." todo="Isi baris 10 dan 100, lalu pilih cara yang langkahnya jadi sekitar 100 kali lipat."
      hints={hints}
      action={filled ? undefined : <ActionButton disabled={table[key] !== undefined} onClick={count}>{table[key] === undefined ? "Hitung" : "Sudah dihitung"}</ActionButton>}
      say={<><Goals list={[["Baris 10 dan 100 terisi", filled], ["Yang jadi 100 kali lipat ketemu", solved]]} />
        {solved ? <p><b>Selection sort.</b> Kartunya 10 kali lipat, langkahnya sekitar 100 kali lipat.</p> : picked && <p>{tenfold(picked)}</p>}</>}>
      <Pane className="case" label="Tabel langkah"><div data-machine=""><table className={css.steps}>
        <caption><b>Banyaknya langkah.</b> Satu langkah itu satu kartu dilihat, atau satu perbandingan di selection sort.</caption>
        <thead><tr><th scope="col">Kartu</th>{WAYS.map((one) => <th scope="col" key={one}>{one}</th>)}</tr></thead>
        <tbody>{COUNTS.map((row) => <tr key={row}><th scope="row">{row}</th>{WAYS.map((one) => <td key={one} data-new={last === `${one} ${row}` || undefined}>{table[`${one} ${row}`] ?? (solved ? looksOf(one, row) : "?")}</td>)}</tr>)}</tbody>
      </table></div></Pane>
      <div className="desk">{filled ? <>
        <p>Cara mana yang langkahnya jadi sekitar 100 kali lipat?</p>
        <div className={`options ${cardCss.abreast}`} role="group" aria-label="Pilih caranya">{WAYS.map((one) => <button type="button" key={one} aria-pressed={picked === one} onClick={() => choose(one)}>{one}</button>)}</div>
      </> : <>
        <p>Caranya</p>
        <div className={`options ${cardCss.abreast}`} role="group" aria-label="Cara">{WAYS.map((one) => <button type="button" key={one} aria-pressed={way === one} onClick={() => take(one)}>{one}</button>)}</div>
        <p>Banyaknya kartu</p>
        <div className={`options ${cardCss.abreast}`} role="group" aria-label="Banyaknya kartu">{COUNTS.map((one) => <button type="button" key={one} aria-pressed={cards === one} onClick={() => deal(one)}>{one}</button>)}</div>
      </>}</div>
    </Scene>
  );
}

const GrowthTheory = (props: SceneProps) => <ReadTheory {...props} then="Pasangkan polanya" />;

const body = (inside: string) => `let n = 8;\nlet langkah = 0;\n${inside}\nconsole.log(langkah);`;
const PATTERNS = ["Tambah 1", "Jadi 2 kali lipat", "Jadi 4 kali lipat"];
const THREE = [
  { name: "A", code: body("for (let i = 0; i < n; i++) {\n  langkah = langkah + 1;\n}"), grows: PATTERNS[1], hint: "Loop-nya jalan n kali. Untuk n = 16, berapa kali langkah ditambah 1?", no: "Untuk n = 16, layar menampilkan 16, karena iterasinya sebanyak n. Dari 8 jadi 16 itu 2 kali lipat." },
  { name: "B", code: body("while (n > 1) {\n  n = n / 2;\n  langkah = langkah + 1;\n}"), grows: PATTERNS[0], hint: "Untuk n = 16: 16, 8, 4, 2, 1. Berapa kali dibagi dua?", no: "n dibagi dua di tiap iterasi. 16 butuh satu pembagian lagi untuk jadi 8." },
  { name: "C", code: body("for (let i = 0; i < n; i++) {\n  langkah = langkah + n;\n}"), grows: PATTERNS[2], hint: "Yang ditambahkan n, bukan 1. Untuk n = 16 ada 16 iterasi, dan tiap iterasi menambah 16.", no: "Untuk n = 16 ada 16 iterasi, dan tiap iterasi menambah 16, bukan 8. 16 × 16 itu 256, dan sebelumnya 64." },
];
/** What a program counts for another n, by running it. */
const shownFor = (code: string, n: number) => lastOf(code, { n });
/** One program after the other, so its code always stands beside its three answers. */
function MatchGrowth(props: SceneProps) {
  const [at, go] = useState(0), [picked, pick] = useState<string>(), now = THREE[at]!, next = THREE[at + 1], right = picked === now.grows, solved = right && !next;
  const program = useRef<HTMLDivElement>(null);
  useReply(`${at} ${picked}`);
  // On a small phone the answers are pressed far below the code, so the next program would come in out of sight.
  useEffect(() => { if (at) program.current?.scrollIntoView({ block: "start", behavior: isCalm() ? "auto" : "smooth" }); }, [at]);
  const choose = (pattern: string) => {
    if (right) return;
    const hit = pattern === now.grows;
    journal.add({ lesson: LESSON, scene: "pola-tiga-program", kind: "guess", ok: hit, ...(!hit && { thought: `Program ${now.name}: ${pattern}`, truth: `${now.grows}. ${now.no}` }) });
    pick(pattern);
  };
  return (
    <Scene {...props} guess id="pola-tiga-program" title="Kalau n jadi dua kali lipat" solved={solved} miss={!!picked && !right} hit={right} step={at}
      ask="n itu banyaknya data. Isi [loop] tiap program berbeda, jadi yang ditambahkan di tiap [iterasi] bisa berbeda juga." todo="Pasangkan tiap program dengan yang terjadi pada langkahnya kalau n dari 8 jadi 16."
      hints={right ? [] : [now.hint]}
      action={right && next ? <ActionButton onClick={() => { go(at + 1); pick(undefined); }}>Program {at + 2} dari {THREE.length}</ActionButton> : undefined}
      say={solved ? <p><b>Cocok semua.</b> Kamu bisa membaca polanya dari loop-nya, tanpa menunggu datanya banyak.</p> : right ? <p>Cocok untuk program {now.name}: dari {shownFor(now.code, 8)} jadi {shownFor(now.code, 16)}. <b>Lanjut ke program {next!.name}.</b></p> : picked && <p>{now.no}</p>}>
      <div className={`stack ${css.program}`} ref={program}><p className={css.turn}>Program {at + 1} dari {THREE.length}</p><Program title={`Program ${now.name}`} code={now.code} /></div>
      <div className="desk">
        <p data-machine="">Program {now.name}. Untuk n = 8, layar menampilkan {shownFor(now.code, 8)}.</p>
        {solved ? <ul className={css.tried}>{THREE.map(({ name, code, grows }) => <li key={name}>{name}: {shownFor(code, 8)} jadi {shownFor(code, 16)}. {grows}.</li>)}</ul>
          : <div className={`options ${cardCss.abreast}`} role="group" aria-label={`Program ${now.name}, kalau n jadi 16`}>{PATTERNS.map((one) => <button type="button" key={one} aria-pressed={picked === one} onClick={() => choose(one)}>{one}</button>)}</div>}
      </div>
    </Scene>
  );
}

const LOOK = "function lihat(kartu, dicari) {\n  let langkah = 0;\n  for (let i = 0; i < kartu.length; i++) {\n    \n    if (kartu[i] === dicari) { return langkah; }\n  }\n  return langkah;\n}\nconsole.log(lihat([8, 3, 5, 9, 1], 9));";
const counter: Judge = (code) => {
  const shown = lastOf(code), call = (wanted: number) => `lihat([8, 3, 5, 9, 1], ${wanted})`, right = shown === "4", tries: [number, number][] = [[8, 1], [1, 5], [7, 5]], off = right ? tries.find(([wanted, looks]) => valueOf(code, call(wanted)) !== looks) : undefined;
  const own = added(code, LOOK), into = putInto(own, "langkah"), plus = /langkah\s*(?:\+\+|\+=\s*1\b|=\s*(?:langkah\s*\+\s*1|1\s*\+\s*langkah)\b)/.exec(code), late = shown === "3" && !!plus && plus.index > code.indexOf("=== dicari");
  return {
    goals: [["Mencari 9 butuh 4 langkah", right], ["Benar juga untuk kartu lain", right && !off]],
    wrong: off ? `Benar untuk mencari 9 saja. Kalau yang dicari ${off[0]}, hasilnya ${valueOf(code, call(off[0]))}, bukan ${off[1]}.`
      : shown === "0" && !into.length ? "Penghitungnya belum pernah naik."
      : into.includes("1") ? "Tiap iterasi langkah kembali jadi 1. Tambahkan ke isi yang lama."
      : shown === "3" && into.includes("i") ? "Kurang satu, karena indeks mulai dari 0. Kartu di indeks 3 itu kartu keempat."
      : into.some((one) => one === "langkah+i" || one === "i+langkah") || /langkah\s*\+=\s*i\b/.test(own) ? "Yang ditambahkan indeksnya. Satu kartu itu satu langkah."
      : late ? "Kartu yang ketemu belum ikut dihitung, karena return di if sudah jalan duluan. Taruh barismu di atas if."
      : `Layar menampilkan ${shown}. Sampai ketemu 9, ada 4 kartu yang dilihat: 8, 3, 5, 9.`,
  };
};
const AddCounter = (props: SceneProps) => (
  <WriteIt {...props} id="pasang-penghitung" title="Pasang penghitung" file="lihat.js" start={LOOK} judge={counter} view={{ bare: true, marks: { kartu: ["i"] } }} words={[]} signs={["=", "+", ";"]} names={["1"]}
    ask="Fungsi lihat mencari satu per satu, tapi belum menghitung langkahnya. Satu kartu yang dilihat itu satu langkah." todo="Tulis satu baris yang menghitung tiap kartu yang dilihat."
    hints={["Tiap iterasi melihat satu kartu.", "langkah = langkah + 1;"]}
    done={<p><b>Empat langkah.</b> Sekarang programmu bisa bilang sendiri seberapa berat kerjanya.</p>} />
);

/** Whether belah was called with 1024 by the program itself. A 10 that was typed, or came from another number of cards, shows the same. */
const askedFor = (code: string) => trace(code).steps.some(({ calls }, i, all) => calls.at(-1)?.name === "belah" && calls.length > (all[i - 1]?.calls.length ?? 1) && calls.at(-1)!.holds.some(({ value }) => value === 1024)) && !/console\.log\(\s*"?10"?\s*\)/.test(code);
const halving: Judge = (code) => {
  const made = functionsIn(code).includes("belah"), { printed, error } = result(code), shown = printed.at(-1), tries: [number, number][] = [[1024, 10], [1, 0], [16, 4], [8, 3], [1048576, 20]];
  const off = made && !error ? tries.find(([cards, steps]) => valueOf(code, `belah(${cards})`) !== steps) : undefined, right = shown === "10" && askedFor(code), given = made && !error ? valueOf(code, "belah(1024)") : undefined, loop = hasLoop(code), into = putInto(code, "kartu"), counts = putInto(code, "langkah");
  // The machine on the screen stops long before the one that judges, and then a number from here was never shown.
  const cut = !error && !!trace(code).error;
  return {
    goals: [["Ada fungsi belah", made], ["Layar menampilkan belah(1024), yaitu 10", right], ["Benar juga untuk jumlah kartu lain", made && !error && !off]],
    wrong: error && !error.endless ? undefined
      : error ? /(?<![=+*/-]\s*)\bkartu\s*\/\s*2\s*;/.test(code) && !into.length ? "Hasil baginya belum disimpan, jadi kartunya tetap 1024." : !into.length && !/kartu\s*\/=/.test(code) ? "Programnya tidak berhenti. Isi kartu belum pernah diganti." : "Programnya tidak berhenti. Lihat isi kartu di tiap iterasi."
      : !made ? "Buat fungsinya dulu, dengan nama belah."
      : !off ? shown === undefined ? "Fungsinya sudah benar. Tampilkan belah(1024)." : `Fungsinya sudah benar. Layar menampilkan ${shown}, tapi bukan hasil belah(1024).`
      : given === undefined ? "Fungsinya belum mengembalikan apa-apa."
      : given === 10 ? `Benar untuk 1024, tapi kalau kartunya ${off[0]}, hasilnya ${valueOf(code, `belah(${off[0]})`)}, bukan ${off[1]}.`
      : loop && returnsInLoop(code) ? `Fungsinya selesai di tengah loop, jadi hasilnya ${given}. Taruh return sesudah loop.`
      : /\breturn\s+kartu\s*;/.test(code) ? "Itu sisa kartunya. Yang diminta langkahnya."
      : given === 11 && /kartu\s*>=\s*1\b/.test(code) ? "Kelebihan satu. Kalau kartunya sudah tinggal 1, berhenti."
      : into.includes("kartu-1") || into.includes("kartu-2") ? `Itu mengurangi ${into.includes("kartu-1") ? "satu" : "dua"} kartu tiap kali. Yang diminta membagi dua.`
      : cut && /while\s*\(\s*kartu\s*>\s*0\s*\)/.test(code) ? "Layar masih kosong, karena programnya dihentikan. Sesudah kartunya tinggal 1, loop-nya masih jalan: 0.5 pun lebih dari 0."
      : cut ? `Layar masih kosong, karena programnya dihentikan. Iterasinya terlalu banyak. Di percobaan lain, belah(16) menghasilkan ${valueOf(code, "belah(16)")}, harusnya 4.`
      : given === 0 && counts.length && counts.every((one) => one === "0") && !/langkah\s*(\+\+|\+=)|\+\+\s*langkah/.test(code) ? "Isi langkah belum pernah ditambah, jadi hasilnya tetap 0."
      : given === 11 && /let\s+langkah\s*=\s*1\b/.test(code) && /while\s*\(\s*kartu\s*>\s*1\s*\)/.test(code) ? "Kelebihan satu, karena langkah mulai dari 1. Sebelum ada yang dibagi, langkahnya 0."
      : `${shown === String(given) ? `Layar menampilkan ${given}` : `Di percobaan lain, belah(1024) menghasilkan ${given}`}, harusnya 10. Coba dulu dengan 16 kartu: 16, 8, 4, 2, 1.`,
  };
};
const HalveUntilOne = (props: SceneProps) => (
  <WriteIt {...props} broken id="berapa-kali-dibelah" title="Dibelah terus sampai satu" file="belah.js" start="" judge={halving} words={["function ( )", "let", "while ( )", "return", "console.log( )"]} signs={["=", "+", "/", ">", "( )", ";"]}
    ask="Kakek membagi dua tumpukan kartunya, menyisihkan satu bagian, lalu melanjutkan dengan bagian yang lain sampai tinggal 1 kartu. Satu kali membagi dua itu satu langkah. Jumlah kartunya selalu bisa dibagi dua sampai 1." todo="Buat fungsi belah(kartu) yang mengembalikan banyaknya langkah. Lalu tampilkan belah(1024)."
    hints={["Yang diulang ada dua: kartunya dibagi dua, langkahnya tambah 1.", "Ulangi selama kartunya masih lebih dari 1.", "while (kartu > 1) { … } dengan dua baris di dalamnya, lalu return langkah;"]}
    done={<p><b>1024 kartu, cuma 10 langkah.</b> Untuk 1048576 kartu, langkahnya 20. Itu kenapa membuang setengah terasa cepat.</p>} />
);

const GrowthRecall = (props: SceneProps) => <Recall {...props} asked={growthQuestions} />;

export const scenes = [TwiceTheCards, TenTimes, GrowthTheory, MatchGrowth, AddCounter, HalveUntilOne, GrowthRecall];
export { growthCards as theory } from "./teori-hitung-langkah";
