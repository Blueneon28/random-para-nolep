/**
 * Runs the piece of JavaScript the programming lessons use, one statement at a time.
 * The browser could run the text by itself, but it cannot stop after each line, show what every name holds, or say in
 * Indonesian what went wrong. What does run gives the same as real JavaScript: run.test.ts compares the two.
 * How a lesson uses each part is in docs/tickets/curriculum/K42.md.
 */
import { type Body, type Expr, Fault, type Made, parse, type Statement, tokensOf, unused } from "./parse";

/** An array or an object is one thing, and names point at it. Two names with the same `ref` point at the same thing. */
export type Ref = { readonly ref: number };
/** A function, by the name it was made with. */
export type Fn = { readonly fn: string };
export type Value = number | string | boolean | null | undefined | Ref | Fn;
/** Data as a lesson writes it: for other values to try, and for what a function gave back. */
export type Plain = number | string | boolean | null | undefined | Plain[] | { [key: string]: Plain };
export type Held = { name: string; value: Value; /** This step made or changed it. */ touched?: boolean; /** Made with const. */ fixed?: boolean };
/** One call that is not finished. */
export type Call = { name: string; /** Where it stands now. */ line: number; /** The line it goes back to. The program itself has none. */ back?: number; holds: Held[]; /** What return is about to hand over. */ gives?: { value: Value } };
export type Thing = { id: number; kind: "array" | "objek"; items: Held[]; /** Nothing leads to it any more, so the program can never reach it again. */ lost?: boolean };
/** One side of && or ||. Without a result it was never looked at. */
export type Side = { text: string; result?: boolean };
export type Check = { text: string; /** With what the names held filled in. */ filled: string; result: boolean; sides: Side[] };
export type Step = {
  /** Counted from 1, as the editor does. */
  line: number;
  /** The program itself first, and the function that runs now last. */
  calls: Call[];
  things: Thing[];
  /** The condition of an if or a loop, on the step that looks at it. */
  check?: Check;
  printed: string[];
  /** What happened, in one or two short sentences. */
  note: string;
};
export type Broke = {
  line: number; text: string;
  /** What Chrome says for it. Missing when the browser would have run it, and only this lesson does not. */
  real?: { name: string; text: string };
  /** Who was running, the innermost first, each with its line. Empty when nothing ran at all. */
  calls: { name: string; line: number }[];
  /** JavaScript allows it, only these lessons do not. Without it and without `real` it is wrong in a browser too, in words that differ. */
  unused?: boolean;
  /** It would have gone on for ever: a loop, or a function that keeps calling. */
  endless?: boolean;
};
export type Trace = { steps: Step[]; error?: Broke };

/** The name of the program itself among the calls. */
export const PROGRAM = "program";
/** More than any lesson needs to look at one by one, and little enough to be ready while someone types. */
const STEPS = 2000;
/** While a program is only judged nothing is drawn, so it may take longer. Not much: a judge may try a hundred values, and each of them may never end. */
const STEPS_JUDGED = 20000;
const DEEP = 200;
/** `deep` is how many calls may wait on each other before it counts as endless, for a lesson that shows a stack running full. */
export type Limits = { deep?: number;
  /** Code that is there already and runs first. Its functions run in one go, like Number, and its lines are not counted along. */
  before?: string };

export const isRef = (value: Value): value is Ref => typeof value === "object" && value !== null && "ref" in value;
export const isFn = (value: Value): value is Fn => typeof value === "object" && value !== null && "fn" in value;

const quoted = (text: string) => `"${text.replace(/\n/g, "\\n")}"`;
const plainKey = /^[\p{L}_$][\p{L}\d_$]*$/u;
/** A value as it is written in code, with what is in an array or an object. */
export function shown(value: Value, things: Pick<Thing, "id" | "kind" | "items">[] | ((id: number) => Pick<Thing, "kind" | "items"> | undefined), inside: number[] = []): string {
  if (typeof value === "string") return quoted(value);
  if (isFn(value)) return `[Function: ${value.fn}]`;
  if (!isRef(value)) return String(value);
  const thing = typeof things === "function" ? things(value.ref) : things.find((one) => one.id === value.ref);
  if (!thing || inside.includes(value.ref)) return "...";
  const all = thing.items.map(({ name, value: one }) => { const text = shown(one, things, [...inside, value.ref]); return thing.kind === "array" ? text : `${plainKey.test(name) ? name : quoted(name)}: ${text}`; });
  return thing.kind === "array" ? `[${all.join(", ")}]` : `{${all.join(", ")}}`;
}

