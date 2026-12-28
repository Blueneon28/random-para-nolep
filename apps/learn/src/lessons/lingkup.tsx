import { useState } from "react";
import { Js } from "../toys/Program";
import { namesIn, result, valueOf } from "../toys/run";
import { stopped } from "./bantu";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { startOf, told, unlike, writtenAs } from "./sebab";
import { ReadTheory } from "./Teori";
import { scopeQuestions } from "./teori-lingkup";

const same = (shown: string[], ...lines: string[]) => shown.join("\n") === lines.join("\n");

const TwoMoneys = (props: SceneProps) => (
  <GuessIt {...props} id="uang-dini" title="Uang Dini setelah jajan" file="jajan.js" code={"let uang = 10000;\nfunction jajan() {\n  let uang = 3000;\n}\njajan();\nconsole.log(uang);"}
    ask="Baris 3 memakai let, jadi ia membuat variabel baru yang cuma ada selama jajan jalan." todo="Tebak angka yang muncul di layar."
    guesses={[
      { text: "3000", no: "Karena ada let, 3000 masuk ke variabel baru di dalam jajan. uang yang di luar tetap 10000.", belief: ["Nama yang sama berarti variabel yang sama", "let di dalam fungsi membuat variabel lain"] },
      { text: "7000", no: "Tidak ada pengurangan di program ini. Baris 3 cuma membuat variabel baru yang isinya 3000.", belief: ["Isi variabel di dalam mengurangi yang di luar", "Keduanya terpisah, dan tidak ada yang dihitung"] },
      { text: "10000" },
    ]}
    done={<p><b>Pas.</b> Ada dua variabel bernama uang. Baris 6 menampilkan yang di luar, dan isinya tidak pernah diganti.</p>} />
);

const LINES: Record<string, string> = {
  "let skor = 15;": "let membuat variabel baru di dalam tambah. Skor di baris 1 tidak tersentuh.",
  "skor = 15;": "",
  "return 15;": "15 dikirim ke baris 5, tapi baris 5 tidak menyimpannya.",
};
function OuterScore(props: SceneProps) {
  const [line, setLine] = useState("let skor = 15;");
  const judge: Judge = (code) => ({ goals: [["Layar menampilkan 15", lastOf(code) === "15"]], wrong: LINES[line], ...(line.startsWith("return") && { belief: ["return mengubah variabel di luar", "return cuma mengirim nilai. Yang memanggil harus menyimpannya"] }) });
  return (
    <TuneIt {...props} id="skor-luar" title="Skor yang tidak berubah" file="skor.js" judge={judge} code={`let skor = 10;\nfunction tambah() {\n  ${line}\n}\ntambah();\nconsole.log(skor);`}
      label="Isi baris 3" knobs={Object.keys(LINES).map((one) => ({ id: one, text: <code>{one}</code>, on: one === line, turn: () => setLine(one) }))}
      ask="Skor Moci harus jadi 15, tapi layar masih menampilkan 10." todo="Pilih isi baris 3 yang mengganti skor di baris 1, lalu jalankan."
      hints={["Kata mana yang membuat variabel baru?"]}
      done={<p><b>Berubah.</b> Tanpa let, tidak ada variabel baru. Yang diganti skor di baris 1.</p>} />
  );
}

const ScopeTheory = (props: SceneProps) => <ReadTheory {...props} then="Pilih namanya" />;

