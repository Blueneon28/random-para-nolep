import { useState } from "react";
import { Memory } from "../toys/Machine";
import type { Piece } from "../toys/pieces";
import { namesIn, type Plain, result, stepAt, valueOf } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, told } from "./sebab";
import { ReadTheory } from "./Teori";
import { referenceQuestions } from "./teori-referensi";

const VIEW = { apart: true }, ONE_NAME: [string, string] = ["Tanda = membuat array atau objek baru", "Tanda = menyalin referensinya, jadi dua nama menunjuk ke tempat yang sama"];
const LITERAL: [string, string] = ["Cukup menulis hasilnya di kode", "Kalau isinya berubah, program harus menyalin dari yang lama"];
const alike = (one: unknown, other: unknown) => JSON.stringify(one) === JSON.stringify(other);

const SONGS = 'let dini = ["Kopi", "Hujan"];\nlet raka = dini;\nraka.push("Ombak");\nconsole.log(dini.length);';
const DiniSongs = (props: SceneProps) => (
  <GuessIt {...props} id="daftar-lagu" title="Daftar lagu Dini" file="lagu.js" code={SONGS} view={VIEW} before={<Memory step={stepAt(SONGS, 2)} apart />}
    ask="Gambar ini memori sesudah baris 2. Nama dini dan raka menunjuk ke array yang sama." todo="Tebak angka yang ditampilkan baris 4."
    guesses={[
      { text: "0", no: "Tidak ada yang pindah. dini masih menunjuk ke array yang sama, dan isinya sekarang tiga.", belief: ["let raka = dini; memindahkan isinya, jadi dini kosong", "Tidak ada yang pindah. Dua nama menunjuk ke array yang sama"] },
      { text: "2", no: "Raka tidak punya array sendiri. Dua nama itu menunjuk ke array yang sama, dan isinya sekarang tiga.", belief: ["let raka = dini; membuat array baru", "Array-nya tetap satu, dan dua nama menunjuk ke sana"] },
      { text: "3" },
    ]}
    done={<p><b>Pas.</b> Array-nya cuma satu. Yang ditambah lewat raka kelihatan juga lewat dini.</p>} />
);

const TURNS: Record<string, string> = {
  "raka = { skor: 9 };": "raka sekarang menunjuk ke objek baru. Objek yang ditunjuk dini masih berisi 5.",
  "raka = 9;": "raka sekarang berisi angka 9 dan tidak menunjuk ke objek lagi. Skor di objeknya masih 5.",
  "raka.skor = 9;": "",
};
function TeamBoard(props: SceneProps) {
  const [line, setLine] = useState("raka = { skor: 9 };");
  const nine: Judge = (code) => ({ goals: [["Layar menampilkan 9", lastOf(code) === "9"]], wrong: TURNS[line], ...(TURNS[line] && { belief: ["Mengisi ulang satu nama ikut mengubah nama lain", "Mengisi ulang cuma memindahkan panah nama itu"] }) });
  return (
    <TuneIt {...props} id="papan-tim" title="Papan skor tim" file="tim.js" code={`let dini = { skor: 5 };\nlet raka = dini;\n${line}\nconsole.log(dini.skor);`} judge={nine} view={VIEW}
      ask="Dini dan Raka satu tim, jadi keduanya menunjuk ke satu papan skor." todo="Pilih baris 3 yang membuat layar menampilkan 9, lalu jalankan."
      label="Isi baris 3" knobs={Object.keys(TURNS).map((one) => ({ id: one, text: <code>{one}</code>, on: one === line, turn: () => setLine(one) }))}
      hints={["Lihat panah raka sesudah baris 3. Masih ke objek yang sama?", "Titik dipakai untuk mengubah isi objek."]}
      done={<p><b>Beres.</b> Barisnya mengubah isi objek, dan dini menunjuk ke objek itu juga.</p>} />
  );
}

const ReferenceTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const SCORES = ["dini.skor = 2;", "let raka = dini;", "let dini = { skor: 5 };", "raka.skor = 9;"];
const lastWins: Judge = (code) => {
  const all = SCORES.every((line) => code.includes(line)), shown = lastOf(code);
  return {
    goals: [["Keempat baris terpakai", all], ["Layar menampilkan 2", shown === "2"]],
    wrong: all ? "Layar menampilkan 9. Baris yang berisi 9 jalan paling akhir, jadi ia yang tersisa." : "Masih ada baris yang belum dipakai.",
  };
};
const WhoWasLast = (props: SceneProps) => (
  <OrderIt {...props} id="dua-kali-ganti" title="Siapa yang terakhir mengganti?" file="tim.js" pieces={SCORES} tail="console.log(raka.skor);" judge={lastWins} view={VIEW}
    ask="Papan skornya satu. Dini dan Raka masing-masing mengganti skornya sekali." todo="Ketuk keempat barisnya sampai layar menampilkan 2, lalu jalankan."
    hints={["Objeknya dibuat dulu, baru raka bisa menunjuk ke sana.", "Angka mana yang harus ditulis paling akhir supaya layarnya 2?"]}
    done={<p><b>Pas.</b> Dini mengganti lewat dini, dan hasilnya terbaca lewat raka. Objeknya satu, jadi yang terakhir menang.</p>} />
);

