import { useEffect, useMemo, useState } from "react";
import { isCalm } from "../lib/settings";
import { heightOf, type Limits, trace } from "./run";

const PACE = 750;
/** However many steps there are, watching them all takes no longer than this. */
const WHOLE = 6000;
/** Of a program that never ends the first rounds are enough. After these it goes straight to where it was stopped. */
const ROUNDS = 12;
/** Quicker than this nobody sees a line, so more lines go by at once. */
const QUICKEST = 60;
/** A program and how far it has been run. Changing the text puts it back to the start. */
export function useRun(code: string, { deep, before }: Limits = {}) {
  const { steps, error } = useMemo(() => trace(code, {}, { deep, before }), [code, deep, before]);
  const [text, setText] = useState(code), [was, setAt] = useState(-1), [playing, setPlaying] = useState(false);
  if (text !== code) { setText(code); setAt(-1); setPlaying(false); }
  // This render still finishes, so it may not look for a line the new text does not have.
  const at = text === code ? was : -1;
  // Where it breaks counts as a stop of its own.
  const stops = steps.length + (error ? 1 : 0), ended = stops > 0 && at >= stops - 1;
  const watched = error?.endless ? Math.min(ROUNDS, stops) : stops, pace = Math.min(PACE, Math.max(QUICKEST, WHOLE / watched)), stride = Math.ceil(watched * pace / WHOLE);
  useEffect(() => {
    if (!playing) return;
    if (ended) return setPlaying(false);
    const timer = window.setTimeout(() => setAt(at + 1 >= watched ? stops - 1 : Math.min(at + stride, stops - 1)), pace);
    return () => clearTimeout(timer);
  }, [playing, at, ended]);
  const broke = error && at >= steps.length ? error : undefined;
  /** What the program has anywhere on its way, so its place can be kept free from the start. */
  const has = useMemo(() => ({ check: steps.some((one) => one.check), things: steps.some((one) => one.things.length), calls: steps.some((one) => one.calls.length > 1) }), [steps]);
  return {
    has, /** The highest the stack has been up to here. */ height: at < 0 ? 0 : heightOf(steps.slice(0, at + 1)), /** Too quick to be read out. */ quick: playing && pace < PACE / 2,
    step: at < 0 ? undefined : steps[Math.min(at, steps.length - 1)], broke, line: at < 0 ? 0 : broke?.line ?? steps[at]!.line,
    stops, at, ended, playing,
    /** From the top to the end. */
    play: () => { if (!stops) return; if (isCalm()) return setAt(stops - 1); setAt(0); setPlaying(true); },
    /** Back to before the first line, to change the text again. */
    reset: () => { setPlaying(false); setAt(-1); },
    /** Straight to the end, without watching. */
    last: () => { setPlaying(false); if (stops) setAt(stops - 1); },
    /** One line further, and after the last one from the top again. */
    next: () => { setPlaying(false); if (stops) setAt(ended ? 0 : at + 1); },
  };
}
export type Run = ReturnType<typeof useRun>;
