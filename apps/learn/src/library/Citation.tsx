import { createContext, useContext, useRef } from "react";
import { to } from "../lib/route";
import { createPortal } from "react-dom";
import { ActionButton } from "../ui/controls/Action";
import { sourceOf, type Source } from "./sources";
import hidden from "../styles/hidden.module.css";
import css from "./Citation.module.css";

/** The sources of the open chapter. Their place in this list is their number. */
export const Cited = createContext<Source[]>([]);
/** The route of the list they stand in. */
export const Listed = createContext("library");

function SourceLink({ id }: { id: Source }) {
  const { url, at } = sourceOf(id);
  return <a href={url} target="_blank" rel="noopener noreferrer">{at} ↗<span className={hidden.hidden}> (buka tab baru)</span></a>;
}

export function Citation({ id }: { id: Source }) {
  const item = sourceOf(id), number = useContext(Cited).indexOf(id) + 1;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null), list = useContext(Listed);
  return <>
    {/* A link, because a button may be torn from the word in front of it. The list of sources is where it leads without scripts. */}
    {"\u2060"}<a ref={trigger} className={css.cite} href={to(list)} aria-haspopup="dialog"
      aria-label={`Sumber ${number}, ${item.label}`} title={item.label}
      onClick={(event) => { if (event.metaKey || event.ctrlKey || event.shiftKey) return; event.preventDefault(); dialog.current?.showModal(); }}>[{number}]</a>
    {createPortal(
      <dialog ref={dialog} lang="id" className={css.source} aria-label={item.label}
        onKeyDown={event => event.stopPropagation()}
        onTouchStart={event => event.stopPropagation()}
        onTouchEnd={event => event.stopPropagation()}
        onFocus={event => event.stopPropagation()}
        onCancel={event => event.stopPropagation()}
        onClose={event => {
          event.stopPropagation();
          trigger.current?.focus({ preventScroll: true });
        }}>
        <h3>[{number}] {item.label}</h3>
        <p>{item.note}</p>
        <p>{item.by} · {item.year}<br /><cite>{item.title}</cite></p>
        <p><SourceLink id={id} /></p>
        <p>Diperiksa {item.checked}</p>
        <ActionButton onClick={() => dialog.current?.close()}>Kembali ke bacaan</ActionButton>
      </dialog>, document.body)}
  </>;
}

export function SourceList() {
  return <ol className={css.list}>
    {useContext(Cited).map((id) => {
      const item = sourceOf(id);
      return <li key={id}><b>{item.label}.</b> {item.by}, <cite>{item.title}</cite> ({item.year}). <SourceLink id={id} /></li>;
    })}
  </ol>;
}
