import { useState } from "react";
import { namesIn } from "../toys/run";
import { Recall } from "./Ingat";
import { type Judge, lastOf, WriteIt } from "./Jalankan";
import { GuessIt, TuneIt } from "./Latih";
import type { SceneProps } from "./Scene";
import { bare, idle, startOf, unlike } from "./sebab";
import { ReadTheory } from "./Teori";
import { joinQuestions } from "./teori-gabung-syarat";

const MayPlay = (props: SceneProps) => (
  <GuessIt {...props} id="boleh-main" title="PR sudah, kamar belum" file="main.js" code={"let pr = true;\nlet rapi = false;\nconsole.log(pr && rapi);"}
    ask="PR Raka sudah selesai, tapi kamarnya belum rapi. Tanda && artinya “dan”. Hasilnya true cuma kalau kedua sisinya true." todo="Tebak yang muncul di layar."
    guesses={[
      { text: "true", no: "PR-nya memang selesai, tapi rapi masih false. Untuk &&, dua-duanya harus true.", belief: ["Satu syarat yang terpenuhi sudah cukup", "Untuk &&, semua syarat harus true"] },
      { text: "false" },
      { text: "true false", no: "Dua nilai itu digabung jadi satu jawaban.", belief: ["Kedua nilainya ditampilkan", "&& menggabungkannya jadi satu true atau false"] },
    ]}
    done={<p><b>Pas.</b> Satu syarat belum terpenuhi, jadi hasilnya false.</p>} />
);

const WAYS = ["tunai", "kupon"] as const;
function CashOrCoupon(props: SceneProps) {
  const [has, give] = useState({ tunai: true, kupon: true }), left = WAYS.filter((one) => has[one]);
  const judge: Judge = (code) => ({
    goals: [["Layar menampilkan false", lastOf(code) === "false"]],
    wrong: left.length === 2 ? "Masih true. Punya dua-duanya juga boleh." : `Masih true, karena ${left[0]} masih true. Satu sisi sudah cukup.`,
  });
  return (
    <TuneIt {...props} id="tunai-kupon" title="Tunai atau kupon" file="bayar.js" code={`let tunai = ${has.tunai};\nlet kupon = ${has.kupon};\nconsole.log(tunai || kupon);`} judge={judge} label="Isi variabel"
      knobs={WAYS.map((one) => ({ id: one, text: `Ganti ${one} jadi ${!has[one]}`, turn: () => give({ ...has, [one]: !has[one] }) }))}
      ask="Es teh bisa dibayar dengan uang tunai atau kupon. Tanda || artinya “atau”. Hasilnya true kalau paling sedikit satu sisinya true." todo="Ubah isinya sampai layar menampilkan false, lalu jalankan."
      hints={["Selama masih ada satu sisi yang true, hasilnya true."]}
      done={<p><b>Tidak bisa bayar.</b> Hasilnya false cuma kalau dua-duanya false.</p>} />
  );
}

const JoinTheory = (props: SceneProps) => <ReadTheory {...props} then="Pilih barisnya" />;

const RULES: { line: string; no: string; belief?: [string, string] }[] = [
  { line: "console.log(nenek && basah);", no: "Ini mengizinkan Moci justru waktu lantainya basah. Yang diminta kebalikan dari basah." },
  { line: "console.log(nenek && !basah);", no: "" },
  { line: "console.log(nenek || !basah);", no: "Hasil yang ini true, tapi waktu lantainya basah Moci juga boleh masuk. Aturannya memakai “dan”.", belief: ["Benar untuk satu keadaan berarti aturannya benar", "Coba semua keadaan, juga waktu salah satu syaratnya gagal"] },
  { line: "console.log(!nenek && !basah);", no: "!nenek berarti Nenek tidak ada. Padahal Nenek harus ada." },
];
/** Two of the four are right for the case that is written down, or nearly, so all four cases are tried. */
function IntoTheKitchen(props: SceneProps) {
  const [picked, pick] = useState<number | null>(null), rule = picked === null ? undefined : RULES[picked]!;
  const judge: Judge = (code) => {
    const at = (nenek: boolean, basah: boolean) => lastOf(code, { nenek, basah });
    return { goals: [["Nenek ada, lantai kering: true", at(true, false) === "true"], ["Nenek ada, lantai basah: false", at(true, true) === "false"], ["Nenek pergi: false", at(false, false) === "false" && at(false, true) === "false"]],
      wrong: rule?.no, ...(rule?.belief && { belief: rule.belief }) };
  };
  return (
    <TuneIt {...props} id="dapur-nenek" title="Moci ke dapur" file="dapur.js" ready={!!rule} code={`let nenek = true;\nlet basah = false;\n${rule?.line ?? "// pilih baris 3"}`} judge={judge} label="Isi baris 3"
      knobs={RULES.map(({ line }, i) => ({ id: line, text: <code>{line}</code>, on: picked === i, turn: () => pick(i) }))}
      ask="Moci boleh masuk dapur kalau Nenek ada dan lantainya tidak basah. nenek berisi true kalau Nenek ada, dan basah berisi true kalau lantainya basah." todo="Pilih baris 3 yang cocok dengan aturan itu, lalu jalankan."
      hints={["Aturannya memakai kata “dan”, jadi dua-duanya harus terpenuhi.", "Isi basah harus dibalik dulu."]}
      done={<p><b>Cocok.</b> !basah berarti lantainya tidak basah, dan && meminta Nenek juga ada.</p>} />
  );
}