type Slot = { value: Value; fixed: boolean; line: number; /** False from the start of its braces until its own line. */ ready: boolean; /** A function can be called before its line, but is only shown from there. */ seen: boolean };
class Scope { readonly slots = new Map<string, Slot>(); constructor(readonly up?: Scope) {} }
type Frame = { name: string; line: number; scope: Scope; base: Scope; back?: number; gives?: { value: Value } };
type Item = { kind: Thing["kind"]; items: Held[]; ref: Ref };
/** A value, and how to tell where it came from: `said` as a piece of a longer sum, `whole` on its own. */
type Worked = { value: Value; said: () => string; whole: () => string; /** Something had to be worked out for it. */ worked?: boolean; /** Texts were put together with +. */ joined?: boolean; sides?: Side[] };
type End = "break" | { gives: Value } | undefined;
const TOP: Record<string, Value> = { NaN: NaN, Infinity: Infinity };
/** Exist in a browser, so a browser would not call them unknown. */
const ELSEWHERE = ["Math", "Boolean", "Array", "Object", "JSON", "Date", "parseInt", "parseFloat", "isNaN", "alert", "prompt", "confirm", "document", "window", "globalThis"];
const NATIVE = { Number: { fn: "Number" }, String: { fn: "String" }, log: { fn: "log" } } as const;

