import { type ReactNode, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { bi, tx, useBi } from "../lib/lang";
import { Code, Line } from "../toys/Code";
import { Machine, type View } from "../toys/Machine";
import { Js, Program } from "../toys/Program";
import { useRun } from "../toys/useRun";
import { RunButton } from "../toys/RunButton";
import { Goals, type Judge, type Judging, useJudged, useSight } from "./Jalankan";
import { Scene, type SceneProps } from "./Scene";
import { Try } from "./Teori";

// `slim` only until a program runs: an empty memory would push the question and its answers off a phone, and afterwards the way to run it again stays.

/** One button of a guess. The right one has no reply of its own: that is `done`. */
export type Guess = { text: string; no?: string; belief?: [thought: string, truth: string] };
type GuessProps = SceneProps & { id: string; title: string; ask: ReactNode; todo: string; file: string; code: string; guesses: Guess[]; done: ReactNode; view?: View;
  /** Stands where the memory comes until something is guessed, for a question about a picture of it. */
  before?: ReactNode };
/** What does this program show? Any guess is really run, so the wrong one is shown wrong by the program itself. */
export function GuessIt({ file, code, guesses, done, view, before, ...frame }: GuessProps) {
  const b = useBi();
  const [picked, pick] = useState<Guess>(), run = useRun(code), right = !!picked && !picked.no;
  const [sealed, seal] = useState(false), solved = (right && run.ended) || sealed;
  if (solved && !sealed) seal(true);
  useSight(run, solved);
  const choose = (one: Guess) => {
    if (run.playing || solved) return;
    pick(one);
    run.play();
    journal.add({ lesson: frame.lesson, scene: frame.id, kind: "guess", ok: !one.no, ...(one.belief && { thought: one.belief[0], truth: one.belief[1] }) });
  };
  return (
    <Scene {...frame} guess solved={solved} miss={!!picked?.no && run.ended} say={solved ? done : picked?.no && run.ended ? <p>{tx(picked.no, frame.lesson)}</p> : undefined}>
      <Pane className="case" label={b("Isi memori dan layar", "Memory and screen")}>{before && run.at < 0 ? <div data-machine="">{before}</div> : <Machine run={run} slim={run.at < 0} auto {...view} />}</Pane>
      <div className="stack">
        <Program title={file} code={code} run={run} />
        <div className="options" role="group" aria-label={b("Pilih tebakanmu", "Pick your guess")}>
          {guesses.map((one) => <button type="button" key={one.text} aria-pressed={picked === one} onClick={() => choose(one)}>{tx(one.text, frame.lesson)}</button>)}
        </div>
      </div>
    </Scene>
  );
}

type OrderProps = SceneProps & { id: string; title: string; ask: ReactNode; todo: string; file: string; /** Shuffled. The same line may be there twice. */ pieces: string[]; judge: Judge; hints: string[]; done: ReactNode; view?: View;
  /** Lines that stand above and below the ones to press, and stay there. With a tail every open place is an empty line, so its number does not change. */
  head?: string; tail?: string;
  /** How many of the pieces fit. Without it all of them. */
  room?: number } & Judging;
/** Whole lines to press into place, so the order is the only thing to think about. */
export function OrderIt({ file, pieces, judge, done, view, broken, deep, head, tail, room = pieces.length, ...frame }: OrderProps) {
  const b = useBi();
  const [chosen, choose] = useState<number[]>([]), whole = chosen.length === room, above = head?.split("\n") ?? [], below = tail?.split("\n") ?? [], open = tail ? Array.from({ length: room - chosen.length }, () => "") : [];
  const code = chosen.length ? [...above, ...chosen.map((at) => pieces[at]!), ...open, ...below].join("\n") : "";
  const { run, solved, miss, goals, why } = useJudged(code, judge, { lesson: frame.lesson, scene: frame.id }, { broken, deep });
  const still = (lines: string[], from: number) => lines.map((line, i) => <Line key={`${from}-${i}`} hot={run.line === from + i + 1} indent={line.search(/\S|$/) / 2}><Js code={line.trimStart()} /></Line>);
  return (
    <Scene {...frame} solved={solved} miss={miss} action={solved ? undefined : <RunButton run={run} />}
      say={<>{(broken || !run.broke) && <Goals list={goals} />}{solved ? done : why ?? (whole ? <p>{b("Salah urutan? Ketuk baris di programmu untuk mengembalikannya.", "Wrong order? Tap a line in your program to put it back.")}</p> : undefined)}</>}>
      <Pane className="case" label={b("Isi memori dan layar", "Memory and screen")}><Machine run={run} slim={run.at < 0} {...view} /></Pane>
      <div className="stack">
        {solved ? <Program title={file} code={code} run={run} /> : <Code title={file} still={!chosen.length}>
          {still(above, 0)}
          {chosen.map((at, i) => <button type="button" key={at} className={run.line === above.length + i + 1 ? "line hot" : "line"} aria-label={b(`${pieces[at]!.trim()} Kembalikan baris ${above.length + i + 1}`, `${pieces[at]!.trim()} Put back line ${above.length + i + 1}`)} onClick={() => choose(chosen.filter((one) => one !== at))}><Js code={pieces[at]!} /></button>)}
          {tail ? open.map((_, i) => <Line key={`open-${i}`}><span className="dim">{b("// masih kosong", "// still empty")}</span></Line>) : !chosen.length && <Line><span className="dim">{head ? b("// pilih barisnya di bawah", "// pick a line below") : b("// programmu masih kosong", "// your program is still empty")}</span></Line>}
          {still(below, above.length + room)}
        </Code>}
        {!solved && <div className="options paths" role="group" aria-label={b("Baris yang bisa dipakai", "Available lines")}>
          {pieces.map((line, at) => !chosen.includes(at) && <button type="button" key={at} disabled={whole} onClick={() => choose([...chosen, at])}><code>{line.trim()}</code></button>)}
        </div>}
      </div>
    </Scene>
  );
}

/** A button that changes the program. With `on` it is one of several to choose from, and without it a switch that says what it does next. */
export type Knob = { id: string; text: ReactNode; on?: boolean; turn: () => void };
type TuneProps = SceneProps & { id: string; title: string; ask: ReactNode; todo: string; file: string; code: string; /** False while a line still has to be chosen, so there is nothing to run. */ ready?: boolean;
  /** Lines with something to press in them, counted from 1. */
  own?: Record<number, ReactNode>;
  knobs?: Knob[]; /** What the buttons are about, for a screen reader. */ label?: string; judge: Judge; hints: string[]; done: ReactNode; view?: View } & Pick<Judging, "broken">;
/** A program that is there already, with one or two things to change in it before it runs. */
export function TuneIt({ file, code, ready = true, own, knobs = [], label, judge, done, view, broken, ...frame }: TuneProps) {
  const b = useBi();
  const { run, solved, miss, goals, why } = useJudged(ready ? code : "", judge, { lesson: frame.lesson, scene: frame.id }, { broken });
  return (
    <Scene {...frame} solved={solved} miss={miss} action={solved ? undefined : <RunButton run={run} />} say={<>{(broken || !run.broke) && <Goals list={goals} />}{solved ? done : why}</>}>
      <Pane className="case" label={b("Isi memori dan layar", "Memory and screen")}><Machine run={run} slim={run.at < 0} {...view} /></Pane>
      <div className="stack">
        <Code title={file} still={solved || !own}>
          {code.split("\n").map((line, i) => <Line key={i} hot={run.line === i + 1} indent={line.search(/\S|$/) / 2}>{(!solved && own?.[i + 1]) || <Js code={line.trimStart()} />}</Line>)}
        </Code>
        {!solved && knobs.length > 0 && <div className="options paths" role="group" aria-label={label}>
          {knobs.map(({ id, text, on, turn }) => <button type="button" key={id} aria-pressed={on} disabled={run.playing} onClick={turn}>{text}</button>)}
        </div>}
      </div>
    </Scene>
  );
}

/** The example of a card: pieces of code to press, each with what it shows on the screen. */
export const shows = (label: string, options: [code: string, shown: string][]) => () => <Try label={label} options={options.map(([code]) => [code, code])}>{(code) => <p>{bi("Di layar:", "On screen:")} <b>{options.find(([one]) => one === code)![1]}</b></p>}</Try>;
/** The same with a sentence for each piece. */
export const says = (label: string, options: [name: string, means: string][]) => () => <Try label={label} options={options.map(([name]) => [name, name])}>{(name) => <p>{options.find(([one]) => one === name)![1]}</p>}</Try>;
