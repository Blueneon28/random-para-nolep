import type { ReactNode } from "react";
import { bi as biStatic, tx, useBi } from "../lib/lang";
import { Arrows } from "./Arrows";
import { type Broke, type Call, isFn, isRef, PROGRAM, type Side, type Step, type Thing, type Value } from "./run";
import { Sides } from "./Sides";
import type { Run } from "./useRun";
import css from "./Machine.module.css";
import { Js } from "./Program";
import code from "./Program.module.css";

/** More lines than this would push everything else off a phone. */
const LINES = 8;
/** Calls that wait on each other are drawn up to here. Of more than this the ones in the middle are counted. */
const CALLS = 5;
const labelOf = ({ kind, id }: Thing) => `${kind} ${id}`;

/** Which names stand at an index of an array. */
type Marks = [name: string, at: number][];
/** One value. An array shows its indexes and an object its names, or both only the label of the thing they point at. */
function Shown({ value, things = [], apart, inside = [], marks }: { value: Value; things?: Thing[]; apart?: boolean; inside?: number[]; marks?: Marks }): ReactNode {
  if (typeof value === "string") return <span className={code.text}>{`"${value}"`}</span>;
  if (isFn(value)) return biStatic("fungsi", "function");
  if (!isRef(value)) return <span className={typeof value === "number" ? code.figure : code.word}>{String(value)}</span>;
  const thing = things.find((one) => one.id === value.ref);
  if (!thing) return "...";
  return apart || inside.includes(thing.id) ? <span className={css.points} data-to={thing.id}>{labelOf(thing)}</span> : <Items thing={thing} things={things} inside={[...inside, thing.id]} marks={marks} />;
}
function Items({ thing, things, apart, inside, marks = [] }: { thing: Thing; things: Thing[]; apart?: boolean; inside?: number[]; marks?: Marks }) {
  if (!thing.items.length) return <span className={css.none}>{thing.kind === "array" ? "[ ]" : "{ }"}</span>;
  return <span className={css.items} data-kind={thing.kind}>{thing.items.map(({ name, value, touched }) => {
    const here = marks.filter(([, at]) => String(at) === name);
    return <span className={css.item} key={name} data-touched={touched || undefined}><small data-no-tx="">{name}</small><b><Shown value={value} things={things} apart={apart} inside={inside} /></b>{here.map(([mark]) => <i key={mark} data-no-tx="">{mark}</i>)}</span>;
  })}</span>;
}

type BoxProps = { name: string; value: Value; touched?: boolean; /** Needed for a value that is an array or an object. */ things?: Thing[]; apart?: boolean; /** Names that stand at one of its indexes. */ marks?: Marks };
/** One name with what it holds. The name stays as it is in the code, also in English. */
export const Box = ({ name, value, touched, things, apart, marks }: BoxProps) => (
  <div className={css.box} data-box="" data-touched={touched || undefined}><small data-no-tx="">{name}</small><b key={typeof value === "object" ? "thing" : String(value)}><Shown value={value} things={things} apart={apart} marks={marks} /></b></div>
);

export type View = {
  /** Arrays and objects stand by themselves, and a name says which one it points at. Without it they are drawn in the box of the name. */
  apart?: boolean;
  /** With `apart`, also those that nothing points at any more. */
  lost?: boolean;
  /** The name of the file, to show an error on the screen as the browser words it too. */
  original?: string;
  /** Leaves functions out of the memory, for a lesson where they only take room. */
  bare?: boolean;
  /** For an array by its name, the names that stand at one of its indexes, such as `{ nilai: ["kiri", "tengah", "kanan"] }`. */
  marks?: Record<string, string[]>;
  /** Says how high the calls have been stacked so far. */
  height?: boolean;
};

const holds = (call: Call, { bare, apart, marks }: View, things: Thing[], broke: boolean) => call.holds.filter((one) => !bare || !isFn(one.value))
  .map(({ name, value, touched }, i) => <Box key={`${name}${i}`} name={name} value={value} touched={!broke && touched} things={things} apart={apart}
    marks={marks?.[name]?.flatMap((mark): Marks => { const at = [...call.holds].reverse().find((one) => one.name === mark)?.value; return typeof at === "number" ? [[mark, at]] : []; })} />);
/** What each call remembers, with the one that runs now on top. */
function Calls({ calls, view, things, broke }: { calls: Call[]; view: View; things: Thing[]; broke: boolean }) {
  const bi = useBi();
  const all = calls.map((call, i) => ({ call, i })).reverse(), hidden = all.length > CALLS ? all.splice(CALLS - 2, all.length - CALLS + 1).length : 0;
  const rows: ReactNode[] = all.map(({ call, i }) => {
    const boxes = holds(call, view, things, broke), runs = i === calls.length - 1;
    return (
      <li key={i} data-runs={runs || undefined}>
        <h3><b data-no-tx="">{call.name}</b><span>{runs ? `${bi("baris", "line")} ${call.line}` : `${bi("menunggu di baris", "waiting at line")} ${call.line}`}</span></h3>
        {(boxes.length > 0 || call.gives) && <div className={css.boxes}>{boxes}{call.gives && <Box name="return" value={call.gives.value} touched={!broke} things={things} apart={view.apart} />}</div>}
      </li>
    );
  });
  if (hidden) rows.splice(-1, 0, <li key="more" className={css.more}>{bi(`${hidden} panggilan lain menunggu`, `${hidden} more calls waiting`)}</li>);
  return <ol className={css.calls}>{rows}</ol>;
}

