import { useState } from "react";
import { Istilah } from "../Istilah";
import { Amount } from "../toys/Code";
import { Js } from "../toys/Program";
import { heightOf, namesIn, result, trace, valueOf } from "../toys/run";
import { overflow } from "./bantu";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, inLoop, sentTo, told } from "./sebab";
import css from "./stack.module.css";
import { ReadTheory } from "./Teori";
import { stackQuestions } from "./teori-stack";

const VIEW = { height: true, bare: true }, is = (shown: string[], ...lines: string[]) => shown.join("\n") === lines.join("\n");

const CoffeeRun = (props: SceneProps) => (
  <GuessIt {...props} id="titip-kopi" title="Titip kopi" file="kopi.js" view={{ bare: true }}
    code={'function raka() {\n  console.log("Raka pulang");\n}\nfunction dini() {\n  raka();\n  console.log("Dini pulang");\n}\ndini();'}
    ask="Baris 8 memanggil dini. Di dalamnya, dini memanggil raka dan menunggu sampai raka selesai." todo="Tebak tulisan yang tampil, dari atas ke bawah."
    guesses={[
      { text: "Dini pulang, lalu Raka pulang", no: "dini memang dipanggil duluan. Tapi baris pertamanya memanggil raka, dan ia menunggu di situ.", belief: ["Yang dipanggil duluan selesai duluan", "Pemanggilnya menunggu, jadi ia selesai belakangan"] },
      { text: "Raka pulang, lalu Dini pulang" },
      { text: "Raka pulang saja", no: "Sesudah raka selesai, dini lanjut ke baris 6.", belief: ["Sesudah fungsi yang dipanggil selesai, programnya berhenti", "Pemanggilnya lanjut dari tempat ia berhenti"] },
    ]}
    done={<p><b>Pas.</b> dini dipanggil duluan, tapi ia menunggu raka selesai.</p>} />
);

function FourHigh(props: SceneProps) {
  const [n, setN] = useState(2);
  const four: Judge = (code) => {
    const high = heightOf(trace(code).steps);
    return { goals: [["Tumpukan paling tinggi: 4 panggilan hitung", high === 4]], wrong: `Paling tinggi ${high} panggilan. Ubah angkanya, lalu jalankan lagi.` };
  };
  return (
    <TuneIt {...props} id="tumpuk-empat" title="Memanggil diri sendiri" file="hitung.js" code={`function hitung(n) {\n  console.log(n);\n  if (n > 1) {\n    hitung(n - 1);\n  }\n}\nhitung(${n});`} judge={four} view={VIEW}
      ask="Fungsi boleh memanggil dirinya sendiri. Tiap panggilan hitung ditumpuk di atas yang sebelumnya, dengan n sendiri." todo="Ubah angka di baris 7 sampai tumpukannya setinggi 4 panggilan hitung, lalu jalankan."
      own={{ 7: <><Js code="hitung(" /><Amount label="angka yang dikirim" unit="" value={n} min={1} max={6} step={1} onChange={setN} /><Js code=");" /></> }}
      hints={["Jalankan dengan 2 dan 3 dulu. Berapa tinggi tumpukannya?"]}
      done={<p><b>Beres.</b> Ada empat panggilan, dan n-nya 4, 3, 2, 1. Masing-masing punya n sendiri.</p>} />
  );
}

const StackTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const SHOW = "  console.log(n);", SAME = "  if (n > 1) { hitung(n); }", LESS = "  if (n > 1) { hitung(n - 1); }";
const upward: Judge = (code) => {
  const { printed: shown, error } = result(code), one = code.indexOf(SAME) < 0 || code.indexOf(LESS) < 0;
  return {
    goals: [["Layar menampilkan 1, lalu 2, lalu 3", is(shown, "1", "2", "3")]],
    wrong: error ? overflow(error, !one ? "n tidak pernah berkurang di salah satu barisnya." : code.indexOf(SHOW) >= 0 && code.indexOf(SHOW) < code.indexOf(SAME) ? "n tetap 3 di tiap panggilan." : "n tidak pernah berkurang, jadi fungsinya memanggil diri sendiri terus.")
      : is(shown, "3", "2", "1") ? "Urutannya terbalik. n tampil sebelum memanggil yang berikutnya."
      : is(shown, "3") ? "Baru satu panggilan. Angka 2 dan 1 butuh panggilan sendiri." : "Fungsinya sudah menumpuk, tapi belum ada yang ditampilkan.",
    ...(error && { belief: ["Fungsi yang memanggil dirinya sendiri berhenti sendiri", "Harus ada syarat yang menghentikannya, dan n yang berubah"] }),
  };
};
const OneToThree = (props: SceneProps) => (
  <OrderIt {...props} broken id="hitung-naik" title="Dari 1 ke 3" file="hitung.js" head="function hitung(n) {" pieces={[SHOW, SAME, LESS]} tail={"}\nhitung(3);"} room={2} deep={8} judge={upward} view={VIEW}
    ask="Isi fungsi hitung masih kosong. Baris 5 memanggilnya dengan 3." todo="Pilih dua baris dan urutannya, supaya layar menampilkan 1, 2, 3 dari atas ke bawah."
    hints={["Pemanggilnya menunggu dulu, baru menampilkan n-nya.", "Tiap panggilan harus memakai n yang lebih kecil, supaya berhenti di 1."]}
    done={<p><b>Pas.</b> hitung(3) menunggu hitung(2), dan hitung(2) menunggu hitung(1). Yang paling atas selesai duluan, jadi 1 tampil lebih dulu.</p>} />
);

const downTo = (from: number) => Array.from({ length: from }, (_, i) => String(from - i));
const stops: Judge = (code) => {
  const { printed: shown, error } = result(code), three = !error && is(shown, ...downTo(3)), always = three && is(shownBy(code, { mulai: 5 }), ...downTo(5));
  return {
    goals: [["Layar menampilkan 3, 2, 1, lalu selesai", three], ["Tetap berhenti di 1 kalau mulainya angka lain", always]],
    wrong: error ? error.endless ? overflow(error, "Belum ada yang menghentikan fungsinya.") : undefined
      : is(shown, "3", "2") ? "Berhentinya terlalu cepat. Waktu n 1, fungsinya selesai sebelum sempat menampilkannya."
      : !shown.length ? /\bif\b/.test(code) ? "n mulai dari 3, jadi syaratnya langsung true dan fungsinya langsung selesai." : "Fungsinya selalu selesai di baris itu. Pakai if supaya cuma berhenti waktu n sudah 0."
      : three ? `Benar kalau mulainya 3 saja. Kalau mulai diisi 5, yang tampil ${told(shownBy(code, { mulai: 5 }))}. Bandingkan n dengan angka yang tetap.` : "Yang harus tampil 3, 2, 1. Lihat isi n di tiap panggilan.",
  };
};
const StopAtOne = (props: SceneProps) => (
  <WriteIt {...props} broken deep={8} id="berhenti-di-satu" title="Mundur sampai 1" file="mundur.js" start={"let mulai = 3;\nfunction mundur(n) {\n\n  console.log(n);\n  mundur(n - 1);\n}\nmundur(mulai);"} judge={stops} view={VIEW}
    ask="Fungsi mundur terus memanggil dirinya sendiri, jadi stack-nya penuh." todo="Tulis satu baris di atas console.log supaya fungsinya selesai sesudah menampilkan 1."
    words={[{ label: "if ( ) { }", put: "if () {  }", back: 6 }, { label: "return;", put: "return;" }]} signs={["===", "<", ">", ";"]}
    hints={["Sesudah menampilkan 1, fungsinya dipanggil lagi dengan n berapa?", "Kalau n sudah 0, langsung return.", "if (n === 0) { return; }"]}
    done={(code) => <p><b>Berhenti tepat waktu.</b> {trace(code).steps.some(({ calls }) => calls.some(({ holds }) => holds.some(({ name, value }) => name === "n" && value === 0)))
      ? "Waktu n jadi 0, fungsinya langsung selesai, lalu satu per satu dibuang dari stack." : "Sesudah menampilkan 1, fungsinya tidak memanggil lagi, lalu satu per satu dibuang dari stack."}</p>} />
);

