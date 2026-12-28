import { useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Amount, Code, Line } from "../toys/Code";
import { Machine } from "../toys/Machine";
import { Js } from "../toys/Program";
import { namesIn, valueOf } from "../toys/run";
import { Left, Right } from "../toys/Sides";
import { useRun } from "../toys/useRun";
import { RunButton } from "../toys/RunButton";
import { Recall } from "./Ingat";
import { Goals, type Judge, lastOf, shownBy, useJudged, useSight, WriteIt } from "./Jalankan";
import { Scene, type SceneProps } from "./Scene";
import { told } from "./sebab";
import { ReadTheory } from "./Teori";
import { variableQuestions } from "./teori-variabel";

const LESSON = "variabel";

const JAJAN = "let uang = 10000;\nuang = 7000;\nconsole.log(uang);";
const GUESSES = [
  { text: "10000", no: "10000 itu isi yang pertama. Baris 2 sudah menggantinya.", belief: ["Isi yang pertama tetap dipakai sampai akhir", "Baris berikutnya bisa mengganti isinya"] },
  { text: "7000" },
  { text: "10000, lalu 7000", no: "Cuma baris 3 yang menampilkan. Waktu itu isinya tinggal satu.", belief: ["Satu nama mengingat semua nilai yang pernah masuk", "Satu nama cuma memegang satu nilai. Yang lama hilang"] },
] as const;
/** Any answer is really run, so the wrong one is shown wrong by the program itself. */
function WhatShows(props: SceneProps) {
  const [picked, pick] = useState<number | null>(null), run = useRun(JAJAN);
  const right = picked === 1, solved = right && run.ended, one = picked === null ? null : GUESSES[picked]!;
  const [sealed, seal] = useState(false), done = solved || sealed;
  if (solved && !sealed) seal(true);
  useSight(run, done);
  const choose = (i: number) => {
    if (run.playing || done) return;
    pick(i);
    run.play();
    const { belief } = GUESSES[i] as { belief?: readonly [string, string] };
    journal.add({ lesson: LESSON, scene: "uang-jajan", kind: "guess", ok: i === 1, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...props} guess miss={!!one && !right && run.ended} id="uang-jajan" title="Uang jajan Dini" solved={done}
      ask="Uang Dini 10000, lalu sisa 7000 sesudah jajan. Baris terakhir menampilkan isi uang."
      todo="Tebak angka yang muncul di layar."
      say={done ? <p><b>Pas.</b> Baris 2 mengganti isi uang. Yang lama sudah hilang waktu baris 3 menampilkannya.</p> : one && "no" in one && run.ended ? <p>{one.no}</p> : undefined}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} auto /></Pane>
      <div className="stack">
        <Code title="jajan.js" still>
          <Line hot={run.line === 1}><Js code="let uang = 10000;" /></Line>
          <Line hot={run.line === 2}><Js code="uang = 7000;" /></Line>
          <Line hot={run.line === 3}><Js code="console.log(uang);" /></Line>
        </Code>
        <div className="options" role="group" aria-label="Pilih tebakanmu">
          {GUESSES.map(({ text }, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{text}</button>)}
        </div>
      </div>
    </Scene>
  );
}

const WANT = 4000;
/** The first number of a program that is the learner's own to change. */
function SpendIt(props: SceneProps) {
  const [price, setPrice] = useState(3000);
  const code = `let uang = 10000;\nuang = uang - ${price};\nconsole.log(uang);`;
  const { run, solved, goals } = useJudged(code, () => ({ goals: [[`Layar menampilkan ${WANT}`, 10000 - price === WANT]] }), { lesson: LESSON, scene: "hitung-sisa" });
  return (
    <Scene {...props} id="hitung-sisa" title="Dihitung program" solved={solved}
      ask="Baris 2 mengurangi isi uang yang sekarang." todo={`Ubah harganya sampai sisa uangnya ${WANT}, lalu jalankan.`}
      action={solved ? undefined : <RunButton run={run} />}
      hints={["Uangnya 10000. Berapa yang harus dikurangi supaya tinggal 4000?"]}
      say={<><Goals list={goals} />{solved ? <p><b>Beres.</b> Kamu cuma mengubah harganya. Sisanya dihitung program.</p> : run.ended && <p>Sisanya {10000 - price}. Ubah harganya, lalu jalankan lagi.</p>}</>}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} /></Pane>
      <Code title="jajan.js" still={solved}>
        <Line hot={run.line === 1}><Js code="let uang = 10000;" /></Line>
        <Line hot={run.line === 2}><Left>uang</Left> = <Right>uang - {solved ? price : <Amount label="harga jajan" unit="" value={price} min={0} max={10000} step={1000} onChange={setPrice} />}</Right>;</Line>
        <Line hot={run.line === 3}><Js code="console.log(uang);" /></Line>
      </Code>
    </Scene>
  );
}

const VariableTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const PIECES = ["console.log(total);", "let total = harga * jumlah;", "let jumlah = 3;", "let harga = 4000;"];
/** Whole lines to press into place, so the order is the only thing to think about. Two orders work, and both count. */
function OrderIt(props: SceneProps) {
  const [chosen, choose] = useState<string[]>([]), code = chosen.join("\n");
  const whole = chosen.length === PIECES.length;
  const { run, solved, miss, goals, why } = useJudged(code, (code) => ({
    goals: [["Keempat baris terpakai", code.split("\n").length === PIECES.length], ["Layar menampilkan 12000", lastOf(code) === "12000"]],
    wrong: code.includes("console") ? "Masih ada baris yang belum dipakai." : "Programnya jalan, tapi belum ada yang ditampilkan di layar.",
  }), { lesson: LESSON, scene: "susun-baris" });
  return (
    <Scene {...props} id="susun-baris" title="Tiga gelas es teh" solved={solved} miss={miss}
      ask="Es teh 4000 segelas, dan Dini beli 3. Tanda * artinya dikali." todo="Ketuk barisnya sampai urutannya benar, lalu jalankan."
      action={solved ? undefined : <RunButton run={run} />}
      hints={["Baris yang memakai sebuah nama harus ada di bawah baris yang membuatnya.", "Mulai dari harga dan jumlah. Yang menampilkan paling akhir."]}
      say={<>{!run.broke && <Goals list={goals} />}{solved ? <p><b>Pas.</b> total baru bisa dihitung sesudah harga dan jumlah ada. Dua baris pertama boleh bertukar.</p> : why ?? (whole ? <p>Salah urutan? Ketuk baris di programmu untuk mengembalikannya.</p> : undefined)}</>}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} /></Pane>
      <div className="stack">
        <Code title="esteh.js" still={solved || !chosen.length}>
          {chosen.map((line, i) => solved ? <Line key={line} hot={run.line === i + 1}><Js code={line} /></Line>
            : <button type="button" key={line} className={run.line === i + 1 ? "line hot" : "line"} aria-label={`${line} Kembalikan baris ${i + 1}`} onClick={() => choose(chosen.filter((one) => one !== line))}><Js code={line} /></button>)}
          {!chosen.length && <Line><span className="dim">// programmu masih kosong</span></Line>}
        </Code>
        {!solved && <div className="options paths" role="group" aria-label="Baris yang bisa dipakai">
          {PIECES.filter((line) => !chosen.includes(line)).map((line) => <button type="button" key={line} onClick={() => choose([...chosen, line])}><code>{line}</code></button>)}
        </div>}
      </div>
    </Scene>
  );
}

