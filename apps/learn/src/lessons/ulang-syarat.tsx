import { useState } from "react";
import { namesIn, result } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, idle, told } from "./sebab";
import { ReadTheory } from "./Teori";
import { whileQuestions } from "./teori-ulang-syarat";

const same = (shown: string[], want: string[]) => shown.join("\n") === want.join("\n");

const SaveUp = (props: SceneProps) => (
  <GuessIt {...props} id="menabung" title="Kado untuk Nenek" file="kado.js"
    code={"let tabungan = 0;\nwhile (tabungan < 12000) {\n  tabungan = tabungan + 5000;\n}\nconsole.log(tabungan);"}
    ask={<>Dini menabung 5000 sehari untuk kado seharga 12000. <code>while</code> mengulang isi {"{\u00a0}"} selama syaratnya true, dan memeriksanya lagi sebelum tiap putaran.</>}
    todo="Tebak angka yang muncul di layar."
    guesses={[
      { text: "5000", no: "while tidak berhenti sesudah satu putaran. 5000 < 12000 masih true, jadi isinya dijalankan lagi.", belief: ["while menjalankan isinya sekali, seperti if", "while mengulang isinya selama syaratnya true"] },
      { text: "10000", no: "10000 masih kurang dari 12000. Syaratnya true, jadi ditambah sekali lagi.", belief: ["Loop berhenti sebelum melewati batas", "Loop berhenti waktu syaratnya diperiksa dan hasilnya false"] },
      { text: "12000", no: "Tabungannya naik 5000 tiap putaran: 5000, 10000, 15000. Angka 12000 terlewati.", belief: ["Loop berhenti tepat di angka batasnya", "Nilainya bisa melewati batas. Yang menentukan hasil syaratnya"] },
      { text: "15000" },
    ]}
    done={<p><b>Pas.</b> Waktu isinya 10000 syaratnya masih true, jadi ditambah sekali lagi. Di 15000 syaratnya false, dan loop berhenti.</p>} />
);

const LESS = "ikan = ikan - 2;";
const EATS = { "ikan = ikan + 2;": "Ikannya malah bertambah: 8, 10, 12. ikan > 0 selalu true, jadi programnya dihentikan paksa.", [LESS]: undefined,
  "ikan = 6;": "Isinya diganti 6 lagi tiap putaran. ikan > 0 selalu true, jadi programnya dihentikan paksa." };
function StopEating(props: SceneProps) {
  const [line, pick] = useState<keyof typeof EATS>();
  return (
    <TuneIt {...props} broken id="moci-makan" title="Moci tidak berhenti makan" file="makan.js" ready={!!line} label="Isi baris 4"
      code={`let ikan = 6;\nwhile (ikan > 0) {\n  console.log("nyam");\n  ${line ?? "// masih kosong"}\n}\nconsole.log("habis");`}
      knobs={(Object.keys(EATS) as (keyof typeof EATS)[]).filter((one) => one !== line).map((one) => ({ id: one, text: <code>{one}</code>, turn: () => pick(one) }))}
      judge={(code) => ({ goals: [["Loop-nya berhenti", !result(code).error], ["Layar menampilkan habis", shownBy(code).at(-1) === "habis"]], wrong: line && EATS[line] })}
      ask="Moci harus berhenti makan waktu ikannya habis. Baris 4 masih kosong, jadi loop ini tidak bisa berhenti."
      todo="Pilih isi baris 4 yang membuat loop-nya berhenti, lalu jalankan."
      hints={["Supaya berhenti, ikan > 0 harus jadi false.", "Isi ikan harus turun sampai 0."]}
      done={<p><b>Berhenti.</b> Ikannya 6, 4, 2, lalu 0. Di 0 syaratnya false, dan program lanjut ke baris 6.</p>} />
  );
}

const WhileTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const BUCKET = ["console.log(air);", "  air = air + 2;", "}", "let air = 0;", "while (air < 5) {"];
const bucket: Judge = (code) => {
  const shown = shownBy(code), { error } = result(code), whole = code.split("\n").length === BUCKET.length;
  return {
    goals: [["Kelima baris terpakai", whole], ["Layar cuma menampilkan 6", !error && same(shown, ["6"])]],
    wrong: !whole ? "Masih ada baris yang belum dipakai."
      : error?.endless ? "Yang menambah air ada di luar {\u00a0}. Isi air tidak berubah selama loop, jadi syaratnya selalu true."
      : error ? undefined
      : shown.length > 1 ? "console.log ada di dalam {\u00a0}, jadi ikut diulang. Taruh di bawah }."
      : "console.log jalan sebelum embernya diisi, jadi yang tampil 0. Taruh paling akhir.",
  };
};
const FillBucket = (props: SceneProps) => (
  <OrderIt {...props} broken id="isi-ember" title="Ember Kakek" file="ember.js" pieces={BUCKET} judge={bucket}
    ask="Kakek menuang air 2 liter sekali tuang, sampai embernya berisi paling sedikit 5 liter."
    todo="Ketuk barisnya sampai urutannya benar, lalu jalankan. Isi ember ditampilkan sekali, di akhir."
    hints={["Yang diulang ditaruh di antara { dan }.", "Yang diulang cuma menuang air. Menampilkannya sekali, di akhir."]}
    done={<p><b>Pas.</b> Isinya 2, 4, lalu 6. Di 4 liter syaratnya masih true, jadi Kakek menuang sekali lagi.</p>} />
);

const WELCOME = "Silakan masuk";
const guests: Judge = (code) => {
  const of = (tamu: number) => shownBy(code, { tamu }), welcomed = (tamu: number) => same(of(tamu), Array(tamu).fill(WELCOME)), shown = shownBy(code), three = welcomed(3), five = welcomed(5), fixed = three && idle(code, "tamu"), times = shown.length;
  return {
    goals: [["Untuk 3 tamu tampil 3 kali", three], ["Untuk 5 tamu tampil 5 kali", five]],
    wrong: fixed ? "Benar untuk 3 tamu, tapi untuk 5 tamu tetap 3 kali. Pakai variabel tamu di syaratnya."
      : three ? `Benar untuk 3 tamu. Kalau tamunya 5, tampilnya ${of(5).length} kali.`
      : shown.some((one) => one !== WELCOME) ? `Yang tampil ${told(shown)}. Harusnya “${WELCOME}”.`
      : times === 3 ? `Tampilnya sudah 3 kali, tapi tamu di programmu bukan 3 lagi. Kalau tamunya 3, tampilnya ${of(3).length} kali.`
      : times === 2 && /=\s*1\s*;\s*\w+\s*<\s*(tamu|3)\s*;/.test(code) ? "Baru tampil 2 kali. Di angka terakhir syaratnya sudah false. Cek tanda < dan nilai awal i."
      : times === 4 && /=\s*0\s*;\s*\w+\s*<=\s*(tamu|3)\s*;/.test(code) ? "Tampil 4 kali. Mulai dari 0 sampai 3 itu empat iterasi."
      : `Tampilnya ${times} kali, harusnya 3.`,
    ...(fixed && { belief: ["Cukup menulis jumlahnya di kode", "Kalau jumlahnya berubah, syaratnya harus ikut"] }),
  };
};
const GreetGuests = (props: SceneProps) => (
  <WriteIt {...props} id="sambut-tamu" title="Tamu Bu Sri" file="warung.js" start={"let tamu = 3;\n\n  console.log(\"Silakan masuk\");\n}"} judge={guests}
    words={[{ label: "for ( )", put: "for () {", back: 3 }, { label: "while ( )", put: "while () {", back: 3 }, "let"]} names={["i"]} signs={["=", "<", "<=", ">", "++", "-", ";", "{", "}"]}
    ask="Bu Sri menyambut tamunya satu per satu. Jumlahnya ada di variabel tamu."
    todo="Tulis baris 2 supaya “Silakan masuk” tampil sekali untuk tiap tamu."
    hints={["Jumlahnya sudah diketahui, jadi pakai for.", "Tiga bagiannya: let i = 1, lalu i <= tamu, lalu i++.", "for (let i = 1; i <= tamu; i++) {"]}
    done={<p><b>Semua disambut.</b> Berapa pun tamunya, loop-nya ikut menyesuaikan.</p>} />
);