const NAMES: Record<string, string> = {
  jumlah: "jumlah itu parameter, jadi cuma dikenal di dalam hitung. Baris 7 ada di luarnya.",
  harga: "",
  total: "total dibuat dengan let di dalam hitung. Sesudah hitung selesai, nama itu tidak dikenal lagi.",
};
function KnownOutside(props: SceneProps) {
  const [name, setName] = useState("");
  const judge: Judge = (code) => ({ goals: [["Program jalan sampai akhir", !!code && !result(code).error]], wrong: NAMES[name],
    ...(NAMES[name] && { belief: ["Variabel di dalam fungsi bisa dipakai di luar sesudah fungsinya dipanggil", "Ia cuma dikenal di dalam { } fungsinya"] }) });
  return (
    <TuneIt {...props} broken id="nama-dikenal" title="Siapa yang dikenal di luar?" file="hitung.js" judge={judge} ready={!!name}
      code={`let harga = 4000;\nfunction hitung(jumlah) {\n  let total = harga * jumlah;\n  console.log(total);\n}\nhitung(3);\nconsole.log(${name});`} own={name ? undefined : { 7: <><Js code="console.log(" /><span className="dim"> ? </span><Js code=");" /></> }}
      label="Nama di baris 7" knobs={Object.keys(NAMES).map((one) => ({ id: one, text: <code>{one}</code>, on: one === name, turn: () => setName(one) }))}
      ask="Baris 7 ada di luar fungsi hitung. Cuma satu dari tiga nama ini yang dikenal di sana." todo="Pilih nama yang bisa ditampilkan di baris 7, lalu jalankan."
      hints={["Cari di mana tiap nama dibuat: di dalam { } atau di luarnya?"]}
      done={<p><b>Dikenal.</b> harga dibuat di luar, jadi bisa dibaca dari luar dan dari dalam hitung.</p>} />
  );
}

const remembers: Judge = (code) => {
  const { printed: shown, error } = result(code), right = !error && same(shown, "10", "20"), after = shownBy(`${code}\nbintang();`).slice(shown.length), third = right && same(after, "30");
  const own = writtenAs(code, "bintang"), again = !!own && /\blet\s+skor\b/.test(own.body), outer = !!own && /\blet\s+skor\b/.test(own.rest), start = startOf(code, "skor"), equal = shown.length === 2 && shown[0] === shown[1];
  return {
    goals: [["Layar menampilkan 10, lalu 20", right], ["Bintang ketiga jadi 30", third]],
    wrong: error ? !again && !outer && own ? stopped(error, "Barisnya dipindahkan, bukan dihapus.") : undefined
      : right ? `Benar untuk dua bintang. Tapi kalau bintang(); dipanggil sekali lagi, ${after.length ? `yang tampil ${told(after)}` : "tidak ada yang tampil"}, harusnya 30.`
      : equal && again ? outer ? "Skor di luar sudah ada, tapi let di dalam fungsi masih membuat yang baru di tiap panggilan. Hapus yang di dalam."
        : startOf(own!.body, "skor") === 0 ? "Skornya masih dibuat baru dari 0 di tiap panggilan. Baris mana yang melakukannya?" : "Dua-duanya tetap sama, karena skor masih dibuat baru di tiap panggilan."
      : equal && own && /\bskor\s*=\s*-?\d+\s*(;|$)/m.test(own.body) ? "Dua-duanya sama, karena skor diisi lagi dengan angka yang sama di tiap panggilan."
      : !/console\.log/.test(code) ? "Belum ada yang tampil. Baris console.log(skor); jangan dihapus."
      : typeof start === "string" ? unlike(["skor", start, 0]) : typeof start === "number" && start ? `Skornya mulai dari ${start}, harusnya dari 0.` : `Yang tampil ${told(shown)}. Harusnya 10, lalu 20.`,
    ...(equal && again && { belief: ["Variabel di dalam fungsi ingat isinya dari panggilan sebelumnya", "Ia dibuat baru di tiap panggilan"] }),
  };
};
const ScoreFromZero = (props: SceneProps) => (
  <WriteIt {...props} broken id="skor-nol" title="Skor yang kembali ke nol" file="bintang.js" judge={remembers}
    start={"function bintang() {\n  let skor = 0;\n  skor = skor + 10;\n  console.log(skor);\n}\nbintang();\nbintang();"}
    ask="Moci mengambil dua bintang. Harusnya tampil 10 lalu 20, tapi yang tampil 10 dan 10." todo="Pindahkan satu baris supaya skornya diingat, lalu jalankan."
    words={["let", "console.log( )"]} signs={["( )", "=", "+", ";"]} names={["0"]}
    hints={["Isi yang harus diingat antar panggilan dibuat di luar fungsi.", "Pindahkan let skor = 0; ke paling atas, sebelum function."]}
    done={<p><b>Skornya diingat.</b> Sekarang skor dibuat sekali di luar, dan tiap panggilan menambah yang sama.</p>} />
);

