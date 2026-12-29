import { type ComponentProps, type ReactNode, useContext, useEffect, useRef } from "react";
import { Theory } from "../learning/cards";
import { Frame, Moves, Reply, Task } from "../learning/Frame";
import { useHints } from "../learning/useHints";
import { journal } from "../lib/journal";
import { tx, txNode, useBi, usePack } from "../lib/lang";
import { isCalm } from "../lib/settings";

export type SceneProps = { lesson: string; onNext: () => void };

type FrameProps = SceneProps & Pick<ComponentProps<typeof Frame>, "title" | "controls" | "children"> & Pick<ComponentProps<typeof Task>, "ask" | "todo" | "step" | "guess"> & {
  id: string;
  /** The task stays loud after solving, for a scene with a challenge left. */
  more?: boolean;
  solved: boolean;
  /** What just happened, in one or two sentences. */
  say?: ReactNode;
  /** The last answer was wrong. A theory card for it implies this. */
  miss?: boolean;
  /** Something went right along the way, before the scene is solved. */
  hit?: boolean;
  /** An empty list closes the hints that were open, for a scene with several problems. */
  hints?: string[];
  hintLabel?: string;
  onHint?: () => void;
  /** Another button for the scene. While unsolved it takes the place of the way forward. */
  action?: ReactNode;
  next?: string;
  /** The theory card that helps after a wrong answer. */
  card?: number;
};

export function useSolved(lesson: string, id: string, solved: boolean) {
  const logged = useRef(false);
  useEffect(() => {
    if (!solved || logged.current) return;
    logged.current = true;
    journal.add({ lesson, scene: id, kind: "solved" });
  }, [solved, lesson, id]);
}

/**
 * Whole in sight, the hint that was just opened. It stands at the end of the reply, and that can be under the buttons or below the edge of the reply.
 * It stops where a run stops (useSight), at the end of the reply, so the two never pull against each other.
 */
function useHintInSight(open: number) {
  const before = useRef(open);
  useEffect(() => {
    const more = open > before.current;
    before.current = open;
    const say = document.querySelector(".dock .say"), hint = [...document.querySelectorAll(".dock .say > .hint")].at(-1), moves = document.querySelector(".dock .moves");
    if (!more || !say || !hint || !moves) return;
    const look = () => {
      // A reply that scrolls by itself gets less height a moment after the hint is in it.
      const pane = say.getBoundingClientRect(), its = hint.getBoundingClientRect();
      if (say.scrollHeight > say.clientHeight + 1 && its.bottom > pane.bottom) say.scrollTop += Math.min(its.bottom - pane.bottom + parseFloat(getComputedStyle(say).paddingBottom), its.top - pane.top);
      if (document.documentElement.scrollHeight <= innerHeight + 1) return;
      const at = hint.getBoundingClientRect(), roof = Math.max(0, document.querySelector(".bar")?.getBoundingClientRect().bottom ?? 0) + 4;
      // Where the buttons do not stick to the bottom they come along, or the way to the next hint would be gone.
      const ways = moves.getBoundingClientRect(), below = say.getBoundingClientRect().bottom - Math.min(ways.top, innerHeight - ways.height);
      // Also without a way to go: this ends a scroll of the run that would leave with the hint.
      scrollBy({ top: below > 1 || at.top < roof ? Math.min(below, at.top - roof) : 0, behavior: isCalm() ? "auto" : "smooth" });
    };
    // The page settles in a moment: every change passes through a short transition. What is typed or opened later is left alone.
    const watcher = new ResizeObserver(look);
    [say, moves].forEach((one) => watcher.observe(one));
    const settled = window.setTimeout(() => watcher.disconnect(), 400);
    return () => { clearTimeout(settled); watcher.disconnect(); };
  }, [open]);
}

/** One scene of a lesson: the shared frame, with what this answer means and what goes in the journal. */
export function Scene({ lesson, id, ask, todo, step, guess, more, solved, say, miss, hit, hints = [], hintLabel, onHint, action, next = "Lanjut", card, onNext, children, title, controls, ...frame }: FrameProps) {
  const bi = useBi();
  usePack(lesson);
  const theory = useContext(Theory), clues = useHints(hints);
  const help = !solved && card !== undefined && !!theory.cards[card];
  useSolved(lesson, id, solved);
  useHintInSight(solved ? 0 : clues.open.length);
  const openHint = () => {
    clues.next();
    onHint?.();
    journal.add({ lesson, scene: id, kind: "hint" });
  };
  return (
    <Frame {...frame} title={tx(title, lesson)} controls={txNode(controls, lesson)} solved={solved}
      task={<Task ask={ask} todo={todo} step={step} done={solved && !more} guess={guess} scope={lesson} />}
      reply={<Reply tone={solved || hit ? "right" : miss || help ? "wrong" : undefined} hints={solved ? [] : clues.open} scope={lesson}>{say}</Reply>}
      moves={<Moves solved={solved} next={next === "Lanjut" ? bi("Lanjut", "Continue") : tx(next, lesson)} onNext={onNext} action={action} scope={lesson}
        hint={!solved && clues.more ? { label: hintLabel ? tx(hintLabel, lesson) : (clues.used ? bi("Petunjuk lagi", "Another hint") : bi("Petunjuk", "Hint")), open: openHint } : undefined}
        theory={help ? () => theory.open(card!) : undefined} />}>
      {txNode(children, lesson)}
    </Frame>
  );
}
