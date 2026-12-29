/** What a reply may say about a program: only what is found in the code, or shown on the screen. */
import { bi } from "../lib/lang";
import { result, trace, type Value } from "../toys/run";

/** The code without its texts and comments, where a name would only be a word. */
export const bare = (code: string) => code.replace(/\/\/.*|"[^"\n]*"|'[^'\n]*'/g, "");
/** Made, but used nowhere else in the program. */
export const idle = (code: string, name: string) => (bare(code).match(new RegExp(`\\b${name}\\b`, "g"))?.length ?? 0) === 1;
/** What stands on the screen, short enough for a reply. */
export const told = (shown: string[]) => shown.length ? `${shown.slice(0, 4).map((one) => one.trim() || bi("baris kosong", "blank line")).join(", ")}${shown.length > 4 ? bi(`, dan ${shown.length - 4} lagi`, `, and ${shown.length - 4} more`) : ""}` : bi("belum ada", "nothing yet");
/** What a name of the program itself starts with, also where that is worked out, such as 80 + 20. */
export const startOf = (code: string, name: string): Value => trace(code).steps.flatMap(({ calls }) => calls[0]!.holds).find((one) => one.name === name)?.value;
/** What is written inside the first loop, or nothing where there is none. */
export function inLoop(code: string) {
  const text = bare(code), from = text.search(/\b(?:for|while)\s*\(/);
  if (from < 0) return "";
  const end = (at: number, open: string, close: string) => { let deep = 0; for (; at < text.length; at++) if (text[at] === open) deep++; else if (text[at] === close && !--deep) break; return at; };
  const head = end(text.indexOf("(", from), "(", ")") + 1, rest = text.slice(head);
  return /^\s*\{/.test(rest) ? rest.slice(0, end(head, "{", "}") - head) : rest.split(";")[0]!;
}
/** The name a for loop counts with. */
export const counterOf = (code: string) => bare(code).match(/\bfor\s*\(\s*let\s+(\w+)/)?.[1];
/** One function of a program as it was written, so that a reply can look for a cause in the code and not guess it from the result. */
export function writtenAs(code: string, name: string): { params: string[]; body: string; /** Everything outside it. */ rest: string } | undefined {
  const text = code.replace(/\/\/.*$/gm, ""), head = new RegExp(`\\bfunction\\s+${name}\\s*\\(([^)]*)\\)\\s*\\{`).exec(text);
  if (!head) return;
  const start = head.index + head[0].length;
  let end = start, depth = 1;
  while (end < text.length && depth) { if (text[end] === "{") depth++; else if (text[end] === "}") depth--; end++; }
  return { params: head[1]!.split(",").map((one) => one.trim()).filter(Boolean), body: text.slice(start, depth ? end : end - 1), rest: text.slice(0, head.index) + text.slice(end) };
}
/** What each call of a function was sent, as the screen would show it. */
export const sentTo = (code: string, name: string) => result(code.replace(new RegExp(`\\bfunction\\s+${name}\\s*\\([^)]*\\)\\s*\\{`), `$& console.log(${['"#"', ...(writtenAs(code, name)?.params ?? [])].join(", ")});`)).printed.filter((one) => one.startsWith("# ")).map((one) => one.slice(2));
/** The half sentence for values that differ from the task, to follow what is right already. Nothing when they all fit. */
export function unlike(...values: [name: string, got: unknown, want: string | number | boolean][]) {
  const off = values.filter(([, got, want]) => got !== want), quoted = off.find(([, got, want]) => typeof got === "string" && typeof want !== "string");
  if (quoted) return bi(`"${quoted[1]}" pakai tanda kutip itu teks. Isi ${quoted[0]} harusnya ${quoted[2]}, tanpa tanda kutip.`, `"${quoted[1]}" in quotes is text. ${quoted[0]} should be ${quoted[2]}, without quotes.`);
  return off.length ? bi(`isi awalnya belum cocok. ${off.map(([name, , want], i) => `${name}${i ? "" : " harusnya"} ${typeof want === "string" ? `"${want}"` : want}`).join(", dan ")}.`, `the starting values don't match yet. ${off.map(([name, , want], i) => `${name}${i ? "" : " should be"} ${typeof want === "string" ? `"${want}"` : want}`).join(", and ")}.`) : undefined;
}
