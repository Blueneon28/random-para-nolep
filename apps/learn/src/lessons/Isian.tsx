import { type ReactNode, useState } from "react";
import { Pane } from "../learning/Pane";
import { tx, useBi } from "../lib/lang";
import { Code, Line } from "../toys/Code";
import { Machine } from "../toys/Machine";
import { Js, Program } from "../toys/Program";
import { RunButton } from "../toys/RunButton";
import { Goals, type Judge, useJudged } from "./Jalankan";
import { Scene, type SceneProps } from "./Scene";
import css from "./Isian.module.css";

/** Something to press into an empty line. With `say` the button is a plain sentence, and it turns into its line once it is placed. */
export type Fill = { code: string; say?: string };
type FillProps = SceneProps & { id: string; title: string; ask: ReactNode; todo: string; file: string;
  /** Whole lines, and a number for an empty one: how many steps it stands in. */
  lines: (string | number)[];
  /** Shuffled, and no two the same. There may be more than there are empty lines. */
  fills: Fill[];
  /** What an empty line says. */
  empty: string; /** What the pieces are, for a screen reader. */ label: string;
  judge: Judge; hints: string[]; done: ReactNode };

/** A program with empty lines in it, filled from the top by pressing a piece. A press on a filled line empties it again. */
export function FillIt({ file, lines, fills, empty, label, judge, done, ...frame }: FillProps) {
  const bi = useBi();
  const slots = lines.flatMap((line, i) => (typeof line === "number" ? [i] : [])), [placed, place] = useState<Record<number, Fill>>({});
  const code = lines.map((line, i) => (typeof line === "string" ? line : placed[i] ? "  ".repeat(line) + placed[i].code : "")).join("\n");
  const { run, solved, miss, goals, why } = useJudged(code, judge, { lesson: frame.lesson, scene: frame.id }, { broken: true });
  const next = slots.find((i) => !placed[i]), left = fills.filter((one) => !Object.values(placed).includes(one));
  return (
    <Scene {...frame} solved={solved} miss={miss} action={solved ? undefined : <RunButton run={run} />} say={<>{!run.broke && <Goals list={goals} />}{solved ? done : why}</>}>
      {/* Folded until it runs: an empty memory would push the pieces off a phone. */}
      <Pane className="case" label={bi("Isi memori dan layar", "Memory and screen")}><Machine run={run} slim={run.at < 0} /></Pane>
      <div className="stack">
        {solved ? <Program title={file} code={code} run={run} /> : <Code title={file}>
          {lines.map((line, i) => {
            const hot = run.line === i + 1, one = placed[i];
            if (typeof line === "string") return <Line key={i} hot={hot} indent={line.search(/\S|$/) / 2}><Js code={line.trimStart()} /></Line>;
            if (!one) return <Line key={i} indent={line}><span className="dim">// {tx(empty, frame.lesson)}</span></Line>;
            return <button type="button" key={i} className={hot ? "line hot" : "line"} style={{ paddingLeft: `${line * 1.4 + 0.75}rem` }} disabled={run.playing} aria-label={bi(`${one.code} Kosongkan baris ${i + 1}`, `${one.code} Clear line ${i + 1}`)}
              onClick={() => { const { [i]: _, ...rest } = placed; place(rest); }}><Js code={one.code} /></button>;
          })}
        </Code>}
        {!solved && left.length > 0 && <div className={`options paths ${css.pieces}`} role="group" aria-label={tx(label, frame.lesson)}>
          {left.map((one) => <button type="button" key={one.code} disabled={next === undefined || run.playing} onClick={() => { if (next !== undefined) place({ ...placed, [next]: one }); }}>{one.say ? tx(one.say, frame.lesson) : <code>{one.code}</code>}</button>)}
        </div>}
      </div>
    </Scene>
  );
}
