import { useRef } from "react";
import { createPortal } from "react-dom";
import { ActionButton } from "../ui/controls/Action";
import { references, sourceURL, type Source } from "./references";
import css from "./InternetSources.module.css";

const sourceOrder = Object.keys(references) as Source[];
const checked = "27 Desember 2026";

function SourceLink({ id }: { id: Source }) {
  const item = references[id];
  return <a href={sourceURL(id)}
    target="_blank" rel="noopener noreferrer">
    RFC {item.rfc} §{item.section} ↗
  </a>;
}

export function Citation({ id }: { id: Source }) {
  const item = references[id];
  const number = sourceOrder.indexOf(id) + 1;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  return <>
    {"\u2060"}<button ref={trigger} className={css.cite} aria-haspopup="dialog"
      aria-label={`Sumber ${number}, ${item.label}`} title={item.label}
      onClick={() => dialog.current?.showModal()}>[{number}]</button>
    {createPortal(
      <dialog ref={dialog} className={css.source} aria-label={item.label}
        onKeyDown={event => event.stopPropagation()}
        onTouchStart={event => event.stopPropagation()}
        onTouchEnd={event => event.stopPropagation()}
        onCancel={event => event.stopPropagation()}
        onClose={event => {
          event.stopPropagation();
          trigger.current?.focus({ preventScroll: true });
        }}>
        <h3>[{number}] {item.label}</h3>
        <p>{item.note}</p>
        <p>Internet Engineering Task Force (IETF) · {item.year}<br /><cite>{item.title}</cite></p>
        <p><SourceLink id={id} /> <span>dibuka di tab baru</span></p>
        <p>Diperiksa {checked}</p>
        <ActionButton onClick={() => dialog.current?.close()}>Kembali ke bacaan</ActionButton>
      </dialog>, document.body)}
  </>;
}

export function Bibliography() {
  return <>
    <p>Standar berikut diterbitkan oleh Internet Engineering Task Force (IETF). Tautan membuka bagian yang dirujuk di tab baru.</p>
    {sourceOrder.map((id, index) => {
      const item = references[id];
      return <section key={id} className={css.entry}>
        <h3>[{index + 1}] {item.label}</h3>
        <cite>{item.title}</cite> ({item.year})
        <SourceLink id={id} />
      </section>;
    })}
    <p>Diperiksa {checked}</p>
  </>;
}