/** Four rows of cans, with the three upper ones marked as the smaller pile they are. Low, since the code has to fit below it. */
const Cans = () => (
  <svg className={css.cans} viewBox="0 0 200 82" role="img" aria-label="Tumpukan 4 tingkat. Dari atas 1, 2, 3, lalu 4 kaleng. Tiga tingkat teratas ditandai kaleng(3).">
    {[1, 2, 3, 4].flatMap((many, row) => Array.from({ length: many }, (_, i) => <rect key={`${row}${i}`} x={54 - many * 13 + i * 26 + 1} y={row * 20 + 2} width="24" height="17" rx="3" />))}
    <path d="M108 2h7v57h-7" /><text x="122" y="36">kaleng(3)</text>
  </svg>
);
const pile: Judge = (code) => {
  const { printed: shown, error } = result(code), last = shown.at(-1), given = valueOf(code, "kaleng(4)"), made = namesIn(code).includes("kaleng");
  const deep = error?.calls.filter(({ name }) => name === "kaleng").length ?? 0, ten = last === "10", always = ten && valueOf(code, "kaleng(1)") === 1 && valueOf(code, "kaleng(6)") === 21;
  return {
    goals: [["Ada fungsi kaleng", made], ["Layar menampilkan 10", ten && sentTo(code, "kaleng").includes("4")], ["Benar juga untuk tumpukan lain", always]],
    wrong: error ? !error.endless || deep < 2 ? undefined : overflow(error, /\bif\b/.test(bare(code)) ? /\bkaleng\(\s*n\s*\)\s*[^{\s]/.test(bare(code)) ? "n tidak berkurang, jadi fungsinya memanggil tumpukan yang sama terus." : "Syarat berhentinya tidak pernah terpenuhi." : "Tumpukan 1 tingkat harus langsung mengembalikan 1.")
      : !made ? "Buat fungsinya dulu, dengan nama kaleng."
      : last === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log(kaleng(4));"
      : valueOf(code, "kaleng(1)") === 1 && given === 10 && valueOf(code, "kaleng(6)") === 21 ? "Fungsinya sudah benar. Tampilkan hasilnya untuk 4 tingkat saja, dengan console.log(kaleng(4));"
      : given === undefined && !/[+*]/.test(bare(code)) ? "Fungsinya belum mengembalikan apa-apa. Tambahkan return."
      : given === undefined ? "Hasilnya dihitung, tapi belum dikembalikan. Tambahkan return."
      : last === "11" && valueOf(code, "kaleng(0)") === 1 ? "Kelebihan satu. Tumpukan 0 tingkat tidak punya kaleng."
      : ten ? "Benar untuk 4 tingkat saja. Tumpukan 6 tingkat juga harus benar." : `Layar menampilkan ${last}, bukan 10.`,
    ...(ten && !always && { belief: ["Cukup benar untuk satu contoh", "Fungsinya harus benar untuk tumpukan lain juga"] }),
  };
};
/** Whether one pile waited for another, so the reply does not tell of calls that were never made. */
const waits = (code: string) => trace(code).steps.some(({ calls }) => calls.filter(({ name }) => name === "kaleng").length > 1);
const CanPile = (props: SceneProps) => (
  <WriteIt {...props} broken deep={8} id="tumpukan-kaleng" title="Tumpukan kaleng Bu Sri" file="kaleng.js" start="" judge={pile} view={VIEW} want={<Cans />}
    ask="Tumpukan 4 tingkat berisi 4 kaleng di tingkat paling bawah, ditambah tumpukan 3 tingkat di atasnya. Tumpukan 1 tingkat berisi 1 kaleng." todo="Buat fungsi kaleng(n) yang mengembalikan jumlah kaleng di tumpukan n tingkat. Lalu tampilkan kaleng(4)."
    words={["function ( )", "if ( )", "return", "console.log( )"]} signs={["===", "+", "-", "( )", ";"]}
    hints={["Mulai dari yang paling kecil: kalau n 1, kembalikan 1.", "Selain itu, jumlahnya n ditambah kaleng(n - 1).", "return n + kaleng(n - 1);"]}
    done={(code) => waits(code) ? <p><b>Pas, 10 kaleng.</b> kaleng(4) menunggu kaleng(3), sampai kaleng(1) mengembalikan 1. Lalu semuanya dijumlahkan sambil kembali ke bawah.</p>
      : <p><b>Pas, 10 kaleng.</b> {inLoop(code) ? <>Kamu memakai <Istilah word="loop" />, dan itu juga benar.</> : "Caramu juga benar."} Coba juga cara lain: kaleng memanggil kaleng(n - 1).</p>} />
);

const StackRecall = (props: SceneProps) => <Recall {...props} asked={stackQuestions} />;

export const scenes = [CoffeeRun, FourHigh, StackTheory, OneToThree, StopAtOne, CanPile, StackRecall];
export { stackCards as theory } from "./teori-stack";
