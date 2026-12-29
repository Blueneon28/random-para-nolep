import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBi } from "./lib/lang";
import { ActionButton } from "./ui/controls/Action";
import styles from "./Encyclopedia.module.css";
import css from "./Lookup.module.css";

const Encyclopedia = lazy(() => import("./Encyclopedia"));

type Props = { word: string; /** The comma or full stop behind it, so it cannot end up alone on the next line. */ after?: string } | { from: "desk" | "glossary"; className?: string };

export function Lookup(props: Props) {
  const bi = useBi();
  const [open, setOpen] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => { if (open) modal.current?.showModal(); }, [open]);
  const trigger = useRef<HTMLElement | null>(null);
  const word = "word" in props ? props.word : undefined;
  function show(button: HTMLButtonElement) {
    trigger.current = button;
    setOpen(true);
  }
  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  return <>
    {"word" in props
      ? <span className={css.whole}><button className={css.word} aria-haspopup="dialog" onClick={e => show(e.currentTarget)}>{word}</button>{props.after}</span>
      : <ActionButton variant="quiet" className={props.className} aria-haspopup="dialog" onClick={e => show(e.currentTarget)}>
        {bi("Ensiklopedia", "Encyclopedia")}
      </ActionButton>}
    {open && createPortal(
      <dialog ref={modal} aria-label={bi("Ensiklopedia", "Encyclopedia")} className={styles.panel}
        onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}
        onKeyDown={event => event.stopPropagation()} onCancel={event => event.stopPropagation()}
        onClose={event => { event.stopPropagation(); close(); }}>
        <Suspense fallback={<span role="status">{bi("Membuka ensiklopedia…", "Opening encyclopedia…")}</span>}>
          <Encyclopedia initial={word?.toLowerCase()} library={"word" in props || props.from === "desk"}
            close={() => modal.current?.close()} />
        </Suspense>
      </dialog>, document.body)}
  </>;
}
