import { type Files, fileId } from "./ids";

/** Lines `from` up to `to` of the old text became lines `at` up to `end` of the new one. */
type Change = { from: number; to: number; at: number; end: number };
export const linesOf = (text: string) => (text ? text.replace(/\n$/, "").split("\n") : []);

/** The fewest lines to take out and put in. Where a line could stand in two places, the lower one is taken, as Git does. */
export function changes(old: string[], now: string[]): Change[] {
  const same = Array.from({ length: old.length + 1 }, () => new Uint32Array(now.length + 1));
  for (let i = old.length - 1; i >= 0; i--) for (let j = now.length - 1; j >= 0; j--) same[i]![j] = old[i] === now[j] ? same[i + 1]![j + 1]! + 1 : Math.max(same[i + 1]![j]!, same[i]![j + 1]!);
  const out: Change[] = [];
  let i = 0, j = 0;
  while (i < old.length || j < now.length) {
    if (i < old.length && j < now.length && old[i] === now[j]) { i++; j++; continue; }
    const from = i, at = j;
    while ((i < old.length || j < now.length) && !(i < old.length && j < now.length && old[i] === now[j])) {
      if (j >= now.length || (i < old.length && same[i + 1]![j]! >= same[i]![j + 1]!)) i++; else j++;
    }
    out.push({ from, to: i, at, end: j });
  }
  // A block that was only added or only removed slides down while the line under it equals its first.
  for (let k = out.length - 1; k >= 0; k--) {
    const one = out[k]!, next = out[k + 1], text = one.from === one.to ? now : old;
    if (one.from !== one.to && one.at !== one.end) continue;
    const start = () => (text === now ? one.at : one.from), stop = () => (text === now ? one.end : one.to);
    while (stop() < text.length && text[start()] === text[stop()] && !(next && (one.to >= next.from || one.end >= next.at))) { one.from++; one.to++; one.at++; one.end++; }
    if (next && one.to === next.from && one.end === next.at) out.splice(k, 2, { from: one.from, to: next.to, at: one.at, end: next.end });
  }
  return out;
}

const AROUND = 3;
const span = (from: number, count: number) => `${count ? from + 1 : from}${count === 1 ? "" : `,${count}`}`;
/** The changed pieces of one file, each with three lines around it. */
function pieces(old: string[], now: string[]) {
  const groups: Change[][] = [];
  for (const one of changes(old, now)) {
    const last = groups.at(-1);
    if (last && one.from - last.at(-1)!.to <= AROUND * 2) last.push(one); else groups.push([one]);
  }
  return groups.flatMap((group) => {
    const first = group[0]!, last = group.at(-1)!, before = Math.min(AROUND, first.from), after = Math.min(AROUND, old.length - last.to);
    const from = first.from - before, to = last.to + after, at = first.at - before, end = last.end + after;
    // The nearest line above that starts with a letter is shown as a landmark.
    const above = old.slice(0, from).filter((line) => /^[A-Za-z_$]/.test(line)).at(-1);
    const out = [`@@ -${span(from, to - from)} +${span(at, end - at)} @@${above ? ` ${above.slice(0, 80).trimEnd()}` : ""}`];
    let i = from;
    for (const one of group) {
      while (i < one.from) out.push(` ${old[i++]}`);
      for (; i < one.to; i++) out.push(`-${old[i]}`);
      for (let j = one.at; j < one.end; j++) out.push(`+${now[j]}`);
    }
    while (i < to) out.push(` ${old[i++]}`);
    return out;
  });
}
const differing = (old: Files, now: Files) => [...new Set([...Object.keys(old), ...Object.keys(now)])].sort().filter((name) => old[name] !== now[name]);

/** What `git diff` prints between two sets of files. */
export const diffText = (old: Files, now: Files) => differing(old, now).flatMap((name) => {
  const a = old[name], b = now[name], number = (text?: string) => (text === undefined ? "0000000" : fileId(text).slice(0, 7));
  const body = pieces(linesOf(a ?? ""), linesOf(b ?? "")), whole = a !== undefined && b !== undefined;
  return [`diff --git a/${name} b/${name}`, ...(a === undefined ? ["new file mode 100644"] : b === undefined ? ["deleted file mode 100644"] : []), `index ${number(a)}..${number(b)}${whole ? " 100644" : ""}`,
    ...(body.length ? [`--- ${a === undefined ? "/dev/null" : `a/${name}`}`, `+++ ${b === undefined ? "/dev/null" : `b/${name}`}`, ...body] : [])];
});

