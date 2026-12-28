import { useState } from "react";
import { Amount } from "../toys/Code";
import { Js } from "../toys/Program";
import { namesIn, result, uses, valueOf } from "../toys/run";
import { stopped } from "./bantu";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, counterOf, inLoop } from "./sebab";
import { ReadTheory } from "./Teori";
import { arrayQuestions } from "./teori-array";

const LITERAL: [string, string] = ["Cukup menulis hasilnya di kode", "Kalau isi array-nya berubah, program harus menghitung lagi sendiri"];

const WhichItem = (props: SceneProps) => (
  <GuessIt {...props} id="belanja-nenek" title="Belanjaan Nenek" file="belanja.js" code={'let belanja = ["beras", "telur", "gula"];\nconsole.log(belanja[2]);'}
    ask="belanja menyimpan tiga barang. Nomor di kurung siku memilih satu barang: belanja[0] itu beras." todo="Tebak yang ditampilkan baris 2."
    guesses={[
      { text: "telur", no: "Telur itu nomor 1, karena beras sudah nomor 0.", belief: ["Nomor 1 itu barang pertama", "Nomornya mulai dari 0, jadi nomor 1 itu barang kedua"] },
      { text: "gula" },
      { text: "beras, telur", no: "Angka 2 itu nomor barang, bukan jumlah barang yang diambil.", belief: ["Angka di kurung siku berarti berapa barang yang diambil", "Kurung siku memilih satu isi"] },
    ]}
    done={<p><b>Pas.</b> Beras nomor 0, telur nomor 1, gula nomor 2.</p>} />
);

const GOODS = ["beras", "telur", "gula", "teh"];
/** Number 4 can be chosen on purpose: that nothing is there is worth seeing once. */
function LastItem(props: SceneProps) {
  const [at, setAt] = useState(0), past = at === GOODS.length;
  const last: Judge = (code) => ({
    goals: [["Layar menampilkan teh", lastOf(code) === "teh"]],
    wrong: past ? "Layar menampilkan undefined, artinya nomor 4 tidak ada isinya. Barang pertama nomor 0, jadi barang keempat bukan nomor 4." : `Nomor ${at} itu ${GOODS[at]}. Ubah nomornya, lalu jalankan lagi.`,
    ...(past && { belief: ["Barang keempat ada di nomor 4", "Nomor terakhir selalu satu kurang dari jumlahnya"] }),
  });
  return (
    <TuneIt {...props} id="barang-terakhir" title="Barang paling belakang" file="belanja.js" code={`let belanja = ["beras", "telur", "gula", "teh"];\nconsole.log(belanja[${at}]);`} judge={last}
      ask="Sekarang ada empat barang. Beras tetap nomor 0." todo="Ubah nomornya sampai layar menampilkan teh, lalu jalankan."
      own={{ 2: <><Js code="console.log(belanja[" /><Amount label="nomor barang" unit="" value={at} min={0} max={GOODS.length} step={1} onChange={setAt} /><Js code="]);" /></> }}
      hints={["Hitung sambil menunjuk barangnya, mulai dari beras: 0.", "Beras 0, telur 1, gula 2."]}
      done={<p><b>Beres.</b> Ada empat barang, tapi yang terakhir nomor 3, karena hitungannya mulai dari 0.</p>} />
  );
}

const ArrayTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const LINES = ['belanja.push("teh");', "console.log(belanja[3]);", 'let belanja = ["beras", "telur"];', 'belanja.push("gula");'];
const behind: Judge = (code) => {
  const all = code.split("\n").length === LINES.length, shown = lastOf(code);
  return {
    goals: [["Keempat baris terpakai", all], ["Layar menampilkan teh", shown === "teh"]],
    wrong: !all ? "Masih ada baris yang belum dipakai." : shown === "gula" ? "Layar menampilkan gula. Yang di-push terakhir ada di indeks paling besar."
      : "Waktu baris itu jalan, indeks 3 belum ada isinya. Tampilkan sesudah semua barang masuk.",
    ...(all && shown === "gula" && { belief: ["push menaruh di depan", "push menaruh di ujung belakang"] }),
  };
};
const AddBehind = (props: SceneProps) => (
  <OrderIt {...props} id="tambah-belakang" title="Dua barang menyusul" file="belanja.js" pieces={LINES} judge={behind}
    ask="Nenek menambah dua barang ke array belanja." todo="Ketuk barisnya sampai layar menampilkan teh, lalu jalankan."
    hints={["Array-nya harus dibuat dulu sebelum bisa ditambah.", "beras 0, telur 1. Siapa yang harus masuk ke 2, dan siapa ke 3?"]}
    done={<p><b>Pas.</b> Gula masuk ke indeks 2, lalu teh ke indeks 3. push selalu menaruh di belakang.</p>} />
);