const sideOf = ({ text, result }: Side) => <li key={text}><code><Js code={text} /></code><b data-result={result}>{result === undefined ? biStatic("tidak diperiksa", "not checked") : String(result)}</b></li>;
/** An error the way Chrome prints it, without “Uncaught” and without the column. */
export const worded = ({ real, calls }: Broke, file: string) => real && [`${real.name}: ${real.text}`, ...calls.slice(0, CALLS).map(({ name, line }) => `    at ${name === PROGRAM ? `${file}:${line}` : `${name} (${file}:${line})`}`)].join("\n");

/** The names of every call with what they hold, and with `apart` the things they point at. */
function Remembered({ step, view, broke, things: any }: { step?: Step; view: View; broke: boolean; /** There will be things, so their place is kept. */ things: boolean }) {
  const bi = useBi();
  const { things = [], calls = [] } = step ?? {}, boxes = calls.length === 1 ? holds(calls[0]!, view, things, broke) : [], kept = things.filter((one) => view.lost || !one.lost);
  const memory = <>
    <section aria-label={bi("Yang diingat program", "Program memory")}><h2>{bi("Yang diingat", "Memory")}</h2>
      {calls.length > 1 ? <Calls calls={calls} view={view} things={things} broke={broke} /> : <div className={css.boxes}>{boxes.length ? boxes : <p>{bi("Belum ada.", "None yet.")}</p>}</div>}
    </section>
    {view.apart && any && <section aria-label={bi("Array dan objek", "Arrays and objects")}><h2>{bi("Array dan objek", "Arrays and objects")}</h2>
      <div className={css.things}>{kept.length ? kept.map((one) => (
        <div className={css.thing} key={one.id} data-lost={one.lost} data-thing={one.id}><small>{labelOf(one)}{one.lost && <span>{bi("tidak ditunjuk siapa pun", "unreachable")}</span>}</small><Items thing={one} things={things} apart /></div>
      )) : <p>{bi("Belum ada.", "None yet.")}</p>}</div>
    </section>}
  </>;
  return view.apart && any ? <Arrows className={css.apart}>{memory}</Arrows> : memory;
}
/** The memory at one step that stands still, for a question about it. Take the step from `stepAt`. */
export const Memory = ({ step, ...view }: { step?: Step } & View) => <div className={css.machine} data-wide=""><Remembered step={step} view={view} broke={false} things={!!step?.things.length} /></div>;

/**
 * What a running program remembers and shows, and the button that takes it one line further.
 * `slim` is for a scene where someone writes: on a phone it folds to that button until the program runs, and after the
 * last line the button is gone, since the one to change the code takes over. `auto` has no button.
 */
export function Machine({ run, slim, auto, ...view }: { run: Run; slim?: boolean; auto?: boolean } & View) {
  const bi = useBi();
  const { step, broke, at, stops, ended, playing, has, quick } = run, { check, printed = [] } = step ?? {};
  const said = broke && view.original ? worded(broke, view.original) : undefined, early = printed.length - LINES;
  // Once the last line has run nothing waits any more. Where an error stopped it, the calls stay: they show how it got there.
  const left = step && ended && !broke ? { ...step, calls: step.calls.slice(0, 1) } : step;
  return (
    <div className={css.machine} data-machine="" data-slim={(slim && at < 0) || undefined} data-wide={has.things || has.calls || has.check || !!view.original || undefined}>
      <Remembered step={left} view={view} broke={!!broke} things={has.things} />
      {view.height && <p className={css.height}>{bi("Tumpukan paling tinggi:", "Peak stack:")} <b>{run.height}</b> {bi("panggilan", "calls")}</p>}
      {has.check && <section className={css.check} aria-label={bi("Syarat", "Condition")}><h2>{bi("Syarat", "Condition")}</h2>
        {check && !broke ? <ul>{check.sides.length > 1 && check.sides.map(sideOf)}{sideOf({ text: check.text, result: check.result })}</ul> : <p>{broke ? bi("Programnya berhenti karena error.", "Program stopped with an error.") : step ? bi("Baris ini tidak memeriksa syarat.", "This line doesn't check a condition.") : bi("Belum ada yang diperiksa.", "Nothing checked yet.")}</p>}
      </section>}
      <section className={css.screen} aria-label={bi("Layar", "Screen")}><h2>{bi("Layar", "Screen")}</h2>
        <pre>{early > 0 && <span>{bi(`${early} baris lagi di atas`, `${early} more lines above`)}{"\n"}</span>}{printed.length ? printed.slice(-LINES).join("\n") : !said && <span>{bi("Kosong.", "Empty.")}</span>}{said && <span className={css.said} lang="en">{printed.length > 0 && "\n"}{said}</span>}</pre>
      </section>
      {!auto && <div className={css.walk}>
        {!(slim && ended) && <button type="button" disabled={!stops || playing} onClick={run.next}>{at < 0 ? bi("Selangkah", "Step") : ended ? bi("Ulangi", "Restart") : bi("Baris berikutnya", "Next line")}</button>}
        <p aria-live={quick ? "off" : "polite"} data-broke={!!broke || undefined}>{at < 0 ? bi("Programnya belum jalan.", "Program hasn't run yet.") : <><b>{bi("Baris", "Line")} {run.line}.</b> {broke ? bi("Programnya berhenti di sini.", "Program stopped here.") : <Sides text={tx(step!.note)} note />}</>}</p>
      </div>}
    </div>
  );
}