const shoes: Judge = (code) => {
  const named = namesIn(code).includes("harga"), shown = shownBy(code), weeks = (harga: number) => shownBy(code, { harga }).join(" ");
  const four = same(shown, ["4"]), three = named && weeks(45000) === "3", seven = named && weeks(100000) === "7", loops = /\bwhile\b|\bfor\b/.test(bare(code));
  // The count that starts at 1 is only to blame when the same program is right from 0.
  const [, early] = /\blet\s+(\w+)\s*=\s*1\s*;/.exec(bare(code)) ?? [];
  return {
    goals: [["Ada variabel harga", named], ["Layar cuma menampilkan 4", four], ["Kalau harganya 45000, hasilnya 3", three], ["Kalau harganya 100000, hasilnya 7", seven]],
    wrong: !named ? "Harganya harus disimpan di variabel bernama harga, dibuat dengan let."
      : !shown.length ? /\bconsole\.log\b/.test(bare(code)) ? "console.log di programmu belum pernah jalan, jadi layarnya masih kosong." : "Belum ada yang ditampilkan. Tambahkan console.log di akhir."
      : same(shown, ["1", "2", "3", "4"]) ? `Angka 4 muncul, tapi sesudah 1, 2 dan 3. ${loops ? "Pindahkan console.log ke bawah }." : "Tampilkan jumlah minggunya saja."}`
      : same(shown, ["60000"]) && loops ? "Itu isi tabungannya. Yang ditanya jumlah minggunya, jadi hitung juga minggunya di dalam loop."
      : four && idle(code, "harga") ? "Angkanya benar, tapi cuma untuk sepatu ini. Variabel harga belum dipakai di programmu."
      : four && weeks(45000) === "4" && /<=\s*harga\b/.test(code) ? "Untuk harga 45000 hasilnya 4, harusnya 3. Kalau tabungannya sudah sama dengan harga, itu sudah cukup. Cek tanda <=."
      : four ? `Untuk sepatu ini benar. Kalau harganya ${three ? 100000 : 45000}, hasilnya ${weeks(three ? 100000 : 45000) || "kosong"}, harusnya ${three ? 7 : 3}.`
      : same(shown, ["5"]) && early && same(shownBy(code, { [early]: 0 }), ["4"]) ? "Kelebihan satu. Sebelum menabung, minggunya masih 0."
      : `Layar menampilkan ${told(shown)}, harusnya 4.`,
  };
};
const NewShoes = (props: SceneProps) => (
  <WriteIt {...props} id="sepatu-raka" title="Sepatu baru Raka" file="sepatu.js" start="" judge={shoes}
    words={["let", "while ( )", "for ( )", "console.log( )"]} signs={["=", "+", "-", "*", "<", "<=", ">", ";", "{", "}"]}
    ask="Harga sepatunya 50000. Raka menabung 15000 tiap minggu, mulai dari 0."
    todo="Tulis program yang menampilkan berapa minggu sampai tabungannya cukup. Simpan harganya di variabel harga."
    hints={["Yang perlu diingat program ada tiga: harga, tabungan dan minggu.", "Selama tabungan < harga, tambah tabungannya 15000 dan minggunya 1.", "Sesudah }, tampilkan minggu."]}
    done={<p><b>Programmu bisa menghitung minggu.</b> Ganti harganya berapa pun, jumlah minggunya ikut benar.</p>} />
);

const WhileRecall = (props: SceneProps) => <Recall {...props} asked={whileQuestions} />;

export const scenes = [SaveUp, StopEating, WhileTheory, FillBucket, GreetGuests, NewShoes, WhileRecall];
export { whileCards as theory } from "./teori-ulang-syarat";