const MOCI = { nama: "Moci", umur: 3 }, OYEN = { nama: "Oyen", umur: 7 }, CHANGE = /^\s*salinan\.umur = 10;\s*$/m;
const fits = (one: Plain | undefined, { nama, umur }: typeof MOCI) => typeof one === "object" && one !== null && !Array.isArray(one) && one.nama === nama && one.umur === umur;
const copied: Judge = (code) => {
  // Asked before the third line has changed the age, or a wrong one could not be told from a right one.
  const fresh = code.replace(CHANGE, ""), shown = lastOf(code), copy = valueOf(fresh, "salinan"), other = valueOf(fresh, "salinan", { asli: OYEN });
  const one = valueOf(fresh, "asli === salinan") === true, kept = shown === "3", first = valueOf(code, "asli"), safe = fits(first, MOCI), taken = !one && fits(copy, MOCI) && fits(other, OYEN), has = typeof copy === "object" && copy !== null && !Array.isArray(copy) ? copy : {}, had = typeof other === "object" && other !== null && !Array.isArray(other) ? other : {};
  return {
    goals: [["Layar tetap menampilkan 3", kept && safe], ["Nama dan umur di salinan diambil dari asli", taken]],
    wrong: result(code).error ? undefined
      : one ? shown === "10" ? "Umur aslinya ikut jadi 10. Dua nama itu menunjuk ke objek yang sama." : "salinan masih menunjuk ke objek yang sama dengan asli. Buat objek baru dengan { }."
      : !safe && typeof first === "object" && first !== null && !Array.isArray(first) ? `Kartu aslinya ikut berubah jadi ${first.nama} dan ${first.umur}. Yang boleh diubah cuma salinannya.`
      : !("nama" in has) ? "Aslinya aman, tapi salinannya belum punya nama."
      : !("umur" in has) || (has.nama === MOCI.nama && had.nama === OYEN.nama && had.umur !== OYEN.umur) ? "Umurnya belum diambil dari asli."
      : !fits(copy, MOCI) ? `Isi salinan sekarang ${has.nama} dan ${has.umur}, sedangkan asli berisi Moci dan 3.`
      : !taken ? `Benar untuk Moci saja. Kalau asli berisi Oyen dan 7, salinannya berisi ${had.nama} dan ${had.umur}. Ambil dua-duanya dari asli.`
      : /console\.log\(\s*salinan\b/.test(code) ? "Salinannya sudah benar. Yang ditampilkan harus asli.umur, supaya kelihatan aslinya tidak berubah." : `Salinannya sudah benar, tapi layarnya ${told(shownBy(code))}, harusnya 3.`,
    ...(one && { belief: ONE_NAME }), ...(!one && fits(copy, MOCI) && !taken && { belief: LITERAL }),
  };
};
const key = (name: string): Piece => ({ label: `${name}:`, put: `${name}: ` });
const TryOutCard = (props: SceneProps) => (
  <WriteIt {...props} id="salinan-moci" title="Kartu percobaan" file="salinan.js" start={'let asli = { nama: "Moci", umur: 3 };\n\nsalinan.umur = 10;\nconsole.log(asli.umur);'} judge={copied} view={VIEW}
    ask="Dini mau mencoba-coba di salinan kartu Moci. Kartu aslinya tidak boleh ikut berubah." todo="Tulis satu baris di tengah yang membuat objek salinan, dengan nama dan umur dari asli."
    words={["let", key("nama"), key("umur")]} signs={["=", "{ }", ",", ";"]} names={["salinan"]}
    hints={["let salinan = asli; cuma menyalin referensinya. Kamu butuh objek baru.", "Objek baru ditulis dengan { }. Isinya diambil dari asli.nama dan asli.umur.", "let salinan = { nama: asli.nama, umur: asli.umur };"]}
    done={<p><b>Aslinya aman.</b> Ada dua objek sekarang, jadi salinannya bebas diubah.</p>} />
);

const OTHER = ["Angin", "Bulan", "Laut"], MORE = "Ombak";
const sorted = (list: Plain) => Array.isArray(list) ? [...list].map(String).sort() : undefined;
/** Whether Raka has every song of Dini and the new one, wherever that one was put. */
const follows = (code: string, given?: Record<string, Plain>) => {
  const dini = valueOf(code, "dini", given), raka = valueOf(code, "raka", given);
  return Array.isArray(dini) && !dini.includes(MORE) && alike(sorted(raka), sorted([...dini, MORE])) && alike(shownBy(code, given).join(" ").split(" "), [String(dini.length), String(dini.length + 1)]);
};
const ownList: Judge = (code) => {
  const names = namesIn(code), dini = valueOf(code, "dini"), raka = valueOf(code, "raka"), shown = shownBy(code), kept = alike(dini, ["Kopi", "Hujan"]), full = alike(sorted(raka), ["Hujan", "Kopi", MORE]);
  const counted = alike(shown.join(" ").split(" "), ["2", "3"]), always = kept && full && counted && follows(code, { dini: OTHER }), one = valueOf(code, "dini === raka") === true;
  const next = valueOf(code, "raka", { dini: OTHER }), items = (list: Plain) => (Array.isArray(list) ? told(list.map(String)) : String(list)), text = bare(code);
  return {
    goals: [["dini: Kopi, Hujan", kept], ["raka: Kopi, Hujan, Ombak", full], ["Layar: 2, lalu 3", counted], ["Ikut benar kalau isi dini diganti", always]],
    wrong: result(code).error ? undefined : !names.includes("dini") || !names.includes("raka") ? "Namanya harus dini dan raka, dan dua-duanya array."
      : !Array.isArray(dini) || !Array.isArray(raka) ? `${Array.isArray(dini) ? "raka" : "dini"} belum berupa array. Tulis isinya di dalam [ ].`
      : one ? dini.includes(MORE) ? "Ombak masuk ke daftar Dini juga. Dua nama itu menunjuk ke satu array." : "dini dan raka menunjuk ke satu array yang sama. Buat array baru untuk Raka."
      : raka.some(Array.isArray) ? "Yang masuk seluruh array dini, sebagai satu isi. Masukkan lagunya satu per satu."
      : !kept ? `dini berisi ${items(dini)}. Harusnya tetap Kopi dan Hujan.`
      : !full ? `${raka.length ? `raka berisi ${items(raka)}` : "raka masih kosong"}. Harusnya Kopi, Hujan dan Ombak.`
      : !counted ? "Dua daftarnya sudah benar. Tampilkan dini.length, lalu raka.length."
      : alike(sorted(next), sorted([...OTHER, MORE])) ? "Dua daftarnya sudah benar, tapi angka di layar ditulis sendiri. Tampilkan dini.length dan raka.length."
      : `Benar untuk dua lagu ini saja. Kalau Dini punya Angin, Bulan dan Laut, raka berisi ${items(next)}.${!/\b(?:for|while)\b/.test(text) ? " Salin isinya dengan loop." : /<=?\s*\d/.test(text) ? " Pakai dini.length." : ""}`,
    ...(one ? { belief: ONE_NAME } : kept && full && counted && !always && { belief: LITERAL }),
  };
};
const RakaSongs = (props: SceneProps) => (
  <WriteIt {...props} id="daftar-raka" title="Daftar lagu Raka" file="lagu.js" start="" judge={ownList} view={VIEW}
    ask='Array dini berisi lagu "Kopi" dan "Hujan". Raka mau array sendiri dengan lagu yang sama, ditambah "Ombak".' todo="Buat array dini dan raka. Salin isinya dengan [loop], lalu tampilkan jumlah lagu Dini dan jumlah lagu Raka."
    words={["let", "console.log( )", "for ( )", ".length", ".push( )"]} signs={["=", "[ ]", '""', ",", ";"]}
    hints={["Mulai dengan array kosong untuk Raka: let raka = [];", "Di dalam loop, push satu lagu dari dini ke raka tiap kali.", "raka.push(dini[i]);"]}
    done={<p><b>Sekarang ada dua daftar.</b> Raka bebas menambah lagu, dan daftar Dini tetap utuh.</p>} />
);

const ReferenceRecall = (props: SceneProps) => <Recall {...props} asked={referenceQuestions} />;

export const scenes = [DiniSongs, TeamBoard, ReferenceTheory, WhoWasLast, TryOutCard, RakaSongs, ReferenceRecall];
export { referenceCards as theory } from "./teori-referensi";
