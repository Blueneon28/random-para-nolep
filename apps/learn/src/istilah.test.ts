/** Technical words are introduced once, in order, and used by that name from then on. The list is lib/istilah.ts. */
import { expect, test } from "bun:test";
import { Glob } from "bun";
import { renderToStaticMarkup } from "react-dom/server";
import { tell } from "./Istilah";
import { MARK, parts, terms } from "./lib/istilah";

/** Words a part may keep, and why. */
const ALLOWED: Record<string, string> = {
  "periksa-ai permintaan": "what Bu Sri asks for, not a request to a server",
  "bengkel penjaga": "a cat that guards the shop, in the photo's description",
  "periksa-ai permintaannya": "what Bu Sri asks for, not a request to a server",
};
/** In a quiz these also mean the quiz itself, so in the web lessons they are left alone. */
const QUIZ = ["pertanyaan", "pertanyaannya", "bertanya", "jawaban", "jawabannya", "menjawab", "balasan"];
/** Two everyday words a web lesson puts on the list. A computer lesson shows both as well, so whoever comes from there knows them. */
const SHOWN: Record<string, string> = { file: "folder-hp", folder: "folder-hp" };
/** Files of a web lesson besides `<id>.tsx` and its theory. */
const ALSO: Record<string, string[]> = { variabel: ["variabel.tsx", "teori-variabel.tsx"], "pecah-masalah": ["pecah-masalah.tsx", "teori-pecah-masalah.tsx"], mencari: ["mencari.tsx", "teori-mencari.tsx"], mengurutkan: ["mengurutkan.tsx", "teori-mengurutkan.tsx"], "hitung-langkah": ["hitung-langkah.tsx", "teori-hitung-langkah.tsx"], array: ["array.tsx", "teori-array.tsx"], objek: ["objek.tsx", "teori-objek.tsx"], referensi: ["referensi.tsx", "teori-referensi.tsx"], stack: ["stack.tsx", "teori-stack.tsx"], heap: ["heap.tsx", "teori-heap.tsx"], tipe: ["tipe.tsx", "teori-tipe.tsx", "Latih.tsx"], banding: ["banding.tsx", "teori-banding.tsx", "Latih.tsx"], "gabung-syarat": ["gabung-syarat.tsx", "teori-gabung-syarat.tsx", "Latih.tsx"], percabangan: ["percabangan.tsx", "teori-percabangan.tsx", "Latih.tsx"], "buat-fungsi": ["buat-fungsi.tsx", "teori-buat-fungsi.tsx", "Latih.tsx"], "masukan-hasil": ["masukan-hasil.tsx", "teori-masukan-hasil.tsx", "Latih.tsx"], lingkup: ["lingkup.tsx", "teori-lingkup.tsx", "Latih.tsx"], "jenis-error": ["jenis-error.tsx", "teori-jenis-error.tsx", "Latih.tsx"], commit: ["commit.tsx", "teori-commit.tsx"], riwayat: ["riwayat.tsx", "teori-riwayat.tsx"], branch: ["branch.tsx", "teori-branch.tsx"], merge: ["merge.tsx", "teori-merge.tsx"], konflik: ["konflik.tsx", "teori-konflik.tsx"], "baca-error": ["baca-error.tsx", "teori-baca-error.tsx", "Latih.tsx"], "uji-pinggir": ["uji-pinggir.tsx", "teori-uji-pinggir.tsx", "Latih.tsx"], github: ["github.tsx", "teori-github.tsx"], "pull-request": ["pull-request.tsx", "teori-pull-request.tsx"], "ulang-dalam": ["ulang-dalam.tsx", "teori-ulang-dalam.tsx", "Latih.tsx"], telusur: ["telusur.tsx", "teori-telusur.tsx", "Latih.tsx"], "ulang-syarat": ["ulang-syarat.tsx", "teori-ulang-syarat.tsx", "Latih.tsx"], isi: ["isi.tsx", "teori-isi.tsx"], struktur: ["struktur.tsx", "teori-struktur.tsx", "Bareng.tsx"], alamat: ["alamat.tsx", "teori-alamat.tsx"], jarak: ["jarak.tsx", "teori-jarak.tsx", "kucing.tsx"], layar: ["layar.tsx", "teori-layar.tsx"], "periksa-ai": ["ai.tsx", "teori-ai.tsx", "kasus-ai.ts"], online: ["online.tsx", "teori-online.tsx", "kasus-online.ts"], bengkel: ["bengkel.tsx", "kasus.ts", "kasus-ketik.ts"] };