const height: Judge = (code) => {
  const at = (tinggi: number) => lastOf(code, { tinggi }), shown = lastOf(code), may = [110, 120, 150].every((one) => at(one) === "true"), low = at(100), high = at(170), unused = idle(code, "tinggi"), edge = [110, 150].find((one) => at(one) !== "true");
  return {
    goals: [["110, 120 dan 150 boleh naik", may], ["100 tidak boleh", low === "false"], ["170 tidak boleh", high === "false"]],
    wrong: shown === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : shown !== "true" ? `Layar menampilkan ${shown}, harusnya true.`
      : unused ? "Hasilnya selalu true, karena tinggi belum dipakai. Bandingkan tinggi dengan 110 dan dengan 150."
      : low === undefined || high === undefined ? `Kalau tingginya ${low === undefined ? 100 : 170}, layarnya kosong. Harusnya false.`
      : low === "true" && high === "true" ? "100 dan 170 ikut boleh naik. Dua syaratnya harus terpenuhi bersamaan, jadi pakai &&, dan tulis tinggi di kedua perbandingannya."
      : high === "true" ? "170 ikut boleh naik. Batas atasnya belum dicek dengan benar."
      : low === "true" ? "100 ikut boleh naik. Batas bawahnya belum dicek dengan benar."
      : /[<>](?!=)/.test(bare(code)) ? "Yang tingginya pas di batas belum boleh naik. Cek tanda >= dan <=." : `Yang tingginya ${edge} belum boleh naik. Batasnya 110 sampai 150, dan dua-duanya ikut boleh.`,
    ...(!unused && low === "true" && high === "true" && { belief: ["“110 sampai 150” bisa ditulis dengan ||, atau disingkat 110 <= tinggi <= 150", "Dua perbandingan lengkap, digabung dengan &&"] }),
  };
};
const LittleTrain = (props: SceneProps) => (
  <WriteIt {...props} id="kereta-mini" title="Kereta mini" file="kereta.js" start={"let tinggi = 120;\n"} judge={height} words={["console.log( )"]} signs={["<", "<=", ">", ">=", "&&", "||", ";"]}
    ask="Kereta mini cuma untuk tinggi 110 sampai 150. Yang tingginya pas 110 atau pas 150 juga boleh naik." todo="Tulis satu baris yang menampilkan true kalau tingginya boleh naik, dan false kalau tidak."
    hints={["Ada dua syarat: paling sedikit 110, dan paling banyak 150.", "Tulis tinggi dua kali, satu untuk tiap syarat.", "console.log(tinggi >= 110 && tinggi <= 150);"]}
    done={<p><b>Aman.</b> Dua batas, dan dua-duanya harus terpenuhi.</p>} />
);

