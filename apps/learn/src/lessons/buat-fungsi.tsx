import { useState } from "react";
import { namesIn, result, valueOf } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { GuessIt, type Knob, OrderIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { startOf, told, unlike, writtenAs } from "./sebab";
import { ReadTheory } from "./Teori";
import { makeFunctionQuestions } from "./teori-buat-fungsi";

const same = (shown: string[], ...lines: string[]) => shown.join("\n") === lines.join("\n");

const NotCalled = (props: SceneProps) => (
  <GuessIt {...props} id="belum-dipanggil" title="Halo, Moci!" file="sapa.js" code={'function sapa() {\n  console.log("Halo, Moci!");\n}\nconsole.log("Selesai");'}
    ask="Baris 1 sampai 3 membuat [fungsi] sapa, yaitu satu langkah yang disimpan dengan nama itu. Langkahnya baru jalan kalau namanya dipanggil dengan menulis sapa();" todo="Tebak yang muncul di layar."
    guesses={[
      { text: "Selesai" },
      { text: "Halo, Moci!, lalu Selesai", no: "Baris 1 sampai 3 cuma menyimpan langkahnya. Cari baris sapa(); di program ini. Tidak ada.", belief: ["Langkahnya jalan waktu dibuat", "Dibuat cuma menyimpan. Jalannya waktu dipanggil"] },
      { text: "Selesai, lalu Halo, Moci!", no: "Langkah yang disimpan tidak jalan sendiri di akhir. Ia menunggu dipanggil.", belief: ["Langkah yang disimpan jalan di akhir program", "Tanpa dipanggil, ia tidak jalan sama sekali"] },
    ]}
    done={<p><b>Pas.</b> sapa sudah dibuat, tapi belum pernah dipanggil.</p>} />
);

const PEOPLE = ["Dini", "Raka", "Nenek"], MOST = 4;
function ThreeGreetings(props: SceneProps) {
  const [who, greet] = useState("Dini"), [times, call] = useState(1);
  const judge: Judge = () => ({ goals: [["Yang disapa Nenek", who === "Nenek"], ["Tampil 3 kali", times === 3]],
    wrong: who !== "Nenek" ? `Yang disapa masih ${who}. Gantinya cukup di baris 2.` : `Tampil ${times} kali, karena salam(); ditulis ${times} kali.` });
  const knobs: Knob[] = [
    ...PEOPLE.map((one): Knob => ({ id: one, text: `Ganti jadi ${one}`, on: one === who, turn: () => greet(one) })),
    ...(times < MOST ? [{ id: "more", text: <>Tambah satu <code>salam();</code></>, turn: () => call(times + 1) }] : []),
    ...(times > 1 ? [{ id: "less", text: <>Hapus satu <code>salam();</code></>, turn: () => call(times - 1) }] : []),
  ];
  return (
    <TuneIt {...props} id="salam-nenek" title="Tiga salam" file="salam.js" judge={judge} label="Yang bisa diubah" knobs={knobs}
      code={`function salam() {\n  console.log("Halo, ${who}!");\n}\n${Array.from({ length: times }, () => "salam();").join("\n")}`}
      ask="Tiap salam(); menjalankan isi fungsi salam." todo="Buat layar menampilkan “Halo, Nenek!” tiga kali, lalu jalankan."
      hints={["Satu salam(); sama dengan satu salam di layar."]}
      done={<p><b>Tiga salam, satu perubahan.</b> Namanya cuma kamu ganti di satu tempat, dan ketiganya ikut.</p>} />
  );
}

const MakeFunctionTheory = (props: SceneProps) => <ReadTheory {...props} then="Susun program" />;

const SONG = "Selamat ulang tahun", BLOW = "Tiup lilinnya";
const TUNES = ["lagu();", "}", `console.log("${BLOW}");`, "function lagu() {", "lagu();", `  console.log("${SONG}");`];
const party: Judge = (code) => {
  const { printed: shown, error } = result(code), whole = code.split("\n").length === TUNES.length;
  return {
    goals: [["Keenam baris terpakai", whole], [`Layar: ${SONG}, ${BLOW}, ${SONG}`, same(shown, SONG, BLOW, SONG)]],
    wrong: !whole ? "Masih ada baris yang belum dipakai."
      : error ? error.endless ? "lagu memanggil dirinya sendiri terus. Taruh lagu(); di luar { }." : undefined
      : shown.filter((one) => one === BLOW).length > 1 ? "Tiup lilinnya ikut masuk ke dalam { }, jadi ikut jalan tiap lagu(); dipanggil."
      : "Yang tampil belum berurutan nyanyi, tiup lilin, nyanyi. Lihat letak kedua lagu();",
  };
};
const Birthday = (props: SceneProps) => (
  <OrderIt {...props} broken deep={8} id="lagu-ulang-tahun" title="Ulang tahun Nenek" file="lagu.js" pieces={TUNES} judge={party}
    ask="Nyanyi dulu, tiup lilin, lalu nyanyi sekali lagi. Lagunya disimpan di fungsi lagu." todo="Ketuk barisnya sampai urutannya benar, lalu jalankan."
    hints={["Buat fungsinya dulu: tiga baris, dari function sampai }.", "Di dalam { } cuma ada lagunya.", "Sesudah itu: lagu(); lalu tiup lilin, lalu lagu(); lagi."]}
    done={<p><b>Selamat ulang tahun, Nek.</b> Lagunya ditulis sekali dan dipanggil dua kali. Fungsi boleh juga ditulis di bawah baris yang memanggilnya.</p>} />
);

const DING = "Ting tong";
const rings: Judge = (code) => {
  const shown = shownBy(code), count = shown.filter((one) => one === DING).length, twice = same(shown, DING, DING);
  // With another sound in the function, only what was called rings differently.
  const called = twice && same(shownBy(code.replace(DING, "Kring")), "Kring", "Kring"), rest = writtenAs(code, "bel")?.rest ?? code, sent = rest.match(/\bbel\s*\(\s*(\d+)\s*\)/)?.[1], loose = /\bbel\s*(;|$)/m.test(rest);
  return {
    goals: [["Ting tong tampil 2 kali", twice], ["Bunyinya dari fungsi bel", called]],
    wrong: twice ? rest.includes("console.log") ? "Tampilnya benar, tapi bunyinya ditulis ulang. Kalau bunyi bel diganti, yang ini tidak ikut. Panggil bel."
        : "Tampilnya benar, tapi isi bel yang kamu ubah. Biarkan isinya satu bunyi, lalu panggil bel dua kali."
      : loose ? count ? "Salah satunya belum dipanggil. Tambahkan ( ) sesudah bel." : "Namanya ada, tapi belum dipanggil. Tambahkan ( ) sesudah bel."
      : /console\.log\(\s*bel\s*\)/.test(rest) ? "console.log(bel) menampilkan fungsinya, bukan memanggilnya. Tulis bel(); saja."
      : /console\.log\(\s*bel\s*\(\s*\)\s*\)/.test(rest) ? "bel sudah menampilkan bunyinya sendiri, jadi console.log di luarnya menambah undefined. Tulis bel(); saja."
      : count !== shown.length ? `Yang tampil ${told(shown)}. Harusnya cuma Ting tong, dua kali.`
      : count === 1 && sent && rest.match(/\bbel\s*\(/g)!.length === 1 ? `bel(${sent}) tetap memanggil satu kali. Angka di dalam ( ) bukan banyaknya panggilan. Tulis bel(); dua kali.`
      : count === 1 ? /\bbel\s*\(/.test(rest) ? "Baru satu kali. Panggil sekali lagi." : "Bunyi itu ditulis sendiri, bukan dari bel. Panggil bel dua kali."
      : `Tampilnya ${count} kali, harusnya 2.`,
    ...(twice && !called && { belief: ["Menulis ulang isinya sama saja dengan memanggil", "Memanggil membuat semuanya ikut berubah waktu fungsinya diganti"] }),
  };
};
const RingTwice = (props: SceneProps) => (
  <WriteIt {...props} id="bel-pintu" title="Bel dua kali" file="bel.js" start={`function bel() {\n  console.log("${DING}");\n}\n`} judge={rings}
    ask="Raka memencet bel dua kali. Fungsi bel sudah dibuat." todo="Tulis di bawahnya supaya “Ting tong” tampil dua kali, dengan memanggil bel."
    words={["console.log( )"]} signs={["( )", ";"]}
    hints={["Cara memanggilnya ada di kartu “Dibuat belum berarti jalan”.", "bel();"]}
    done={<p><b>Ting tong, ting tong.</b> Bunyinya ditulis sekali, dipakai dua kali.</p>} />
);

/** How often it really ran. Calls right after each other are as high as one, so the height of the stack does not tell. */
const ran = (code: string) => shownBy(code.replace(/function\s+bintang\s*\([^)]*\)\s*\{/, '$& console.log("#");')).filter((one) => one === "#").length;
const stars: Judge = (code) => {
  const names = namesIn(code), { error } = result(code), skor = names.includes("skor"), made = names.includes("bintang"), all = shownBy(code), shown = all.at(-1), fixed = shownBy(code, { skor: 50 }).at(-1) === shown, own = writtenAs(code, "bintang"), inside = !!own && /\blet\s+skor\b/.test(own.body);
  const times = ran(code), end = Number(valueOf(code, "skor")), next = Number(valueOf(`${code}\nbintang();`, "skor")), adds = made && next - end === 10 && Number(valueOf(code, "skor", { skor: 50 })) - 10 * times === 50, start = startOf(code, "skor");
  return {
    goals: [["Ada variabel skor", skor && !inside], ["bintang(); menambah skor 10", adds], ["bintang dipanggil 3 kali", times === 3], ["Layar menampilkan 30, sekali saja", all.length === 1 && shown === "30" && !fixed]],
    wrong: inside ? `Skornya dibuat di dalam fungsi, jadi ${error ? "di luar tidak dikenal" : "yang di luar tidak berubah"}. Buat skor di atas fungsinya, sekali saja.`
      : error ? undefined
      : !skor ? "Skornya harus disimpan di variabel bernama skor, dibuat dengan let."
      : !made ? "Fungsinya harus bernama bintang, dibuat dengan function."
      : shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log(skor);"
      : own?.params.length ? "bintang menambah 10 tanpa dikirimi angka. Tulis 10-nya di dalam fungsi, dan biarkan ( ) kosong."
      : typeof start === "string" ? unlike(["skor", start, 0])
      : typeof start === "number" && start ? `Skornya mulai dari ${start}, harusnya dari 0.`
      : !times ? /\bbintang\s*(;|$)/m.test(own!.rest) ? "Namanya ada, tapi belum dipanggil. Tambahkan ( ) sesudah bintang." : shown === "30" ? "Angkanya benar, tapi bintang belum pernah dipanggil. Satu bintang, satu panggilan." : "Fungsinya sudah ada, tapi belum dipanggil."
      : end === 0 ? `bintang dipanggil ${times} kali, tapi skor tetap 0. Isi fungsinya belum menambah 10 ke skor.`
      : shown === "skor" ? "Yang tampil tulisan skor. Tanpa tanda kutip, yang tampil isinya."
      : shown === "0" ? "Skor ditampilkan sebelum bintang dipanggil. Pindahkan console.log(skor); ke bawahnya."
      : adds && times !== 3 ? `bintang dipanggil ${times} kali, harusnya 3.`
      : !adds ? `${shown === "30" ? "Angkanya benar, tapi kalau" : "Kalau"} bintang(); dipanggil sekali lagi, skornya ${next === end ? "tetap" : `dari ${end} jadi`} ${next}, harusnya ${end + 10}.`
      : fixed && shown === "30" ? "Angka 30 itu ditulis sendiri, jadi tidak ikut kalau skornya lain. Tampilkan isi skor."
      : all.length > 1 && shown === "30" ? `Yang tampil ${told(all)}. Yang diminta tampil sekali, sesudah tiga panggilan.`
      : `Layar menampilkan ${shown}, harusnya 30.`,
  };
};
const ThreeStars = (props: SceneProps) => (
  <WriteIt {...props} broken id="bintang-moci" title="Tiga bintang" file="bintang.js" start="" judge={stars}
    ask="Moci mengambil 3 bintang. Tiap bintang menambah skor 10, dan skornya mulai dari 0." todo="Buat fungsi bintang yang menambahkan 10 ke variabel skor. Panggil tiga kali, lalu tampilkan skor sekali."
    words={["function ( )", "let", "console.log( )"]} signs={["( )", "=", "+", ";"]}
    hints={["Mulai dari let skor = 0; di paling atas.", "Isi fungsinya sama dengan yang di “Moci dapat bintang”: skor = skor + 10;", "Sesudah }, tulis bintang(); tiga kali, lalu console.log(skor);"]}
    done={<p><b>Fungsi pertamamu jadi.</b> Bintang keempat tinggal dipanggil sekali lagi.</p>} />
);

const MakeFunctionRecall = (props: SceneProps) => <Recall {...props} asked={makeFunctionQuestions} />;

export const scenes = [NotCalled, ThreeGreetings, MakeFunctionTheory, Birthday, RingTwice, ThreeStars, MakeFunctionRecall];
export { makeFunctionCards as theory } from "./teori-buat-fungsi";
