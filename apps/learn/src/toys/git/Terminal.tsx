import { type ReactNode, useEffect, useRef, useState } from "react";
import { Pane } from "../../learning/Pane";
import { tx, useBi } from "../../lib/lang";
import { isCalm } from "../../lib/settings";
import css from "./Terminal.module.css";
import type { Entry } from "./useGit";

/** Two versions compared. The sign says which one a line is in, and the colour only repeats it. */
const Compared = ({ out }: { out: string }) => <>{out.split("\n").map((line, i) => <span key={i} data-line={/^(diff|index|---|\+\+\+|@@|new file|deleted file)/.test(line) ? "head" : line[0] === "-" ? "old" : line[0] === "+" ? "new" : undefined}>{line}{"\n"}</span>)}</>;
/** What Git said. Without a word from it, the note under it is enough. */
export const Said = ({ out, large }: { out: string; /** Alone in its pane, so there is room. */ large?: boolean }) => (out ? <pre className={css.out} data-large={large || undefined}>{/^(diff --git|[ +-])/.test(out) ? <Compared out={out} /> : out}</pre> : null);
const Line = ({ text }: { text: string }) => <code className={css.command}><i aria-hidden="true">$ </i>{text}</code>;

/** Adds a piece with the space it needs. A number goes right behind --source=. */
export const joined = (line: string, piece: string) => (line && !/[\s=]$/.test(line) ? `${line} ${piece}` : line + piece);
/** Takes the last piece back, a message in quotes as a whole. */
export const shorter = (line: string) => line.replace(/(?:"[^"]*"|[^\s"=]+=|[^\s"=]+|\S)\s*$/, "").trimEnd();

/**
 * Brings the last answer into view each time `key` changes: on a phone the page, with the three places above it if there is
 * room, and else the pane itself. A verdict that stands under it comes along.
 */
export function useLatest(key: string) {
  const last = useRef<HTMLDivElement>(null), seen = useRef(key);
  useEffect(() => {
    if (seen.current === key) return;
    seen.current = key;
    const look = () => {
      const node = last.current;
      if (!node) return;
      const box = (selector: string) => document.querySelector(selector)?.getBoundingClientRect(), at = node.getBoundingClientRect(), pane = node.closest<HTMLElement>(".sheet, .stack, .case")!, behavior = isCalm() ? "auto" : "smooth" as const;
      if (/auto|scroll/.test(getComputedStyle(pane).overflowY) && pane.scrollHeight > pane.clientHeight + 1) {
        // Beside the commands stand the answers, and the one that was pressed has to stay in sight.
        const picked = pane.matches(".stack") && pane.querySelector("[aria-pressed=true]");
        if (picked) return picked.scrollIntoView({ block: "nearest" });
        // A comparison opens on what changed, with the line above it, when its head would fill the pane.
        const change = node.querySelector("[data-line=old], [data-line=new]")?.getBoundingClientRect(), high = pane.clientHeight;
        return pane.scrollTo({ top: pane.scrollTop + (change && change.bottom - at.top > high ? change.top - change.height * 1.5 : at.top) - pane.getBoundingClientRect().top, behavior });
      }
      if (document.documentElement.scrollHeight <= innerHeight + 1) return;
      const roof = (box(".bar")?.bottom ?? 0) + 6, floor = (box(".moves")?.top ?? innerHeight) - 6, said = box(".say[data-tone]"), verdict = said?.height ? said : undefined, end = Math.max(at.bottom, box("[data-note]")?.bottom ?? 0, verdict?.bottom ?? 0);
      // A verdict is read whole. Where it does not fit together with the answer, the answer gives way, and the stamp above the verdict stays.
      const top = verdict && end - at.top > floor - roof ? verdict.top - 24 : at.top, by = Math.min(Math.max((box("[data-places]")?.top ?? at.top) - roof, end - floor), top - roof);
      if (Math.abs(by) > 1) scrollBy({ top: by, behavior });
    };
    // The sizes are only right a moment later, and a verdict can still grow by a hint.
    let first = true;
    const watcher = new ResizeObserver(() => { if (first || document.querySelector(".say[data-tone]")) look(); first = false; });
    [last.current, document.querySelector(".say")].forEach((one) => one && watcher.observe(one));
    // What stands above can still settle too. Only for a moment, or opening an old answer later would move the page.
    const board = document.querySelector(".toy"), rest = window.setTimeout(() => board && watcher.unobserve(board), 400);
    if (board) watcher.observe(board);
    return () => { clearTimeout(rest); watcher.disconnect(); };
  }, [key]);
  return last;
}

/** Whether something is off the screen, so that a button can lead to it. The bar and the buttons at the bottom lie over the page. `key` says when it may have come or gone. */
export function useAway(selector: string, key: string) {
  const [away, set] = useState(false);
  useEffect(() => {
    const node = document.querySelector(selector);
    if (!node) return set(false);
    const watcher = new IntersectionObserver(([one]) => set(one!.intersectionRatio < .5), { rootMargin: "-56px 0px -60px 0px", threshold: .5 });
    watcher.observe(node);
    return () => watcher.disconnect();
  }, [selector, key]);
  return away;
}
/** Brings it back into view, down to `end` as far as that fits. */
export function leadTo(selector: string, end = selector) {
  // On a wide screen the page stands still, and what is off the screen is further down its own pane.
  if (document.documentElement.scrollHeight <= innerHeight + 1) return document.querySelector(selector)?.scrollIntoView({ block: "center", behavior: isCalm() ? "auto" : "smooth" });
  const box = (one: string) => document.querySelector(one)?.getBoundingClientRect(), at = box(selector);
  if (!at) return;
  const roof = (box(".bar")?.bottom ?? 0) + 6, floor = (box(".moves")?.top ?? innerHeight) - 6;
  scrollBy({ top: Math.min((box(end) ?? at).bottom - floor, at.top - roof), behavior: isCalm() ? "auto" : "smooth" });
}

type Props = {
  log: Entry[];
  /** The command that is being put together. Without it there is nothing to type. */
  line?: string; onLine?: (line: string) => void; onRun: (line: string) => void;
  /** Pieces to press, in groups. */
  pieces?: string[][];
  /** Whole commands, each run by one press. */
  buttons?: string[];
  onReset?: (() => void) | undefined;
  /** A verdict stands under it, which has to be in view as well. */
  told: boolean;
  /** Whose terminal it is, when there is more than one. */
  tabs?: ReactNode;
  /** The answer on the screen is what the exercise asks to read, so nothing explains it. */
  asked?: boolean;
};
/** Commands and their answers. Only the last answer is open, so a phone keeps room for it. */
export function Terminal({ log, line, onLine, onRun, pieces, buttons, onReset, told, asked, tabs }: Props) {
  const bi = useBi();
  const last = useLatest(`${log.length} ${told}`), now = log.at(-1), older = log.slice(0, -1);
  return (
    <section className="files" data-terminal="" aria-label="Terminal">
      <div className={css.head}>{tabs ?? <span>Terminal</span>}{onReset && <button type="button" onClick={onReset}>{bi("Ulang dari awal", "Restart")}</button>}</div>
      <Pane className={`sheet ${css.sheet}`} label={bi("Jawaban Git", "Git output")}>
        {older.map((one, i) => one.out ? <details key={i} className={css.old}><summary><Line text={one.line} /></summary><Said out={one.out} /></details> : <div key={i} className={css.old}><Line text={one.line} /></div>)}
        <div ref={last} className={css.last} data-machine="" aria-live="polite">
          {now ? <div key={log.length}><Line text={now.line} /><Said out={now.out} /></div> : <p>{bi("Belum ada perintah yang jalan.", "No commands run yet.")}</p>}
        </div>
      </Pane>
      {now && !asked && <p className={css.note} data-note="" aria-live="polite">{tx(now.note)}</p>}
      {onLine && <form data-prompt="" className={css.prompt} onSubmit={(event) => { event.preventDefault(); if (line!.trim()) onRun(line!); }}>
        <span aria-hidden="true">$</span>
        <input aria-label={bi("Perintahmu", "Your command")} value={line} placeholder={bi("ketuk potongannya", "tap the pieces")} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} onChange={(event) => onLine(event.target.value)} />
        <button type="button" aria-label={bi("Hapus potongan terakhir", "Delete last piece")} disabled={!line} onClick={() => onLine(shorter(line!))}>⌫</button>
      </form>}
      {onLine && pieces && <div className={css.pieces} data-pieces="" role="group" aria-label={bi("Potongan perintah", "Command pieces")}>{pieces.map((some, i) => <div key={i}>{some.map((piece) => <button type="button" key={piece} onClick={() => onLine(joined(line!, piece))}>{piece}</button>)}</div>)}</div>}
      {buttons && <div className={css.pieces} role="group" aria-label={bi("Perintah yang bisa dijalankan", "Commands to run")}><div>{buttons.map((one) => <button type="button" key={one} onClick={() => onRun(one)}>{one}</button>)}</div></div>}
    </section>
  );
}
