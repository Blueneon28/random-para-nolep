import { type ReactNode, useEffect, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { tx, txNode, useBi } from "../lib/lang";
import { isCalm } from "../lib/settings";
import { Editor, Keys } from "../toys/Editor";
import { Machine, type View } from "../toys/Machine";
import type { Piece } from "../toys/pieces";
import { Ready } from "../toys/Program";
import { functionsIn, keysIn, type Limits, namesIn, type Plain, result } from "../toys/run";
import { type Run, useRun } from "../toys/useRun";
import { RunButton } from "../toys/RunButton";
import { Scene, type SceneProps } from "./Scene";
import css from "./Jalankan.module.css";

/** What a finished program is worth. `wrong` says why not, and with a belief it goes in the notes. */
export type Judged = { goals: [goal: string, met: boolean][]; wrong?: ReactNode; belief?: [thought: string, truth: string] };
export type Judge = (code: string) => Judged;
/** `broken` also asks the judge about a program that stopped on an error, for an exercise that looks for one. The judge reads it from `result(code).error`. */
export type Judging = Limits & { broken?: boolean };
/** The last thing a program shows, also when some names start with another value. */
export const lastOf = (code: string, given?: Record<string, Plain>, limits?: Limits) => shownBy(code, given, limits).at(-1);
/** Every line it shows, one text for each console.log. */
export const shownBy = (code: string, given?: Record<string, Plain>, limits?: Limits) => result(code, given, limits).printed;

/** How far to scroll so that the whole reply is in sight, with the memory above it where both fit. Where the reply itself is too long, its beginning counts. */
function toReply() {
  const box = (one: string) => document.querySelector(one)?.getBoundingClientRect(), say = box(".dock .say"), moves = box(".dock .moves"), machine = box("[data-machine]");
  if (!say?.height || !moves || !machine) return 0;
  // The stamp sticks out above the reply.
  const top = Math.max(0, box(".bar")?.bottom ?? 0) + 4, least = say.bottom - moves.top, both = say.bottom - machine.top <= moves.top - top;
  const most = (both ? machine.top : say.top - 24) - top;
  return most < least ? most : Math.min(most, Math.max(least, 0));
}
/** Only the pane moves. Asking the line itself would move the page as well, away from the result. Once a run has ended, the choice that led to it counts instead of the last line. */
function toLine(ended: boolean) {
  const line = document.querySelector<HTMLElement>(".line.hot"), pane = [".code", ".stack"].map((one) => line?.closest<HTMLElement>(one)).find((one) => one && /auto|scroll/.test(getComputedStyle(one).overflowY) && one.scrollHeight > one.clientHeight + 1);
  if (!line || !pane) return;
  const picked = ended && pane.querySelector<HTMLElement>(".options [aria-pressed=true]"), edge = pane.getBoundingClientRect().bottom;
  pane.scrollTop += picked ? picked.getBoundingClientRect().bottom - edge : line.getBoundingClientRect().bottom - edge + line.offsetHeight;
}
/** Brings a run into view. On a page that scrolls: what it remembers and shows while it goes on, and the reply once it has ended. In a pane that does: the line that runs. */
export function useSight(run: Run, solved: boolean) {
  const goes = run.at >= 0 && !run.ended;
  useEffect(() => {
    if (run.at < 0) return;
    const scrolls = () => document.documentElement.scrollHeight > innerHeight + 1, behavior = isCalm() ? "auto" : "smooth";
    if (goes) { if (scrolls()) document.querySelector("[data-machine]")?.scrollIntoView({ block: "start", behavior }); return; }
    // The reply gets its full height a moment later, and only then the page may be longer than the screen. A hint opens under it as well.
    const watcher = new ResizeObserver(() => { toLine(run.ended); const by = scrolls() ? toReply() : 0; if (Math.abs(by) > 1) scrollBy({ top: by, behavior }); });
    const scene = document.querySelector(".scene");
    document.querySelectorAll(".dock .say, [data-machine]").forEach((one) => watcher.observe(one));
    if (!scene) return () => watcher.disconnect();
    // The code and the task settle too, but only for a moment: what opens or is typed later may not pull the page back.
    watcher.observe(scene);
    const settled = window.setTimeout(() => watcher.unobserve(scene), 400);
    return () => { clearTimeout(settled); watcher.disconnect(); };
  }, [goes, run.ended, solved]);
  useEffect(() => {
    toLine(run.ended);
  }, [run.line, run.ended, solved]);
}

/** Runs a program and judges it once it has ended. What was solved stays solved, also when it is walked through again. */
export function useJudged(code: string, judge: Judge, where: { lesson: string; scene: string }, { broken, ...limits }: Judging = {}) {
  const run = useRun(code, limits), [solved, solve] = useState(false);
  const result = run.ended && (broken || !run.broke) ? judge(code) : null, right = !!result && result.goals.every(([, met]) => met);
  useEffect(() => {
    if (right) solve(true);
    else if (result?.belief) journal.add({ ...where, kind: "guess", ok: false, thought: result.belief[0], truth: result.belief[1] });
  }, [run.ended]);
  useSight(run, solved);
  const bi = useBi();
  const goals = (result ?? judge("")).goals.map(([goal, met]): [string, boolean] => [goal, solved || (!!result && met)]);
  return { run, solved, miss: run.ended && !right && !solved, goals,
    why: solved ? undefined : run.ended && run.broke && !result?.wrong ? <p><b>{bi("Baris", "Line")} {run.broke.line}.</b> {tx(run.broke.text, where.lesson)}</p> : run.ended && !right ? <p>{txNode(result!.wrong, where.lesson)}</p> : undefined };
}
export const Goals = ({ list }: { list: [string, boolean][] }) => {
  useBi();
  return <ul className="goals">{list.map(([goal, met]) => <li key={goal} data-done={met}>{tx(goal)}</li>)}</ul>;
};

type Props = SceneProps & { id: string; title: string; ask: ReactNode; todo: ReactNode; file: string; start: string; judge: Judge; /** Given the code where another way to solve it deserves another reply. */ done: ReactNode | ((code: string) => ReactNode); hints: string[]; next?: string;
  /** The pieces this lesson offers above the code, and names of its own besides those in the program. */
  words?: Piece[]; signs?: Piece[]; names?: string[];
  /** What the program has to show, kept above the code while someone writes. After a run the code and the reply need the room. */
  want?: ReactNode;
  /** How the memory is drawn. */
  view?: View;
  /** A box of functions that are there already. The judge has to give the same code to `shownBy` and `valueOf`, as `{ before }`. */
  ready?: { code: string; says: ReactNode } } & Omit<Judging, "before">;
/** A program that is typed, or put together from the buttons above it, and then run. */
export function WriteIt({ file, start, judge, done, words, signs, names = [], want, view, ready, broken, deep, ...frame }: Props) {
  const bi = useBi();
  const [code, write] = useState(start), offered = [...new Set([...(ready ? functionsIn(ready.code) : []), ...namesIn(code), ...names, ...keysIn(code).map((one) => `.${one}`)])];
  const { run, solved, miss, goals, why } = useJudged(code, judge, { lesson: frame.lesson, scene: frame.id }, { broken, deep, before: ready?.code });
  return (
    <Scene {...frame} solved={solved} miss={miss} action={solved ? undefined : <RunButton run={run} />}
      say={run.at < 0 && !solved ? undefined : <>{(broken || !run.broke) && <Goals list={goals} />}{solved ? typeof done === "function" ? done(code) : done : why}</>}>
      <Pane className="case" label={bi("Isi memori dan layar", "Memory and screen")}><Machine run={run} slim {...view} /></Pane>
      <section className="files" aria-label={bi("Kode", "Code")} data-keys>
        {/* After a run the code and the reply need the room, as with what is wanted. */}
        {ready && run.at < 0 && !solved && <Ready {...ready} />}
        <div className="tabs"><span>{file}</span></div>
        {!solved && <Keys title={file} names={offered} words={words} signs={signs} onBack={run.at < 0 ? undefined : run.reset} />}
        {want && !solved && run.at < 0 && <div className={css.want}><b>{bi("Yang diminta", "Required")}</b>{want}</div>}
        <div className="sheet"><Editor title={file} value={code} readOnly={solved} onChange={write} /></div>
      </section>
    </Scene>
  );
}