const THREE = ["beras", "telur", "gula"], OTHERS = [["sabun", "kopi"], ["susu", "roti", "madu", "keju"]];
const same = (one: unknown, other: string[]) => Array.isArray(one) && one.join("\n") === other.join("\n");
const readOut: Judge = (code) => {
  const shown = shownBy(code), all = same(shown, THREE), is = (...lines: string[]) => same(shown, lines);
  const always = all && OTHERS.every((belanja) => same(valueOf(code, "belanja", { belanja }), shownBy(code, { belanja })));
  return {
    goals: [["Layar menampilkan beras, telur, gula", all], ["Tetap benar kalau isi belanja diganti", always]],
    wrong: !shown.length ? inLoop(code) ? "Loop-nya sudah jalan, tapi belum ada yang ditampilkan." : "Belum ada yang ditampilkan. Tambahkan console.log."
      : is("beras", "beras", "beras") ? /\[\s*0\s*\]/.test(inLoop(code)) ? "Beras tampil tiga kali. Indeksnya selalu 0. Pakai i supaya ikut berganti." : "Beras tampil tiga kali. Ambil barangnya dari array, dengan indeks i."
      : is("0", "1", "2") ? "Itu indeksnya, belum barangnya."
      : shown.every((one) => one === "belanja[i]") ? "Di dalam tanda kutip, belanja[i] cuma teks biasa."
      : is("telur", "gula", "undefined") ? "Beras kelewat, dan iterasi terakhir tidak ketemu isinya. Indeksnya cukup i."
      : shown.every((one) => one.startsWith("[")) ? "Yang tampil seluruh array. Pilih satu isi dengan indeks."
      : all ? "Benar untuk tiga barang ini saja. Kalau isinya berubah, programmu ikut salah."
      : "Yang tampil belum beras, telur, gula. Lihat isi i di tiap iterasi.",
    ...(all && !always && { belief: LITERAL }),
  };
};
const ReadAll = (props: SceneProps) => (
  <WriteIt {...props} id="tampil-semua" title="Bacakan semuanya" file="belanja.js" start={'let belanja = ["beras", "telur", "gula"];\nfor (let i = 0; i < belanja.length; i++) {\n\n}'} judge={readOut}
    ask="Loop ini sudah berjalan tiga iterasi, tapi belum menampilkan apa-apa." todo="Tulis satu baris di dalam loop supaya semua barang tampil satu per satu."
    words={["console.log( )"]} signs={["[ ]", ";"]}
    hints={["Di tiap iterasi, i menunjuk satu barang.", "Barang di indeks i ditulis belanja[i].", "console.log(belanja[i]);"]}
    done={<p><b>Semua kebagian.</b> Tambah barang di array-nya, dan iterasinya ikut bertambah.</p>} />
);

