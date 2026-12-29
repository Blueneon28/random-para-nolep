/** The pieces of code a lesson can offer as buttons, and where the cursor goes with them. */

/** What a button puts in, and how far back the cursor goes to stand where something is still missing. */
export type Key = { put: string; back?: number; label: string; /** How a screen reader says a sign. */ said?: string };
const BLOCK = "{\n  \n}";
/** `back` counted from the text itself: the cursor lands where ¦ stands, a sign no program has. */
const piece = (label: string, text: string, said?: string): Key => ({ label, put: text.replace("¦", ""), back: text.includes("¦") ? text.length - text.indexOf("¦") - 1 : 0, ...(said && { said }) });

const LIST: Key[] = [
  piece("let", "let "), piece("const", "const "), piece("console.log( )", "console.log(¦);"),
  piece("true", "true"), piece("false", "false"), piece("undefined", "undefined"), piece("null", "null"),
  piece("Number( )", "Number(¦)"), piece("String( )", "String(¦)"),
  piece("if ( )", `if (¦) ${BLOCK}`), piece("else if ( )", ` else if (¦) ${BLOCK}`), piece("else", " else {\n  ¦\n}"),
  piece("while ( )", `while (¦) ${BLOCK}`), piece("for ( )", `for (let i = 0; i < ¦; i++) ${BLOCK}`), piece("break", "break;"),
  piece("function ( )", `function ¦() ${BLOCK}`), piece("return", "return ¦;"),
  piece(".length", ".length"), piece(".push( )", ".push(¦);"), piece(".pop( )", ".pop()"),
  piece("=", " = ", "sama dengan"), piece("+", " + ", "tambah"), piece("-", " - ", "kurang"), piece("*", " * ", "kali"), piece("/", " / ", "bagi"), piece("%", " % ", "sisa bagi"),
  piece("===", " === ", "sama persis dengan"), piece("!==", " !== ", "tidak sama dengan"), piece("<", " < ", "kurang dari"), piece(">", " > ", "lebih dari"), piece("<=", " <= ", "kurang dari atau sama dengan"), piece(">=", " >= ", "lebih dari atau sama dengan"),
  piece("&&", " && ", "dan"), piece("||", " || ", "atau"), piece("!", "!", "bukan"), piece("++", "++", "tambah satu"), piece("--", "--", "kurang satu"), piece("+=", " += ", "tambahkan ke isinya"), piece("-=", " -= ", "kurangi isinya"),
  piece(";", ";", "titik koma"), piece(",", ", ", "koma"), piece(".", ".", "titik"), piece(":", ": ", "titik dua"),
  piece("( )", "(¦)", "kurung"), piece("[ ]", "[¦]", "kurung siku"), piece("{ }", "{¦}", "kurung kurawal"), piece("{", " {", "buka kurung kurawal"), piece("}", "}", "tutup kurung kurawal"),
  piece('""', '"¦"', "tanda kutip"), piece('" "', '" "', "teks berisi satu spasi"),
];
/** What a screen reader says for a sign, in English. Kept here, since "kurang" or "kali" by itself means something else in a lesson. */
export const SAID_EN: Record<string, string> = {
  "sama dengan": "equals", tambah: "plus", kurang: "minus", kali: "times", bagi: "divided by", "sisa bagi": "remainder",
  "sama persis dengan": "strictly equal to", "tidak sama dengan": "not equal to", "kurang dari": "less than", "lebih dari": "greater than", "kurang dari atau sama dengan": "less than or equal to", "lebih dari atau sama dengan": "greater than or equal to",
  dan: "and", atau: "or", bukan: "not", "tambah satu": "plus one", "kurang satu": "minus one", "tambahkan ke isinya": "add to its value", "kurangi isinya": "subtract from its value",
  "titik koma": "semicolon", koma: "comma", titik: "dot", "titik dua": "colon",
  kurung: "parentheses", "kurung siku": "square brackets", "kurung kurawal": "curly braces", "buka kurung kurawal": "opening brace", "tutup kurung kurawal": "closing brace",
  "tanda kutip": "quotes", "teks berisi satu spasi": "text with a single space",
};
/** Every label there is. */
export const labels = LIST.map((key) => key.label);
const PIECES = new Map(LIST.map((key) => [key.label, key]));
export type Piece = string | Key;
/** By its label, or as a piece of the lesson's own. */
export function keyOf(piece: Piece): Key {
  if (typeof piece !== "string") return piece;
  const key = PIECES.get(piece);
  if (!key) throw new Error(`No piece "${piece}" in toys/pieces.ts. Give { label, put, back } instead.`);
  return key;
}

/** What a press puts in at `at`, fitted to its line, and where the cursor stands after it. */
export function fit(code: string, at: number, { put, back = 0 }: Key): { text: string; cursor: number } {
  const before = code[at - 1] ?? "\n", indent = code.slice(code.lastIndexOf("\n", at - 1) + 1, at).match(/^ */)![0], tail = back ? put.slice(-back) : "";
  // Never two spaces in a row, and none at the start of a line.
  const head = (put.slice(0, put.length - back)), fresh = /\s/.test(before) && put !== "\n" ? head.trimStart() : head, deep = (text: string) => text.replaceAll("\n", `\n${indent}`);
  return { text: deep(fresh) + deep(tail), cursor: at + deep(fresh).length };
}
/** A new line. From inside brackets that only have to be closed it goes to the end of the line first, so the line stays whole. */
export function breakAt(code: string, at: number): { at: number; text: string } {
  const end = code.indexOf("\n", at) < 0 ? code.length : code.indexOf("\n", at), rest = code.slice(at, end), from = /^["\])]+;?$/.test(rest) ? end : at;
  const line = code.slice(code.lastIndexOf("\n", from - 1) + 1, from);
  return { at: from, text: `\n${line.match(/^ */)![0]}${/\{\s*$/.test(line) ? "  " : ""}` };
}
/** The next place where something is still to be written: between empty brackets, behind a closed text or bracket, on an empty line, or at the end of a line. From the last one it starts over, above the first line. */
export function nextGap(code: string, at: number): number {
  const stops = new Set<number>([0]);
  for (const { index } of code.matchAll(/\(\)|\[\]|\{\}|""|< ;/g)) stops.add(index + (code[index] === "<" ? 2 : 1));
  for (const { index } of code.matchAll(/(?<=function )\(/g)) stops.add(index);
  // A bracket in a text closes nothing, so texts are looked through.
  const bare = code.replace(/"[^"\n]*"/g, (text, index: number) => { stops.add(index + text.length); return "_".repeat(text.length); });
  // Nothing follows the bracket of a condition but its brace, nor the last one of console.log.
  for (const { index } of bare.matchAll(/[)\]](?! \{)/g)) if (!(bare[index + 1] === ";" && /^ *console\.log\(/.test(bare.slice(bare.lastIndexOf("\n", index) + 1)))) stops.add(index + 1);
  let end = 0;
  for (const line of code.split("\n")) { end += line.length; if (!line.trimEnd().endsWith("{")) stops.add(end); end++; }
  const all = [...stops].sort((a, b) => a - b);
  return all.find((one) => one > at) ?? all[0] ?? 0;
}