const left: Judge = (code) => {
  const { printed: shown, error } = result(code), own = writtenAs(code, "sisa"), body = own?.body ?? "", asked = /\bsisa\s*\(/.test(own?.rest ?? ""), start = startOf(code, "uang");
  const one = valueOf(code, "sisa(1000)"), rich = valueOf(code, "sisa(4000)", { uang: 50000 }), right = same(shown, "6000", "10000"), spent = own !== undefined && valueOf(code, "uang") !== start && /\buang\s*=[^=]/.test(body);
  return {
    goals: [["Layar menampilkan 6000, lalu 10000", right && asked], ["sisa(1000) memberi 9000", one === 9000], ["Kalau uangnya 50000, sisa(4000) memberi 46000", rich === 46000]],
    wrong: error ? /^Cannot access 'uang'/.test(error.real?.text ?? "") ? <><b>Baris {error.line}.</b> let di sini membuat variabel uang yang baru, dan isinya belum ada waktu dihitung. Pakai nama lain, atau langsung return.</> : undefined
      : !own || !namesIn(own.rest).includes("uang") ? "Yang harus ada: variabel uang dan fungsi sisa."
      : typeof start === "string" ? unlike(["uang", start, 10000])
      : typeof start === "number" && start !== 10000 ? `Uang Dini 10000, tapi variabel uang mulai dari ${start}.`
      : own.params.length > 1 ? "Fungsi sisa cukup menerima harga. uang ada di luar, dan bisa dibaca dari dalam."
      : !own.params.length ? "Fungsi sisa butuh satu parameter, yaitu harga."
      : spent ? `uang ikut berubah jadi ${valueOf(code, "uang")}, padahal Dini belum membeli. Kembalikan uang - harga saja, tanpa mengganti isi uang.`
      : !/\breturn\b/.test(body) ? body.includes("console.log") ? "Fungsinya menampilkan, belum mengembalikan. Pakai return." : "Fungsinya belum mengembalikan apa-apa. Pakai return."
      : one !== 9000 ? `Kalau harganya 1000, sisa(1000) memberi ${one}, harusnya 9000.${/\bharga\b/.test(body) ? "" : " Hitung dari uang dan harga."}`
      : rich !== 46000 ? `Kalau uangnya 50000, sisa(4000) memberi ${rich}, harusnya 46000. ${/\blet\s+uang\b/.test(body) ? "let di dalam fungsi membuat uang lain. Pakai yang di luar." : "Pakai variabel uang di dalam fungsi."}`
      : !shown.length ? "Fungsinya sudah ada. Tampilkan sisa(4000), lalu uang."
      : right ? "Fungsinya sudah benar, tapi angka di layar ditulis sendiri. Tampilkan sisa(4000), lalu uang."
      : same(shown, "10000", "6000") ? "Urutannya terbalik. Tampilkan sisa(4000) dulu, lalu uang."
      : `Yang tampil ${told(shown)}. Harusnya 6000, lalu 10000.`,
    ...(spent && { belief: ["Menghitung sisa harus mengganti isi uang", "Fungsi bisa mengembalikan hasil tanpa mengubah yang di luar"] }),
  };
};
const IfDiniBuys = (props: SceneProps) => (
  <WriteIt {...props} broken id="sisa-uang" title="Kalau beli es" file="sisa.js" start="" judge={left}
    ask="Uang Dini 10000. Ia mau tahu sisanya kalau membeli es 4000, tapi belum jadi membeli." todo="Buat variabel uang, dan fungsi sisa dengan satu parameter harga yang mengembalikan sisanya. Tampilkan sisa(4000), lalu tampilkan uang."
    words={["function ( )", "let", "return", "console.log( )"]} signs={["( )", "=", "-", "+", ";"]}
    hints={["let uang = 10000; ditulis di luar fungsi.", "Isi fungsinya cukup satu baris: return uang - harga;", "Di bawahnya: console.log(sisa(4000)); lalu console.log(uang);"]}
    done={<p><b>Uangnya masih utuh.</b> Fungsimu membaca uang dari luar, menghitung, dan tidak mengubahnya.</p>} />
);

const ScopeRecall = (props: SceneProps) => <Recall {...props} asked={scopeQuestions} />;

export const scenes = [TwoMoneys, OuterScore, ScopeTheory, KnownOutside, ScoreFromZero, IfDiniBuys, ScopeRecall];
export { scopeCards as theory } from "./teori-lingkup";
