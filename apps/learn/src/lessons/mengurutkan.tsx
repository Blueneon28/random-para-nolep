import { useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { type Plain, result, valueOf } from "../toys/run";
import { added, putInto, returnsInLoop } from "./bukti";
import { Recall } from "./Ingat";
import { type Fill, FillIt } from "./Isian";
import { Goals, type Judge, lastOf, WriteIt } from "./Jalankan";
import { Cards } from "./Kartu";
import cardCss from "./Kartu.module.css";
import { useReply } from "./Pesan";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { sortQuestions } from "./teori-mengurutkan";
import css from "./mengurutkan.module.css";

const LESSON = "mengurutkan";
const BEFORE = [7, 3, 9, 1], AFTER = [1, 3, 9, 7];
const ROUND: Record<string, { no?: string; belief?: [string, string] }> = {
  "1, 3, 7, 9": { no: "Itu sudah urut semua. Satu iterasi cuma menukar 1 dan 7, jadi 9 masih di tempat ketiga.", belief: ["Satu iterasi langsung mengurutkan semuanya", "Satu iterasi cuma membereskan satu tempat"] },
  "1, 3, 9, 7": {},
  "1, 7, 3, 9": { no: "Itu menyisipkan 1 dan menggeser yang lain. Yang terjadi 1 dan 7 bertukar tempat.", belief: ["Yang paling kecil disisipkan, dan yang lain bergeser", "Yang paling kecil bertukar tempat dengan yang di depan"] },
};
/** Any guess is really played, so the row after it stands under the row before it. */
function OneRound(props: SceneProps) {
  const [picked, pick] = useState<string>(), solved = !!picked && !ROUND[picked]!.no;
  useReply(`${picked}`);
  const choose = (row: string) => {
    if (solved) return;
    pick(row);
    const { no, belief } = ROUND[row]!;
    journal.add({ lesson: LESSON, scene: "satu-iterasi", kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...props} guess id="satu-iterasi" title="Kartu Raka berantakan" solved={solved} miss={!!picked && !solved}
      ask="Satu [iterasi] melakukan satu hal: kartu paling kecil bertukar tempat dengan kartu paling depan. Kartu lain diam." todo="Tebak susunan kartunya sesudah satu iterasi."
      say={solved ? <p><b>Pas.</b> Baru satu tempat yang beres, yaitu yang paling depan.</p> : picked && <p>{ROUND[picked]!.no}</p>}>
      <Pane className="case" label="Kartu Raka"><div data-machine="" className={css.rows}>
        <div><p>Awal</p><Cards label="Empat kartu di awal" cards={BEFORE.map((value) => ({ value }))} /></div>
        <div><p>Sesudah satu iterasi</p><Cards label="Empat kartu sesudah satu iterasi" cards={AFTER.map((value, i) => ({ value, closed: !picked, is: !picked ? undefined : i === 0 ? "done" : i === 3 ? "here" : undefined }))} /></div>
      </div></Pane>
      <div className="stack"><div className={`options ${cardCss.abreast}`} role="group" aria-label="Pilih susunannya">{Object.keys(ROUND).map((row) => <button type="button" key={row} aria-pressed={picked === row} onClick={() => choose(row)}>{row}</button>)}</div></div>
    </Scene>
  );
}

/** Out of order until the last turn, so the row never looks done before it is. */
const FIVE = [4, 2, 9, 1, 6], PLACES = ["pertama", "kedua", "ketiga", "keempat"];
function SortByHand(props: SceneProps) {
  const [row, setRow] = useState(FIVE), [turn, setTurn] = useState(0), [told, tell] = useState<{ text: string; miss?: boolean }>(), solved = turn >= FIVE.length - 1;
  useReply(`${turn} ${told?.text}`);
  const choose = (at: number) => {
    if (solved || at < turn) return;
    const value = row[at]!, front = row[turn]!;
    if (value !== Math.min(...row.slice(turn))) {
      tell({ text: `Masih ada yang lebih kecil dari ${value} di antara yang belum beres. Kartunya tidak dipindah.`, miss: true });
      journal.add({ lesson: LESSON, scene: "urutkan-lima", kind: "guess", ok: false, thought: `Dari ${row.slice(turn).join(", ")}, yang paling kecil ${value}`, truth: `Yang paling kecil ${Math.min(...row.slice(turn))}` });
      return;
    }
    const next = [...row];
    next[turn] = value;
    next[at] = front;
    setRow(next);
    setTurn(turn + 1);
    tell({ text: at === turn ? `${value} sudah di tempatnya. Tempat ${PLACES[turn]} beres.` : `${value} dan ${front} bertukar. Tempat ${PLACES[turn]} beres.` });
  };
  return (
    <Scene {...props} id="urutkan-lima" title="Bereskan dari depan" solved={solved} miss={told?.miss} hit={!!told && !told.miss} step={turn}
      ask="Isi tempat yang ditandai dengan kartu paling kecil yang belum beres." todo="Ketuk kartu yang harus masuk ke tempat itu. Ulangi sampai semuanya urut."
      hints={["Lihat cuma kartu yang belum beres. Mana yang paling kecil?"]}
      say={<><Goals list={[["Kelima kartu urut dari kecil ke besar", solved]]} />{solved ? <p><b>Urut.</b> Empat giliran, dan tiap kali satu tempat beres.</p> : told && <p>{told.text}</p>}</>}>
      <Pane className="case" label="Tempat yang diisi"><p>{solved ? "Kelima tempat sudah beres." : <>Sekarang mengisi tempat <b>{PLACES[turn]}</b>, dari depan.</>}</p></Pane>
      <Pane className="desk" label="Lima kartu"><div data-machine="" className={css.table}><Cards label="Lima kartu" cards={row.map((value, i) => ({ value, is: solved || i < turn ? "done" : i === turn ? "here" : undefined, note: solved || i < turn ? "beres" : i === turn ? "diisi" : "\u00a0" }))}
        onPick={choose} name={(at) => (at < turn || solved ? `${row[at]} sudah beres` : `Pilih ${row[at]}`)} off={(at) => solved || at < turn} /></div></Pane>
    </Scene>
  );
}

const SortTheory = (props: SceneProps) => <ReadTheory {...props} then="Tukar dua kartu" />;

const SWAPS: Fill[] = ["kartu[1] = simpan;", "kartu[1] = kartu[0];", "let simpan = kartu[0];", "kartu[0] = kartu[1];"].map((code) => ({ code }));
const swapped: Judge = (code) => {
  const { printed: [first, second], error } = result(code), right = first === "3" && second === "7", whole = SWAPS.filter((one) => code.includes(one.code)).length === 3;
  const kept = code.indexOf("let simpan") >= 0 && code.indexOf("let simpan") < code.indexOf("kartu[0] = kartu[1]");
  return {
    goals: [["Layar menampilkan 3, lalu 7", right]],
    wrong: error ? undefined : !whole ? "Masih ada tempat yang kosong."
      : first === "3" && second === "3" ? kept ? "7 hilang. 7 sudah disimpan, tapi kartu[1] diisi dari kartu[0], bukan dari simpan." : "7 hilang. Waktu kartu[0] ditimpa, isinya belum disimpan."
      : first === "7" && second === "7" ? "3 hilang. kartu[1] ditimpa sebelum isinya dipindah ke kartu[0]."
      : `Layar menampilkan ${first}, lalu ${second}.`,
    ...(first === "3" && second === "3" && { belief: ["Menukar cukup dua baris", "Isi yang ditimpa harus disimpan dulu"] }),
  };
};
const SwapTwo = (props: SceneProps) => (
  <FillIt {...props} id="tukar-dua" title="Tukar dua kartu" file="tukar.js" fills={SWAPS} judge={swapped} empty="tempat kosong" label="Baris yang bisa dipakai"
    lines={["let kartu = [7, 3];", 0, 0, 0, "console.log(kartu[0]);", "console.log(kartu[1]);"]}
    ask="Kartu 7 dan 3 harus bertukar tempat." todo="Pilih tiga baris dan urutannya supaya layar menampilkan 3, lalu 7."
    hints={["Isi mana yang akan hilang duluan? Simpan yang itu.", "Simpan 7, isi tempatnya dengan 3, lalu taruh 7 di tempat 3."]}
    done={<p><b>Bertukar.</b> 7 disimpan dulu, jadi tidak hilang waktu tempatnya diisi 3.</p>} />
);

const SMALLEST = "function terkecil(nilai, mulai) {\n  let letak = mulai;\n  for (let i = mulai + 1; i < nilai.length; i++) {\n    \n  }\n  return letak;\n}\nconsole.log(terkecil([7, 3, 9, 1], 0));";
const smallest: Judge = (code) => {
  const shown = lastOf(code), tries: [number[], number, number][] = [[[1, 3, 9, 7], 2, 3], [[2, 5, 8], 0, 0], [[4, 1, 3], 0, 1], [[1, 5, 3], 0, 0]], call = (list: number[], from: number) => `terkecil([${list.join(", ")}], ${from})`, right = shown === "3";
  const off = right ? tries.find(([list, from, at]) => valueOf(code, call(list, from)) !== at) : undefined, own = added(code, SMALLEST), into = putInto(own, "letak");
  const elsewhere = off && `Kalau dipanggil ${call(off[0], off[1])}, hasilnya ${valueOf(code, call(off[0], off[1]))}, bukan ${off[2]}.`;
  return {
    goals: [["Layar menampilkan 3", right], ["Benar juga untuk array dan mulai yang lain", right && !off]],
    wrong: into.some((one) => /^nilai\[/.test(one)) ? `${right ? "Kebetulan sama. " : ""}Yang kamu ingat isinya, padahal yang diminta indeksnya.`
      : /nilai\s*\[\s*i\s*\]\s*[<>]=?\s*letak\b|\bletak\s*[<>]=?\s*nilai\s*\[\s*i\s*\]/.test(own) ? "Isi dibandingkan dengan indeks. Isi paling kecil sejauh ini ada di nilai[letak]."
      : off ? /nilai\s*\[\s*(mulai|0)\s*\]/.test(own) ? "Benar untuk contoh ini saja. Bandingkan dengan yang paling kecil sejauh ini, bukan dengan yang pertama."
        : /nilai\s*\[\s*i\s*-\s*1\s*\]/.test(own) ? "Benar untuk contoh ini saja. Bandingkan dengan yang paling kecil sejauh ini, bukan dengan yang persis sebelumnya." : `Benar untuk contoh ini saja. ${elsewhere}`
      : shown === "0" && !into.length ? "letak belum pernah diganti, jadi masih menunjuk ke yang pertama."
      : shown === "2" && /nilai\s*\[\s*i\s*\]\s*>|<\s*nilai\s*\[\s*i\s*\]/.test(own) ? "Itu letak yang paling besar."
      : returnsInLoop(code) ? `Layar menampilkan ${shown}. Fungsinya berhenti di tengah loop, sebelum semua isi dilihat.`
      : `Yang paling kecil 1, di indeks 3. Layar menampilkan ${shown}.`,
  };
};
const SmallestPlace = (props: SceneProps) => (
  <WriteIt {...props} id="letak-terkecil" title="Di mana yang paling kecil?" file="terkecil.js" start={SMALLEST} judge={smallest} view={{ bare: true, marks: { nilai: ["letak", "i"] } }}
    words={["if ( )", { label: "nilai[i]", put: "nilai[i]" }, { label: "nilai[letak]", put: "nilai[letak]" }]} signs={["<", ">", "=", ";"]}
    ask="letak menyimpan indeks isi paling kecil sejauh ini. Pencariannya mulai dari indeks mulai." todo="Tulis satu baris di dalam loop: kalau ada isi yang lebih kecil, ingat indeksnya."
    hints={["Bandingkan nilai[i] dengan isi yang ada di letak.", "Kalau lebih kecil, letak diisi i.", "if (nilai[i] < nilai[letak]) { letak = i; }"]}
    done={<p><b>Ketemu di indeks 3.</b> Yang diingat letaknya, bukan isinya, supaya nanti bisa ditukar.</p>} />
);

const FIND = { code: "function terkecil(nilai, mulai) {\n  let letak = mulai;\n  for (let i = mulai + 1; i < nilai.length; i++) {\n    if (nilai[i] < nilai[letak]) { letak = i; }\n  }\n  return letak;\n}", says: "terkecil(nilai, mulai) mengembalikan indeks isi paling kecil, dicari dari indeks mulai sampai belakang." }, READY = { before: FIND.code };
const SORT = "let nilai = [7, 3, 9, 1];\nfor (let depan = 0; depan < nilai.length; depan++) {\n  \n}\nfor (let i = 0; i < nilai.length; i++) { console.log(nilai[i]); }", MORE = [[2, 1], [5], [1, 2, 3], [4, 2, 4, 1], [9, 8, 7, 6, 5]];
const sorted: Judge = (code) => {
  const { printed, error } = result(code, {}, READY), shown = printed.join(", "), right = shown === "1, 3, 7, 9", own = added(code, SORT), after = (list: number[]) => valueOf(code, "nilai", { nilai: list as Plain }, READY);
  const off = right ? MORE.find((list) => { const now = after(list); return !Array.isArray(now) || now.join() !== [...list].sort((a, b) => a - b).join(); }) : undefined, moved = /nilai\s*\[[^\]]*\]\s*=(?!=)/.test(own), kept = putInto(own, "simpan"), lost = [...printed].sort().join() !== "1,3,7,9";
  const other = off && after(off);
  return {
    goals: [["Layar menampilkan 1, 3, 7, 9", right], ["Array lain juga jadi urut", right && !off]],
    wrong: error ? error.real?.text === "letak is not defined" ? <><b>Baris {error.line}.</b> letak belum dibuat. Isi dengan hasil terkecil.</> : undefined
      : off ? `Benar untuk array ini saja. Kalau isinya ${off.join(", ")}, jadinya ${Array.isArray(other) ? other.map(String).join(", ") : "berhenti di tengah"}.`
      : !moved ? "Belum ada yang ditukar."
      : /terkecil\s*\(\s*nilai\s*,\s*0\s*\)/.test(own) ? "Yang sudah beres ikut dicari lagi. Mulai mencarinya dari indeks depan."
      : lost && kept.some((one) => one === "nilai[letak]") ? "Yang paling kecil sudah ke depan, tapi isi yang lama di depan hilang."
      : lost && !kept.length && putInto(own, "nilai[depan]").includes("nilai[letak]") ? "Ada angka yang hilang. Simpan dulu isi yang mau ditimpa."
      : lost ? `Layar menampilkan ${shown}. Ada angka dari 7, 3, 9, 1 yang hilang.`
      : `Layar menampilkan ${shown}. Lihat isi nilai sesudah iterasi pertama. Harusnya 1, 3, 9, 7.`,
  };
};
const SortThem = (props: SceneProps) => (
  <WriteIt {...props} broken id="urutkan-kartu" title="Urutkan kartu Raka" file="urutkan.js" start={SORT} judge={sorted} ready={FIND} view={{ bare: true, marks: { nilai: ["depan", "letak"] } }}
    words={["let", { label: "terkecil( )", put: "terkecil()", back: 1 }, { label: "nilai[depan]", put: "nilai[depan]" }, { label: "nilai[letak]", put: "nilai[letak]" }]} signs={["=", ",", ";"]} names={["letak", "simpan"]}
    ask="Di tiap iterasi [loop] ini, depan menunjuk tempat yang harus diisi. Fungsi terkecil sudah jadi." todo="Lengkapi isi loop-nya: cari letak yang paling kecil mulai dari indeks depan, lalu tukar isinya dengan yang di depan."
    hints={["Ada dua pekerjaan: cari letaknya, lalu tukar.", "let letak = terkecil(nilai, depan);", "Menukarnya tiga baris: simpan nilai[depan], isi nilai[depan] dengan nilai[letak], lalu taruh simpan di nilai[letak]."]}
    done={<p><b>Urut.</b> Yang kamu tulis cuma isi loop-nya. Loop-nya yang mengulang sampai semuanya beres.</p>} />
);

const SortRecall = (props: SceneProps) => <Recall {...props} asked={sortQuestions} />;

export const scenes = [OneRound, SortByHand, SortTheory, SwapTwo, SmallestPlace, SortThem, SortRecall];
export { sortCards as theory } from "./teori-mengurutkan";