/** What a learner can read in a source file: sentences in strings, and text between tags. */
export function wordsIn(source: string) {
  const code = source.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`])\/\/.*$/gm, "$1").replace(/^import .*$/gm, "")
    // A type of TypeScript is not a word for a learner.
    .replace(/(=>|:) boolean\b/g, "$1");
  const strings = [...code.matchAll(/"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g)].map((match) => match[1] ?? match[2] ?? match[3]!).filter((text) => /[a-z\]?!.] ?\S*[a-z]/i.test(text) && / |-nya/.test(text) && !/^[-\d\s.MLHVQCAZmlhvqcaz,()%a-z:]*$/.test(text.replace(/[A-Z]?[a-z]{4,}/g, "§")));
  const texts = [...code.matchAll(/(?<=[>}])([^<>{}=;]+)(?=[<{])/g)].map((match) => match[1]!).filter((text) => /[a-z]{3}/i.test(text));
  return [...strings, ...texts];
}
const has = (text: string, word: string) => new RegExp(`(?<![\\w.-])${word}(?![\\w])`, "i").test(text);
const read = (file: string) => Bun.file(`${import.meta.dir}/${file}`).text();

test("every word on the list says what it means, and where it gets its name", () => {
  for (const [name, term] of Object.entries(terms)) {
    // As it has to be written between the marks, or it could never be pressed.
    expect([name, `[${name}]`.replace(MARK, "")]).toEqual([name, ""]);
    expect([name, parts.some((part) => part.id === term.from) || term.from in ALSO]).toEqual([name, true]);
    expect(term.means.length).toBeGreaterThan(20);
    expect([name, term.instead.includes(name)]).toEqual([name, false]);
  }
});
test("code in brackets stays code, and an unknown word does not take the screen down", () => {
  const shown = (script: string) => renderToStaticMarkup(tell(script));
  for (const script of ["Isinya ada di nilai[letak].", "daftar[array][loop]", "Layar menampilkan [abc], harusnya 4."]) expect(shown(script)).toBe(script);
  expect(shown("Itu [array].")).toContain('data-istilah="array"');
});
test("every comic with sentences is on the list of parts", async () => {
  const general = ["Frame.tsx", "Props.tsx", "Portrait.tsx", "Cards.tsx", "Cases.tsx", "Recap.tsx", "Feedback.tsx", "draw.ts", "ramai/Crowd.tsx", "dasar/misi-hp-kotak.tsx"];
  const files = [...new Glob("**/*.{ts,tsx}").scanSync(`${import.meta.dir}/comic`)]
    // One for each computer lesson, which only names its scenes and its cases.
    .filter((file) => !general.includes(file) && !/^dasar\/[\w-]+\.ts$/.test(file)).sort();
  expect(files).toEqual(parts.map((part) => part.file).sort());
});
for (const [at, part] of parts.entries()) test(`words in ${part.id}`, async () => {
  const sentences = wordsIn(await read(`comic/${part.file}`)), wrong: string[] = [];
  const all = sentences.join("\n"), marked = new Set([...all.matchAll(MARK)].map((match) => match[1]!.toLowerCase()));
  for (const name of marked) if (!terms[name]) wrong.push(`[${name}] is not in lib/istilah.ts`);
  for (const [name, term] of Object.entries(terms)) {
    const from = parts.findIndex((one) => one.id === term.from), used = has(all, name);
    if (from < 0) continue;
    if (at < from && used) wrong.push(`"${name}" is used before ${term.from} explains it`);
    if (at === from && !marked.has(name)) wrong.push(`"${name}" gets its name here, so write [${name}]`);
    if (at > from && used && term.plain && !marked.has(name)) wrong.push(`"${name}" needs [${name}] the first time in this part`);
    if (at > from) for (const word of term.instead) for (const text of sentences) if (has(text, word) && !ALLOWED[`${part.id} ${word}`]) wrong.push(`"${word}" in "${text.trim().slice(0, 70)}", say ${name}`);
  }
  expect(wrong).toEqual([]);
});

/** Every lesson with what has to be passed before it, straight from the list of lessons. */
const needs = Object.fromEntries([...(await read("lessons/index.ts")).matchAll(/\{ id: "([\w-]+)", code: "[^"]+"[^\n]*?needs: \[([^\]]*)\]/g)].map((match) => [match[1]!, [...match[2]!.matchAll(/"([\w-]+)"/g)].map((one) => one[1]!)]));
const before = (id: string): string[] => [...new Set((needs[id] ?? []).flatMap((one) => [one, ...before(one)]))];
const guides = await read("lessons/briefing.ts");
test("every web lesson is checked", () => {
  expect(Object.keys(ALSO).sort()).toEqual(Object.keys(needs).filter((id) => !parts.some((part) => part.id.startsWith(`${id}/`))).sort());
});
// An address says nothing about its https, and a pull request is no request to a server.
for (const [id, files] of Object.entries(ALSO)) test(`words in ${id}`, async () => {
  const guide = guides.match(new RegExp(`\\n  "?${id}"?: \\{[\\s\\S]*?\\n  \\},`))?.[0] ?? "", sources = [guide, ...(await Promise.all(files.map((file) => read(`lessons/${file}`))))];
  const sentences = sources.flatMap(wordsIn), told = sentences.filter((text) => !/[{};=<>`]|\?\.|\w\.\w+\(|:\/\//.test(text)).map((text) => text.replace(/pull request/gi, "")), all = told.join("\n"), known = [...before(id), id], wrong: string[] = [];
  expect(guide.length).toBeGreaterThan(100);
  const marked = new Set([...[...sentences.join("\n").matchAll(MARK)].map((match) => match[1]!), ...[...sources.join("\n").matchAll(/<Istilah word="(\w+)"/g)].map((match) => match[1]!)].map((word) => word.toLowerCase()));
  for (const [name, term] of Object.entries(terms)) {
    const from = term.from.split("/")[0]!, used = has(all, name) || marked.has(name);
    if (used && !known.includes(from) && !known.includes(SHOWN[name] ?? from)) wrong.push(`"${name}" is used, but ${from} explains it and does not have to come first`);
    if (from === id && !marked.has(name)) wrong.push(`"${name}" gets its name here, so mark it once`);
    if (used && known.includes(from) && term.plain && !marked.has(name)) wrong.push(`"${name}" needs its everyday word once in this lesson`);
    if (from !== id && known.includes(from)) for (const word of term.instead) if (!QUIZ.includes(word) && !ALLOWED[`${id} ${word}`]) for (const text of told) if (has(text, word)) wrong.push(`"${word}" in "${text.trim().slice(0, 70)}", say ${name}`);
  }
  expect(wrong).toEqual([]);
});
