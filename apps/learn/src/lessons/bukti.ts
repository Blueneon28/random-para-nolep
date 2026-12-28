import { type Body, parse, type Statement } from "../toys/parse";

/**
 * What a judge may look for before it names a cause. Two mistakes can end in the same number, so the number alone proves
 * nothing: a reply that says why has to have found it in the code.
 */

/** The lines someone wrote, without those that were there already. */
export const added = (code: string, start: string) => { const given = start.split("\n").map((line) => line.trim()); return code.split("\n").filter((line) => line.trim() && !given.includes(line.trim())).join("\n"); };
/** What is put into a name in this piece of code, without spaces: `tengah+1` for `kiri = tengah + 1;`. */
export const putInto = (piece: string, name: string) => [...piece.matchAll(new RegExp(`(?<![\\w\\]])${name.replace(/[[\]]/g, "\\$&")}\\s*=(?!=)\\s*([^;}]+)`, "g"))].map(([, value]) => value!.replace(/\s/g, ""));

const inner = (one: Statement): Body[] => one.kind === "if" ? [one.then, ...(one.other ? [one.other] : [])] : one.kind === "while" || one.kind === "for" || one.kind === "function" || one.kind === "block" ? [one.body] : [];
const some = (list: Statement[], is: (one: Statement, looped: boolean) => boolean, looped = false): boolean => list.some((one) => is(one, looped) || inner(one).some((body) => some(body.list, is, looped || one.kind === "while" || one.kind === "for")));
const read = (code: string) => { try { return parse(code).list; } catch { return []; } };
/** Whether a return stands inside a loop. */
export const returnsInLoop = (code: string) => some(read(code), (one, looped) => looped && one.kind === "return");
export const hasLoop = (code: string) => some(read(code), (one) => one.kind === "while" || one.kind === "for");
