import { useState } from "react";
import { Amount } from "../toys/Code";
import { Js } from "../toys/Program";
import { namesIn, trace, valueOf } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare } from "./sebab";
import { ReadTheory } from "./Teori";
import { branchQuestions } from "./teori-percabangan";

/** Opens the first branch only: the lines under it, with their }, are there already. */
const IF = { label: "if ( )", put: "if () {", back: 3 };

const WhichIce = (props: SceneProps) => (
  <GuessIt {...props} id="beli-es" title="Beli yang mana?" file="es.js" code={'let uang = 10000;\nif (uang >= 12000) {\n  console.log("Beli es buah");\n} else {\n  console.log("Beli es teh");\n}\nconsole.log("Pulang");'}
    ask="if memeriksa syarat di dalam ( ). Kalau true, isi { } di bawahnya jalan. Kalau false, isi { } milik else yang jalan. Sesudah itu program lanjut ke baris 7." todo="Tebak yang muncul di layar."
    guesses={[
      { text: "Beli es buah, lalu Pulang", no: "10000 >= 12000 itu false, jadi baris 3 dilewati.", belief: ["Isi if selalu jalan", "Isi if cuma jalan kalau syaratnya true"] },
      { text: "Beli es teh, lalu Pulang" },
      { text: "Beli es buah, Beli es teh, lalu Pulang", no: "if dan else tidak pernah jalan dua-duanya. Yang jalan cuma satu.", belief: ["Semua baris dijalankan dari atas ke bawah", "Cuma satu cabang yang jalan, dan yang lain dilewati"] },
    ]}
    done={<p><b>Pas.</b> Syaratnya false, jadi isi else yang jalan. Sesudah itu program lanjut ke Pulang.</p>} />
);

/** From 100 on both conditions hold, and still only the first branch runs. */
function Medal(props: SceneProps) {
  const [points, set] = useState(20);
  const judge: Judge = (code) => {
    const shown = lastOf(code);
    return { goals: [["Layar menampilkan perak", shown === "perak"]],
      wrong: shown === "emas" ? `${points} >= 100 sudah true, jadi baris 4 tidak diperiksa lagi. Kurangi poinnya.` : `${points} >= 50 masih false, jadi yang jalan isi else. Tambah poinnya.` };
  };
  return (
    <TuneIt {...props} id="medali-moci" title="Medali Moci" file="medali.js" judge={judge}
      code={`let poin = ${points};\nif (poin >= 100) {\n  console.log("emas");\n} else if (poin >= 50) {\n  console.log("perak");\n} else {\n  console.log("coba lagi");\n}`}
      own={{ 1: <><Js code="let poin = " /><Amount label="poin" unit="" value={points} min={0} max={150} step={10} onChange={set} /><Js code=";" /></> }}
      ask="Syarat di else if baru diperiksa kalau syarat di atasnya false." todo="Ubah poinnya sampai layar menampilkan perak, lalu jalankan."
      hints={["Syarat di baris 2 harus false, dan syarat di baris 4 harus true.", "Cari angka yang kurang dari 100, tapi paling sedikit 50."]}
      done={<p><b>Perak.</b> {points} {">="} 100 itu false, lalu {points} {">="} 50 itu true.</p>} />
  );
}

const BranchTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const RIDE = "Naik angkot", WALK = "Jalan kaki";
const ride: Judge = (code) => {
  const whole = code.split("\n").length === 6, rich = shownBy(code), poor = shownBy(code, { uang: 2000 }), only = (shown: string[], text: string) => shown.length === 1 && shown[0] === text;
  return {
    goals: [["Keenam baris terpakai", whole], ["Uang 8000: cuma Naik angkot", only(rich, RIDE)], ["Uang 2000: cuma Jalan kaki", only(poor, WALK)]],
    wrong: !whole ? "Masih ada baris yang belum dipakai."
      : !rich.length ? "Tidak ada yang tampil, karena { } yang jalan masih kosong."
      : rich.length > 1 ? "Dua-duanya tampil. Tiap console.log harus ada di dalam { } miliknya sendiri."
      : only(rich, WALK) ? "Terbalik. Isi if jalan waktu uangnya cukup."
      : `Benar untuk 8000. Dengan uang 2000, yang tampil ${poor.join(", lalu ") || "tidak ada"}. Cek isi { } milik if dan milik else.`,
  };
};
const RideOrWalk = (props: SceneProps) => (
  <OrderIt {...props} id="naik-angkot" title="Angkot atau jalan kaki" file="pergi.js" judge={ride}
    pieces={['  console.log("Jalan kaki");', "}", "if (uang >= 5000) {", '  console.log("Naik angkot");', "let uang = 8000;", "} else {"]}
    ask="Angkotnya 5000. Kalau uangnya cukup, Raka naik angkot. Kalau tidak, ia jalan kaki." todo="Ketuk barisnya sampai programnya memilih dengan benar, lalu jalankan."
    hints={["uang harus dibuat dulu sebelum diperiksa.", "Yang jalan waktu true ditaruh tepat di bawah if.", "else menutup isi if, lalu membuka isinya sendiri. Tanda } paling akhir."]}
    done={<p><b>Pas.</b> Satu program, dua kemungkinan. Uangnya yang menentukan.</p>} />
);

