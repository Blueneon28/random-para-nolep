import { useState } from "react";
import { valueOf } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { typeQuestions } from "./teori-tipe";

const Stickers = (props: SceneProps) => (
  <GuessIt {...props} id="stiker-raka" title="Stiker Raka" file="stiker.js" code={'let pagi = "2";\nlet sore = "2";\nconsole.log(pagi + sore);'}
    ask="Raka dapat 2 stiker pagi hari dan 2 lagi sore hari. Nilai di dalam tanda kutip itu teks, dan + menempelkan teks kanan tepat di belakang teks kiri." todo="Tebak yang muncul di layar."
    guesses={[
      { text: "4", no: "Isinya teks, karena ada tanda kutipnya. Untuk teks, + menempelkan.", belief: ["Angka di dalam tanda kutip tetap dihitung", "Yang di dalam tanda kutip itu teks, dan + menyambungnya"] },
      { text: "22" },
      { text: "pagisore", no: "pagi dan sore itu nama variabel. Yang ditempelkan isinya.", belief: ["Nama variabelnya yang disambung", "Yang dipakai isi variabelnya"] },
    ]}
    done={<p><b>Pas.</b> Teks 2 ditempel di belakang teks 2. Tidak ada yang dijumlahkan.</p>} />
);

/** Taking the quotes off one of the two is not enough, and the program shows it. */
function TakeQuotesOff(props: SceneProps) {
  const [quoted, quote] = useState({ pagi: true, sore: true }), left = (["pagi", "sore"] as const).filter((name) => quoted[name]);
  const value = (name: "pagi" | "sore", number: number) => (quoted[name] ? `"${number}"` : number);
  const code = `let pagi = ${value("pagi", 2)};\nlet sore = ${value("sore", 3)};\nconsole.log(pagi + sore);`;
  const judge: Judge = (code) => ({
    goals: [["Layar menampilkan 5", lastOf(code) === "5"]],
    wrong: left.length === 2 ? "Masih 23. Dua-duanya masih teks, jadi disambung." : `Masih 23. ${left[0]} masih teks. Kalau salah satunya teks, + tetap menyambung.`,
    ...(left.length === 1 && { belief: ["Satu angka sudah cukup supaya dijumlahkan", "+ cuma menjumlahkan kalau dua-duanya angka"] }),
  });
  return (
    <TuneIt {...props} id="lepas-kutip" title="Lepas tanda kutipnya" file="stiker.js" code={code} judge={judge} label="Tanda kutip"
      knobs={(["pagi", "sore"] as const).map((name) => ({ id: name, text: `${quoted[name] ? "Lepas" : "Pasang"} tanda kutip ${name}`, turn: () => quote({ ...quoted, [name]: !quoted[name] }) }))}
      ask="Besoknya Raka dapat 2, lalu 3. Tanpa tanda kutip, 2 dan 3 adalah angka." todo="Atur tanda kutipnya sampai layar menampilkan 5, lalu jalankan."
      hints={["23 berarti masih disambung. Nilai mana yang masih teks?", "Lepas tanda kutip di baris 1 dan baris 2."]}
      done={<p><b>Jadi 5.</b> Dua-duanya angka, jadi + menjumlahkan.</p>} />
  );
}

const TypeTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const price: Judge = (code) => {
  const shown = lastOf(code), whole = code.split("\n").length === 4;
  return {
    goals: [["Keempat baris terpakai", whole], ["Layar menampilkan Bayar 6000", shown === "Bayar 6000"]],
    wrong: !whole ? "Masih ada baris yang belum dipakai."
      : shown === "Bayar 50001000" ? "Waktu ditambah 1000, harganya masih teks, jadi disambung. Ubah dulu jadi angka."
      : "Harganya ditampilkan sebelum ongkosnya masuk. Taruh console.log paling bawah.",
    ...(whole && shown === "Bayar 50001000" && { belief: ["Mengubah jadi angka boleh belakangan", "Ubah tipenya sebelum dihitung"] }),
  };
};
const PriceTag = (props: SceneProps) => (
  <OrderIt {...props} id="label-harga" title="Harga dari label" file="bayar.js" judge={price}
    pieces={["harga = harga + 1000;", 'console.log("Bayar " + harga);', 'let harga = "5000";', "harga = Number(harga);"]}
    ask="Harga es buah disalin dari label, jadi masih teks. Ongkos antarnya 1000." todo="Ketuk barisnya sampai layar menampilkan Bayar 6000, lalu jalankan."
    hints={["Baris yang memakai harga harus di bawah baris yang membuatnya.", "Sebelum ditambah 1000, harganya harus sudah jadi angka."]}
    done={<p><b>Pas.</b> Harganya diubah jadi angka dulu, baru ditambah ongkos.</p>} />
);

