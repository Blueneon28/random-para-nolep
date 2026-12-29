import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { stageName } from "./lib/en/meta";
import { useBi } from "./lib/lang";
import { ActionButton } from "./ui/controls/Action";
import { type Lesson, sizeOf } from "./lessons";
import css from "./Steps.module.css";

/** Where the answers are explained. Reading one again is help, just like the button for the theory. */
const TEACHES = ["Teori", "Kisi-kisi"];

/**
 * A picture of a step at the moment it is left, taken from the page itself, so it works for any kind of scene and shows
 * the very answers that were given. A copy has no handlers: nothing in it can be answered again.
 */
export function shotOf(main: HTMLElement) {
  // What a script moved stays where it ended.
  for (const one of main.getAnimations({ subtree: true })) if (!("animationName" in one) && !("transitionProperty" in one)) try { one.commitStyles(); } catch { /* It is no longer drawn. */ }
  const copy = main.cloneNode(true) as HTMLElement;
  const pair = <T extends Element>(name: string, each: (from: T, to: T) => void) => {
    const from = main.querySelectorAll<T>(name), to = copy.querySelectorAll<T>(name);
    from.forEach((one, i) => each(one, to[i]!));
  };
  pair<HTMLCanvasElement>("canvas", (from, to) => { if (from.width && from.height) to.getContext("2d")?.drawImage(from, 0, 0); });
  pair<HTMLIFrameElement>("iframe", (from, to) => { if (from.contentDocument) to.srcdoc = "<!doctype html>" + from.contentDocument.documentElement.outerHTML; });
  copy.querySelectorAll<HTMLElement>("button,input,select,textarea,a,summary,[tabindex]").forEach((one) => {
    one.tabIndex = -1;
    if (one instanceof HTMLTextAreaElement) one.readOnly = true;
    else if (one instanceof HTMLAnchorElement) one.removeAttribute("href");
    else one.setAttribute("aria-disabled", "true");
  });
  return copy;
}

type Props = {
  lesson: Lesson; at: number;
  /** The steps that were left during this visit. The others are played again. */
  shots: Map<number, HTMLElement>;
  /** Today's review only counts without help, so what would be help says so. */
  counts: boolean; onHelp: () => void;
  onHow?: () => void;
  /** Plays a step in here, apart from the one that waits underneath. */
  replay: (step: number, done: () => void) => ReactNode;
};
/** The progress of a lesson. Pressed, it tells what is done and what is left, and opens every step that is done. */
export function Steps({ lesson, at, shots, counts, onHelp, onHow, replay }: Props) {
  const bi = useBi();
  const all = sizeOf(lesson), steps = Array.from({ length: all }, (_, i) => i), [open, setOpen] = useState(false), [seen, see] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const rawNameOf = (i: number) => lesson.stages?.[i] ?? `Langkah ${i + 1}`;
  const nameOf = (i: number) => (lesson.stages?.[i] ? stageName(lesson.stages[i]!) : bi(`Langkah ${i + 1}`, `Step ${i + 1}`));
  const marks = <ol aria-label={bi(`Bagian ${Math.min(at + 1, all)} dari ${all}`, `Part ${Math.min(at + 1, all)} of ${all}`)}>{steps.map((i) => <li key={i} data-state={i < at ? "done" : i === at ? "now" : "next"} />)}</ol>;
  useEffect(() => { if (open) box.current?.showModal(); }, [open]);
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
    // A step that starts over may have scrolled to its own task.
    box.current?.scrollTo(0, 0);
  }, [open, seen]);
  if (all < 2) return marks;
  const show = (i: number) => { if (TEACHES.includes(rawNameOf(i))) onHelp(); see(i); };
  const again = steps.some((i) => i < at && !shots.has(i));
  const close = () => box.current?.close();
  return <>
    <div className="steps">{marks}<b aria-hidden="true">{at + 1}/{all}</b><button type="button" aria-label={bi(`Langkahmu, ${at + 1} dari ${all}`, `Your steps, ${at + 1} of ${all}`)} onClick={() => setOpen(true)} /></div>
    {/* Outside the bar, whose marks are a list too and would lend it their shape. */}
    {open && createPortal(<dialog ref={box} className={`guide ${seen === null ? "" : css.whole}`} aria-label={bi("Langkahmu", "Your steps")} onClose={() => { setOpen(false); see(null); }}>
      {seen === null ? <div className={css.list}>
        <h1 tabIndex={-1}>{bi("Langkahmu", "Your steps")}</h1>
        <p>{bi(`Kamu di langkah ${at + 1} dari ${all}. Buka lagi yang sudah selesai, soalmu tetap menunggu.`, `You're on step ${at + 1} of ${all}. Reopen any finished step. Your current question stays waiting.`)}{again && bi(" “Main lagi” dimulai dari awal, karena dikerjakan di kunjungan sebelumnya.", " “Replay” starts from the beginning since it was finished on an earlier visit.")}</p>
        <ol>{steps.map((i) => {
          const row = <><span className={css.number}>{i + 1}</span><span><b>{nameOf(i)}</b>
            {i < at && counts && TEACHES.includes(rawNameOf(i)) && <small>{bi("Membukanya dihitung bantuan, jadi hari ini belum dihitung.", "Opening this counts as help, so today's review won't count.")}</small>}</span></>;
          return <li key={i} data-state={i < at ? "done" : i === at ? "now" : "next"}>
            {i < at ? <button type="button" onClick={() => show(i)}>{row}<em>{shots.has(i) ? bi("Lihat", "View") : bi("Main lagi", "Replay")}</em></button> : <div>{row}<em>{i === at ? bi("Sekarang", "Now") : bi("Belum", "Up next")}</em></div>}
          </li>;
        })}</ol>
        <div className="moves">
          {onHow && <ActionButton variant="quiet" onClick={() => { close(); onHow(); }}>{bi("Cara main", "How to play")}</ActionButton>}
          <ActionButton onClick={close}>{bi("Kembali ke soal", "Back to question")}</ActionButton>
        </div>
      </div> : <div className="play">
        <div className={css.top}>
          <button type="button" className="help" aria-label={bi("Kembali ke soal", "Back to question")} onClick={close}>{bi("Kembali", "Back")}</button>
          <h1 tabIndex={-1}>{seen + 1}. {nameOf(seen)}</h1>
          <button type="button" className={css.turn} aria-label={bi("Langkah sebelumnya", "Previous step")} disabled={seen === 0} onClick={() => show(seen - 1)}>‹</button>
          <button type="button" className={css.turn} aria-label={bi("Langkah sesudahnya", "Next step")} disabled={seen === at - 1} onClick={() => show(seen + 1)}>›</button>
        </div>
        {shots.has(seen) ? <Shot key={seen} of={shots.get(seen)!} /> : <main key={seen}>{replay(seen, () => see(null))}</main>}
      </div>}
    </dialog>, document.body)}
  </>;
}

/** The copy stands where the step itself stood, so every style of the lesson still fits it. */
function Shot({ of }: { of: HTMLElement }) {
  const mark = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    of.classList.add(css.shot!);
    mark.current!.after(of);
    return () => of.remove();
  }, [of]);
  return <span ref={mark} hidden />;
}
