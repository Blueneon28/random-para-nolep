import { useState } from "react";
import { useBi } from "../../lib/lang";
import css from "./ClearLines.module.css";

const MARKS = /^(<{7} |={7}$|>{7} )/;
export const isTorn = (text = "") => text.split("\n").some((line) => MARKS.test(line));
/**
 * A file in which Git wrote both versions. Pressing a line throws it out, and pressing it again puts it back, so nothing
 * has to be typed on a phone. Any other change to the file starts it over.
 */
export function ClearLines({ file, text, still, onWrite }: { file: string; text: string; still?: boolean; onWrite: (text: string) => void }) {
  const bi = useBi();
  const [{ all, out }, set] = useState({ all: text, out: [] as number[] }), left = (lines: string, gone: number[]) => lines.trimEnd().split("\n").filter((_, i) => !gone.includes(i)).join("\n");
  const same = left(all, out) === text.trimEnd(), now = same ? { all, out } : { all: text, out: [] };
  if (!same) set(now);
  const press = (i: number) => { const gone = now.out.includes(i) ? now.out.filter((one) => one !== i) : [...now.out, i]; set({ all: now.all, out: gone }); onWrite(left(now.all, gone)); };
  const lines = now.all.trimEnd().split("\n");
  if (still || !isTorn(now.all)) return <pre className={css.file} aria-label={bi(`Isi ${file}`, `Contents of ${file}`)}>{text.trimEnd()}</pre>;
  return (
    <div className={css.lines} role="group" aria-label={bi(`Baris ${file}. Ketuk untuk membuang`, `Lines in ${file}. Tap to remove`)}>
      {lines.map((line, i) => <button type="button" key={i} data-torn={i ? undefined : ""} aria-pressed={now.out.includes(i)} aria-label={bi(`${now.out.includes(i) ? "Kembalikan" : "Buang"} baris ${i + 1}: ${line}`, `${now.out.includes(i) ? "Restore" : "Remove"} line ${i + 1}: ${line}`)} data-mark={MARKS.test(line) || undefined} onClick={() => press(i)}>{now.out.includes(i) ? <s>{line}</s> : line}</button>)}
    </div>
  );
}