const DAYS: [hari: string, pr: boolean, want: string][] = [["Sabtu", true, "true"], ["Minggu", true, "true"], ["Senin", true, "false"], ["Sabtu", false, "false"], ["Minggu", false, "false"]];
/** A day that stands beside && or || by itself, without a comparison of its own. */
const aloneIn = (code: string) => (code.match(/(?:\|\||&&)\s*["'](Sabtu|Minggu)["'](?!\s*===)/) ?? code.match(/(?<!===\s*)["'](Sabtu|Minggu)["']\s*(?:\|\||&&)/))?.[1];
const film: Judge = (code) => {
  const names = namesIn(code), both = names.includes("hari") && names.includes("pr"), seen = DAYS.map(([hari, pr]) => lastOf(code, { hari, pr })), [sat, sun, mon, satLate, sunLate] = seen;
  const off = DAYS.findIndex(([, , want], i) => seen[i] !== want), short = mon === "Minggu";
  const text = bare(code), alone = aloneIn(code), start = both ? unlike(["pr", startOf(code, "pr"), true], ["hari", startOf(code, "hari"), "Sabtu"]) : undefined, mixed = text.includes("&&") && text.includes("||") && !/\bif\b/.test(text);
  // One of the two days asks for the homework and the other does not: && took only its own side.
  const loose = mixed && !alone && mon === "false" && sat === "true" && sun === "true" && satLate !== sunLate;
  return {
    goals: [["hari Sabtu, pr true", both && !start], ["Sabtu, Minggu: true", both && sat === "true" && sun === "true"], ["Senin: false", both && mon === "false"], ["PR belum selesai: false", both && satLate === "false" && sunLate === "false"]],
    wrong: !both ? "Namanya harus hari dan pr, dibuat dengan let."
      : lastOf(code) === undefined ? "Belum ada yang ditampilkan. Tambahkan console.log."
      : mon === "Senin" ? "Kalau harinya Senin, layar menampilkan Senin. Bandingkan hari dengan Sabtu dan Minggu, pakai ===."
      : short ? "Kalau harinya Senin, layar malah menampilkan Minggu. Tulis perbandingan yang lengkap di kedua sisi ||."
      : loose ? `Tanpa PR pun masih boleh di hari ${satLate === "true" ? "Sabtu" : "Minggu"}. Bungkus dua pilihan harinya dengan ( ), supaya && berlaku untuk keduanya.`
      : idle(code, "hari") ? "Variabel hari belum dipakai. Bandingkan isinya dengan Sabtu dan Minggu."
      : seen.every((one) => one === "false") ? /\bhari\s*===[^|]*&&[^|]*\bhari\s*===/.test(text) ? "Harinya tidak bisa Sabtu dan Minggu sekaligus. Untuk harinya pakai ||." : /\bpr\s*===\s*["']/.test(code) ? "Di program ini pr dibandingkan dengan teks. Isi pr itu true tanpa tanda kutip, jadi cukup tulis pr."
        : (code.match(/["']Sabtu["']/g)?.length ?? 0) > 1 ? "Hari Sabtu dengan PR selesai hasilnya masih false. Harusnya true." : "Hari Sabtu dengan PR selesai hasilnya masih false. Cek tulisan harinya, termasuk huruf besarnya."
      : mon === "true" ? alone ? `Hari Senin ikut boleh, karena "${alone}" belum dibandingkan dengan apa pun. Tulis hari === lagi di depannya.`
        : !/\bhari\s*===|===\s*hari\b/.test(text) ? "Hari Senin ikut boleh. Bandingkan hari dengan Sabtu dan Minggu, pakai ===."
        : /\|\|\s*\(?\s*pr\b|\bpr\s*\)?\s*\|\|/.test(text) ? "Hari Senin ikut boleh. Harinya wajib dicek juga, jadi gabungkan dengan &&." : "Hari Senin ikut boleh. Yang boleh cuma Sabtu dan Minggu."
      : sat === "true" && sun === "false" ? alone ? "Hari Minggu belum boleh. Tulis perbandingan yang lengkap di kedua sisi ||, masing-masing dengan hari ===."
        : /["']Minggu["']/.test(code) ? "Hari Minggu dengan PR selesai hasilnya masih false. Harusnya true." : /minggu/i.test(code) ? "Hari Minggu belum boleh. Tulisannya harus Minggu, dengan M besar." : "Hari Minggu belum dihitung. Tambahkan dengan ||."
      : satLate === "true" && idle(code, "pr") ? "Tanpa PR pun masih boleh. PR-nya wajib, jadi gabungkan dengan &&."
      : off >= 0 ? `Untuk hari ${DAYS[off]![0]} dengan PR ${DAYS[off]![1] ? "selesai" : "belum selesai"}, hasilnya ${seen[off] ?? "kosong"}. Harusnya ${DAYS[off]![2]}.`
      : start ? `Aturannya sudah benar, tapi ${start}` : undefined,
    ...(both && (short ? { belief: ["Perbandingannya cukup ditulis sekali", "Tiap sisi || butuh perbandingan yang lengkap"] as [string, string] }
      : loose && { belief: ["&& dan || dikerjakan sesuai maksud kalimatnya", "( ) menentukan mana yang digabung dulu"] as [string, string] })),
  };
};
const MovieNight = (props: SceneProps) => (
  <WriteIt {...props} id="nonton-dini" title="Dini mau nonton" file="nonton.js" start="" judge={film} words={["let", "true", "false", "console.log( )"]} signs={["( )", '""', "=", "===", "&&", "||", ";"]}
    ask="Dini boleh nonton Sabtu atau Minggu, asal PR-nya sudah selesai." todo={'Buat hari berisi "Sabtu" dan pr berisi true. Tampilkan true kalau Dini boleh nonton, false kalau tidak.'}
    hints={['Harinya punya dua pilihan: hari === "Sabtu" || hari === "Minggu".', "Bungkus dua pilihan hari itu dengan ( ).", "PR-nya wajib, jadi pr && di depan kurungnya."]}
    done={<p><b>Aturannya lengkap.</b> Harinya boleh salah satu, tapi PR-nya wajib.</p>} />
);

const JoinRecall = (props: SceneProps) => <Recall {...props} asked={joinQuestions} />;

export const scenes = [MayPlay, CashOrCoupon, JoinTheory, IntoTheKitchen, LittleTrain, MovieNight, JoinRecall];
export { joinCards as theory } from "./teori-gabung-syarat";