const PRICES = [7000, 1000, 500, 1500], TOTAL = "20000";
const sum = (list: unknown) => Array.isArray(list) ? String(list.reduce((all: number, one) => all + Number(one), 0)) : undefined;
const addUp: Judge = (code) => {
  const { printed: shown, error } = result(code), last = shown.at(-1), list = valueOf(code, "harga"), given = { harga: PRICES };
  const three = Array.isArray(list) && list.length === 3 && list.every((one) => typeof one === "number") && [...list].map(Number).sort((a, b) => a - b).join() === "3000,5000,12000", once = shown.length === 1 && last === TOTAL;
  // Compared with what the array holds at the end, so filling it with push counts as well.
  const again = shownBy(code, given), way = again.length === 1 && again[0] === sum(valueOf(code, "harga", given)), always = once && way;
  const quoted = Array.isArray(list) ? list.find((one) => typeof one === "string") : undefined;
  const out = error?.real?.text.match(/^(\w+) is not defined$/)?.[1], loop = inLoop(code), i = counterOf(code);
  // Three other prices still come out right, so only the number of prices is fixed.
  const others = [7000, 1000, 500], fixed = once && shownBy(code, { harga: others }).at(-1) === sum(others);
  return {
    goals: [["harga 12000, 5000, 3000", three], ["Layar cuma 20000", once], ["Harga lain juga benar", always]],
    // The engine words every other error by itself.
    wrong: error ? out && namesIn(code).includes(out) ? stopped(error, "Buat sebelum loop.") : undefined
      : !Array.isArray(list) ? <>Namanya harus harga, dan isinya array: <code>let harga = [12000, 5000, 3000];</code></>
      : last === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : way && !three ? `Cara menjumlahkannya sudah benar, tapi ${quoted === undefined ? "isi harga belum cocok. Harusnya 12000, 5000 dan 3000." : `"${quoted}" pakai tanda kutip itu teks. Tulis angkanya tanpa tanda kutip.`}`
      : shown.length > 1 && last === TOTAL ? "Totalnya benar, tapi tampil di tiap iterasi. Pindahkan console.log ke bawah kurung kurawal penutup."
      : last === "3000" ? /\w\s*=\s*harga\s*\[/.test(loop) ? "3000 itu harga terakhir. total terus diganti, belum ditambah." : "3000 itu harga terakhir. Yang ditanya jumlah semuanya."
      : last === "3" && i && new RegExp(`\\+=?\\s*${i}\\s*[;}]`).test(`${loop};`) ? "Yang dijumlahkan indeksnya. Pakai harga[i]."
      : last === "NaN" ? bare(code).includes("<=") ? "NaN artinya hasilnya bukan angka. Loop-nya kelewat satu, dan harga[3] tidak ada isinya. Pakai <." : "NaN artinya hasilnya bukan angka. Cek apa yang ditambahkan ke total."
      : last === "8000" ? "12000 belum ikut. Harga pertama ada di indeks 0."
      : last !== TOTAL ? `Layar menampilkan ${last}, bukan 20000.`
      : !three ? "Array harga harus berisi tiga angka: 12000, 5000 dan 3000."
      : !fixed ? "Angkanya benar, tapi cuma untuk belanjaan ini. Hitung dari isi harga."
      : !loop ? "Angkanya benar, tapi cuma untuk tiga harga. Pakai loop, supaya harga keempat juga ikut dihitung."
      : uses(code, "length") ? "Angkanya benar, tapi harga keempat tidak ikut dihitung." : "Angkanya benar, tapi loop-nya selalu tiga iterasi. Pakai harga.length.",
    ...(once && !always && !fixed && { belief: LITERAL }),
  };
};
const AddUp = (props: SceneProps) => (
  <WriteIt {...props} broken id="total-belanja" title="Berapa semuanya?" file="total.js" start="" judge={addUp}
    ask="Harga belanjaan Nenek 12000, 5000 dan 3000. Simpan di array harga." todo="Mulai dari total 0, tambahkan tiap harga dengan loop, lalu tampilkan totalnya sekali saja."
    words={["let", "console.log( )", "for ( )", ".length"]} signs={["=", "+", "<", "[ ]", ",", ";"]}
    hints={["Mulai dari dua baris let: harga berisi array, total berisi 0.", "Di dalam loop, tambahkan harga[i] ke total. Bentuknya sama dengan tabungan = tabungan + 5000.", "total = total + harga[i]; ada di dalam loop, dan console.log(total); di bawah kurung kurawal penutup."]}
    done={<p><b>Totalnya ketemu.</b> Mau tiga atau tiga ratus barang, loop-nya tetap sama.</p>} />
);

const ArrayRecall = (props: SceneProps) => <Recall {...props} asked={arrayQuestions} />;

export const scenes = [WhichItem, LastItem, ArrayTheory, AddBehind, ReadAll, AddUp, ArrayRecall];
export { arrayCards as theory } from "./teori-array";
