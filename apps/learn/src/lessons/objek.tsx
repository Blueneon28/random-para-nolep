import { useState } from "react";
import { Pane } from "../learning/Pane";
import { Code, Line } from "../toys/Code";
import { Machine } from "../toys/Machine";
import type { Piece } from "../toys/pieces";
import { Js, Program } from "../toys/Program";
import { namesIn, result, valueOf } from "../toys/run";
import { RunButton } from "../toys/RunButton";
import { stopped } from "./bantu";
import { Recall } from "./Ingat";
import { Goals, type Judge, lastOf, shownBy, useJudged, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import { Scene, type SceneProps } from "./Scene";
import { bare, told } from "./sebab";
import { ReadTheory } from "./Teori";
import { objectQuestions } from "./teori-objek";

const LITERAL: [string, string] = ["Cukup menulis hasilnya di kode", "Kalau datanya berubah, program harus menghitung lagi sendiri"];

const CatCard = (props: SceneProps) => (
  <GuessIt {...props} id="kartu-moci" title="Kartu Moci" file="moci.js" code={'let moci = { nama: "Moci", umur: 3, berat: 5 };\nmoci.umur = 4;\nconsole.log(moci.berat);'}
    ask="Kartu Moci berisi nama, umur dan berat. Titik memilih satu keterangan: moci.umur itu umurnya." todo="Tebak angka yang ditampilkan baris 3."
    guesses={[
      { text: "3", no: "3 itu umur Moci yang lama. Baris 3 menampilkan berat." },
      { text: "4", no: "4 masuk ke umur. Beratnya tidak ikut berubah.", belief: ["Mengganti satu keterangan mengganti yang lain juga", "Cuma keterangan yang disebut yang berubah"] },
      { text: "5" },
    ]}
    done={<p><b>Pas.</b> Baris 2 cuma mengganti umur. Beratnya tetap 5.</p>} />
);

const CONTACT: Record<string, string> = { nama: "Raka", alamat: "undefined", kota: "Bogor", umur: "12" };
/** A word that means the same to a person, but is not the one that was written. */
function RakaContact(props: SceneProps) {
  const [key, setKey] = useState("nama"), near = key === "alamat";
  const found: Judge = (code) => ({
    goals: [["Layar menampilkan Bogor", lastOf(code) === "Bogor"]],
    wrong: near ? "Layar menampilkan undefined, karena tidak ada alamat di kontak ini. Komputer mencari kata yang sama persis." : `Itu menampilkan ${CONTACT[key]}. Cari kata di sebelah kiri Bogor.`,
    ...(near && { belief: ["Komputer mengerti maksudnya, jadi alamat sama dengan kota", "Namanya harus sama persis dengan yang ditulis di objek"] }),
  });
  return (
    <TuneIt {...props} id="kontak-raka" title="Kontak Raka" file="kontak.js" code={`let kontak = { nama: "Raka", kota: "Bogor", umur: 12 };\nconsole.log(kontak.${key});`} judge={found}
      ask="Ini kontak Raka. Kata di belakang titik menentukan yang tampil." todo="Pilih yang menampilkan Bogor, lalu jalankan."
      label="Yang ditampilkan baris 2" knobs={Object.keys(CONTACT).map((one) => ({ id: one, text: <code>kontak.{one}</code>, on: one === key, turn: () => setKey(one) }))}
      hints={["Cari Bogor di baris 1. Kata apa yang ada di sebelah kirinya?"]}
      done={<p><b>Beres.</b> Bogor disimpan dengan nama kota, jadi dipanggil dengan nama kota.</p>} />
  );
}

const ObjectTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const MENU = 'let menu = [\n  { nama: "bakso", harga: 15000 },\n  { nama: "es teh", harga: 4000 }\n];', PARTS = [".harga", "[0]", ".nama", "[1]"];
/** What each choice of pieces is worth. More than two would reach into the letters of a text. */
const PRICE: Record<string, string> = {
  "": "Itu seluruh array. Pilih satu objek dengan indeks.",
  "[0].harga": "15000 itu harga bakso, di indeks 0.", "[1].nama": "Objeknya sudah benar. Sekarang pilih harganya.", "[0].nama": "Itu nama di indeks 0. Yang dicari harga es teh.",
  "[0]": "Itu satu objek utuh. Pilih satu propertinya dengan titik.", "[1]": "Itu satu objek utuh. Pilih satu propertinya dengan titik.",
  ".harga": "Array menu tidak punya properti itu. Yang punya objek di dalamnya, jadi pilih objeknya dulu.", ".nama": "Array menu tidak punya properti itu. Yang punya objek di dalamnya, jadi pilih objeknya dulu.",
};
/** The order inside one line, since that is what gets mixed up: the array is outside, so its object comes first. */
function TeaPrice(props: SceneProps) {
  const [chosen, choose] = useState<string[]>([]), path = chosen.join(""), code = `${MENU}\nconsole.log(menu${path});`;
  const { run, solved, miss, goals, why } = useJudged(code, (code) => {
    const { error } = result(code);
    return {
      goals: [["Layar menampilkan 4000", lastOf(code) === "4000"]],
      wrong: error ? stopped(error, "Yang dipilih pertama harus objeknya.") : PRICE[path] ?? "Pilih satu indeks, lalu satu properti.",
      ...(/^\.\w+\[/.test(path) && { belief: ["menu.harga[1] sama dengan menu[1].harga", "Array-nya di luar, jadi pilih objeknya dulu"] }),
    };
  }, { lesson: props.lesson, scene: "harga-esteh" }, { broken: true });
  return (
    <Scene {...props} id="harga-esteh" title="Harga es teh" solved={solved} miss={miss}
      ask="Array menu berisi dua objek, bakso dan es teh." todo="Ketuk dua potongan supaya layar menampilkan harga es teh, lalu jalankan."
      action={solved ? undefined : <RunButton run={run} />}
      hints={["Es teh ada di indeks berapa?", "Dari kiri: array-nya, indeksnya, lalu propertinya."]}
      say={<><Goals list={goals} />{solved ? <p><b>Pas.</b> Pilih objeknya dulu, baru propertinya.</p> : why}</>}>
      <Pane className="case" label="Isi memori dan layar"><Machine run={run} /></Pane>
      <div className="stack">
        {solved ? <Program title="menu.js" code={code} run={run} /> : <Code title="menu.js" still={!chosen.length}>
          {MENU.split("\n").map((line, i) => <Line key={line} hot={run.line === i + 1} indent={line.search(/\S/) / 2}><Js code={line.trimStart()} /></Line>)}
          <Line hot={run.line === 5}><Js code="console.log(menu" />{chosen.length > 0 && <span className="choice" role="group" aria-label="Potongan yang terpasang">
            {chosen.map((one) => <button type="button" key={one} aria-label={`${one} Lepaskan`} onClick={() => choose(chosen.filter((other) => other !== one))}>{one}</button>)}</span>}<Js code=");" /></Line>
        </Code>}
        {!solved && <div className="options paths" role="group" aria-label="Potongan yang bisa dipasang">
          {PARTS.filter((one) => !chosen.includes(one)).map((one) => <button type="button" key={one} disabled={chosen.length === 2} onClick={() => choose([...chosen, one])}><code>{one}</code></button>)}
        </div>}
      </div>
    </Scene>
  );
}

const TEA = { nama: "es teh", harga: 4000, stok: 6 };
const sold: Judge = (code) => {
  const { error } = result(code), shown = lastOf(code), text = bare(code), left = valueOf(code, "teh.stok"), first = Number(/\bstok:\s*(\d+)/.exec(text)?.[1] ?? 10), other = /\bteh\.(\w+)\s*[-+]?=(?!=)/g;
  const nine = shown === "9", counts = nine && lastOf(code, { teh: TEA }) === "5" && valueOf(code, "teh.stok", { teh: TEA }) === 5, wrote = [...text.matchAll(other)].map(([, name]) => name).find((name) => name !== "stok");
  return {
    goals: [["Layar menampilkan 9", nine], ["Dihitung dari stok yang lama", counts]],
    wrong: error ? error.real?.text === "stok is not defined" ? stopped(error, "stok ada di dalam teh, jadi tulis teh.stok.") : undefined
      : shown === undefined ? "Belum ada yang ditampilkan. Baris console.log(teh.stok); jangan dihapus."
      : first !== 10 ? "Stok awalnya 10. Biarkan baris 1, dan kurangi stoknya di baris 2."
      : nine ? left === 10 ? "Layarnya 9, tapi teh.stok masih 10. Ganti isinya, bukan cuma yang ditampilkan." : "Angkanya benar, tapi cuma kalau stok awalnya 10. Biarkan program yang mengurangi."
      : /\bteh\s*=(?!=)/.test(text.replace(/\blet\s+teh\s*=/, "")) && shown === "undefined" ? "Itu mengganti seluruh isi teh, jadi stoknya hilang. Sebut propertinya."
      : wrote ? `Yang diganti teh.${wrote}, padahal yang berkurang teh.stok.`
      : left === 9 && shown === "10" ? "Stoknya sudah 9 di akhir program, tapi ditampilkan sebelum dikurangi. Kurangi dulu, baru tampilkan."
      : shown === "10" ? /\blet\s+\w+\s*=\s*teh\.stok\s*-/.test(text) ? "Hasilnya disimpan di nama lain. Masukkan lagi ke teh.stok." : /\bteh\.stok\s*-/.test(text) ? "Hasilnya sudah dihitung, tapi belum disimpan. Masukkan lagi ke teh.stok." : "Stoknya masih 10. Barisnya harus mengganti isi teh.stok."
      : shown === "11" ? "Stoknya malah bertambah." : `Layar menampilkan ${shown}, bukan 9.`,
    ...(nine && !counts && left !== 10 && { belief: LITERAL }),
    ...(error?.real?.text === "stok is not defined" && { belief: ["Properti bisa dipakai tanpa nama objeknya", "Properti dipanggil lewat objeknya, misalnya teh.stok"] }),
  };
};
const SellOne = (props: SceneProps) => (
  <WriteIt {...props} broken id="stok-esteh" title="Es teh laku satu" file="stok.js" start={'let teh = { nama: "es teh", harga: 4000, stok: 10 };\n\nconsole.log(teh.stok);'} judge={sold}
    ask="Dini beli satu es teh, jadi stoknya harus berkurang 1." todo="Tulis satu baris di tengah supaya stoknya berkurang 1."
    words={[]} signs={["=", "-", "+", ";"]}
    hints={["Bentuknya sama dengan skor = skor + 5, tapi ini dikurangi.", "Stoknya ada di dalam objek teh, jadi ditulis teh.stok.", "teh.stok = teh.stok - 1;"]}
    done={<p><b>Stoknya berkurang.</b> Nama dan harganya tetap, karena cuma stok yang kamu sebut.</p>} />
);

type Sold = { harga: number; jumlah: number };
const isSold = (one: unknown): one is Sold => typeof one === "object" && one !== null && typeof (one as Sold).harga === "number" && typeof (one as Sold).jumlah === "number";
const OTHER: Sold[] = [{ harga: 1000, jumlah: 2 }, { harga: 500, jumlah: 4 }, { harga: 2000, jumlah: 1 }], TOTAL = "42000";
const toPay = (list: unknown) => Array.isArray(list) && list.every(isSold) ? String(list.reduce((all, { harga, jumlah }) => all + harga * jumlah, 0)) : undefined;
const BOUGHT: Sold[] = [{ harga: 4000, jumlah: 3 }, { harga: 15000, jumlah: 2 }];
const pay: Judge = (code) => {
  const { printed: shown, error } = result(code), last = shown.at(-1), list = valueOf(code, "nota"), good = Array.isArray(list) && list.length > 0 && list.every(isSold), two = good && list.length === 2;
  const exact = two && BOUGHT.every(({ harga, jumlah }) => list.some((one) => isSold(one) && one.harga === harga && one.jumlah === jumlah)), once = shown.length === 1 && last === TOTAL, again = shownBy(code, { nota: OTHER });
  // Compared with what the array holds at the end, so filling it with push counts as well.
  const due = toPay(valueOf(code, "nota", { nota: OTHER })), always = exact && once && again.length === 1 && again[0] === due;
  const text = bare(code), loop = /\b(?:for|while)\b/.test(text), adds = /\b(\w+)\s*=\s*\1\s*\+|\+=/.test(text), has = (sign: RegExp) => sign.test(text);
  return {
    goals: [["Ada array nota berisi dua objek", exact], ["Layar cuma menampilkan 42000", once], ["Ikut benar kalau isi nota diganti", always]],
    wrong: error ? has(/\bnota\.(?:harga|jumlah)\s*\[/) && /^nota\.(?:harga|jumlah) /.test(error.text) ? stopped(error, "Pilih objeknya dulu, nota[i], baru harganya.")
        : has(/<=\s*nota\.length/) && /^nota\[/.test(error.text) ? stopped(error, "Loop-nya kelewat satu. Pakai <, bukan <=.") : undefined
      : !namesIn(code).includes("nota") ? "Simpan belanjaannya di array bernama nota."
      : !Array.isArray(list) ? "nota belum berupa array. Tulis objeknya di dalam [ ]."
      : !good ? "Tiap objek di nota butuh properti harga dan jumlah, dan isinya angka."
      : !two ? "Array nota harus berisi dua objek: satu untuk es teh, satu untuk bakso."
      : !exact ? "Isi nota belum cocok. Es teh: harga 4000, jumlah 3. Bakso: harga 15000, jumlah 2."
      : last === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : last === TOTAL && !once ? shown.length > (text.match(/console\.log/g)?.length ?? 0) ? "Totalnya benar, tapi tampil dua kali. Pindahkan console.log ke bawah kurung kurawal penutup loop." : "Totalnya benar, tapi ada lebih dari satu yang tampil. Tampilkan totalnya sekali saja."
      : once ? `Angkanya benar untuk nota ini saja. Kalau isinya diganti jadi tiga belanjaan lain, yang tampil ${told(again)}, harusnya ${due}.${!has(/\bnota\s*\[/) ? " Hitung dari isi nota." : !loop ? " Pakai loop supaya semuanya kebagian." : has(/<=?\s*\d/) ? " Pakai nota.length." : ""}`
      : last === "19000" && !has(/\.jumlah\b/) ? "Baru dihitung satu gelas dan satu mangkuk. Kalikan dengan jumlahnya."
      : last === "30000" && has(/\bfor\s*\(\s*let\s+\w+\s*=\s*1\b/) ? "30000 itu bakso saja. Belanjaan pertama ada di indeks 0, jadi loop-nya mulai dari 0."
      : last === "30000" && loop && !adds ? "30000 itu bayaran belanjaan terakhir. Nilainya terus diganti, belum ditambah."
      : last === "NaN" ? `NaN artinya hasilnya bukan angka. ${has(/\bnota\.jumlah\b/) ? "jumlah ada di dalam objeknya, jadi tulis nota[i].jumlah." : has(/\bnota\.harga\b/) ? "harga ada di dalam objeknya, jadi tulis nota[i].harga." : has(/\blet\s+\w+\s*(?:;|$)/m) ? "Ada variabel yang belum diisi. Mulai dari 0." : "Cek ejaan nama propertinya."}`
      : `Layar menampilkan ${told(shown)}, bukan 42000.`,
    ...(once && exact && !always && { belief: LITERAL }),
  };
};
const key = (name: string): Piece => ({ label: `${name}:`, put: `${name}: ` });
const DiniReceipt = (props: SceneProps) => (
  <WriteIt {...props} broken id="nota-dini" title="Nota Dini" file="nota.js" start="" judge={pay}
    ask="Dini beli 3 es teh dan 2 bakso. Es teh 4000 satu gelas, bakso 15000 satu mangkuk. Simpan di array nota: tiap belanjaan satu objek, dengan properti harga dan jumlah."
    todo="Pakai [loop] untuk menghitung total bayarnya, lalu tampilkan sekali saja."
    words={["let", "console.log( )", "for ( )", ".length", key("harga"), key("jumlah")]} signs={["=", "+", "*", "[ ]", "{ }", ",", ";"]}
    hints={["Satu belanjaan ditulis begini: { harga: 4000, jumlah: 3 }", "Bayar satu belanjaan itu harga dikali jumlah. Di dalam loop: nota[i].harga * nota[i].jumlah", "Tambahkan hasilnya ke total, sama seperti total belanja Nenek."]}
    done={<p><b>Notanya jadi.</b> Program ini tetap benar untuk belanjaan siapa pun.</p>} />
);

const ObjectRecall = (props: SceneProps) => <Recall {...props} asked={objectQuestions} />;

export const scenes = [CatCard, RakaContact, ObjectTheory, TeaPrice, SellOne, DiniReceipt, ObjectRecall];
export { objectCards as theory } from "./teori-objek";