type Ran = { steps: Step[]; printed: string[]; count: number; error?: Broke; /** What the extra piece came to. */ asked?: { value: Plain } };
function execute(code: string, given: Record<string, Plain>, draw: boolean, { deep = DEEP, before }: Limits = {}, ask?: string): Ran {
  const steps: Step[] = [], printed: string[] = [];
  let count = 0, asked: Ran["asked"], made: Made[] = [];
  const top = new Scope(), frames: Frame[] = [{ name: PROGRAM, line: 1, scope: top, base: top }], here = () => frames.at(-1)!;
  const heap = new Map<number, Item>(), owners = new Map<Fn, { how: Statement & { kind: "function" }; from: Scope; ready: boolean }>();
  /** What a line that is not finished holds without a name, so it does not count as lost. */
  const hands: Value[] = [];
  let pushed: Held | undefined;
  /** While the code that was there already runs, nothing of it is shown. */
  let quiet = false;

  function thing(kind: Thing["kind"], items: Held[]): Ref {
    const ref: Ref = { ref: heap.size + 1 };
    heap.set(ref.ref, { kind, items, ref });
    hands.push(ref);
    return ref;
  }
  const make = (data: Plain): Value => Array.isArray(data) ? thing("array", data.map((one, i) => ({ name: String(i), value: make(one) })))
    : typeof data === "object" && data !== null ? thing("objek", Object.entries(data).map(([name, one]) => ({ name, value: make(one) }))) : data;
  function plain(value: Value, inside: number[] = []): Plain {
    if (isFn(value)) return `[Function: ${value.fn}]`;
    if (!isRef(value)) return value;
    if (inside.includes(value.ref)) return undefined;
    const { kind, items } = heap.get(value.ref)!, way = [...inside, value.ref];
    return kind === "array" ? items.map((one) => plain(one.value, way)) : Object.fromEntries(items.map((one) => [one.name, plain(one.value, way)]));
  }
  const say = (value: Value) => shown(value, (id) => heap.get(id));
  /** What JavaScript makes of a value in a sum, and in String(...). */
  function bare(value: Value, inside: number[] = []): number | string | boolean | null | undefined {
    if (isFn(value)) return owners.get(value)?.how.text ?? `function ${value.fn}() { [native code] }`;
    if (!isRef(value)) return value;
    const { kind, items } = heap.get(value.ref)!;
    if (kind === "objek") return "[object Object]";
    return inside.includes(value.ref) ? "" : items.map((one) => (one.value ?? null) === null ? "" : String(bare(one.value, [...inside, value.ref]))).join(",");
  }

  /** Marks what can still be reached, from the names and from what the running lines hold. */
  function reached() {
    const found = new Set<number>(), scopes = new Set<Scope>();
    const look = (value: Value) => {
      if (isRef(value) && !found.has(value.ref)) { found.add(value.ref); heap.get(value.ref)!.items.forEach((one) => look(one.value)); }
      else if (isFn(value)) walk(owners.get(value)?.from);
    };
    const walk = (scope?: Scope) => { for (let one = scope; one && !scopes.has(one); one = one.up) { scopes.add(one); for (const slot of one.slots.values()) look(slot.value); } };
    for (const { scope, gives } of frames) { walk(scope); if (gives) look(gives.value); }
    hands.forEach(look);
    return found;
  }
  /** Counts a step, and in a drawn run takes down everything there is at this moment. */
  function step(line: number, note: () => string, { touched, check }: { /** A name, or one place in a thing. */ touched?: Slot | Held; check?: Check } = {}) {
    here().line = line;
    if (++count > (draw ? STEPS : STEPS_JUDGED)) throw new Fault(line, `Sudah ${count - 1} langkah dan programnya belum selesai. Mungkin ada loop yang tidak pernah berhenti.`, undefined, true);
    if (!draw || quiet) return;
    const calls = frames.map(({ name, line: at, back, scope, base, gives }): Call => {
      const all: Scope[] = [];
      for (let one: Scope | undefined = scope; one; one = one === base ? undefined : one.up) all.unshift(one);
      return { name, line: at, ...(back && { back }), ...(gives && { gives }), holds: all.flatMap((one) => [...one.slots].filter(([, slot]) => slot.ready && slot.seen)
        .map(([held, slot]): Held => ({ name: held, value: slot.value, ...(slot === touched && { touched: true }), ...(slot.fixed && { fixed: true }) }))) };
    });
    const alive = heap.size ? reached() : undefined;
    const things = [...heap].map(([id, { kind, items }]): Thing => ({ id, kind, items: items.map((one) => (one === touched ? { ...one, touched: true } : one)), ...(!alive!.has(id) && { lost: true }) }));
    steps.push({ line, calls, things, ...(check && { check }), printed: [...printed], note: note() });
  }

  function find(name: string): Slot | undefined { for (let one: Scope | undefined = here().scope; one; one = one.up) { const slot = one.slots.get(name); if (slot) return slot; } }
  function names() { const all: string[] = []; for (let one: Scope | undefined = here().scope; one; one = one.up) all.push(...one.slots.keys()); return all; }
  function unknown(name: string, line: number, called?: boolean) {
    const real = `ReferenceError: ${name} is not defined`, low = name.toLowerCase(), near = names().find((one) => one.toLowerCase() === low);
    if (near) return new Fault(line, `Namanya ${near}, tapi di sini ditulis ${name}. Huruf besar dan kecil dibedakan.`, real);
    if (low === "console") return new Fault(line, "Untuk menampilkan, tulis console.log(...), huruf kecil semua.", real);
    if (["true", "false", "null", "undefined"].includes(low)) return new Fault(line, `${low} ditulis dengan huruf kecil semua.`, real);
    if (["number", "string"].includes(low)) return new Fault(line, `Tulis ${low[0]!.toUpperCase()}${low.slice(1)}(...), dengan huruf besar di depan.`, real);
    if (ELSEWHERE.includes(name)) return unused(line, `${name} belum dipakai di sini.`);
    const other = made.find((one) => one.name === name);
    // The smallest place comes first: a name made in a loop inside a function is not known in the rest of that function either.
    if (other?.loop) return new Fault(line, `${name} dibuat oleh for di baris ${other.line}, jadi cuma dikenal di loop itu.`, real);
    if (other?.block) { const { what, line: from } = other.block; return new Fault(line, `${name} dibuat ${what === "blok" ? "di antara { dan }" : `di dalam ${["for", "while"].includes(what) ? "loop" : what}`} di baris ${from}, jadi cuma dikenal di sana.`, real); }
    if (other?.within) return new Fault(line, `${name} dibuat di dalam fungsi ${other.within}, jadi cuma dikenal di sana.`, real);
    if (called) return new Fault(line, `Fungsi ${name} belum dikenal. Buat dulu dengan function, atau cek ejaannya.`, real);
    return new Fault(line, `${name} belum dikenal. Buat dulu dengan let, atau cek ejaannya. Kalau itu teks, beri tanda kutip.`, real);
  }
  function slotOf(name: string, line: number, called?: boolean): Slot {
    const slot = find(name);
    if (!slot) throw unknown(name, line, called);
    // A let of the same name hides the outer one from its opening brace on, also above and on its own line.
    const outer = (() => { for (let one = here().scope.up; one; one = one.up) { const other = one.slots.get(name); if (other && other !== slot && other.ready) return other; } })();
    if (!slot.ready && outer) throw new Fault(line, `${slot.line === line ? "let di baris ini" : `Baris ${slot.line}`} membuat ${name} yang baru, jadi ${name} dari baris ${outer.line} tidak kelihatan di sini. Untuk mengganti isi yang itu, tulis tanpa let.`, `ReferenceError: Cannot access '${name}' before initialization`);
    if (!slot.ready) throw new Fault(line, line < slot.line ? `${name} baru dibuat di baris ${slot.line}. Program jalan dari atas, jadi di sini ${name} belum ada.` : `Isi ${name} belum jadi, tapi sudah dipakai untuk menghitungnya sendiri.`, `ReferenceError: Cannot access '${name}' before initialization`);
    return slot;
  }

  const value = (one: Value, extra: Partial<Worked> = {}): Worked => { const said = () => say(one); return { value: one, said, whole: said, ...extra }; };
  /** The place in a thing that `of[key]` or `of.key` means. */
  function place(one: Expr & { kind: "part" }) {
    const of = work(one.of), key = work(one.key), at = String(bare(key.value));
    return { of, at, path: () => `${of.whole()}${one.dot ? `.${at}` : `[${key.said()}]`}` };
  }
  const nothing = (one: Expr & { kind: "part" }, of: Value, at: string, doing: "read" | "set") => new Fault(one.line,
    `${one.of.kind === "value" ? "Yang di depannya" : `${one.of.text} isinya`} ${of}, jadi tidak punya ${one.dot ? at : `isi nomor ${at}`}.`, `TypeError: Cannot ${doing} properties of ${of} (${doing === "read" ? "reading" : "setting"} '${at}')`);
  function get(one: Expr & { kind: "part" }, of: Value, at: string): Value {
    if (of === null || of === undefined) throw nothing(one, of, at, "read");
    if (isRef(of)) {
      const { kind, items } = heap.get(of.ref)!;
      if (kind === "array" && at === "length") return items.length;
      const own = items.find((held) => held.name === at);
      if (own) return own.value;
      if (!(at in (kind === "array" ? Array.prototype : Object.prototype))) return undefined;
    } else if (typeof of === "string") {
      if (at === "length") return of.length;
      if (/^\d+$/.test(at)) return of[Number(at)];
      if (!(at in String.prototype)) return undefined;
    } else if (!(at in (typeof of === "number" ? Number.prototype : isFn(of) ? Function.prototype : Boolean.prototype))) return undefined;
    throw unused(one.line, `${at} belum dipakai di sini.`);
  }
  function put(one: Expr & { kind: "part" }, of: Value, at: string, to: Value): { held: Held; fresh: boolean } {
    if (of === null || of === undefined) throw nothing(one, of, at, "set");
    if (!isRef(of)) throw new Fault(one.line, `${one.of.text} isinya ${say(of)}. Cuma array dan objek yang bagiannya bisa diganti.`);
    const item = heap.get(of.ref)!, { kind, items } = item, had = items.findIndex((held) => held.name === at), held: Held = { name: at, value: to };
    if (had >= 0) items[had] = held;
    else if (kind === "array") {
      if (!/^(0|[1-9]\d{0,5})$/.test(at)) throw unused(one.line, at === "length" ? "length dihitung sendiri oleh array. Pakai push atau pop." : `Nomor di array mulai dari 0 dan harus bulat, bukan ${at}.`);
      while (items.length < Number(at)) items.push({ name: String(items.length), value: undefined });
      items.push(held);
    } else {
      // JavaScript keeps keys that are numbers in front, from small to large.
      const number = /^(0|[1-9]\d*)$/, next = number.test(at) ? items.findIndex((other) => !number.test(other.name) || Number(other.name) > Number(at)) : -1;
      items.splice(next < 0 ? items.length : next, 0, held);
    }
    return { held, fresh: had < 0 };
  }

  function sum(sign: string, left: Value, right: Value): Value {
    if (sign === "===") return left === right;
    if (sign === "!==") return left !== right;
    const a = bare(left) as number, b = bare(right) as number;
    return sign === "+" ? a + b : sign === "-" ? a - b : sign === "*" ? a * b : sign === "/" ? a / b : sign === "%" ? a % b : sign === "<" ? a < b : sign === ">" ? a > b : sign === "<=" ? a <= b : a >= b;
  }
  function work(one: Expr): Worked {
    switch (one.kind) {
      case "value": return value(one.value);
      case "group": { const of = work(one.of), said = () => `(${of.said()})`; return { ...of, said, whole: said, worked: true }; }
      case "minus": { const of = work(one.of), said = () => `-${of.said()}`; return value(-(bare(of.value) as number), { said, whole: said, worked: of.worked }); }
      case "not": { const of = work(one.of), said = () => `!${of.said()}`; return value(!of.value, { said, whole: said, worked: true }); }
      case "name": {
        if (one.name === "Number" || one.name === "String") if (!find(one.name)) return value(NATIVE[one.name], { said: () => one.name });
        if (Object.hasOwn(TOP, one.name) && !find(one.name)) return value(TOP[one.name]);
        const { value: is } = slotOf(one.name, one.line);
        return value(is, isRef(is) || isFn(is) ? { said: () => one.name, whole: () => one.name } : {});
      }
      case "sum": {
        const left = work(one.left), right = work(one.right), said = () => `${left.said()} ${one.sign} ${right.said()}`;
        const is = sum(one.sign, left.value, right.value);
        return value(is, { said, whole: said, worked: true, joined: one.sign === "+" && typeof is === "string" });
      }
      case "both": {
        const left = work(one.left), stops = one.sign === "&&" ? !left.value : !!left.value, right = stops ? undefined : work(one.right);
        const said = () => `${left.said()} ${one.sign} ${right ? right.said() : one.right.text}`;
        const sides = [...left.sides ?? [{ text: one.left.text, result: !!left.value }], ...right?.sides ?? [{ text: one.right.text, ...(right && { result: !!right.value }) }]];
        return value(right ? right.value : left.value, { said, whole: said, worked: true, sides });
      }
      case "array": return value(thing("array", one.items.map((item, i) => ({ name: String(i), value: work(item).value }))));
      case "object": {
        const ref = thing("objek", []);
        for (const [key, item] of one.items) put({ kind: "part", of: one, key: item, dot: true, line: one.line, text: "" }, ref, key, work(item).value);
        return value(ref);
      }
      case "part": {
        if (one.text === "console.log" && !find("console")) return value(NATIVE.log);
        const { of, at, path } = place(one), is = get(one, of.value, at);
        return value(is, { said: isRef(is) ? path : () => say(is), whole: path, worked: true });
      }
      case "call": return call(one);
    }
  }
  function call(one: Expr & { kind: "call" }): Worked {
    const { of } = one, args = () => one.args.map(work);
    if (of.kind === "part" && of.of.kind === "name" && of.of.name === "console" && !find("console")) {
      const at = of.key.kind === "value" ? String(of.key.value) : "";
      if (at !== "log") { args(); const text = "Untuk menampilkan, tulis console.log(...), huruf kecil semua."; throw at in console ? unused(of.line, text) : new Fault(of.line, text, `TypeError: ${of.text} is not a function`); }
      printed.push(args().map(({ value: is }) => (typeof is === "string" ? is : say(is))).join(" "));
      return value(undefined);
    }
    let target: Value, spot: ReturnType<typeof place> | undefined;
    if (of.kind === "name") target = Object.hasOwn(NATIVE, of.name) && of.name !== "log" && !find(of.name) ? NATIVE[of.name as "Number"] : slotOf(of.name, of.line, true).value;
    else if (of.kind === "part") {
      spot = place(of);
      const { of: owner, at } = spot, item = isRef(owner.value) ? heap.get(owner.value.ref)! : undefined;
      if (item?.kind === "array" && (at === "push" || at === "pop")) {
        const { items } = item, given = args();
        if (at === "push") for (const { value: is } of given) items.push(pushed = { name: String(items.length), value: is });
        const is = at === "push" ? items.length : items.pop()?.value;
        if (at === "pop") hands.push(is);
        return value(is, { whole: () => `${of.text}(${given.map((arg) => arg.said()).join(", ")})`, worked: true });
      }
      target = get(of, owner.value, at);
    } else target = work(of).value;
    const given = args(), text = of.kind === "call" ? `${of.of.text}(...)` : of.text;
    if (!isFn(target)) throw new Fault(one.line, target === undefined && spot ? `${(of as Expr & { kind: "part" }).of.text} tidak punya ${spot.at} yang bisa dipanggil. Cek ejaannya.` : `${text} bukan fungsi. Isinya ${say(target)}, jadi tidak bisa dipanggil dengan ( ).`, `TypeError: ${of.kind === "part" && !of.dot ? spot && of.key.kind === "value" && typeof of.key.value === "string" ? `${of.of.text}.${of.key.value}` : text : text} is not a function`);
    const whole = () => `${text}(${given.map((arg) => arg.said()).join(", ")})`;
    if (target === NATIVE.Number) return value(given.length ? Number(bare(given[0]!.value)) : 0, { whole, worked: true });
    if (target === NATIVE.String) return value(given.length ? String(bare(given[0]!.value)) : "", { whole, worked: true });
    const is = enter(target, given, one.line);
    hands.push(is);
    return value(is, { whole, worked: true, ...(isRef(is) && { said: whole }) });
  }
  function enter(fn: Fn, given: Worked[], line: number): Value {
    const { how, from, ready } = owners.get(fn)!, scope = new Scope(from), caller = here();
    if (ready && !quiet) {
      const waiting = frames.length;
      quiet = true;
      try { return enter(fn, given, line); } catch (caught) {
        if (!(caught instanceof Fault)) throw caught;
        // Its own lines are in another box, so the line to look at is the one that called it.
        frames.length = waiting;
        throw new Fault(line, `Di dalam ${how.name}: ${caught.message}`, caught.real, caught.endless);
      } finally { quiet = false; }
    }
    if (frames.length > deep) throw new Fault(line, `Sudah ${deep} panggilan fungsi menunggu dan belum ada yang selesai. Fungsi ${how.name} harus punya saat berhenti memanggil.`, "RangeError: Maximum call stack size exceeded", true);
    for (let one: Scope | undefined = from; one; one = one.up) { const slot = one.slots.get(how.name); if (slot?.value === fn && !ready) slot.seen = true; }
    how.params.forEach((name, i) => scope.slots.set(name, { value: given[i]?.value, fixed: false, line: how.line, ready: true, seen: true }));
    caller.line = line;
    frames.push({ name: how.name, line: how.line, scope, base: scope, back: line });
    step(how.line, () => `Baris ${line} memanggil ${how.name}.${how.params.length ? ` ${how.params.map((name, i) => (given[i] ? `${name} diisi ${say(given[i]!.value)}` : `${name} tidak diisi, jadi undefined`)).join(", ")}.` : ""}`);
    prepare(how.body.list, scope);
    const end = run(how.body.list);
    if (typeof end !== "object") step(how.body.end, () => `Fungsi ${how.name} selesai. Kembali ke baris ${line}.`);
    frames.pop();
    return typeof end === "object" ? end.gives : undefined;
  }

  /** Before the first line between two braces runs, its functions are there and its other names are known to come. */
  function prepare(list: Statement[], scope: Scope) {
    for (const one of list) {
      if (one.kind === "let") scope.slots.set(one.name, { value: undefined, fixed: one.fixed, line: one.line, ready: false, seen: true });
      if (one.kind !== "function") continue;
      const fn: Fn = { fn: one.name };
      owners.set(fn, { how: one, from: scope, ready: quiet });
      scope.slots.set(one.name, { value: fn, fixed: false, line: one.line, ready: true, seen: false });
    }
  }
  function inside({ list }: Body): End {
    const frame = here(), { scope } = frame;
    frame.scope = new Scope(scope);
    prepare(list, frame.scope);
    const end = run(list);
    frame.scope = scope;
    return end;
  }
  function run(list: Statement[]): End {
    for (const one of list) { const end = perform(one); if (end) return end; }
  }
  /** A condition with what it came to. */
  function test(one: Expr, line: number, then: (result: boolean) => string): boolean {
    const held = hands.length, { value: is, said, worked, sides } = work(one), result = !!is, filled = said();
    hands.length = held;
    const why = () => worked ? typeof is === "boolean" ? `${filled} itu ${result}` : `${filled} hasilnya ${say(is)}, dianggap ${result}` : one.kind === "value" ? `Syaratnya ${say(is)}${typeof is === "boolean" ? "" : `, dianggap ${result}`}` : `${one.text} isinya ${say(is)}${typeof is === "boolean" ? "" : `, dianggap ${result}`}`;
    step(line, () => `${why()}, jadi ${then(result)}.`, { check: { text: one.text, filled, result, sides: sides ?? [{ text: one.text, result }] } });
    return result;
  }
  /** What was worked out before it went into a name. */
  const first = (one: Worked) => one.worked ? `Sisi kanan ${one.joined ? "disambung" : "dihitung dulu"}: ${one.whole()}${typeof one.value === "boolean" ? " hasilnya " : " = "}${say(one.value)}. ` : "";
  /** Whether a name now points at a thing that another name already had. */
  const shares = (from: Expr | undefined, is: Value) => isRef(is) && !!from && (from.kind === "name" || from.kind === "part");
  const kindOf = (is: Value) => (isRef(is) ? heap.get(is.ref)!.kind : "");

  function perform(one: Statement): End {
    const held = hands.length, free = () => { hands.length = held; }, { line } = one;
    here().line = line;
    switch (one.kind) {
      case "let": {
        const { name } = one, slot = here().scope.slots.get(name)!, other = here().scope === top && Object.hasOwn(given, name);
        const right = other ? value(make(given[name])) : one.value ? work(one.value) : undefined;
        Object.assign(slot, { value: right?.value, ready: true });
        free();
        step(line, () => !right ? `${name} dibuat, tapi belum diisi. Isinya undefined.` : shares(one.value, right.value) ? `${name} dibuat, menunjuk ${kindOf(right.value)} yang sama dengan ${right.whole()}.` : `${first(right)}${name} dibuat, isinya ${say(right.value)}.`, { touched: slot });
        return;
      }
      case "set": {
        const { to, by } = one, spot = to.kind === "part" ? place(to) : undefined;
        const old = !by ? undefined : to.kind === "part" ? value(get(to, spot!.of.value, spot!.at)) : value(slotOf((to as Expr & { kind: "name" }).name, to.line).value);
        const right = one.value && work(one.value), more = by === "++" || by === "--";
        const is = more ? Number(bare(old!.value)) + (by === "++" ? 1 : -1) : old ? sum(by, old.value, right!.value) : right!.value;
        const before = to.kind === "name" ? find(to.name)?.value : isRef(spot!.of.value) ? heap.get(spot!.of.value.ref)!.items.find((held) => held.name === spot!.at)?.value : undefined;
        let touched: Slot | Held, fresh = false, where = () => to.text;
        if (to.kind === "part") { ({ held: touched, fresh } = put(to, spot!.of.value, spot!.at, is)); where = spot!.path; }
        else {
          const { name } = to as Expr & { kind: "name" };
          if (!find(name) && (name === "Number" || name === "String" || name === "console")) throw new Fault(line, `${name} bukan variabel, jadi isinya tidak bisa diganti.`);
          const slot = slotOf(name, to.line);
          if (slot.fixed) throw new Fault(line, `${name} dibuat dengan const, jadi isinya tidak bisa diganti. Pakai let kalau isinya perlu berubah.`, "TypeError: Assignment to constant variable.");
          slot.value = is;
          touched = slot;
        }
        const worked: Worked = old && right ? value(is, { whole: () => `${old.said()} ${by} ${right.said()}`, worked: true, joined: by === "+" && typeof is === "string" }) : right ?? value(is);
        free();
        step(line, () => more ? `Isi ${where()} ${by === "++" ? "bertambah" : "berkurang"} 1, jadi ${say(is)}.` : !old && shares(one.value, is) ? `${where()} sekarang menunjuk ${kindOf(is)} yang sama dengan ${right!.whole()}.`
          : fresh ? `${first(worked)}${where()} diisi ${say(is)}.` : `${first(worked)}Isi ${where()} diganti jadi ${say(is)}.${/* Another name may still lead to it. */ isRef(before) ? "" : " Yang lama hilang."}`, { touched });
        return;
      }
      case "loose": {
        const { value: from } = one, is = work(from), own = from.kind === "call" ? from.of : undefined;
        free();
        if (own?.text === "console.log" && !find("console")) step(line, () => `Layar menampilkan ${printed.at(-1) || "baris kosong"}.`);
        else if (own?.kind === "part" && isMove(own)) step(line, () => moved(own, from as Expr & { kind: "call" }, is), { touched: own.key.text === "push" && (from as Expr & { kind: "call" }).args.length ? pushed : undefined });
        // A call that gives nothing back has said so itself.
        else if (!(own && is.value === undefined)) step(line, () => isFn(is.value) ? `${from.text} itu fungsi, tapi belum dipanggil. Tambahkan kurung: ${from.text}().` : `Hasilnya ${say(is.value)}, tapi tidak disimpan ke mana-mana.`);
        return;
      }
      case "function": {
        here().scope.slots.get(one.name)!.seen = true;
        step(line, () => `Fungsi ${one.name} dibuat. Isinya baru jalan waktu ${one.name}() dipanggil.`, { touched: here().scope.slots.get(one.name)! });
        return;
      }
      case "if": return test(one.test, line, (yes) => yes ? "isi if dijalankan" : one.other ? isElseIf(one.other) ? "syarat berikutnya diperiksa" : "isi else yang dijalankan" : "isi if dilewati") ? inside(one.then) : one.other && inside(one.other);
      case "while": {
        while (test(one.test, line, (yes) => yes ? "isi loop dijalankan" : "loop berhenti")) { const end = inside(one.body); if (end === "break") break; if (end) return end; }
        return;
      }
      case "for": return counted(one);
      case "block": return inside(one.body);
      case "break": step(line, () => "break menghentikan loop."); return "break";
      case "return": {
        const is = one.value ? work(one.value) : value(undefined), frame = here();
        frame.gives = { value: is.value };
        free();
        step(line, () => `${is.worked ? `${is.joined ? "Disambung" : "Dihitung dulu"}: ${is.whole()}${typeof is.value === "boolean" ? " hasilnya " : " = "}${say(is.value)}. ` : ""}Fungsi ${frame.name} selesai${one.value ? `, dan ${say(is.value)} dibawa` : ". Kembali"} ke baris ${frame.back}.`);
        return { gives: is.value };
      }
    }
  }
  const isElseIf = ({ list }: Body) => list.length === 1 && list[0]!.kind === "if";
  const isMove = (of: Expr & { kind: "part" }) => of.dot && (of.key.text === "push" || of.key.text === "pop");
  function moved(of: Expr & { kind: "part" }, from: Expr & { kind: "call" }, is: Worked) {
    if (of.key.text === "pop") return `${say(is.value)} diambil dari ujung ${of.of.text}.`;
    const last = is.whole().slice(of.text.length + 1, -1);
    return from.args.length ? `${last} ditambahkan di ujung ${of.of.text}.` : `Tidak ada yang ditambahkan ke ${of.of.text}.`;
  }
  function counted(one: Statement & { kind: "for" }): End {
    const frame = here(), { scope } = frame;
    frame.scope = new Scope(scope);
    if (one.first) { prepare([one.first], frame.scope); perform(one.first); }
    let end: End;
    for (;;) {
      if (one.test) { if (!test(one.test, one.line, (yes) => yes ? "isi loop dijalankan" : "loop berhenti")) break; }
      else step(one.line, () => "Loop ini tidak punya syarat, jadi isinya dijalankan.");
      end = inside(one.body);
      if (end) break;
      // Every round has names of its own, for a function that was made inside and remembers them.
      const round = new Scope(scope);
      for (const [name, slot] of frame.scope.slots) round.slots.set(name, { ...slot });
      frame.scope = round;
      if (one.then) perform(one.then);
    }
    frame.scope = scope;
    return end === "break" ? undefined : end;
  }

  let error: Broke | undefined;
  try {
    if (before) {
      const there = parse(before);
      quiet = true;
      prepare(there.list, top);
      run(there.list);
      for (const slot of top.slots.values()) if (isFn(slot.value)) slot.seen = false;
      quiet = false;
      printed.length = count = 0;
    }
    const program = parse(code), extra = ask === undefined ? undefined : parse(ask).list[0];
    ({ made } = program);
    const twice = made.find((one) => !one.within && !one.block && !one.loop && top.slots.has(one.name));
    if (twice) throw new Fault(twice.line, `${twice.name} sudah ada di kotak Sudah jadi. Pakai saja, atau beri nama lain.`, `SyntaxError: Identifier '${twice.name}' has already been declared`);
    prepare(program.list, top);
    run(program.list);
    if (extra?.kind === "loose") asked = { value: plain(work(extra.value).value) };
  } catch (caught) {
    // Brackets inside brackets without end would fill the memory of the browser itself.
    const fault = caught instanceof Fault ? caught : caught instanceof RangeError ? new Fault(here().line, "Programnya terlalu dalam untuk dijalankan di sini.") : undefined;
    if (!fault) throw caught;
    const cut = fault.real?.indexOf(": ") ?? -1, started = !fault.real?.startsWith("SyntaxError") && count > 0;
    error = { line: fault.line, text: fault.message, ...(fault.real && { real: { name: fault.real.slice(0, cut), text: fault.real.slice(cut + 2) } }), ...(fault.unused && { unused: true }), ...(fault.endless && { endless: true }),
      calls: started || fault.real && !fault.real.startsWith("SyntaxError") ? frames.map(({ name, line }, i) => ({ name, line: i === frames.length - 1 ? fault.line : line })).reverse() : [] };
  }
  return { steps, printed, count, error, asked };
}

