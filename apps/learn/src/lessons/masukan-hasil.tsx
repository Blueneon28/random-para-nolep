import { useState } from "react";
import { Amount } from "../toys/Code";
import { Js } from "../toys/Program";
import { valueOf } from "../toys/run";
import css from "./bantu.module.css";
import { Recall } from "./Ingat";
import { type Judge, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { told, writtenAs } from "./sebab";
import { ReadTheory } from "./Teori";
import { giveBackQuestions } from "./teori-masukan-hasil";

const TwoOrders = (props: SceneProps) => (
  <GuessIt {...props} id="bayar-teh" title="Dua pesanan" file="teh.js" code={"function bayar(jumlah) {\n  console.log(jumlah * 3000);\n}\nbayar(2);\nbayar(5);"}
    ask="Es teh 3000 segelas. Setiap kali bayar dipanggil, angka di dalam ( ) masuk ke nama jumlah." todo="Tebak yang muncul di layar."
    guesses={[
      { text: "6000, lalu 15000" },
      { text: "6000, lalu 6000", no: "jumlah diisi lagi di tiap panggilan. Yang kedua isinya 5.", belief: ["Nilai yang pertama dikirim dipakai terus", "Tiap panggilan mengisi parameternya lagi"] },
      { text: "Cuma 15000", no: "Panggilan pertama sudah menampilkan 6000 sebelum yang kedua jalan.", belief: ["Panggilan terakhir menggantikan yang sebelumnya", "Tiap panggilan jalan sendiri-sendiri"] },
    ]}
    done={<p><b>Pas.</b> Panggilan pertama jumlahnya 2, panggilan kedua jumlahnya 5.</p>} />
);

function Change(props: SceneProps) {
  const [paid, pay] = useState(5000), [price, cost] = useState(5000), left = paid - price;
  const judge: Judge = () => ({ goals: [["uang berisi 20000", paid === 20000], ["harga berisi 12000", price === 12000], ["Layar menampilkan 8000", left === 8000]],
    wrong: paid === 12000 && price === 20000 ? "Tertukar. Angka pertama masuk ke uang, dan sekarang uangnya cuma 12000." : left === 8000 ? "Sisanya memang 8000, tapi uangnya harus 20000 dan harganya 12000." : `Sekarang uang ${paid} dan harga ${price}, jadi sisanya ${left}.` });
  const amount = (label: string, value: number, set: (value: number) => void) => <span className={css.price}><Amount label={label} unit="" value={value} min={0} max={50000} step={1000} onChange={set} /></span>;
  return (
    <TuneIt {...props} id="kembalian" title="Uang kembalian" file="kasir.js" judge={judge} code={`function kembalian(uang, harga) {\n  return uang - harga;\n}\nlet sisa = kembalian(${paid}, ${price});\nconsole.log(sisa);`}
      own={{ 4: <><Js code="let sisa = kembalian(" />{amount("angka pertama", paid, pay)}<Js code=", " />{amount("angka kedua", price, cost)}<Js code=");" /></> }}
      ask="Dini membayar belanjaan 12000 dengan uang 20000. Angka pertama masuk ke nama pertama, angka kedua ke nama kedua." todo="Ubah dua angka di baris 4 supaya cocok dengan belanjaan Dini, lalu jalankan."
      hints={["Lihat baris 1. Nama mana yang ditulis duluan?"]}
      done={<p><b>Pas.</b> Hasil hitungannya dikirim kembali ke baris 4 dan masuk ke sisa.</p>} />
  );
}

const GiveBackTheory = (props: SceneProps) => <ReadTheory {...props} then="Pilih barisnya" />;

const BODIES: Record<string, string> = {
  "console.log(harga - 2000);": "10000 memang tampil, tapi dari dalam fungsi. bayar tidak menerima apa-apa, jadi baris 5 menampilkan undefined.",
  "return harga;": "Yang dikembalikan harga aslinya. Potongannya belum dihitung.",
  "return harga - 2000;": "",
  "harga - 2000;": "Hitungannya jalan, tapi hasilnya tidak dikirim ke mana-mana.",
};
/** Instead of an order to find: what gives a value back is what gets mixed up here. */
function IceDiscount(props: SceneProps) {
  const [line, setLine] = useState("");
  const judge: Judge = (code) => ({ goals: [["bayar berisi 10000", valueOf(code, "bayar") === 10000], ["Layar cuma menampilkan 10000", shownBy(code).join() === "10000"]], wrong: BODIES[line],
    ...(line.startsWith("console") && { belief: ["Menampilkan sama dengan mengembalikan", "Program cuma menerima nilai dari return"] }) });
  return (
    <TuneIt {...props} id="potongan-harga" title="Potongan es buah" file="diskon.js" judge={judge} ready={!!line} code={`function diskon(harga) {\n  ${line || "// pilih barisnya di bawah"}\n}\nlet bayar = diskon(12000);\nconsole.log(bayar);`}
      label="Isi baris 2" knobs={Object.keys(BODIES).map((one) => ({ id: one, text: <code>{one}</code>, on: one === line, turn: () => setLine(one) }))}
      ask="Es buah 12000 dipotong 2000. Hasilnya harus masuk ke variabel bayar, lalu tampil sekali." todo="Pilih isi baris 2 supaya layar cuma menampilkan 10000, lalu jalankan."
      hints={["bayar diisi oleh nilai yang dikembalikan diskon.", "Yang mengembalikan nilai cuma return."]}
      done={<p><b>Masuk.</b> Hasilnya kembali ke baris 4, disimpan di bayar, lalu ditampilkan sekali.</p>} />
  );
}

/** A value the way it is written in code, so a text that looks like a number is told apart. */
const written = (value: unknown) => (typeof value === "string" ? `teks "${value}"` : String(value));
const ride: Judge = (code) => {
  const three = valueOf(code, "ongkir(3)"), ten = valueOf(code, "ongkir(10)"), fixed = three === 6000 && ten === 6000, body = writtenAs(code, "ongkir")?.body ?? "", back = /\breturn\b/.test(body);
  return {
    goals: [["ongkir(3) memberi 6000", three === 6000], ["ongkir(10) memberi 20000", ten === 20000]],
    wrong: fixed ? "Benar untuk 3 kilometer, tapi ongkir(10) juga 6000. Pakai jarak."
      : three === undefined ? /\breturn\s+console\.log/.test(body) ? "console.log tidak punya hasil, jadi yang dikembalikan undefined. Tulis hitungannya langsung sesudah return."
        : back ? /\breturn\s*(;|$)/m.test(body) ? "return-nya belum membawa nilai. Tulis hitungannya tepat sesudah return." : "ongkir(3) memberi undefined, harusnya 6000."
        : body.includes("console.log") ? `${shownBy(code)[0]} tampil, tapi sesudahnya ada undefined. Fungsinya menampilkan, belum mengembalikan. Ganti dengan return.`
        : !body.trim() ? "Isi fungsinya masih kosong." : /=/.test(body) ? "Hitungannya disimpan di dalam fungsi, tapi belum dikembalikan. Kirim dengan return." : "Fungsinya selesai tanpa mengembalikan apa-apa. Awali dengan return."
      : three === 6000 ? `ongkir(3) sudah benar, tapi ongkir(10) memberi ${written(ten)}, harusnya 20000.` : `ongkir(3) memberi ${written(three)}, harusnya ${typeof three === "string" ? "angka " : ""}6000.`,
    ...(fixed && { belief: ["Cukup mengembalikan hasil untuk contohnya", "Fungsi menghitung dari parameternya, supaya benar untuk nilai lain"] }),
  };
};
const RakaDelivers = (props: SceneProps) => (
  <WriteIt {...props} id="ongkir-raka" title="Ongkos kirim Raka" file="ongkir.js" start={"function ongkir(jarak) {\n\n}\nconsole.log(ongkir(3));"} judge={ride}
    ask="Raka mengantar kue. Ongkosnya 2000 untuk tiap kilometer, dan jaraknya masuk ke nama jarak." todo="Tulis baris 2 supaya fungsinya mengembalikan ongkosnya."
    words={["return", "console.log( )"]} signs={["*", "+", "-", "=", ";"]}
    hints={["Ongkos itu jarak dikali 2000.", "Yang mengirim hasilnya kembali: return.", "return jarak * 2000;"]}
    done={<p><b>Ongkosnya ketemu.</b> Jarak berapa pun, fungsinya menghitung sendiri.</p>} />
);

const bigger: Judge = (code) => {
  const give = (a: number, b: number) => valueOf(code, `terbesar(${a}, ${b})`), own = writtenAs(code, "terbesar"), body = own?.body ?? "", shown = shownBy(code), seven = shown.length === 1 && shown[0] === "7", asked = /\bterbesar\s*\(/.test(own?.rest ?? "");
  const has = (sign: RegExp) => sign.test(body), first = give(7, 4), off = ([[7, 4], [2, 9], [9, 2], [5, 5]] as const).find(([a, b]) => give(a, b) !== Math.max(a, b));
  return {
    goals: [["Layar menampilkan 7", seven && asked], ["terbesar(2, 9) dan terbesar(9, 2) memberi 9", give(2, 9) === 9 && give(9, 2) === 9], ["terbesar(5, 5) memberi 5", give(5, 5) === 5]],
    wrong: !own ? "Fungsinya harus bernama terbesar, dibuat dengan function."
      : own.params.length !== 2 ? "Fungsinya butuh dua parameter, satu untuk tiap skor."
      : !has(/\breturn\b/) ? has(/console\.log/) ? "Fungsinya menampilkan, belum mengembalikan. Ganti console.log di dalam fungsi dengan return." : "Fungsinya belum mengembalikan apa-apa. Pakai return."
      : !off ? !shown.length ? "Fungsinya sudah ada. Tampilkan dengan console.log(terbesar(7, 4));" : !asked ? "Fungsinya sudah benar, tapi angka di layar ditulis sendiri. Tampilkan terbesar(7, 4)." : `Yang tampil ${told(shown)}. Harusnya cuma 7.`
      : !has(/[<>]/) && (first === 4 || give(2, 9) === 2) ? `${first === 4 ? "terbesar(7, 4) memberi 4" : "Untuk 2 dan 9 yang kembali 2"}. Bandingkan dulu dengan if, baru pilih yang dikembalikan.`
      : first === 4 && give(2, 9) === 2 ? "Yang kembali malah yang lebih kecil. Cek arah tanda < atau >."
      : off[0] === 5 && give(5, 5) === undefined ? "Kalau kedua angkanya sama, tidak ada return yang jalan. Pakai else untuk sisanya."
      : `Kalau dipanggil terbesar(${off[0]}, ${off[1]}), yang kembali ${give(off[0], off[1])}, harusnya ${Math.max(...off)}.`,
  };
};
const WhoWins = (props: SceneProps) => (
  <WriteIt {...props} id="skor-terbesar" title="Skor siapa yang menang?" file="skor.js" start="" judge={bigger}
    ask="Dini dan Raka membandingkan dua skor. Mereka cuma mau tahu angka yang lebih besar." todo="Buat fungsi terbesar dengan dua parameter, yang mengembalikan angka yang lebih besar. Lalu tampilkan terbesar(7, 4)."
    words={["function ( )", "if ( )", "else", "return", "console.log( )"]} signs={[">", "<", "( )", ",", ";"]} names={["a", "b"]}
    hints={["Dua parameternya boleh bernama a dan b.", "Kalau a > b, kembalikan a. Kalau tidak, kembalikan b.", "Bentuknya: if (a > b) { return a; } else { return b; }"]}
    done={<p><b>Satu fungsi untuk semua pertandingan.</b> Kirim dua angka apa pun, yang lebih besar kembali.</p>} />
);

const GiveBackRecall = (props: SceneProps) => <Recall {...props} asked={giveBackQuestions} />;

export const scenes = [TwoOrders, Change, GiveBackTheory, IceDiscount, RakaDelivers, WhoWins, GiveBackRecall];
export { giveBackCards as theory } from "./teori-masukan-hasil";