const greet: Judge = (code) => {
  const printed = shownBy(code), shown = printed.at(-1), right = shown === "Halo, Dini!", raka = lastOf(code, { nama: "Raka" }), follows = raka === "Halo, Raka!";
  return {
    goals: [["Layar menampilkan Halo, Dini!", right], ["Kalau namanya Raka, tampil Halo, Raka!", follows]],
    wrong: shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : right ? (raka === "Halo, Dini!" ? "Benar untuk Dini, tapi Raka juga disapa Dini. Ambil namanya dari variabel." : `Benar untuk Dini. Kalau isi nama Raka, yang tampil ${raka}, harusnya Halo, Raka!`)
      : follows ? "Sapaannya sudah benar, tapi isi nama bukan Dini lagi. Kembalikan baris 1."
      : shown === "Halo,Dini!" ? "Spasinya belum ada. Spasi ditulis di dalam tanda kutip, sesudah koma."
      : shown === "Halo, Dini" ? 'Tinggal tanda serunya. Sambung "!" di belakang nama.'
      : printed.length > 1 && printed.join("") === "Halo, Dini!" ? "Sapaannya terpisah di beberapa baris. Sambung semuanya di dalam satu console.log."
      : /["']nama["']/.test(code) ? "Di dalam tanda kutip, nama cuma teks biasa. Lepas tanda kutipnya."
      : /\bnama\b/.test(shown) && !shown.includes("Dini") ? "Di dalam tanda kutip, nama cuma teks biasa. Tutup kutipnya dulu, lalu sambung dengan + nama."
      : `${printed.length > 1 ? "Yang terakhir tampil" : "Layar menampilkan"} ${shown.trim() || "baris kosong"}, harusnya Halo, Dini!`,
    ...(right && raka === "Halo, Dini!" && { belief: ["Cukup menulis hasilnya di kode", "Kalau isi variabelnya berubah, tampilannya harus ikut"] }),
  };
};
const SayHello = (props: SceneProps) => (
  <WriteIt {...props} id="sapa-nama" title="Halo, Dini!" file="sapa.js" start={'let nama = "Dini";\n'} judge={greet} words={["console.log( )"]} signs={['""', "+", ";"]}
    ask="Nama orangnya ada di variabel nama." todo="Tulis satu baris yang menampilkan Halo, Dini! dengan memakai variabel nama."
    hints={["Ada tiga bagian yang disambung: sapaannya, isi nama, lalu tanda seru.", "Sapaan dan tanda seru pakai tanda kutip. nama tidak.", 'console.log("Halo, " + nama + "!");']}
    done={<p><b>Tersapa.</b> Ganti isi nama, dan sapaannya ikut.</p>} />
);

const total: Judge = (code) => {
  const printed = shownBy(code), shown = printed.at(-1), right = shown === "Total 11000", other = lastOf(code, { nasi: "9500", teh: "2500" }), joined = /^(Total ?)?80003000$/.test(shown ?? "");
  // Called on a line of its own, Number gives a number that nobody keeps.
  const lost = /^\s*Number\(\s*(\w+)\s*\)\s*;?\s*$/m.exec(code)?.[1], numbers = !lost && ["nasi", "teh"].every((name) => typeof valueOf(code, name) === "number" || new RegExp(`\\bNumber\\(\\s*${name}\\s*\\)`).test(code));
  return {
    goals: [["Layar menampilkan Total 11000", right], ["Kalau labelnya 9500 dan 2500, tampil Total 12000", other === "Total 12000"]],
    wrong: shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : right ? (other === "Total 95002500" && /\blet\s+(nasi|teh)\s*=\s*\d/.test(code) ? "Benar, tapi karena labelnya kamu ubah. Harga dari label selalu datang sebagai teks. Pasang lagi kutipnya, lalu pakai Number."
        : other === "Total 11000" ? "Benar untuk dua harga ini, tapi struk berikutnya tetap 11000. Hitung dari nasi dan teh."
        : `Benar untuk dua harga ini. Kalau labelnya 9500 dan 2500, yang tampil ${other}, harusnya Total 12000. Hitung dari nasi dan teh.`)
      : joined && lost ? `Number(${lost}); sendirian tidak mengubah isi ${lost}. Simpan hasilnya, atau pakai langsung waktu menghitung.`
      : joined && numbers ? "Keduanya sudah jadi angka. Tapi + dikerjakan dari kiri, jadi langsung disambung ke kata Total. Jumlahkan dulu, misalnya di dalam ( )."
      : joined ? "Harganya disambung, belum dijumlahkan. Ubah keduanya jadi angka dan jumlahkan dulu, baru sambung dengan kata Total."
      : shown === "11000" ? 'Angkanya sudah benar. Tinggal sambung dengan "Total " di depannya.'
      : shown === "Total11000" ? "Beri spasi sesudah Total, di dalam tanda kutipnya."
      : /NaN/.test(shown) && /Number\(\s*["']\s*(nasi|teh)/.test(code) ? "Yang diubah Number kata di dalam tanda kutip, bukan isi variabelnya, jadi hasilnya NaN. Lepas tanda kutipnya."
      : `${printed.length > 1 ? "Yang terakhir tampil" : "Layar menampilkan"} ${shown.trim() || "baris kosong"}, harusnya Total 11000.`,
    ...(joined && shown!.startsWith("Total") && { belief: ["Sesudah kata Total, angka-angkanya tetap dijumlahkan", "+ dikerjakan dari kiri. Begitu ada teks, sisanya disambung"] }),
  };
};
const Receipt = (props: SceneProps) => (
  <WriteIt {...props} id="struk-bu-sri" title="Struk Bu Sri" file="struk.js" start={'let nasi = "8000";\nlet teh = "3000";\n'} judge={total} words={["let", "Number( )", "console.log( )"]} signs={["( )", '""', "=", "+", ";"]}
    ask="Bu Sri menyalin harga dari label, jadi dua-duanya masih teks." todo="Jumlahkan harga nasi dan teh, lalu tampilkan Total 11000."
    hints={["Number(nasi) memberi angka 8000. teh juga perlu diubah.", "Simpan jumlahnya dulu: let total = Number(nasi) + Number(teh);", 'Lalu tampilkan: console.log("Total " + total);']}
    done={<p><b>Struknya jadi.</b> Ganti label harganya, dan totalnya ikut benar.</p>} />
);

const TypeRecall = (props: SceneProps) => <Recall {...props} asked={typeQuestions} />;

export const scenes = [Stickers, TakeQuotesOff, TypeTheory, PriceTag, SayHello, Receipt, TypeRecall];
export { typeCards as theory } from "./teori-tipe";
