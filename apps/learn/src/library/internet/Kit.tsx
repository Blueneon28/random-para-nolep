import { useState, type CSSProperties, type ReactNode } from "react";
import css from "./Kit.module.css";

/** The pieces every chapter is built from. Each one is a single element, because a bookmark counts the elements of a section. */
export function Figure({ number, caption, children }: { number: string; caption: ReactNode; children: ReactNode }) {
  return <figure className={css.figure} data-moves>
    {children}
    <figcaption><b>Gambar {number}.</b> {caption}</figcaption>
  </figure>;
}

/**
 * Something that changes after a press. It takes the room of the largest thing it can show from the start, because a piece
 * that grows is pushed to the next page, away from the reader who pressed.
 */
export function Changing({ now, all }: { now: ReactNode; all: ReactNode[] }) {
  return <div className={css.changing}>
    <div aria-live="polite">{now}</div>
    {all.map((one, at) => <div key={at} aria-hidden="true" inert className={css.spare}>{one}</div>)}
  </div>;
}

/** Something people believe, and what is true. */
export const Myth = ({ thought, children }: { thought: string; children: ReactNode }) => (
  <div className={css.myth}><p><b>Anggapan:</b> {thought}</p><p><b>Faktanya:</b> {children}</p></div>
);

/** A question whose answers each say why. Another answer may be tried. */
export function Question({ ask, options }: { ask: ReactNode; options: { say: string; right?: true; why: string }[] }) {
  const [picked, pick] = useState<number>();
  const replies = options.map((option) => <p><b>{option.right ? "✓ Benar." : "× Belum tepat."}</b> {option.why}</p>);
  return <div className={css.question}>
    <p>{ask}</p>
    <div role="group" aria-label="Pilihan jawaban">
      {options.map((option, at) => <button type="button" key={option.say} aria-pressed={picked === at} onClick={() => pick(at)}>{option.say}</button>)}
    </div>
    <Changing now={picked !== undefined && replies[picked]} all={replies} />
  </div>;
}

/** Shows its answer after a press, so there is time to think first. */
export function Reveal({ ask, children }: { ask: string; children: ReactNode }) {
  const [shown, show] = useState(false);
  return <div className={css.question}>
    <p>{ask}</p>
    <button type="button" aria-expanded={shown} onClick={() => show(!shown)}>{shown ? "Tutup jawabannya" : "Lihat jawabannya"}</button>
    <Changing now={shown && <p>{children}</p>} all={[<p>{children}</p>]} />
  </div>;
}

/** Buttons that each show something else in the same place. */
export function Pick({ label, start = 0, options }: { label: string; start?: number; options: { name: ReactNode; show: ReactNode }[] }) {
  const [at, pick] = useState(start);
  return <>
    <div className={css.sizes} role="group" aria-label={label} style={{ "--many": options.length } as CSSProperties}>
      {options.map((option, i) => <button type="button" key={i} aria-pressed={at === i} onClick={() => pick(i)}>{option.name}</button>)}
    </div>
    <Changing now={options[at]!.show} all={options.map((option) => option.show)} />
  </>;
}
/** One button that goes on to the next step, and begins again after the last. */
export function Stages({ steps, show }: { steps: { next: string; say: ReactNode }[]; show: (at: number) => ReactNode }) {
  const [at, go] = useState(0), step = steps[at]!, all = steps.map(({ say }, i) => <>{show(i)}<p>{say}</p></>);
  return <div className={css.stages}>
    <Changing now={all[at]} all={all} />
    <button type="button" onClick={() => go((at + 1) % steps.length)}>{step.next}</button>
  </div>;
}
/** Years and what happened in them. */
export const Years = ({ rows }: { rows: [when: string, what: ReactNode][] }) => (
  <dl className={css.years}>{rows.map(([when, what]) => <div key={when}><dt>{when}</dt><dd>{what}</dd></div>)}</dl>
);
