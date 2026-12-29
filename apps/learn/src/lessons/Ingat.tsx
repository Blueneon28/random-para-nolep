import { type FormEvent, useEffect, useRef, useState } from "react";
import { journal } from "../lib/journal";
import { tx, useBi } from "../lib/lang";
import { isCalm } from "../lib/settings";
import { Sides } from "../toys/Sides";
import { Submit } from "../ui/controls/Action";
import { Scene, type SceneProps } from "./Scene";
import css from "./Ingat.module.css";

export type Question = { ask: string; /** What the question is about, when it asks to read code. Words alone would make someone imagine it. */ code?: string; /** Colours both sides of = in the code, and kiri and kanan in the question. */ sides?: boolean; /** What is shown is a message or a file, not a program, so its lines get no numbers. */ message?: boolean; answer: string; /** Other words for the same thing. */ also?: string[]; fact: string; card: number };
/** Brackets, quotes and case never decide whether someone remembered. */
const plain = (text: string) => (text.trim() === "/" ? "/" : text.toLowerCase().replace(/[<>/="'“”‘’\s]/g, ""));

/** The reply to a miss takes room from the question. What was typed stays whole above it, and the code gives way. */
function useOwnAnswer(missed: boolean) {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const own = row.current, pane = own?.parentElement;
    if (!missed || !own || !pane) return;
    const look = () => {
      const behavior = isCalm() ? "auto" : "smooth" as const, box = (one: string) => document.querySelector(one)?.getBoundingClientRect();
      const at = own.getBoundingClientRect(), around = pane.getBoundingClientRect();
      if (pane.scrollHeight > pane.clientHeight + 1) return pane.scrollBy({ top: Math.min(at.top - around.top, Math.max(0, at.bottom - around.bottom + 10)), behavior });
      // With large words on a small phone the page scrolls instead, and the reply under it has to come along.
      const by = Math.min(at.top - (box(".bar")?.bottom ?? 0) - 6, (box(".dock")?.bottom ?? 0) - innerHeight);
      if (by > 1) scrollBy({ top: by, behavior });
    };
    // The reply can take another line a moment later, without a change in the question above it. The keyboard of a phone can still leave.
    const watcher = new ResizeObserver(look), reply = document.querySelector(".dock .say");
    watcher.observe(pane);
    if (reply) watcher.observe(reply);
    return () => watcher.disconnect();
  }, [missed]);
  return row;
}

/** From memory, without anything on the screen to copy. A miss comes back at the end. */
export function Recall({ asked, ...props }: SceneProps & { asked: Question[] }) {
  const bi = useBi();
  const [queue, setQueue] = useState(asked);
  const [typed, setTyped] = useState("");
  const [missed, setMissed] = useState(false);
  const now = queue[0], solved = !now, row = useOwnAnswer(missed);
  const check = (event: FormEvent) => {
    event.preventDefault();
    const mine = plain(typed);
    if (!now || !mine) return;
    const translatedAnswer = tx(now.answer, props.lesson);
    if (missed) { setQueue([...queue.slice(1), now]); setMissed(false); }
    else if (mine === plain(now.answer) || mine === plain(translatedAnswer) || now.also?.includes(mine) || now.also?.some((alt) => plain(tx(alt, props.lesson)) === mine)) setQueue(queue.slice(1));
    else {
      setMissed(true);
      journal.add({ lesson: props.lesson, scene: "ingat-lagi", kind: "guess", ok: false, thought: `${now.code ? `${now.code.replace(/\n/g, " ")}\n` : ""}${now.ask}\n${mine}`, truth: `Jawabannya ${now.answer}` });
      return;
    }
    setTyped("");
  };
  const shownAnswer = now ? tx(now.answer, props.lesson) : "";
  const shownAsk = now ? tx(now.ask, props.lesson) : "";
  return (
    <Scene {...props} guess id="ingat-lagi" title={bi("Ingat lagi", "Recall")} solved={solved} next={bi("Selesai", "Finish")} card={missed ? now!.card : undefined}
      ask={solved ? bi("Semuanya dari ingatanmu sendiri.", "Every single one from memory.") : bi("Tanpa contekan. Lupa itu wajar, nanti ditanya lagi.", "No peeking. Forgetting is normal. We'll ask again later.")}
      todo={solved ? bi("Materi ini selesai.", "This lesson is complete.") : bi("Ketik jawabannya, pendek saja.", "Type your answer, keep it short.")}
      say={solved ? <p><b>{bi("Semua ingat.", "All remembered.")}</b> {bi("Mengingat sendiri kayak gini bikin lebih nempel daripada baca ulang.", "Pulling answers from memory makes them stick way better than rereading.")}</p> : missed ? <p>{bi("Jawabannya", "The answer is")} <b>{shownAnswer}</b>. {bi("Nanti pertanyaan ini muncul lagi.", "This question will come back later.")}</p> : <p>{bi(`${asked.length - queue.length} dari ${asked.length} sudah ingat.`, `${asked.length - queue.length} of ${asked.length} remembered.`)}</p>}>
      <form className="ask-me" tabIndex={solved ? 0 : undefined} onSubmit={check}>
        {now ? <>
          {now.code && <pre id="ingat-kode" className={css.code}>{now.sides ? <Sides text={now.code} /> : now.code.includes("\n") && !now.message ? now.code.split("\n").map((line, i) => <span key={i}>{line}{"\n"}</span>) : now.code}</pre>}
          <label htmlFor="ingat">{now.sides ? <Sides text={shownAsk} /> : shownAsk}</label>
          <div ref={row}><input id="ingat" key={now.ask} aria-describedby={now.code && "ingat-kode"} autoFocus value={typed} readOnly={missed} maxLength={16} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} onChange={(event) => setTyped(event.target.value)} />
            <Submit disabled={!typed.trim()}>{missed ? bi("Lanjut", "Continue") : bi("Cek", "Check")}</Submit></div>
        </> : <ul>{asked.map((one) => <li key={one.answer}><code>{tx(one.answer, props.lesson)}</code>{tx(one.fact, props.lesson)}</li>)}</ul>}
      </form>
    </Scene>
  );
}