const LITERAL: [string, string] = ["Cukup menulis hasilnya di kode", "Kalau nilai awalnya berubah, program harus menghitung lagi sendiri"];
const score: Judge = (code) => {
  const printed = shownBy(code), shown = printed.at(-1), named = namesIn(code).includes("skor"), other = lastOf(code, { skor: 40 }), counts = other === "45", held = valueOf(code, "skor");
  return {
    goals: [["Layar menampilkan 15", shown === "15"], ["Dihitung dari skor yang lama", shown === "15" && counts], ["Isi skor ikut naik", held === 15]],
    wrong: !named ? "Variabelnya harus tetap bernama skor."
      : shown === undefined ? "Belum ada yang ditampilkan. Baris console.log(skor); jangan dihapus."
      : shown === "10" ? `${printed.length > 1 ? "Yang terakhir tampil" : "Layar"} masih ${printed.length > 1 ? "" : "menampilkan "}10. Barisnya harus mengganti isi skor, dan letaknya sebelum console.log.`
      : shown !== "15" ? `${printed.length > 1 ? "Yang terakhir tampil" : "Layar menampilkan"} ${shown}, bukan 15.`
      : counts ? `Layarnya sudah 15, tapi isi skor masih ${held}. Ganti isi skor dulu, baru tampilkan.`
      : other === "40" ? "Skor awalnya kamu ganti. Moci mulai dari 10, jadi kembalikan, lalu tambah 5 di baris berikutnya."
      : `Angkanya benar untuk skor awal 10. Kalau skor awalnya 40, yang tampil ${other}, harusnya 45. Biarkan program yang menambah 5.`,
    ...(named && shown === "15" && other === "15" && { belief: LITERAL }),
  };
};
const AddOne = (props: SceneProps) => (
  <WriteIt {...props} id="tambah-skor" title="Moci dapat bintang" file="skor.js" start={"let skor = 10;\n\nconsole.log(skor);"} judge={score}
    ask="Moci mengambil bintang, dan skornya harus naik 5." todo="Tulis satu baris di tengah supaya skornya bertambah 5."
    hints={["Bentuknya sama dengan uang = uang - 3000, tapi ini ditambah.", "Ketuk skor, lalu =, lalu skor, lalu +. Angka 5-nya diketik.", "skor = skor + 5;"]}
    done={<p><b>Skornya naik.</b> Berapa pun skor awalnya, baris itu selalu menambah 5.</p>} />
);

const change: Judge = (code) => {
  const names = namesIn(code), both = names.includes("harga") && names.includes("bayar"), printed = shownBy(code), shown = printed.at(-1);
  const other = lastOf(code, { harga: 5000, bayar: 50000 }), counts = both && other === "45000", swapped = Number(valueOf(code, "harga")) === 20000 && Number(valueOf(code, "bayar")) === 12000;
  return {
    goals: [["Ada variabel harga dan bayar", both], ["Layar menampilkan 8000", shown === "8000"], ["Dihitung, bukan ditulis jadi", shown === "8000" && counts]],
    wrong: !both ? "Namanya harus harga dan bayar, dibuat dengan let." : shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : swapped ? "Isi harga dan bayar tertukar. Belanjaannya 12000, dan yang dibayar 20000."
      : shown === "8000" ? `Angkanya benar untuk belanjaan ini. Kalau harganya 5000 dan dibayar 50000, yang tampil ${other}, harusnya 45000. Hitung dari bayar dan harga.`
      : counts ? "Cara menghitungnya sudah benar, tapi isi awalnya belum cocok. harga harusnya 12000, dan bayar 20000."
      : shown === "-8000" ? "Hasilnya -8000. Uang yang dibayar dikurangi harga, bukan sebaliknya."
      : printed.includes("8000") ? `Layar menampilkan ${told(printed)}. Tampilkan kembaliannya paling akhir.`
      : /\D8000$/.test(shown) ? "Angkanya sudah benar. Tampilkan angkanya saja, tanpa kata lain."
      : code.includes(`"${shown}"`) ? `Layar menampilkan ${shown}, karena yang di dalam tanda kutip tampil apa adanya. Lepas kutipnya supaya dihitung.`
      : `${printed.length > 1 ? "Yang terakhir tampil" : "Layar menampilkan"} ${shown}, bukan 8000.`,
    ...(both && shown === "8000" && other === "8000" && { belief: LITERAL }),
  };
};
const MakeChange = (props: SceneProps) => (
  <WriteIt {...props} id="uang-kembali" title="Kasir Bu Sri" file="kasir.js" start="" judge={change}
    ask="Belanjaannya 12000, dibayar 20000. Simpan di variabel harga dan bayar." todo="Tulis program yang menampilkan uang kembaliannya."
    hints={["Mulai dari dua baris let, satu untuk harga dan satu untuk bayar.", "Kembalian itu bayar - harga.", "Baris terakhir boleh begini: console.log(bayar - harga);"]}
    done={<p><b>Program pertamamu jadi.</b> Ganti harga atau bayarnya, dan kembaliannya ikut benar.</p>} />
);

const VariableRecall = (props: SceneProps) => <Recall {...props} asked={variableQuestions} />;

export const scenes = [WhatShows, SpendIt, VariableTheory, OrderIt, AddOne, MakeChange, VariableRecall];
export { variableCards as theory } from "./teori-variabel";
