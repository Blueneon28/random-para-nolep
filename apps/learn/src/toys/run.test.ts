import { expect, test } from "bun:test";
import { breakAt, fit, keyOf, labels, nextGap } from "./pieces";
import { DONT, RUNS, STOPS } from "./run.programs";
import { keysIn, namesIn, result, shown, trace, uses, valueOf } from "./run";

/** Runs in Node, which has the same JavaScript as Chrome. Prints values the way the lessons do, so only the program itself can differ. */
const REAL = `
const vm = require("node:vm"), plainKey = /^[\\p{L}_$][\\p{L}\\d_$]*$/u;
const show = (v, inside = []) => typeof v === "string" ? JSON.stringify(v) : typeof v === "function" ? "[Function: " + v.name + "]" : typeof v !== "object" || v === null ? String(v) : inside.includes(v) ? "..."
  : Array.isArray(v) ? "[" + Array.from(v, (one) => show(one, [...inside, v])).join(", ") + "]" : "{" + Object.entries(v).map(([k, one]) => (plainKey.test(k) ? k : JSON.stringify(k)) + ": " + show(one, [...inside, v])).join(", ") + "}";
let all = "";
process.stdin.on("data", (part) => { all += part; }).on("end", () => console.log(JSON.stringify(JSON.parse(all).map((code) => {
  const out = [];
  try { new vm.Script('"use strict";' + code, { filename: "kode.js" }).runInNewContext({ console: { log: (...some) => { out.push(some.map((v) => typeof v === "string" ? v : show(v)).join(" ")); } } }, { timeout: 2000 }); return { out }; }
  catch (e) {
    const calls = [...e.stack.matchAll(/^    at (?:(?:Object\\.)?([\\w.]+) \\()?kode\\.js:(\\d+)/gm)].map(([, name, line]) => ({ name: name ?? "program", line: Number(line) }));
    return { out, real: { name: e.name, text: e.message }, calls };
  }
}))));`;
function real(codes: string[]): { out: string[]; real?: { name: string; text: string }; calls?: { name: string; line: number }[] }[] {
  const ran = Bun.spawnSync(["node", "-e", REAL], { stdin: new TextEncoder().encode(JSON.stringify(codes)) });
  if (!ran.success) throw new Error(ran.stderr.toString());
  return JSON.parse(ran.stdout.toString());
}
const said = (code: string) => trace(code).error?.text;

