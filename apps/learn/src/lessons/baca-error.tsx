import { useRef, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Code, Line } from "../toys/Code";
import { Js, Program } from "../toys/Program";
import { functionsIn, namesIn, PROGRAM, result, trace } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, WriteIt } from "./Jalankan";
import { Message, Next, useReply } from "./Pesan";
import css from "./pesan.module.css";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { messageQuestions } from "./teori-baca-error";

const LESSON = "baca-error";

const MEANINGS: { text: string; no?: string; belief?: [string, string] }[] = [
  { text: "teh dibuat di baris 3, tapi belum dipakai", no: "Terbalik. Baris 3 memakai teh, dan tidak ada let teh di program ini.", belief: ["not defined artinya belum dipakai", "not defined artinya belum dibuat"] },
  { text: "teh dipakai di baris 3, tapi belum dibuat" },
  { text: "es dipakai di baris 3, tapi belum dibuat", no: "es dibuat di baris 1. Nama yang disebut pesannya teh.", belief: ["Nama pertama di baris itu yang salah", "Pesannya menyebut nama yang salah"] },
];
/** The program has stopped already. What is asked is what it says. */
function WhatDoesItSay(props: SceneProps) {
  const [picked, pick] = useState<number>(), one = picked === undefined ? undefined : MEANINGS[picked]!, solved = !!one && !one.no;
  useReply(String(picked));
  const choose = (i: number) => {
    if (solved) return;
    pick(i);
    const { no, belief } = MEANINGS[i]!;
    journal.add({ lesson: LESSON, scene: "teh-hilang", kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...props} guess id="teh-hilang" title="Apa maunya?" solved={solved} miss={!!one?.no}
      ask="Program ini berhenti dengan pesan di bawahnya. is not defined artinya belum dibuat, dan angka di ujung pesan adalah nomor baris." todo="Pilih arti pesan itu."
      say={solved ? <p><b>Kamu baru saja membaca pesan error.</b> Namanya teh, letaknya baris 3, sebabnya belum dibuat.</p> : one && <p>{one.no}</p>}>
      <Pane className="case" label="Program dan pesannya"><div data-machine="" className={css.seen}>
        <Program title="warung.js" code={"let es = 3000;\nlet kopi = 5000;\nconsole.log(es + teh);"} />
        <Message>{"ReferenceError: teh is not defined\n    at warung.js:3"}</Message>
      </div></Pane>
      <div className="options" role="group" aria-label="Pilih artinya">{MEANINGS.map(({ text }, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{text}</button>)}</div>
    </Scene>
  );
}

const PARTS = [
  { text: "TypeError", is: "jenisnya" }, { text: "salam is not a function", is: "penjelasannya" }, { text: "at warung.js:3", is: "letaknya" },
];
/** `part` counts in PARTS: the last one is asked for first, because a number is the easiest to spot. */
const ASKED = [
  { part: 2, todo: "Ketuk bagian yang menyebut letaknya.", is: "letaknya", told: "Baris 3 di program bernama warung.js." },
  { part: 1, todo: "Ketuk bagian yang menjelaskan sebabnya.", is: "sebabnya", told: "Artinya “salam bukan fungsi”. Isinya teks “Halo”, jadi tidak bisa dipanggil dengan ( )." },
  { part: 0, todo: "Ketuk bagian yang menyebut jenisnya.", is: "jenisnya", told: "" },
];
function TakeItApart(props: SceneProps) {
  const [at, go] = useState(0), [wrong, miss] = useState<number>(), solved = at === ASKED.length, now = ASKED[at];
  useReply(`${at} ${wrong}`);
  const press = (part: number) => {
    if (!now) return;
    const ok = part === now.part;
    journal.add({ lesson: LESSON, scene: "tiga-bagian", kind: "guess", ok });
    miss(ok ? undefined : part);
    if (ok) go(at + 1);
  };
  const part = (i: number) => {
    const found = ASKED.findIndex((one) => one.part === i) < at;
    return <button type="button" disabled={found} onClick={() => press(i)}>{PARTS[i]!.text}{found && <small lang="id">{PARTS[i]!.is}</small>}</button>;
  };
  return (
    <Scene {...props} guess id="tiga-bagian" title="Bedah pesannya" step={at} solved={solved} miss={wrong !== undefined} hit={at > 0 && wrong === undefined}
      ask="Pesan error selalu berurutan: jenisnya, lalu penjelasannya, lalu letaknya." todo={(now ?? ASKED.at(-1)!).todo}
      hints={["Letak selalu diawali at dan diakhiri angka.", "Jenisnya satu kata, tepat sebelum titik dua."]}
      say={solved ? <p><b>Lengkap.</b> TypeError artinya nilainya ada, tapi dipakai dengan cara yang tidak cocok.</p>
        : wrong !== undefined ? <p>Itu {PARTS[wrong]!.is}. Yang dicari {now!.is}.</p> : at > 0 ? <><p>{ASKED[at - 1]!.told}</p><Next>{now!.todo}</Next></> : undefined}>
      <Program title="warung.js" code={'let salam = "Halo";\nconsole.log("Buka toko");\nsalam();'} />
      <Pane className="case" label="Pesan error"><div data-machine="" className={css.parts} lang="en" role="group" aria-label="Bagian pesan">{part(0)}<span>:</span>{part(1)}<i />{part(2)}</div></Pane>
    </Scene>
  );
}

const MessageTheory = (props: SceneProps) => <ReadTheory {...props} then="Telusuri letaknya" />;

const SHOP = "let harga = 4000;\nfunction kali() {\n  console.log(harga * banyak);\n}\nfunction kasir() {\n  kali();\n}\nkasir();";
const PATH = [
  { line: 3, todo: "Ketuk baris kode tempat program berhenti.", told: "Betul. Programnya berhenti di baris 3.", no: "Lihat nomor di belakang toko.js. Yang paling atas tempat berhentinya.", mark: "berhenti di sini" },
  { line: 6, todo: "Ketuk baris yang memanggil kali.", told: "Betul. kali dipanggil dari baris 6.", no: "Lihat baris at yang kedua. Nomornya menunjuk tempat kali dipanggil.", mark: "memanggil kali" },
  { line: 8, todo: "Ketuk baris yang memanggil kasir.", told: "", no: "Lihat baris at yang ketiga. Nomornya menunjuk tempat kasir dipanggil.", mark: "memanggil kasir" },
];
const MADE = [2, 5];
/** From the message back into the code, one call at a time. */
function FollowTheCalls(props: SceneProps) {
  const [at, go] = useState(0), [wrong, miss] = useState<number>(), solved = at === PATH.length, now = PATH[at];
  useReply(`${at} ${wrong}`);
  const press = (line: number) => {
    if (!now) return;
    const ok = line === now.line;
    journal.add({ lesson: LESSON, scene: "jalur-panggilan", kind: "guess", ok });
    miss(ok ? undefined : line);
    if (ok) go(at + 1);
  };
  return (
    <Scene {...props} guess id="jalur-panggilan" title="Dari mana datangnya?" step={at} solved={solved} miss={wrong !== undefined} hit={at > 0 && wrong === undefined}
      ask="Program ini berhenti di dalam fungsi yang dipanggil fungsi lain. Jalannya tercatat di pesan." todo={(now ?? PATH.at(-1)!).todo}
      hints={["Baca daftar at dari atas.", "Baris at yang kedua menyebut tempat kali dipanggil."]}
      say={solved ? <p><b>Jalurnya ketemu.</b> Baris 8 memanggil kasir, baris 6 memanggil kali, lalu berhenti di baris 3.</p>
        : wrong !== undefined ? <p>{at > 0 && MADE.includes(wrong) ? "Di situ fungsinya dibuat. Yang dicari tempat fungsinya dipanggil." : now!.no}</p>
        : at > 0 ? <><p>{PATH[at - 1]!.told}</p><Next>{now!.todo}</Next></> : undefined}>
      <Pane className={`case ${css.stays}`} label="Pesan error"><div data-machine=""><Message>{"ReferenceError: banyak is not defined\n    at kali (toko.js:3)\n    at kasir (toko.js:6)\n    at toko.js:8"}</Message></div></Pane>
      <Code title="toko.js" still={solved}>
        {SHOP.split("\n").map((line, i) => {
          const found = PATH.findIndex((one) => one.line === i + 1), done = found >= 0 && found < at;
          const text = <><Js code={line} />{done && <small className={css.found}>{PATH[found]!.mark}</small>}</>;
          // A closing } is no line that does anything, so it is no answer either.
          return line === "}" || solved || done ? <Line key={i}>{text}</Line>
            : <button type="button" key={i} className="line" aria-label={`Baris ${i + 1}: ${line.trim()}`} onClick={() => press(i + 1)}>{text}</button>;
        })}
      </Code>
    </Scene>
  );
}

const coffee: Judge = (code) => {
  const { error } = result(code), shown = lastOf(code), right = !error && shown === "12000", other = lastOf(code, { harga: 5000 }), dear = !error && other === "15000";
  return {
    goals: [["Tidak ada error", !error], ["Layar menampilkan 12000", right], ["Harga 5000 jadi 15000", dear]],
    wrong: error?.real?.text === "total is not defined" ? `Nama total masih belum dibuat.${namesIn(code).includes("totl") ? " Cari baris let yang ejaannya mirip." : ""}`
      : error?.real?.text === "Cannot access 'total' before initialization" ? "Sekarang total dibuat sesudah tampil dipanggil. Taruh let total di atas tampil();"
      : error ? undefined
      : right ? `Angkanya benar untuk harga 4000. Kalau harganya 5000, yang tampil ${other ?? "tidak ada"}, harusnya 15000. Hitung dari harga.`
      : shown === undefined ? "Belum ada yang tampil. Layar harusnya menampilkan 12000."
      : `Layar menampilkan ${shown}, harusnya 12000.`,
  };
};
/** The reply names the way out that was taken: the let, the line that shows, or another one. */
const foundBy = (code: string) => (
  <p><b>Ketemu.</b> {namesIn(code).includes("total") ? "Programnya berhenti di baris 3, tapi salah ketiknya di baris 5."
    : /console\.log\(\s*totl\s*\)/.test(code) ? "Kamu menyamakan namanya di baris 3. Mengubah totl di baris 5 lebih enak dibaca orang lain."
    : "Hasilnya sudah benar tanpa total. Tadi programnya berhenti di baris 3, tapi salah ketiknya di baris 5."} Pesan error menunjukkan tempat berhenti, bukan selalu tempat salahnya.</p>
);
function NotWhereItStops(props: SceneProps) {
  const last = useRef("");
  const judge: Judge = (code) => { last.current = code; return coffee(code); };
  const Found = () => foundBy(last.current);
  return (
    <WriteIt {...props} broken id="beda-tempat" title="Yang salah bukan di situ" file="kopi.js" view={{ original: "kopi.js" }} judge={judge} words={["console.log( )", "let"]} signs={["=", "*", ";"]}
      start={"let harga = 4000;\nfunction tampil() {\n  console.log(total);\n}\nlet totl = harga * 3;\ntampil();"} names={["total"]}
      ask="Harga tiga kopi harusnya tampil 12000. Pesannya menunjuk baris 3, tapi belum tentu baris 3 yang salah." todo="Jalankan dan baca pesannya, betulkan programnya, lalu jalankan lagi."
      hints={["Nama mana yang disebut pesannya?", "Cari let yang seharusnya membuat nama itu.", "Baris 5: totl kurang satu huruf."]}
      done={<Found />} />
  );
}

const GULA = "ReferenceError: gula is not defined";
/** A program that runs to its end: what is still missing before it can stop on gula. */
function calm(code: string, printed: string[]) {
  const made = functionsIn(code), without = ["seduh", "pesan"].filter((name) => !made.includes(name)), entered = new Set(trace(code).steps.flatMap((one) => one.calls.map((call) => call.name)));
  if (namesIn(code).includes("gula")) return "Di programmu gula sudah dibuat, jadi tidak ada yang hilang. Hapus baris yang membuatnya.";
  if (printed.includes("gula") && /["']gula["']/.test(code)) return "Dengan tanda kutip itu teks, jadi tidak ada yang hilang. Tulis gula tanpa kutip.";
  if (without.length) return `Programnya jalan sampai akhir, jadi belum ada pesan. Fungsi ${without.join(" dan ")} belum dibuat.`;
  if (!entered.has("pesan") && !entered.has("seduh")) return "Fungsinya sudah dibuat, tapi belum ada yang memanggil pesan.";
  if (!entered.has("seduh")) return "pesan sudah dipanggil, tapi di dalamnya belum ada yang memanggil seduh.";
  return "Programnya jalan sampai akhir, jadi belum ada pesan. Pakai gula tanpa membuatnya.";
}
const sugar: Judge = (code) => {
  const { error, printed } = result(code), real = error?.real, calls = error?.calls.map((one) => one.name) ?? [], [where, from, start] = calls;
  const same = !!real && `${real.name}: ${real.text}` === GULA, inside = same && where === "seduh", called = inside && from === "pesan" && start === PROGRAM;
  const missing = real?.name === "ReferenceError" ? /^(\S+) is not defined$/.exec(real.text)?.[1] : undefined;
  return {
    goals: [[GULA, same], ["Berhenti di dalam seduh", inside], ["seduh dipanggil dari pesan", called]],
    wrong: !error ? calm(code, printed)
      // What cannot be read is explained by the machine, which knows the line.
      : !real || real.name === "SyntaxError" ? undefined
      : missing === "seduh" || missing === "pesan" ? `Fungsi ${missing} dipanggil, tapi belum dibuat.`
      : missing && missing !== "gula" ? `Yang tidak dikenal ${missing}, harusnya gula.`
      : !same ? `Yang muncul ${real.name}: ${real.text}. Yang diminta ${GULA}.`
      : !inside ? `gula dipakai di ${where === PROGRAM ? "luar fungsi" : `dalam ${where}`}. Pindahkan ke dalam seduh.`
      : from !== "pesan" ? `seduh dipanggil dari ${from === PROGRAM ? "luar fungsi" : `dalam ${from}`}. Di pesannya, yang memanggil seduh adalah pesan.`
      : `pesan dipanggil dari dalam ${start}. Di pesannya, pesan dipanggil dari luar fungsi.`,
  };
};
const CopyTheMessage = (props: SceneProps) => (
  <WriteIt {...props} broken id="pesan-gula" title="Tiru pesannya" file="gula.js" start="" view={{ original: "gula.js" }} judge={sugar} words={["function ( )", "console.log( )"]} signs={["( )", ";"]} names={["seduh", "pesan", "gula"]}
    want={<Message>{`${GULA}\n    at seduh\n    at pesan\n    at gula.js`}</Message>}
    ask="Dini mendapat pesan ini di HP-nya, tapi programnya sudah terhapus. Orang yang membetulkan program biasa meniru error-nya dulu, supaya bisa dilihat sendiri." todo="Tulis program yang menghasilkan pesan itu: jenis, nama, dan urutan panggilannya sama. Nomor barisnya bebas."
    hints={["Ada dua fungsi: seduh dan pesan.", "Di dalam seduh, tampilkan gula tanpa membuatnya.", "Di dalam pesan, panggil seduh(); lalu di paling bawah, panggil pesan();"]}
    done={<p><b>Persis sama.</b> Dari pesannya saja kamu tahu ada dua fungsi, siapa memanggil siapa, dan nama yang hilang.</p>} />
);

const MessageRecall = (props: SceneProps) => <Recall {...props} asked={messageQuestions} />;

export const scenes = [WhatDoesItSay, TakeItApart, MessageTheory, FollowTheCalls, NotWhereItStops, CopyTheMessage, MessageRecall];
export { messageCards as theory } from "./teori-baca-error";