const count = (n: number, one: string, sign: string) => `${n} ${one}${n === 1 ? "" : "s"}(${sign})`;
/** How much changed, as `commit` and `merge` report it. A commit leaves out the line for each file. */
export function statText(old: Files, now: Files, each: boolean) {
  const rows = differing(old, now).map((name) => {
    const all = changes(linesOf(old[name] ?? ""), linesOf(now[name] ?? ""));
    return { name, plus: all.reduce((sum, one) => sum + one.end - one.at, 0), minus: all.reduce((sum, one) => sum + one.to - one.from, 0) };
  });
  if (!rows.length) return [];
  const plus = rows.reduce((sum, row) => sum + row.plus, 0), minus = rows.reduce((sum, row) => sum + row.minus, 0);
  const wide = Math.max(...rows.map(({ name }) => name.length)), digits = Math.max(...rows.map((row) => String(row.plus + row.minus).length));
  return [
    ...(each ? rows.map((row) => ` ${row.name.padEnd(wide)} | ${String(row.plus + row.minus).padStart(digits)} ${"+".repeat(row.plus)}${"-".repeat(row.minus)}`.trimEnd()) : []),
    ` ${rows.length} file${rows.length === 1 ? "" : "s"} changed${plus || !minus ? `, ${count(plus, "insertion", "+")}` : ""}${minus || !plus ? `, ${count(minus, "deletion", "-")}` : ""}`,
    ...rows.flatMap(({ name }) => (old[name] === undefined ? [` create mode 100644 ${name}`] : now[name] === undefined ? [` delete mode 100644 ${name}`] : [])),
  ];
}

/** A stretch of our lines with the stretch of theirs that belongs in the same place. */
type Region = { take: "ours" | "theirs" | "both"; a: number; aEnd: number; b: number; bEnd: number };
/** Puts two changed copies of one text together. Changes that touch each other are a conflict, also when no line is the same. */
export function mergeLines(base: string[], ours: string[], theirs: string[], names: [ours: string, theirs: string]) {
  const mine = changes(base, ours), other = changes(base, theirs), found: Region[] = [];
  const add = (take: Region["take"], a: number, aEnd: number, b: number, bEnd: number) => {
    const last = found.at(-1);
    if (last && (a <= last.aEnd || b <= last.bEnd)) { if (last.take !== take) last.take = "both"; last.aEnd = aEnd; last.bEnd = bEnd; } else found.push({ take, a, aEnd, b, bEnd });
  };
  let i = 0, j = 0;
  // How far a place in the base has moved in the copy whose next change is `k`.
  const moved = (list: Change[], k: number, whole: string[]) => (k < list.length ? list[k]!.at - list[k]!.from : whole.length - base.length);
  while (i < mine.length || j < other.length) {
    const x = mine[i], y = other[j];
    if (x && (!y || x.to < y.from)) { const by = moved(other, j, theirs); add("ours", x.at, x.end, x.from + by, x.to + by); i++; continue; }
    if (y && (!x || y.to < x.from)) { const by = moved(mine, i, ours); add("theirs", y.from + by, y.to + by, y.at, y.end); j++; continue; }
    const p = x!, q = y!;
    if (!(p.from === q.from && p.to === q.to && ours.slice(p.at, p.end).join("\n") === theirs.slice(q.at, q.end).join("\n") && p.end - p.at === q.end - q.at)) {
      const from = Math.min(p.from, q.from), to = Math.max(p.to, q.to);
      add("both", p.at - (p.from - from), p.end + (to - p.to), q.at - (q.from - from), q.end + (to - q.to));
    }
    if (p.to >= q.to) j++;
    if (q.to >= p.to) i++;
  }
  // Lines both sides agree on are not part of the conflict, unless only a few of them stand between two.
  const apart = found.flatMap((one): Region[] => {
    if (one.take !== "both" || one.a === one.aEnd || one.b === one.bEnd) return [one];
    return changes(ours.slice(one.a, one.aEnd), theirs.slice(one.b, one.bEnd)).map((piece) => ({ take: "both", a: one.a + piece.from, aEnd: one.a + piece.to, b: one.b + piece.at, bEnd: one.b + piece.end }));
  });
  const regions: Region[] = [];
  for (const one of apart) {
    const last = regions.at(-1);
    if (last && last.take === "both" && one.take === "both" && one.a - last.aEnd <= 3) { last.aEnd = one.aEnd; last.bEnd = one.bEnd; } else regions.push({ ...one });
  }
  const out: string[] = [];
  let at = 0, conflict = false;
  for (const { take, a, aEnd, b, bEnd } of regions) {
    out.push(...ours.slice(at, a));
    if (take === "both") { conflict = true; out.push(`<<<<<<< ${names[0]}`, ...ours.slice(a, aEnd), "=======", ...theirs.slice(b, bEnd), `>>>>>>> ${names[1]}`); }
    else out.push(...(take === "ours" ? ours.slice(a, aEnd) : theirs.slice(b, bEnd)));
    at = aEnd;
  }
  out.push(...ours.slice(at));
  return { text: out.length ? `${out.join("\n")}\n` : "", conflict };
}