test("a program shows the same here as in real JavaScript", () => {
  const browser = real(RUNS);
  RUNS.forEach((code, i) => {
    expect([code, result(code).printed, said(code)]).toEqual([code, browser[i]!.out, undefined]);
    expect([code, trace(code).steps.at(-1)?.printed ?? []]).toEqual([code, browser[i]!.out]);
    expect([code, browser[i]!.real]).toEqual([code, undefined]);
  });
});
test("a wrong program stops in the same place, and gives the browser's own words, line and calls", () => {
  const browser = real(STOPS);
  STOPS.forEach((code, i) => {
    const { error } = trace(code), { out, real: words, calls } = browser[i]!;
    expect([code, result(code).printed, error?.real]).toEqual([code, out, words]);
    if (words!.name !== "SyntaxError") expect([code, error!.calls]).toEqual([code, calls]);
    expect([code, error!.text.length > 15]).toEqual([code, true]);
  });
});
test("what the lessons leave out is refused with what to write instead, and never blamed on the browser", () => {
  // Asked of this very JavaScript, reading only: is the program itself fine there?
  const reads = (code: string) => { try { new Function(`"use strict";${code}`); return true; } catch { return false; } };
  for (const [code, text] of DONT) expect([code, !!trace(code).error?.unused, text]).toEqual([code, reads(code), text]);
  for (const code of STOPS) expect([code, trace(code).error?.unused]).toEqual([code, undefined]);
  for (const [code, text] of DONT) { const { error } = trace(code); expect([code, error?.text ?? "", error?.real]).toEqual([code, expect.stringContaining(text), undefined]); }
});
test("every mistake names its line and what to do", () => {
  expect(trace("let uang = 5;\nconsole.log(Uang);")).toMatchObject({ steps: [{ line: 1 }], error: { line: 2, text: "Namanya uang, tapi di sini ditulis Uang. Huruf besar dan kecil dibedakan." } });
  expect(said("console.log(total);\nlet total = 3;")).toBe("total baru dibuat di baris 2. Program jalan dari atas, jadi di sini total belum ada.");
  expect(said("let uang = 5;\nlet uang = 6;")).toBe("uang sudah dibuat di baris 1. Untuk mengganti isinya, tulis tanpa let.");
  expect(said("let harga = 12.000;")).toBe("Tulis 12000, tanpa titik atau koma. Di kode, titik berarti koma desimal.");
  expect(said("Let uang = 5;")).toStartWith("let ditulis dengan huruf kecil semua");
  for (const code of ["console.Log(1);", "Console.log(1);"]) expect(said(code)).toStartWith("Untuk menampilkan, tulis console.log");
  expect(said("function f() {\n  let isi = 1;\n}\nf();\nconsole.log(isi);")).toBe("isi dibuat di dalam fungsi f, jadi cuma dikenal di sana.");
  expect(trace("if (true) {\n  let a = 1;\n").error).toMatchObject({ line: 1, text: "Kurung { di baris 1 belum ditutup. Tambahkan }." });
});
test("a let that hides an outer one is told by its line, or as this line when it stands there itself", () => {
  const f = (inner: string) => said(`let isi = 1;\n{\n  ${inner}\n}`);
  expect(f("let isi = isi + 1;")).toStartWith("let di baris ini membuat isi yang baru, jadi isi dari baris 1 ");
  expect(f("isi = 2;\n  let isi = 3;")).toStartWith("Baris 4 membuat isi yang baru, jadi isi dari baris 1 ");
});
test("a name used outside its braces is told the smallest place it was made in", () => {
  const f = (inner: string) => `function f(n) {\n  ${inner}\n  return isi;\n}\nf(1);`;
  for (const [inner, where] of [
    ["let isi = 1;", undefined], ["for (let i = 0; i < 2; i++) { let isi = i; }", "di dalam loop di baris 2"], ["while (n < 3) { let isi = n; n++; }", "di dalam loop di baris 2"],
    ["if (n === 1) { let isi = 2; }", "di dalam if di baris 2"], ["if (n === 2) { n = 1; } else { let isi = 2; }", "di dalam else di baris 2"], ["for (let i = 0; i < 2; i++) { if (i === 1) { let isi = i; } }", "di dalam if di baris 2"], ["{ let isi = 1; }", "di antara { dan } di baris 2"],
  ] as const) expect([inner, trace(f(inner)).error?.text]).toEqual([inner, where && `isi dibuat ${where}, jadi cuma dikenal di sana.`]);
  expect(said(f("for (let isi = 0; isi < 2; isi++) { n++; }"))).toBe("isi dibuat oleh for di baris 2, jadi cuma dikenal di loop itu.");
  expect(said("for (let i = 0; i < 2; i++) { let isi = i; }\nconsole.log(isi);")).toBe("isi dibuat di dalam loop di baris 1, jadi cuma dikenal di sana.");
});
test("each step says what the names hold by then", () => {
  const { steps } = trace("let uang = 10000;\nuang = uang - 3000;");
  expect(steps.map(({ line, calls }) => [line, calls])).toEqual([[1, [{ name: "program", line: 1, holds: [{ name: "uang", value: 10000, touched: true }] }]], [2, [{ name: "program", line: 2, holds: [{ name: "uang", value: 7000, touched: true }] }]]]);
  expect(steps[1]!.note).toBe("Sisi kanan dihitung dulu: 10000 - 3000 = 7000. Isi uang diganti jadi 7000. Yang lama hilang.");
});
test("a note says whether + added up or put together", () => {
  const note = (code: string) => trace(code).steps.at(-1)!.note;
  expect(note('let a = "2" + 3;')).toBe('Sisi kanan disambung: "2" + 3 = "23". a dibuat, isinya "23".');
  expect(note("let a = 2 + 3;")).toBe("Sisi kanan dihitung dulu: 2 + 3 = 5. a dibuat, isinya 5.");
  expect(note("let uang = 5;\nlet cukup = uang >= 3;")).toBe("Sisi kanan dihitung dulu: 5 >= 3 hasilnya true. cukup dibuat, isinya true.");
});
test("a condition says what it came to, side by side, and what was never looked at", () => {
  const { steps } = trace("let umur = 15;\nif (umur >= 17 && umur < 60) {\n  console.log(1);\n} else {\n  console.log(2);\n}");
  expect(steps[1]!.check).toEqual({ text: "umur >= 17 && umur < 60", filled: "15 >= 17 && umur < 60", result: false, sides: [{ text: "umur >= 17", result: false }, { text: "umur < 60" }] });
  expect(steps.map(({ line }) => line)).toEqual([1, 2, 5]);
});
test("a call stands on top of the one that waits for it, and hands over what it gives", () => {
  const { steps } = trace("function dua(n) {\n  return n * 2;\n}\nlet a = dua(4);");
  expect(steps.map(({ line, calls }) => [line, calls.map((one) => `${one.name} ${one.line}`)])).toEqual([[1, ["program 1"]], [1, ["program 4", "dua 1"]], [2, ["program 4", "dua 2"]], [4, ["program 4"]]]);
  expect(steps[2]!.calls[1]).toEqual({ name: "dua", line: 2, back: 4, gives: { value: 8 }, holds: [{ name: "n", value: 4 }] });
});
test("two names can point at one thing, and a thing is lost once nothing leads to it", () => {
  const { steps } = trace("let a = [1, 2];\nlet b = a;\nb[0] = 9;\na = [];\nb = 0;"), at = (i: number) => steps[i]!.calls[0]!.holds.map((one) => one.value), lost = (i: number) => steps[i]!.things.map((one) => !!one.lost);
  expect(at(1)[0]).toEqual(at(1)[1]!);
  expect(steps[2]!.things[0]!.items).toEqual([{ name: "0", value: 9, touched: true }, { name: "1", value: 2 }]);
  // The step before is a picture of its own, and does not change along.
  expect(shown(at(1)[0]!, steps[1]!.things)).toBe("[1, 2]");
  expect([lost(3), lost(4)]).toEqual([[false, false], [true, false]]);
  // What a function made goes when it ends, what it hands over stays, and what a function remembers stays with it.
  expect(trace("function f() {\n  let a = [1];\n  return [2];\n}\nlet b = f();").steps.at(-1)!.things.map((one) => !!one.lost)).toEqual([true, false]);
  expect(trace("function f(a, b) {\n  console.log(a);\n}\nf([1], [2]);\nlet c = 1;").steps.map((one) => one.things.filter((it) => it.lost).length)).toEqual([0, 0, 0, 0, 2]);
});
test("a loop or a call without end is stopped, with a reason", () => {
  for (const code of ["let i = 0;\nwhile (i < 3) {\n  console.log(i);\n}", "for (;;) { }", "while (true) { }", "function f() {\n  f();\n}\nf();"]) {
    const started = performance.now(), { error, steps } = trace(code);
    expect([code, error?.endless, steps.length > 100, performance.now() - started < 500]).toEqual([code, true, true, true]);
    expect([code, result(code).error?.endless]).toEqual([code, true]);
  }
});
test("other values can be tried in the same program, and a function asked for its result", () => {
  const code = "let harga = 12000;\nconst bayar = 20000;\nconsole.log(bayar - harga);";
  expect(result(code, { harga: 5000, bayar: 50000 }).printed).toEqual(["45000"]);
  expect(result("let isi = [1];\nisi.push(5);\nconsole.log(isi, isi[0].nama);", { isi: [{ nama: "Moci" }] }).printed).toEqual(['[{nama: "Moci"}, 5] Moci']);
  // A name inside a function is not the program's own.
  expect(result("function f() {\n  let harga = 1;\n  return harga;\n}\nconsole.log(f());", { harga: 9 }).printed).toEqual(["1"]);
  const area = "function luas(p, l) {\n  return p * l;\n}\nfunction lihat() {\n  console.log(1);\n}\nlet isi = {a: [1, 2]};";
  expect([valueOf(area, "luas(3, 4)"), valueOf(area, "lihat()"), valueOf(area, "isi"), valueOf(area, "tidakAda()")]).toEqual([12, undefined, { a: [1, 2] }, undefined]);
});
test("code that is there already runs first and in one go, and its lines are not the learner's", () => {
  const before = "function setengah(angka) {\n  return (angka - angka % 2) / 2;\n}\nfunction isi(a) {\n  return a.b.c;\n}\nlet mulai = 7;", code = "let a = setengah(mulai);\nconsole.log(a);";
  const { steps, error } = trace(code, {}, { before });
  expect([error, steps.map((one) => one.line), steps.at(-1)!.printed]).toEqual([undefined, [1, 2], ["3"]]);
  expect(steps[0]!.calls[0]!.holds.map((one) => one.name)).toEqual(["mulai", "a"]);
  expect(result(code, { mulai: 9 }, { before }).printed).toEqual(["4"]);
  expect(valueOf("let x = 1;", "setengah(9)", {}, { before })).toBe(4);
  expect(trace("let x = 1;\nisi({});", {}, { before }).error).toMatchObject({ line: 2, real: { name: "TypeError" }, calls: [{ name: "program", line: 2 }] });
  expect(trace("let setengah = 1;", {}, { before }).error?.text).toContain("Sudah jadi");
});
test("the buttons know the names in a program, also while it is half written", () => {
  expect(namesIn('let harga = 1;\nconst bayar = "let palsu";\nfunction luas(p, l) {\n  let hasil = p;\n}\nfor (let i')).toEqual(["harga", "bayar", "luas", "p", "l", "hasil", "i"]);
  expect(namesIn('let nama = "Di')).toEqual(["nama"]);
  expect(keysIn('let a = {nama: "x", umur: 3};')).toEqual(["nama", "umur"]);
  expect([uses("while (a) { }", "while"), uses('// while\nlet a = "while";', "while"), uses("a = a + 1;", "+", "=")]).toEqual([true, false, true]);
});
test("every button puts in what stands on it", () => {
  /** Those that bring more than their label: the brackets, the braces and the end of the line that belong to it. */
  const more: Record<string, string> = { "console.log( )": "console.log();", "if ( )": "if(){}", "else if ( )": "elseif(){}", else: "else{}", "while ( )": "while(){}", "for ( )": "for(leti=0;i<;i++){}", break: "break;", "function ( )": "function(){}", return: "return;", ".push( )": ".push();" };
  const bare = (text: string) => text.replace(/\s/g, "");
  for (const label of labels) { const { put, back = 0 } = keyOf(label); expect([label, bare(put), back < put.length]).toEqual([label, more[label] ?? bare(label), true]); }
  expect([keyOf('" "').put, keyOf("||")]).toEqual(['" "', { label: "||", put: " || ", back: 0, said: "atau" }]);
});
test("a program can be put together from the buttons alone", () => {
  let code = "", at = 0;
  const press = (label: string) => { const { text, cursor } = fit(code, at, keyOf(label)); code = code.slice(0, at) + text + code.slice(at); at = cursor; };
  const word = (put: string) => { const { text, cursor } = fit(code, at, { label: put, put }); code = code.slice(0, at) + text + code.slice(at); at = cursor; };
  const enter = () => { const one = breakAt(code, at); code = code.slice(0, one.at) + one.text + code.slice(one.at); at = one.at + one.text.length; }, jump = () => { at = nextGap(code, at); };
  press("let"); word("i"); press("="); word("0"); press(";"); enter();
  press("while ( )"); word("i"); press("<"); word("3"); jump();
  press("if ( )"); word("i"); press("==="); word("1"); jump(); press("console.log( )"); word("i"); jump(); jump(); press("else"); press("console.log( )"); press('""'); word("lain"); jump(); jump(); jump(); enter();
  word("i"); press("++"); press(";");
  expect(code).toBe('let i = 0;\nwhile (i < 3) {\n  if (i === 1) {\n    console.log(i);\n  } else {\n    console.log("lain");\n  }\n  i++;\n}');
  expect(result(code).printed).toEqual(["lain", "1", "lain"]);
  code = ""; at = 0;
  press("console.log( )"); press('""'); word("Halo, "); jump(); press("+"); word("nama"); press("+"); press('""'); word("!"); jump(); jump(); enter();
  press("let"); word("a"); press("="); press("Number( )"); word("b"); jump(); press("+"); word("1"); press(";");
  expect(code).toBe('console.log("Halo, " + nama + "!");\nlet a = Number(b) + 1;');
  // A new line from between the brackets keeps them on their own line.
  expect(breakAt("console.log(a);", 13)).toEqual({ at: 15, text: "\n" });
});