/** Every step of a program. `given` replaces what a name of the program itself starts with, to see whether it still works for other values. */
export function trace(code: string, given: Record<string, Plain> = {}, limits?: Limits): Trace {
  const { steps, error } = execute(code, given, true, limits);
  return error ? { steps, error } : { steps };
}
/** The same without the steps, for judging: what it shows, how many steps it took, and where it broke. */
export function result(code: string, given: Record<string, Plain> = {}, limits?: Limits): { printed: string[]; count: number; error?: Broke } {
  const { printed, count, error } = execute(code, given, false, limits);
  return { printed, count, error };
}
/** What a piece such as `luas(3, 4)` is worth after the program has run. Undefined as well when it broke on the way. */
export const valueOf = (code: string, piece: string, given: Record<string, Plain> = {}, limits?: Limits): Plain => execute(code, given, false, limits, piece).asked?.value;
/** The step at the `nth` time a line has run, to draw a program that stands still there. Of a line that calls a function this is after the call. */
export const stepAt = (code: string, line: number, nth = 1): Step | undefined => trace(code).steps.filter((one) => one.line === line)[nth - 1];
/** The most calls that ever waited on each other, without the program itself. */
export const heightOf = (steps: Step[]) => Math.max(0, ...steps.map((one) => one.calls.length - 1));