/** The conditions that were tried for one value, in the order the program came to them. */
const checksOf = (code: string, given: Record<string, number>) => trace(code, given).steps.flatMap((one) => (one.check ? [one.check] : []));
const listed = (shown: string[]) => (shown.length ? `menampilkan ${shown.join(", lalu ")}` : "tidak menampilkan apa-apa");
const HEAT = [32, 31, 30, 25, 40];
const fan: Judge = (code) => {
  const want = (suhu: number) => (suhu > 30 ? "Kipas nyala" : "Kipas mati"), seen = Object.fromEntries(HEAT.map((suhu) => [suhu, shownBy(code, { suhu }).join()])), on = (suhu: number) => seen[suhu] === "Kipas nyala", out = (suhu: number) => seen[suhu] === "Kipas mati";
  const off = HEAT.find((suhu) => seen[suhu] !== want(suhu)), asked = checksOf(code, { suhu: 40 })[0], fixed = asked && !/\bsuhu\b/.test(asked.text);
  return {
    goals: HEAT.map((suhu) => [`Suhu ${suhu}: ${want(suhu)}`, seen[suhu] === want(suhu)]),
    wrong: out(40) && out(32) && on(25) ? `Terbalik. Kipasnya mati waktu panas. ${asked?.result ? "Isi { } milik if dan milik else tertukar." : "Cek arah tandanya."}`
      : HEAT.every(on) ? `Di suhu 25 kipasnya tetap menyala.${fixed ? " Pakai variabel suhu di syaratnya." : " Harusnya baru menyala di atas 30."}`
      : on(30) && on(31) && on(32) && on(40) && out(25) ? "Di suhu 30 kipasnya sudah menyala. Lebih dari 30 berarti 30 belum termasuk."
      : on(32) && out(40) ? `Di suhu 40 kipasnya malah mati. Yang ditanyakan lebih dari 30${/===/.test(asked?.text ?? "") ? ", bukan sama dengan 32" : ", berapa pun panasnya"}.`
      : off !== undefined ? `Di suhu ${off} layar ${listed(shownBy(code, { suhu: off }))}. Harusnya ${seen[off]!.includes(want(off)) ? "cuma " : ""}${want(off)}.` : undefined,
  };
};
const GrandpaFan = (props: SceneProps) => (
  <WriteIt {...props} id="kipas-kakek" title="Kipas Kakek" file="kipas.js" start={'let suhu = 32;\n\n  console.log("Kipas nyala");\n} else {\n  console.log("Kipas mati");\n}'} judge={fan} words={[IF]} signs={["<", "<=", ">", ">=", "==="]}
    ask="Kipas Kakek menyala kalau suhunya lebih dari 30. Pas 30 masih mati." todo="Tulis baris 2 supaya kipasnya menyala di suhu yang benar."
    hints={["Baris ini membuka cabang pertama. Bentuknya sama dengan baris 2 di “Beli yang mana?”: if, syarat di dalam ( ), lalu {.", "Syaratnya suhu > 30.", "if (suhu > 30) {"]}
    done={<p><b>Adem.</b> Ganti suhunya, dan programnya memilih sendiri.</p>} />
);

