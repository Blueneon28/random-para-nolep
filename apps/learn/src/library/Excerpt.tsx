import { useState } from "react";
import type { Book } from "./catalog";
import css from "../LibraryReader.module.css";

export function Opening({ book }: { book: Book }) {
  return <><p>{book.synopsis}</p><div className={css.picture} aria-hidden="true" /></>;
}

export function Reveal({ action, ending }: { action: string; ending: string }) {
  const [shown, show] = useState(false);
  return <div className={css.delivery}>
    <button aria-expanded={shown} onClick={() => show(!shown)}>{shown ? "Tutup" : action}</button>
    {shown && <p>{ending}</p>}
  </div>;
}

export function End({ book, source }: { book: Book; source?: { url: string; label: string } }) {
  return <>
    <p>Cuplikan {book.title} berakhir di sini.</p>
    {source && <a href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>}
  </>;
}
