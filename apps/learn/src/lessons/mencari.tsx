import { useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { trace, valueOf } from "../toys/run";
import { ActionButton } from "../ui/controls/Action";
import { added, putInto } from "./bukti";
import { Recall } from "./Ingat";
import { type Fill, FillIt } from "./Isian";
import { Goals, type Judge, lastOf, shownBy, WriteIt } from "./Jalankan";
import { Cards } from "./Kartu";
import cardCss from "./Kartu.module.css";
import { useReply } from "./Pesan";
import { Scene, type SceneProps } from "./Scene";
import { ReadTheory } from "./Teori";
import { searchQuestions } from "./teori-mencari";
import css from "./mencari.module.css";

const LESSON = "mencari";
const SEVEN = [12, 25, 31, 40, 58, 71, 80], WANTED = 71;
const LEFT: Record<string, string | undefined> = { 3: undefined, 6: "Kartunya urut, jadi yang di kiri 40 semuanya lebih kecil dari 40.", 7: "Kartu tengah sudah terbuka, dan isinya 40, bukan 71." };
/** One card is turned and four are out of the question. A wrong guess turns the left ones, so the row itself shows why. */
function MiddleCard(props: SceneProps) {
  const [picked, pick] = useState<string>(), solved = picked === "3", tried = !!picked;
  useReply(`${picked}`);
  const choose = (count: string) => {
    if (solved) return;
    pick(count);
    journal.add({ lesson: LESSON, scene: "kartu-tengah", kind: "guess", ok: count === "3", ...(count === "6" && { thought: "Melihat satu kartu cuma membuang satu kartu", truth: "Di daftar yang urut, separuhnya ikut terbuang" }) });
  };
  return (
    <Scene {...props} guess id="kartu-tengah" title="Kartu Kakek" solved={solved} miss={tried && !solved}
      ask="Kartu Kakek urut dari kecil ke besar, dan angkanya tidak ada yang sama. Salah satunya 71." todo="Ada berapa kartu yang masih mungkin berisi 71?"
      say={solved ? <p><b>Pas, tinggal 3.</b> Satu kartu dibuka, empat kartu tersingkir.</p> : tried && <p>{LEFT[picked]}</p>}>
      <Pane className="case" label="Kartu Kakek"><div data-machine=""><Cards label="Tujuh kartu" cards={SEVEN.map((value, i) => ({ value, closed: i !== 3 && !(tried && i < 3) && !solved, is: solved && i <= 3 ? "out" : i === 3 ? "here" : undefined }))} /></div></Pane>
      <div className="stack"><div className={`options ${cardCss.abreast}`} role="group" aria-label="Pilih jawabanmu">{Object.keys(LEFT).map((count) => <button type="button" key={count} aria-pressed={picked === count} onClick={() => choose(count)}>{count}</button>)}</div></div>
    </Scene>
  );
}

const FIFTEEN = [3, 8, 12, 17, 25, 31, 36, 40, 47, 52, 58, 64, 71, 80, 93], TURNS = 4;
/** Whether every card that was opened stood in the middle of those that were still possible. */
function halved(open: number[]) {
  let low = 0, high = FIFTEEN.length - 1;
  return open.every((at) => {
    const middle = Math.abs(2 * at - low - high) <= 1;
    if (FIFTEEN[at]! < WANTED) low = Math.max(low, at + 1); else high = Math.min(high, at - 1);
    return middle;
  });
}
function FourTurns(props: SceneProps) {
  const [open, setOpen] = useState<number[]>([]), [sealed, seal] = useState(false), last = open.at(-1), found = open.some((at) => FIFTEEN[at] === WANTED), spent = open.length >= TURNS && !found, solved = sealed || found;
  const turn = (at: number) => {
    if (open.includes(at) || spent || solved) return;
    const now = [...open, at];
    setOpen(now);
    if (FIFTEEN[at] === WANTED) seal(true);
    else if (now.length === TURNS) journal.add({ lesson: LESSON, scene: "empat-kali-buka", kind: "guess", ok: false, thought: `Membuka kartu ${now.join(", ")}`, truth: "Yang tengah membuang paling banyak kartu, apa pun isinya" });
  };
  const value = last === undefined ? 0 : FIFTEEN[last]!;
  useReply(`${open.join()}`);
  return (
    <Scene {...props} id="empat-kali-buka" title="Paling banyak empat kali buka" solved={solved} miss={spent}
      ask="Lima belas kartu ini juga urut dari kecil ke besar." todo={`Temukan kartu ${WANTED} dengan membuka paling banyak ${TURNS} kartu.`}
      hints={["Kartu mana yang membuang paling banyak, apa pun isinya?", "Mulai dari kartu 7. Lalu ambil yang tengah dari sisanya."]}
      action={solved ? undefined : <ActionButton variant={spent ? undefined : "quiet"} disabled={!open.length} onClick={() => setOpen([])}>Tutup semua lagi</ActionButton>}
      say={<><Goals list={[[`Kartu ${WANTED} terbuka`, solved], [`Paling banyak ${TURNS} kali buka`, solved]]} />
        {solved ? halved(open) ? <p><b>Ketemu.</b> Membuka yang tengah membuang paling banyak kartu, apa pun isinya.</p>
          : <p><b>Ketemu,</b> kali ini {open.every((at, i) => at === FIFTEEN.length - 1 - i) ? "karena kartunya dekat ujung" : "karena beruntung"}. Membuka yang tengah selalu cukup {TURNS} kali, di mana pun kartunya.</p>
          : spent ? <p>Empat kali buka, belum ketemu. Tutup lagi, lalu buka yang tengah dari kartu yang masih mungkin.</p>
          : last !== undefined && <p>{value} lebih {value < WANTED ? "kecil" : "besar"} dari {WANTED}, jadi carinya di {value < WANTED ? "kanan" : "kiri"}.</p>}</>}>
      <Pane className="case" label="Yang dicari"><p className={css.wanted}>Dicari <b>{WANTED}</b></p><p className={css.count}>Dibuka <b>{open.length}</b> dari {TURNS}</p></Pane>
      <Pane className="desk" label="Lima belas kartu"><div data-machine="" className={css.table}><Cards label="Lima belas kartu" places cards={FIFTEEN.map((value, i) => ({ value, closed: !open.includes(i), is: i === last ? "here" : undefined }))}
        onPick={turn} name={(at) => (open.includes(at) ? `Kartu ${at} berisi ${FIFTEEN[at]}` : `Buka kartu ${at}`)} off={(at) => open.includes(at) || spent || solved} /></div></Pane>
    </Scene>
  );
}

const SearchTheory = (props: SceneProps) => <ReadTheory {...props} then="Isi fungsinya" />;

const RETURNS: Fill[] = [{ code: "return -1;" }, { code: "if (daftar[i] === dicari) { return daftar[i]; }" }, { code: "if (daftar[i] === dicari) { return i; }" }];
const findIt: Judge = (code) => {
  const [five, nine] = shownBy(code), whole = RETURNS.filter((one) => code.includes(`  ${one.code}`)).length === 2;
  return {
    goals: [["Mencari 5 menghasilkan 2", five === "2"], ["Mencari 9 menghasilkan -1", nine === "-1"]],
    // Outside the loop there is no i, and the machine says so itself.
    wrong: trace(code).error ? undefined : !whole ? "Masih ada tempat yang kosong."
      : five === "-1" ? "Fungsinya menyerah sesudah melihat satu isi. Taruh -1 sesudah loop."
      : five === "5" ? "5 itu isinya. Yang diminta indeksnya." : `Layar menampilkan ${five}, lalu ${nine}. Harusnya 2, lalu -1.`,
    ...(five === "-1" && { belief: ["Kalau kartu ini bukan yang dicari, berarti tidak ada", "Baru pasti tidak ada sesudah semua isi dilihat"] }),
  };
};
const FindOrGiveUp = (props: SceneProps) => (
  <FillIt {...props} id="satu-per-satu" title="Ketemu, atau -1" file="cari.js" fills={RETURNS} judge={findIt} empty="tempat kosong" label="Baris yang bisa dipakai"
    lines={["function cari(daftar, dicari) {", "  for (let i = 0; i < daftar.length; i++) {", 2, "  }", 1, "}", "console.log(cari([8, 3, 5], 5));", "console.log(cari([8, 3, 5], 9));"]}
    ask="Fungsi cari melihat isi daftar dengan [loop]. Kalau ketemu, ia mengembalikan indeksnya. Kalau semua sudah dilihat dan tidak ada, -1." todo="Isi dua tempat kosong supaya layar menampilkan 2, lalu -1."
    hints={["Kapan kita yakin angkanya tidak ada: sesudah satu isi, atau sesudah semuanya?", "Yang diminta indeksnya, bukan isinya."]}
    done={<p><b>Pas.</b> -1 baru dikembalikan sesudah loop-nya selesai, waktu semua isi sudah dilihat.</p>} />
);

const HALF = { code: "function setengah(angka) {\n  return (angka - angka % 2) / 2;\n}", says: "setengah(angka) membagi dua, dan membuang angka di belakang koma. setengah(7) itu 3." }, READY = { before: HALF.code };
/** How often the loop went round for one call, counted from what really ran. */
const rounds = (code: string, call: string) => {
  const looked = (text: string) => trace(text, {}, READY).steps.filter(({ check }) => check?.result && check.text.replace(/\s/g, "") === "kiri<=kanan").length;
  return looked(`${code}\n${call};`) - looked(code);
};
const SORTED = [3, 8, 12, 17, 25, 31, 36], HALVE = "function belah(daftar, dicari) {\n  let kiri = 0;\n  let kanan = daftar.length - 1;\n  while (kiri <= kanan) {\n    let tengah = setengah(kiri + kanan);\n    if (daftar[tengah] === dicari) { return tengah; }\n    if (daftar[tengah] > dicari) { kanan = tengah - 1; }\n    \n  }\n  return -1;\n}\nconsole.log(belah([3, 8, 12, 17, 25, 31, 36], 31));";
const halve: Judge = (code) => {
  const error = trace(code, {}, READY).error, shown = lastOf(code, {}, READY), call = (wanted: number) => `belah([${SORTED.join(", ")}], ${wanted})`, right = shown === "5";
  const tries = [...SORTED.map((one, i): [number, number] => [one, i]), [1, -1], [20, -1], [99, -1]] as [number, number][], off = right ? tries.find(([wanted, at]) => valueOf(code, call(wanted), {}, READY) !== at) : undefined, all = right && !off;
  const looks = all ? SORTED.map((one): [number, number] => [one, rounds(code, call(one))]) : [], slow = looks.find(([, count]) => count > 3), own = added(code, HALVE), left = putInto(own, "kiri");
  const stuck = off && trace(`${code}\n${call(off[0])};`, {}, READY).error?.endless, stays = left.includes("tengah");
  return {
    goals: [["Layar menampilkan 5", right], ["Semua kartu ketemu", all], ["Paling banyak 3 kartu dilihat", all && !slow && looks.every(([, count]) => count > 0)]],
    wrong: error && !error.endless ? undefined
      : error ? !left.length && !putInto(own, "kanan").length ? "Programnya tidak berhenti. Yang tengah terlalu kecil, tapi belum ada yang dibuang." : stays ? "Programnya tidak berhenti. Kartu tengah masih ikut, padahal sudah dilihat." : "Programnya tidak berhenti. Lihat kiri dan kanan di tiap iterasi."
      : off && stuck ? `${stays ? "Kartu tengah masih ikut, padahal sudah dilihat. " : ""}Waktu mencari ${off[0]}, programnya tidak berhenti.`
      : off ? `Mencari 31 sudah benar. Tapi waktu mencari ${off[0]}, hasilnya ${valueOf(code, call(off[0]), {}, READY)}, bukan ${off[1]}.`
      : slow ? left.some((one) => one === "kiri+1") ? "Ketemu, tapi tiap iterasi cuma membuang satu kartu. Buang semua yang ada di kiri tengah, dan tengahnya juga." : `Ketemu, tapi waktu mencari ${slow[0]}, ada ${slow[1]} kartu yang dilihat.`
      : putInto(own, "kanan").length ? `Layar menampilkan ${shown}. Yang dibuang malah bagian kanan, padahal 31 ada di sana.`
      : `Layar menampilkan ${shown ?? "baris kosong"}. Mencari 31 harusnya menghasilkan 5. Lihat kiri dan kanan di tiap iterasi.`,
  };
};
const DropTheLeft = (props: SceneProps) => (
  <WriteIt {...props} broken id="buang-kiri" title="Buang yang kiri" file="belah.js" start={HALVE} judge={halve} ready={HALF} view={{ bare: true, marks: { daftar: ["kiri", "tengah", "kanan"] } }}
    words={["if ( )", { label: "daftar[tengah]", put: "daftar[tengah]" }]} signs={["<", ">", "=", { label: "+ 1", put: " + 1" }, { label: "- 1", put: " - 1" }, ";"]}
    ask="Kalau yang tengah terlalu besar, bagian kanan sudah dibuang. Yang belum: kalau yang tengah terlalu kecil." todo="Tulis satu baris yang membuang bagian kiri."
    hints={["Lihat baris yang membuang bagian kanan. Yang ini kebalikannya.", "Kartu tengah sudah dilihat, jadi kiri mulai dari sesudahnya.", "if (daftar[tengah] < dicari) { kiri = tengah + 1; }"]}
    done={<p><b>Ketemu di indeks 5.</b> Dari 7 kartu, cuma 2 yang dilihat.</p>} />
);

const GUESS = "function tebak(rahasia) {\n  let kiri = 1;\n  let kanan = 100;\n  let kali = 0;\n  while (kiri <= kanan) {\n    let tengah = setengah(kiri + kanan);\n    kali = kali + 1;\n    \n  }\n}\nconsole.log(tebak(71));", HUNDRED = Array.from({ length: 100 }, (_, i) => i + 1);
/** The guesses for one secret number: how often it really guessed, whether that number was among them, and whether it stopped because the guess was right. */
function played(code: string, secret: number) {
  const { steps, error } = trace(`${code}\ntebak(${secret});`, {}, READY), last = [...steps].reverse().find(({ calls }) => calls.at(-1)?.name === "tebak"), call = last?.calls.at(-1), said = call?.gives?.value;
  // The program calls it by itself as well, so only what came after the last time it was entered counts.
  let from = 0;
  steps.forEach(({ calls }, i) => { if (calls.length === 2 && steps[i - 1]?.calls.length === 1) from = i; });
  const mine = steps.slice(from), seen = mine.some(({ calls }) => calls.at(-1)?.name === "tebak" && calls.at(-1)!.holds.some(({ name, value }) => name === "tengah" && value === secret));
  const count = mine.filter(({ check }) => check?.result && check.text.replace(/\s/g, "") === "kiri<=kanan").length;
  return { said, count, seen, endless: !!error?.endless, ok: !error && said === count && call?.holds.some(({ name, value }) => name === "tengah" && value === secret) };
}
const guessing: Judge = (code) => {
  // Asked again on every render for the names of the goals, so an empty program must not try a hundred numbers.
  const error = code ? trace(code, {}, READY).error : undefined, shown = code ? lastOf(code, {}, READY) : undefined, first = code && !error ? played(code, WANTED) : undefined, hit = !!first?.ok && shown === String(first.count);
  // The first number that goes wrong is enough. Trying the others as well would only keep a phone busy.
  let most = 0;
  const miss = hit ? HUNDRED.find((one) => { const { ok, count } = played(code, one); most = Math.max(most, count); return !ok; }) : undefined, all = hit && miss === undefined, few = all && most <= 7;
  const own = added(code, GUESS), left = putInto(own, "kiri"), right = putInto(own, "kanan"), gives = /\breturn\b/.test(own), stays = left.includes("tengah"), swapped = /tengah\s*<\s*rahasia\s*\)\s*\{\s*kanan\b|tengah\s*>\s*rahasia\s*\)\s*\{\s*kiri\b/.test(own), other = miss === undefined ? undefined : played(code, miss);
  return {
    goals: [["Angka 71 ketemu", hit], ["Semua angka 1 sampai 100 ketemu", all], ["Paling banyak 7 kali tebak", few]],
    wrong: error && !error.endless ? undefined
      : error ? !left.length && !right.length ? "Programnya menebak 50 terus. Kasih tahu apa yang harus dibuang." : !gives ? "Waktu tebakannya pas, tidak ada yang menghentikan loop-nya."
        : !left.length || !right.length ? `Programnya tidak berhenti. ${left.length ? "kanan" : "kiri"} belum pernah digeser.` : stays ? "Tebakan yang sama diulang terus. Tengah sudah ditebak, jadi buang juga." : "Programnya tidak berhenti. Lihat kiri dan kanan sesudah tiap tebakan."
      : shown === "71" ? "71 itu angkanya. Yang diminta berapa kali menebak."
      : swapped ? "Yang dibuang bagian yang salah. Terlalu kecil berarti carinya di atas tengah."
      : other ? other.endless ? `Benar untuk 71, tapi kalau angkanya ${miss}, tebakan yang sama diulang terus.${stays ? " Tengah sudah ditebak, jadi buang juga." : ""}`
        : other.said === other.count ? `Benar untuk 71, tapi kalau angkanya ${miss}, fungsinya berhenti sebelum tebakannya pas.` : other.said === undefined && !other.seen ? `Benar untuk 71, tapi kalau angkanya ${miss}, loop-nya selesai sebelum ${miss} ditebak. Lihat kiri dan kanan sesudah tiap tebakan.`
        : `Benar untuk 71, tapi kalau angkanya ${miss}, hasilnya ${other.said ?? "undefined"}, padahal menebaknya ${other.count} kali. Kembalikan kali.`
      : all ? left.includes("kiri+1") && right.includes("kanan-1") ? "Ketemu, tapi terlalu lama. Buang semua yang tidak mungkin sekaligus." : `Ketemu, tapi ada angka yang butuh ${most} kali tebak.`
      : first && first.said !== undefined && first.said !== first.count ? `Layar menampilkan ${shown}, padahal programnya menebak ${first.count} kali.`
      : first?.said !== undefined ? "Fungsinya selesai sebelum tebakannya pas. Kembalikan kali cuma kalau tengah sama dengan rahasia."
      : first?.seen ? "71 sudah ditebak, tapi fungsinya belum mengembalikan apa-apa. Waktu tebakannya pas, tulis return kali;"
      : "Layar menampilkan undefined. Loop-nya selesai sebelum 71 ditebak. Lihat kiri dan kanan sesudah tiap tebakan.",
  };
};
const GuessTheNumber = (props: SceneProps) => (
  <WriteIt {...props} broken id="tebak-angka" title="Tebak angka Moci" file="tebak.js" start={GUESS} judge={guessing} ready={HALF} view={{ bare: true }}
    words={["if ( )", "else", "return"]} signs={["===", "<", ">", "=", { label: "+ 1", put: " + 1" }, { label: "- 1", put: " - 1" }, ";"]}
    ask="Moci menyimpan satu angka dari 1 sampai 100. Program selalu menebak yang tengah, lalu tahu tebakannya terlalu kecil, terlalu besar, atau pas." todo="Lengkapi isi loop-nya: kalau pas, kembalikan isi variabel kali. Kalau belum, buang bagian yang tidak mungkin."
    hints={["Ada tiga kemungkinan: pas, terlalu kecil, terlalu besar. Satu if untuk tiap kemungkinan.", "Terlalu kecil? Semua sampai tengah tidak mungkin, jadi kiri = tengah + 1.", "if (tengah === rahasia) { return kali; } lalu dua if lain untuk kiri dan kanan."]}
    done={<p><b>Paling banyak 7 kali, untuk angka mana pun.</b> Kalau ditebak satu per satu dari 1, angka 100 butuh seratus kali.</p>} />
);

const SearchRecall = (props: SceneProps) => <Recall {...props} asked={searchQuestions} />;

export const scenes = [MiddleCard, FourTurns, SearchTheory, FindOrGiveUp, DropTheLeft, GuessTheNumber, SearchRecall];
export { searchCards as theory } from "./teori-mencari";