/** The last three are no edges: they catch a program that only knows the ages of the task. */
const AGES: [umur: number, want: string][] = [[10, "10000"], [4, "gratis"], [5, "10000"], [12, "10000"], [13, "20000"], [2, "gratis"], [8, "10000"], [40, "20000"]];
const ticket: Judge = (code) => {
  const named = namesIn(code).includes("umur"), at = (umur: number) => shownBy(code, { umur }).map((one) => one.toLowerCase()), is = (umur: number, want: string) => { const shown = at(umur); return named && shown.length === 1 && shown[0] === want; };
  const age = valueOf(code, "umur"), silent = AGES.find(([umur]) => !at(umur).length), off = AGES.find(([umur, want]) => !is(umur, want)), alone = (umur: number) => (at(umur).length === 1 ? at(umur)[0] : undefined);
  const plain = bare(code), fixed = !/\bif\b/.test(plain) && alone(10) === "10000", apart = at(4).length > 1 && (plain.match(/(?<!\belse\s+)\bif\b/g)?.length ?? 0) > 1;
  /** The condition that let this age in. */
  const door = (umur: number) => checksOf(code, { umur }).find((one) => one.result)?.text;
  const said = (umur: number, want: string) => `Umur ${umur} ${listed(shownBy(code, { umur }))}, harusnya ${umur < 5 ? "Gratis" : want}.`;
  return {
    goals: [["Ada variabel umur", named], ["Umur 10: 10000", is(10, "10000") && age === 10], ["Umur 4: Gratis, umur 5: 10000", is(4, "gratis") && is(5, "10000")], ["Umur 12: 10000, umur 13: 20000", is(12, "10000") && is(13, "20000")], ["Umur 2, 8 dan 40 juga benar", AGES.slice(5).every(([umur, want]) => is(umur, want))]],
    wrong: !named ? "Umurnya harus disimpan di variabel bernama umur, dibuat dengan let."
      : fixed ? "Benar untuk Dini, tapi semua umur jadi bayar 10000. Pilih dengan if."
      : silent ? `Belum ada yang ditampilkan untuk umur ${silent[0]}.`
      : apart ? "Umur 4 dapat dua hasil, karena dua if diperiksa sendiri-sendiri. Sambung dengan else if."
      : off?.[0] === 4 && alone(4) === "10000" && /umur\s*<\s*5\b/.test(plain) && door(4) && !/<\s*5\b/.test(door(4)!) ? `Umur 4 disuruh bayar. ${door(4)} diperiksa duluan, dan umur 4 sudah masuk ke situ. Periksa yang di bawah 5 dulu.`
      : off?.[0] === 5 && alone(5) === "gratis" && /<=\s*5\b/.test(door(5) ?? "") ? "Umur 5 jadi gratis, padahal yang gratis di bawah 5. Cek tanda <=."
      : off?.[0] === 12 && alone(12) === "20000" && /umur\s*<\s*12\b/.test(plain) ? "Umur 12 masih bayar 10000. Cek tanda di umur < 12."
      : off?.[0] === 13 && alone(13) === "10000" && !/20000/.test(code) ? "Umur 13 masih dapat harga anak. Tambahkan cabang untuk yang di atas 12."
      : off?.[0] === 13 && alone(13) === "10000" && door(13) ? `Umur 13 masih dapat harga anak, karena ${door(13)} juga true untuk 13.`
      : off ? said(...off)
      : age !== 10 ? `Pilihannya sudah benar. Tapi umur Dini 10, dan isi umur di programmu ${age}.` : undefined,
    ...(named && apart && { belief: ["Dua if yang berurutan cuma jalan salah satu", "Tiap if diperiksa sendiri. else if yang membuatnya memilih satu"] }),
  };
};
const ZooTicket = (props: SceneProps) => (
  <WriteIt {...props} id="tiket-masuk" title="Tiket kebun binatang" file="tiket.js" start="" judge={ticket} words={["let", "if ( )", "else if ( )", "else", "console.log( )"]} signs={['""', "=", "<", "<=", ">", ">=", ";"]}
    ask="Umur di bawah 5 gratis. Umur 5 sampai 12 bayar 10000. Di atas 12 bayar 20000." todo="Simpan umur Dini, 10, di variabel umur. Tampilkan Gratis, 10000 atau 20000 sesuai umurnya."
    hints={["Ada tiga kemungkinan, jadi butuh if, else if, dan else.", "Mulai dari umur < 5.", "Berikutnya umur <= 12. Yang di bawah 5 sudah tertangkap di atas, jadi tidak perlu diperiksa lagi.", "Sisanya masuk ke else."]}
    done={<p><b>Loketnya buka.</b> Satu program untuk semua umur, dan tiap umur cuma dapat satu harga.</p>} />
);

const BranchRecall = (props: SceneProps) => <Recall {...props} asked={branchQuestions} />;

export const scenes = [WhichIce, Medal, BranchTheory, RideOrWalk, GrandpaFan, ZooTicket, BranchRecall];
export { branchCards as theory } from "./teori-percabangan";
