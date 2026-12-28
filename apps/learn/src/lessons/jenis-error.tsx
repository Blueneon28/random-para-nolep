import { useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { Machine } from "../toys/Machine";
import { Program } from "../toys/Program";
import { result } from "../toys/run";
import { useRun } from "../toys/useRun";
import { ActionButton } from "../ui/controls/Action";
import { Recall } from "./Ingat";
import { type Judge, shownBy, useSight, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { errorQuestions } from "./teori-jenis-error";

/** What was on the screen, as a sentence. */
const seen = (shown: string[]) => (shown.length ? `Yang tampil ${shown.map((one) => `“${one}”`).join(", lalu ")}` : "Tidak ada yang tampil");
/** Stopped while it ran. A program that cannot be read never started, and what this app only does not offer yet is no error at all. */
const stopped = (code: string) => { const { real } = result(code).error ?? {}; return !!real && real.name !== "SyntaxError"; };

const MissingBracket = (props: SceneProps) => (
  <GuessIt {...props} id="kurung-kurang" title="Kurang satu kurung" file="toko.js" view={{ original: "toko.js" }} code={'console.log("Buka toko");\nconsole.log("Layani tamu";\nconsole.log("Tutup toko");'}
    ask="Baris 2 kurang tanda ). Sebelum menjalankan baris 1, komputer membaca dulu seluruh program. Kalau ada yang tidak bisa dibaca, ia tidak mulai." todo="Tebak tulisan mana yang sempat tampil sebelum pesan error."
    guesses={[
      { text: "Buka toko", no: "Baris 1 memang benar, tapi programnya belum sempat mulai. Komputer berhenti waktu membaca baris 2.", belief: ["Program jalan sampai baris yang salah tulis", "Program yang salah tulis tidak pernah mulai"] },
      { text: "Buka toko, lalu Tutup toko", no: "Baris yang salah tidak dilewati. Seluruh programnya tidak jalan.", belief: ["Baris yang salah dilewati", "Komputer tidak melewati baris yang tidak bisa dibaca"] },
      { text: "Tidak ada yang sempat tampil" },
    ]}
    done={<p><b>Pas.</b> Satu kurung yang kurang membuat seluruh program tidak bisa dibaca, jadi baris 1 pun tidak jalan.</p>} />
);

const VERSIONS = [
  { line: 'console.log("Layani tamu";', no: "Yang ini tidak pernah mulai, jadi “Buka toko” tidak tampil." },
  { line: "console.log(tamu);", no: "" },
  { line: 'console.log("Layani tmau");', no: "Yang ini jalan sampai akhir. Komputer menampilkan tmau apa adanya, karena isi teks tidak diperiksa." },
];
/** Here the error is what is looked for, so the judge also gets a program that stops. */
function StopsAfterOpening(props: SceneProps) {
  const [picked, pick] = useState<number>(), version = picked === undefined ? undefined : VERSIONS[picked]!;
  const judge: Judge = (code) => { const shown = shownBy(code); return { goals: [["Buka toko tampil", shown.includes("Buka toko")], ["Tutup toko tidak tampil", !shown.includes("Tutup toko")]], wrong: version?.no }; };
  return (
    <TuneIt {...props} broken id="tiga-baris-dua" title="Berhenti setelah buka" file="toko.js" view={{ original: "toko.js" }} ready={!!version} judge={judge} label="Isi baris 2"
      code={`console.log("Buka toko");\n${version?.line ?? "// pilih baris 2"}\nconsole.log("Tutup toko");`}
      knobs={VERSIONS.map(({ line }, i) => ({ id: line, text: <code>{line}</code>, on: picked === i, turn: () => pick(i) }))}
      ask="Ada tiga versi baris 2, dan ketiganya salah dengan cara yang berbeda. Variabel tamu belum pernah dibuat." todo="Pilih versi yang membuat “Buka toko” tampil, tapi “Tutup toko” tidak. Lalu jalankan."
      hints={["Yang kamu cari bisa dibaca komputer, tapi tidak bisa dikerjakan.", "Versi mana yang memakai nama yang belum dibuat?"]}
      done={<p><b>Berhenti di tengah.</b> Tulisannya bisa dibaca, jadi programnya mulai. Di baris 2 baru ketahuan bahwa tamu tidak ada.</p>} />
  );
}

const ErrorTheory = (props: SceneProps) => <ReadTheory {...props} then="Kenali salahnya" />;

const ENDS = ["Tidak ada yang tampil", "Tampil sebagian, lalu berhenti", "Jalan sampai akhir, hasilnya salah"];
/** One mistake in each, and each ends in another way: `ends` counts in ENDS. */
const PROGRAMS = [
  { last: "console.log(harga * 3;", ends: 0, why: "Baris 3 kurang tanda ). Program tidak mulai, jadi “Total:” pun tidak tampil." },
  { last: "console.log(Harga * 3);", ends: 1, why: "Yang dibuat harga, yang dipakai Harga. “Total:” sempat tampil, lalu program berhenti." },
  { last: "console.log(harga + 3);", ends: 2, why: "Tandanya + padahal harusnya *. Program jalan sampai akhir dan menampilkan 4003." },
];
/** The answer comes from reading. The program then runs as the proof. */
function WhichMistake(props: SceneProps) {
  const [at, go] = useState(0), [picked, pick] = useState<number>(), { last, ends, why } = PROGRAMS[at]!;
  const code = `let harga = 4000;\nconsole.log("Total:");\n${last}`, run = useRun(code), told = picked !== undefined && run.ended, right = told && picked === ends;
  const [sealed, seal] = useState(false), solved = sealed || (right && at === PROGRAMS.length - 1), shown = shownBy(code);
  if (solved && !sealed) seal(true);
  useSight(run, solved);
  const choose = (i: number) => {
    if (run.playing || right || solved) return;
    pick(i);
    run.play();
    journal.add({ lesson: props.lesson, scene: "tiga-program", kind: "guess", ok: i === ends });
  };
  return (
    <Scene {...props} guess id="tiga-program" title="Yang mana salahnya?" step={at} solved={solved} hit={right} miss={told && !right}
      ask="Program ini harusnya menampilkan “Total:”, lalu 12000. Ada satu yang salah di dalamnya." todo="Pilih apa yang terjadi waktu program ini dijalankan."
      action={right && !solved ? <ActionButton onClick={() => { go(at + 1); pick(undefined); }}>Program {at + 2} dari {PROGRAMS.length}</ActionButton> : undefined}
      hints={right ? [] : ["Cek dulu kurung dan tanda kutipnya, apakah semuanya berpasangan.", "Kalau lengkap, cek apakah tiap nama sudah dibuat dengan ejaan yang sama.", "Kalau semuanya cocok, hitung sendiri hasilnya."]}
      say={right ? <p>{why}</p> : told ? <p>{seen(shown)}. {why}</p> : undefined}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} slim={run.at < 0} auto original="total.js" /></Pane>
      <div className="stack">
        <Program title="total.js" code={code} run={run} />
        <div className="options" role="group" aria-label="Yang terjadi">
          {ENDS.map((text, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{text}</button>)}
        </div>
      </div>
    </Scene>
  );
}

const till: Judge = (code) => {
  const { printed, error } = result(code), all = shownBy(code, { harga: 7000, jumlah: 2 }), right = !error && printed.join() === "Total:,15000", counts = all.join() === "Total:,14000";
  return {
    goals: [["Program bisa dibaca", !error || stopped(code)], ["Jalan sampai akhir", !error], ["Hasilnya 15000", right], ["Harga 7000 dan jumlah 2 jadi 14000", !error && counts]],
    wrong: error ? <><b>Baris {error.line}.</b> {error.text} {stopped(code) ? "Satu beres. Sekarang programnya sudah mulai." : "Program belum mulai, jadi layarnya masih kosong."}</>
      : printed.at(-1) === "5003" ? "Tidak ada pesan error, tapi 3 gelas harusnya 15000. Lihat cara menghitungnya di baris 3."
      : right ? "Angkanya benar, tapi cuma untuk belanjaan ini. Hitung dari harga dan jumlah."
      : `${seen(printed)}, harusnya “Total:”, lalu “15000”.`,
  };
};
const CLOSE = { label: ")", put: ")", said: "tutup kurung" };
const OneByOne = (props: SceneProps) => (
  <WriteIt {...props} broken id="tiga-salah" title="Satu per satu" file="kasir.js" view={{ original: "kasir.js" }} judge={till} words={["console.log( )"]} signs={[CLOSE, '""', "*", "+", ";"]}
    start={'let harga = 5000;\nlet jumlah = 3;\nlet total = harga + jumlah;\nconsole.log("Total:";\nconsole.log(Total);'}
    ask="Tiga gelas jus, masing-masing 5000. Program ini salah di tiga tempat, dan salahnya baru muncul satu per satu." todo="Jalankan, betulkan yang ketahuan, lalu ulangi sampai layarnya “Total:” dan 15000."
    hints={["Baris 4: hitung tanda ( dan ).", "Baris 5: bandingkan ejaannya dengan baris 3.", "Baris 3: harga tiga gelas itu dikali, bukan ditambah."]}
    done={<p><b>Tiga-tiganya beres.</b> Yang terakhir paling licik, karena tidak ada pesan error-nya.</p>} />
);

const riddle: Judge = (code) => {
  const { printed, error } = result(code), shown = printed.map((one) => one.toLowerCase()), broke = stopped(code), only = shown.join() === "mulai";
  // Without the line that stops it, the rest has to run: that is how the line below is known to be there.
  const rest = broke ? shownBy(code.split("\n").filter((_, i) => i !== error!.line - 1).join("\n")).map((one) => one.toLowerCase()).join() : "";
  return {
    goals: [["Mulai tampil", shown[0] === "mulai"], ["Berhenti karena error", broke], ["Ada baris yang menampilkan Selesai di bawahnya", !shown.includes("selesai") && rest === "mulai,selesai"]],
    // Something this app does not offer yet, or that never ends, is explained by the machine itself.
    wrong: error && !broke ? (error.real ? "Itu tidak bisa dibaca, jadi “Mulai” pun tidak tampil. Pakai tulisan yang benar, tapi tidak bisa dikerjakan." : undefined)
      : !error ? "Programnya malah jalan sampai akhir. Taruh baris yang tidak bisa dikerjakan di tengah."
      : !shown.length ? "Error-nya terlalu awal. “Mulai” harus sudah tampil sebelum programnya berhenti."
      : !only ? `${seen(printed)}. Sebelum berhenti, yang tampil harus “Mulai” saja.`
      : "Berhentinya sudah benar. Sekarang tambahkan baris yang menampilkan “Selesai” di bawahnya.",
  };
};
const BreakIt = (props: SceneProps) => (
  <WriteIt {...props} broken id="sengaja-rusak" title="Rusak dengan sengaja" file="rusak.js" start="" view={{ original: "rusak.js" }} judge={riddle} words={["console.log( )", "let"]} signs={['""', "( )", "=", ";"]}
    ask="Raka mau memberi teka-teki ke Dini: program yang bisa dibaca, tapi berhenti di tengah." todo="Tulis program yang menampilkan “Mulai”, lalu error, sehingga baris yang menampilkan “Selesai” tidak sempat jalan."
    hints={["Tiga baris cukup: Mulai, yang error, lalu Selesai.", "Yang di tengah memakai nama yang belum dibuat.", "Misalnya console.log(kosong); tanpa tanda kutip."]}
    done={<p><b>Rusak persis seperti yang diminta.</b> Kalau bisa membuatnya, kamu juga bisa mengenalinya di program orang lain.</p>} />
);

const ErrorRecall = (props: SceneProps) => <Recall {...props} asked={errorQuestions} />;

export const scenes = [MissingBracket, StopsAfterOpening, ErrorTheory, WhichMistake, OneByOne, BreakIt, ErrorRecall];
export { errorCards as theory } from "./teori-jenis-error";
