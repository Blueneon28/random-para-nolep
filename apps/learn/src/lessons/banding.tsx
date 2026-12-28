import { useState } from "react";
import { namesIn, result } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, type Judged, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, idle, startOf, unlike } from "./sebab";
import { ReadTheory } from "./Teori";
import { compareQuestions } from "./teori-banding";

const Enough = (props: SceneProps) => (
  <GuessIt {...props} id="cukup-tidak" title="Es buah 12000" file="cukup.js" code={"let uang = 10000;\nlet harga = 12000;\nconsole.log(uang >= harga);"}
    ask="Tanda >= artinya lebih dari atau sama dengan. Baris 3 menanyakan apakah uang >= harga. Kalau benar hasilnya true, kalau salah hasilnya false." todo="Tebak yang muncul di layar."
    guesses={[
      { text: "true", no: "Itu benar kalau uangnya 12000 atau lebih. Uang Dini baru 10000.", belief: [">= artinya kurang dari atau sama dengan", ">= menanyakan apakah yang kiri lebih dari atau sama dengan yang kanan"] },
      { text: "false" },
      { text: "10000 >= 12000", no: "Pertanyaannya dijawab dulu, dan yang tampil jawabannya.", belief: ["Perbandingan ditampilkan apa adanya", "Perbandingan dihitung dulu. Hasilnya true atau false"] },
    ]}
    done={<p><b>Pas.</b> 10000 kurang dari 12000, jadi jawabannya false.</p>} />
);

const SIGNS = {
  "<": ["kurang dari", "Terbalik. Yang dapat true malah uang yang kurang."],
  "<=": ["kurang dari atau sama dengan", "12000 sudah benar, tapi 10000 dapat true dan 15000 dapat false. Arah tandanya terbalik."],
  ">": ["lebih dari", "12000 masih false, padahal uangnya pas. Tanda > tidak menghitung yang sama."],
  ">=": ["lebih dari atau sama dengan", ""],
  "===": ["sama dengan", "Cuma uang yang pas yang dapat true. 15000 juga cukup."],
} as const;
type Sign = keyof typeof SIGNS;
/** One sign for three amounts of money, so the one that fits exactly decides. */
function ExactlyEnough(props: SceneProps) {
  // Nothing is marked before the first press: the board keeps what is marked in sight, and would scroll the question away.
  const [chosen, choose] = useState<Sign>(), sign = chosen ?? ">";
  const judge: Judge = (code) => {
    const [less, same, more] = shownBy(code);
    return { goals: [["10000 jadi false", less === "false"], ["12000 jadi true", same === "true"], ["15000 jadi true", more === "true"]], wrong: SIGNS[sign][1] };
  };
  return (
    <TuneIt {...props} id="uang-pas" title="Uang pas juga cukup" file="cukup.js" judge={judge} label="Tanda di ketiga baris"
      code={`let harga = 12000;\n${[10000, 12000, 15000].map((money) => `console.log(${money} ${sign} harga);`).join("\n")}`}
      knobs={(Object.keys(SIGNS) as Sign[]).map((one) => ({ id: one, text: <span>Pakai <code>{one}</code> ({SIGNS[one][0]})</span>, on: one === chosen, turn: () => choose(one) }))}
      ask="Tiga orang mau membeli es buah. Uangnya 10000, 12000 dan 15000. Uang yang pas juga cukup." todo="Pilih tanda yang menampilkan true untuk semua uang yang cukup, dan false untuk yang kurang. Lalu jalankan."
      hints={["Yang harus true ada dua: 12000 dan 15000.", "15000 lebih dari harga, dan 12000 sama dengan harga. Cari tanda yang artinya mencakup keduanya."]}
      done={<p><b>Pas.</b> 12000 {">="} 12000 itu true, karena yang sama juga dihitung.</p>} />
  );
}

const CompareTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const enough: Judge = (code) => {
  const whole = code.split("\n").length === 4, right = lastOf(code) === "true";
  return {
    goals: [["Keempat baris terpakai", whole], ["Layar menampilkan true", right]],
    wrong: !whole ? "Masih ada baris yang belum dipakai." : "Uangnya dicek waktu masih 10000. Hasil yang sudah disimpan di cukup tidak berubah lagi.",
    ...(whole && !right && { belief: ["cukup ikut berubah waktu uang bertambah", "cukup menyimpan jawaban waktu barisnya jalan"] }),
  };
};
const FromGrandma = (props: SceneProps) => (
  <OrderIt {...props} id="dari-nenek" title="Tambahan dari Nenek" file="cukup.js" judge={enough}
    pieces={["let cukup = uang >= 12000;", "console.log(cukup);", "uang = uang + 5000;", "let uang = 10000;"]}
    ask="Uang Dini 10000, lalu Nenek menambah 5000. Es buahnya 12000." todo="Ketuk barisnya sampai layar menampilkan true, lalu jalankan."
    hints={["cukup diisi sekali, waktu barisnya jalan.", "Tambah uangnya dulu, baru cek."]}
    done={<p><b>Pas.</b> Waktu dicek, uangnya sudah 15000.</p>} />
);

