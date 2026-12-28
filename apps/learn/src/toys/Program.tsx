import type { ReactNode } from "react";
import { Code, Line } from "./Code";
import { readJs } from "./Editor";
import type { Run } from "./useRun";
import css from "./Program.module.css";

/** A piece of JavaScript in the colours of the editor, for a card of theory or a line that is pressed. */
export const Js = ({ code }: { code: string }) => <span className={css.js}>{readJs(code).map(([kind, text], i) => (kind ? <span key={i} data-kind={kind}>{text}</span> : text))}</span>;

/**
 * A program to read, with the line that runs now. A line that called a function says that it waits.
 * Its lines cannot be changed. For a number or a word to choose inside a line, build it from `Code` and `Line`.
 */
export function Program({ title, code, run }: { title: string; code: string; run?: Run }) {
  const waits = new Set(run?.step?.calls.slice(0, -1).map((one) => one.line));
  return (
    <Code title={title} still>
      {code.split("\n").map((line, i) => (
        <Line key={i} hot={run?.line === i + 1} indent={line.search(/\S|$/) / 2}>
          <Js code={line.trimStart() || " "} />{waits.has(i + 1) && run?.line !== i + 1 && <small className={css.waits}>menunggu</small>}
        </Line>
      ))}
    </Code>
  );
}

/** Functions that are there already, folded under what they do. Closed they take one line, so a phone keeps its room. */
export const Ready = ({ code, says }: { code: string; says: ReactNode }) => (
  <details className={css.ready}>
    <summary><b>Sudah jadi</b> {says}</summary>
    <pre tabIndex={0} aria-label="Kode yang sudah jadi"><Js code={code} /></pre>
  </details>
);