const read = (code: string) => { try { return tokensOf(code); } catch { return []; } };
/** Every name a program makes, for the buttons beside the editor. Read from the words, so half a program will do. */
export function namesIn(code: string): string[] {
  const names = new Set<string>(), tokens = read(code);
  // While a quote is still open nothing can be read, and the buttons must not disappear then.
  if (!tokens.length) for (const [, name] of code.matchAll(/\b(?:let|const|function)\s+([\p{L}_$][\p{L}\d_$]*)/gu)) names.add(name!);
  tokens.forEach(({ kind, is }, i) => {
    const next = tokens[i + 1];
    if (kind !== "word" || next?.kind !== "word") return;
    if (is === "let" || is === "const" || is === "function") names.add(next.is);
    if (is === "function") for (let at = i + 3; tokens[at] && ![")", "{"].includes(tokens[at]!.is); at++) if (tokens[at]!.kind === "word") names.add(tokens[at]!.is);
  });
  return [...names];
}
/** The functions a piece of code makes, without what is inside them. */
export const functionsIn = (code: string) => { try { return parse(code).list.flatMap((one) => (one.kind === "function" ? [one.name] : [])); } catch { return []; } };
/** Every name that something in an object has, written as `nama: ...`. */
export function keysIn(code: string): string[] {
  const tokens = read(code);
  return [...new Set(tokens.filter(({ kind }, i) => kind === "word" && tokens[i + 1]?.is === ":").map(({ is }) => is))];
}
/** Whether a program uses all these words and signs. What stands in a text or after // does not count. */
export const uses = (code: string, ...pieces: string[]) => { const tokens = read(code); return pieces.every((piece) => tokens.some(({ kind, is }) => kind !== "text" && is === piece)); };
