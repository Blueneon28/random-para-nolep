import { type ReactNode, useEffect, useRef, useState } from "react";
import { useBi } from "./lib/lang";
import { go, here, to } from "./lib/route";
import { ActionButton } from "./ui/controls/Action";
import css from "./Leaving.module.css";

/** Marks the extra entry in the history. Going back lands on the page below it, which is this same page. */
const GUARD = "rpnGuard";
const guarded = () => (history.state as Record<string, unknown> | null)?.[GUARD] === true;

/**
 * Asks before the back button leaves something halfway. `on` is false while there is nothing to lose: before the first
 * press, and once it is finished. The entry is only added after a press, because Chrome on a phone skips entries that a
 * page added by itself.
 */
export function Leaving({ on, title, children, stay }: { on: boolean; title: string; children: ReactNode; stay: string }) {
  const bi = useBi();
  const box = useRef<HTMLDialogElement>(null), [asking, ask] = useState(false), now = useRef(on), going = useRef(false);
  // Also after a reload, which keeps the entry.
  const added = useRef(guarded());
  now.current = on;
  useEffect(() => { if (on && !guarded()) { history.pushState({ [GUARD]: true }, ""); added.current = true; } }, [on]);
  useEffect(() => {
    const from = here();
    const back = () => {
      // A changed # calls this too. Without an entry of our own there is nothing to go back over.
      if (!added.current || here() !== from || guarded()) return;
      const other = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (other) {
        // Back closes what lies on top first, as it does everywhere on a phone.
        other.close();
        history.pushState({ [GUARD]: true }, "");
      } else if (now.current) ask(true);
      else history.back();
    };
    addEventListener("popstate", back);
    return () => removeEventListener("popstate", back);
  }, []);
  useEffect(() => {
    if (!asking) return;
    box.current?.showModal();
    // Enter without reading has to mean staying.
    box.current?.querySelector<HTMLElement>("button:last-of-type")?.focus();
  }, [asking]);
  if (!asking) return null;
  const leave = () => {
    going.current = true;
    box.current?.close();
    const from = here();
    history.back();
    // Opened straight from a link there may be nothing to go back to.
    setTimeout(() => { if (here() === from) go(to(""), { replace: true }); }, 400);
  };
  return <dialog ref={box} className={`guide ${css.ask}`} role="alertdialog" aria-label={title} onClose={() => {
    ask(false);
    if (!going.current) history.pushState({ [GUARD]: true }, "");
  }}>
    <div>
      <h1>{title}</h1>
      <p>{children}</p>
      <div className="moves">
        <ActionButton variant="quiet" onClick={leave}>{bi("Keluar", "Leave")}</ActionButton>
        <ActionButton onClick={() => box.current?.close()}>{stay}</ActionButton>
      </div>
    </div>
  </dialog>;
}