const pin: Judge = (code) => {
  const shown = lastOf(code), typed = (ketikan: number, pin = 4321) => lastOf(code, { pin, ketikan }) === "true";
  const low = typed(1111), high = typed(9999), other = typed(1111, 1111) && !typed(4321, 1111), right = shown === "true";
  const goals: Judged["goals"] = [["Ketikan yang benar jadi true", right], ["Ketikan yang salah jadi false", shown !== undefined && !low && !high], ["Tetap benar kalau pin diganti", other]];
  // The machine says what one = does. Here it is also what was thought.
  if (result(code).error) return { goals, ...(/\([^"=<>!]*[^=<>!]=[^=>]/.test(code) && { belief: ["Satu = menanyakan apakah sama", "Satu = mengisi. Untuk menanyakan, pakai ==="] }) };
  return {
    goals,
    wrong: shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : /ketikan|pin/.test(shown) ? "Karena ada tanda kutipnya, itu jadi teks. Lepas kutipnya."
      : shown === "4321" ? "Yang tampil isi variabelnya. Tulis pertanyaannya: apakah keduanya sama?"
      : !right ? `Layar menampilkan ${shown}, harusnya true.`
      : low && high ? "Ketikan 1111 juga dapat true. Bandingkan ketikan dengan pin."
      : high ? "Ketikan 9999 juga dapat true, karena lebih besar dari pin. Pakai tanda yang cuma menerima nilai yang sama."
      : low ? "Ketikan 1111 juga dapat true, karena lebih kecil dari pin. Pakai tanda yang cuma menerima nilai yang sama."
      : "Benar untuk pin ini. Kalau pin diganti 1111, kotaknya tidak bisa dibuka. Pakai variabel pin.",
  };
};
const LockedBox = (props: SceneProps) => (
  <WriteIt {...props} broken id="pin-kotak" title="PIN kotak Raka" file="kotak.js" start={"let pin = 4321;\nlet ketikan = 4321;\n"} judge={pin} words={["console.log( )"]} signs={["=", "===", "<=", ">=", ";"]}
    ask="Kotak Raka cuma boleh dibuka kalau ketikan sama dengan pin." todo="Tulis satu baris yang menampilkan true kalau keduanya sama, dan false kalau berbeda."
    hints={["Yang ditanyakan sama atau tidak, bukan lebih besar atau lebih kecil.", "Tandanya tiga: ===.", "console.log(ketikan === pin);"]}
    done={<p><b>Terkunci dengan benar.</b> Cuma ketikan yang sama persis yang dapat true.</p>} />
);

const level: Judge = (code) => {
  const names = namesIn(code), both = names.includes("skor") && names.includes("bintang"), shown = lastOf(code), after = (skor: number, bintang: number) => lastOf(code, { skor, bintang });
  const right = both && shown === "true", one = after(80, 1), five = after(80, 5), low = after(50, 2), points = startOf(code, "skor"), stars = startOf(code, "bintang"), unused = both && idle(code, "bintang"), off = both ? unlike(["skor", points, 80], ["bintang", stars, 2]) : undefined;
  return {
    goals: [["skor 80, bintang 2", both && !off], ["Layar: true", right], ["1 bintang: false", both && one === "false"], ["5 bintang: true", both && five === "true"], ["Skor awal 50: false", both && low === "false"]],
    wrong: !both ? "Namanya harus skor dan bintang, dibuat dengan let."
      : shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : off && after(80, 2) === "true" && one === "false" && five === "true" && low === "false" ? `Cara menghitungnya sudah benar, tapi ${off}`
      : stars !== 2 ? stars === 20 && !bare(code).includes("*") ? "bintang itu banyaknya bintang, jadi isinya 2. Biarkan program yang mengalikan dengan 10." : "Moci mengambil 2 bintang, jadi isi bintang 2."
      : points !== 80 ? points === 100 ? "Skor awalnya 80. Biarkan program yang menambahkan bintangnya." : "Skor awal Moci 80, jadi isi skor 80."
      : shown === "100" ? "Itu skornya. Yang ditanya, apakah sudah paling sedikit 100?"
      : shown === "false" ? (five === "true" ? /[<>](?!=)/.test(bare(code)) ? "Skornya pas 100, dan itu sudah cukup. Cek tanda >=." : "Skornya pas 100, dan itu sudah cukup, tapi hasilnya masih false. Batasnya 100." : one === "true" ? "Terbalik. Kalau bintangnya 1, skornya baru 90, tapi hasilnya malah true." : unused ? "Tambahan dari bintangnya belum terhitung. Tiap bintang menambah 10." : "Kalau bintangnya 5, hasilnya masih false. Cek tambahannya: tiap bintang menambah 10.")
      : shown !== "true" ? `Layar menampilkan ${shown}, harusnya true.`
      : one === undefined || low === undefined ? "Kalau skornya kurang dari 100, layarnya kosong. Harusnya false."
      : one === "true" ? `Kalau bintangnya 1, skornya baru 90, tapi hasilnya tetap true. ${five === "false" ? "Cek arah tandanya." : unused ? "Hitung juga dari bintang." : "Cek hitungannya: tiap bintang menambah 10, dan batasnya 100."}`
      : five === "false" ? "Kalau skornya 130, hasilnya malah false. Lebih dari 100 juga naik level."
      : "Kalau skor awalnya 50, skornya baru 70, tapi hasilnya tetap true. Hitung juga dari skor.",
    ...(right && unused && one === "true" && five === "true" && { belief: ["Cukup menulis hasilnya di kode", "Kalau nilai awalnya berubah, program harus mengecek lagi sendiri"] }),
  };
};
const LevelUp = (props: SceneProps) => (
  <WriteIt {...props} id="naik-level" title="Moci naik level" file="level.js" start="" judge={level} words={["let", "console.log( )"]} signs={["=", "+", "*", "<", "<=", ">", ">=", "===", ";"]}
    ask="Skor Moci 80, lalu ia mengambil 2 bintang. Tiap bintang menambah 10." todo="Simpan di variabel skor dan bintang. Tampilkan true kalau skornya paling sedikit 100, false kalau belum."
    hints={["Mulai dari dua baris let, untuk skor dan bintang.", "Skor barunya skor + bintang * 10.", "“Paling sedikit 100” berarti 100 juga boleh, jadi tandanya >=."]}
    done={<p><b>Naik level.</b> Skornya dihitung dulu, baru dibandingkan dengan 100.</p>} />
);

const CompareRecall = (props: SceneProps) => <Recall {...props} asked={compareQuestions} />;

export const scenes = [Enough, ExactlyEnough, CompareTheory, FromGrandma, LockedBox, LevelUp, CompareRecall];
export { compareCards as theory } from "./teori-banding";
