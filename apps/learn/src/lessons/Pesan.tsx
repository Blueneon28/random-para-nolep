import { type ReactNode, useEffect, useRef } from "react";
import { isCalm } from "../lib/settings";
import css from "./pesan.module.css";

/** An error in the words of Chrome. It is a span, so it can stand on a card as well. */
export const Message = ({ children }: { children: ReactNode }) => <span className={css.message} lang="en">{children}</span>;
/** What to do next, beside the reply on a phone: there the task has scrolled away by then. */
export const Next = ({ children }: { children: ReactNode }) => <p className={css.next}>{children}</p>;

/** Brings the reply into view each time `key` changes, on a page that scrolls and has no program that runs. The page moves no further than it has to. */
export function useReply(key: string) {
  const seen = useRef(key);
  useEffect(() => {
    if (seen.current === key) return;
    seen.current = key;
    const look = () => {
      const box = (one: string) => document.querySelector(one)?.getBoundingClientRect(), say = box(".dock .say"), moves = box(".dock .moves");
      if (!say?.height || !moves || document.documentElement.scrollHeight <= innerHeight + 1) return;
      // The stamp sticks out above the reply.
      const room = say.top - 24 - (box(".bar")?.bottom ?? 0) - 4, by = Math.min(room, Math.max(0, say.bottom - moves.top));
      if (Math.abs(by) > 1) scrollBy({ top: by, behavior: isCalm() ? "auto" : "smooth" });
    };
    // It gets its full height a moment later, and a hint opens under it as well.
    const watcher = new ResizeObserver(look);
    document.querySelectorAll(".dock .say, .dock .moves").forEach((one) => watcher.observe(one));
    return () => watcher.disconnect();
  }, [key]);
}
