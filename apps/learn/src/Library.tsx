import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Lookup } from "./Lookup";
import { Top } from "./Top";
import { ActionButton } from "./ui/controls/Action";
import { isCalm } from "./lib/settings";
import { Reader } from "./LibraryReader";
import { keyOf, marks as savedMarks, pathOf, readingAt, savedPlace, start, titleOf, type Place } from "./library/reading";
import { coming, main, type Book } from "./library/catalog";
import { chapters, isWritten, parts, ready, type Text, type Written } from "./library/contents";
import css from "./Library.module.css";
import { go, to } from "./lib/route";
import { tx, useBi, usePack } from "./lib/lang";

const inEnglish = (text: string) => tx(text, "library");
const useSoon = () => useBi()("Segera hadir", "Coming soon");

function Coming({ book, dismiss }: { book: Book; dismiss: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | undefined>(undefined);
  const bi = useBi(), soon = useSoon();
  useEffect(() => { modal.current?.showModal(); }, []);
  return <dialog ref={modal} className={css.preview} aria-labelledby="book-title"
    onTouchStart={e => {
      swipe.current = e.currentTarget.scrollTop === 0 && e.touches.length === 1 ? e.touches[0]?.clientY : undefined;
    }}
    onTouchEnd={e => {
      const end = e.changedTouches[0]?.clientY;
      if (swipe.current !== undefined && end !== undefined && end - swipe.current > 80) e.currentTarget.close();
      swipe.current = undefined;
    }}
    onClose={dismiss} onClick={e => { if (e.target === modal.current) modal.current.close(); }}>
    <article>
      <div className={css.summary}>
        <img src={book.cover} alt="" width="96" height="144" />
        <div>
          <h2 id="book-title">{inEnglish(book.title)}</h2>
          <p>{inEnglish(book.kind)}</p>
          <p className={css.soon}>{soon}</p>
        </div>
      </div>
      <p>{inEnglish(book.synopsis)}</p>
      <ActionButton onClick={() => modal.current?.close()}>{bi("Kembali ke rak", "Back to shelf")}</ActionButton>
    </article>
  </dialog>;
}

function Room() {
  return <div className={css.scene} aria-hidden="true">
    <div className={css.city} />
    <div className={css.stacks} />
    <div className={css.table}>
      <i className={css.cat} />
      <i className={css.steam} />
      <i className={css.light} />
    </div>
  </div>;
}

function backToShelf() {
  if (history.state?.fromShelf) history.back();
  else go(to("library"), { replace: true });
}

function Reading({ route }: { route: string }) {
  const [place] = useState(() => readingAt(route));
  const modal = useRef<HTMLDialogElement>(null);
  const [texts, setTexts] = useState<[Written, Text][]>();
  const [failed, fail] = useState(false);
  const bi = useBi(), soon = useSoon();
  useLayoutEffect(() => { modal.current?.showModal(); }, []);
  useEffect(() => {
    if (!place) return;
    let active = true;
    Promise.all(ready.map(async (chapter): Promise<[Written, Text]> => [chapter, await chapter.load()])).then((all) => { if (active) setTexts(all); }, () => { if (active) fail(true); });
    return () => { active = false; };
  }, [place]);

  if (texts && place) return <Reader place={place} texts={texts} close={backToShelf} />;
  const [, id, asked] = route.split("/");
  const later = coming.find((book) => book.id === id)?.title ?? (id === main.id ? chapters.find((one) => one.id === asked)?.name : undefined);
  return <dialog ref={modal} className={css.preview} aria-label={bi("Buka bacaan", "Open book")} onClose={backToShelf}>
    <article>
      {!place ? <>
        <p role="alert">{later ? `${inEnglish(later)}: ${soon.toLowerCase()}.` : bi("Halaman ini tidak ditemukan.", "This page was not found.")}</p>
        <ActionButton onClick={backToShelf}>{bi("Kembali ke rak", "Back to shelf")}</ActionButton>
      </> : failed ? <>
        <p role="alert">{bi("Bacaan belum bisa dimuat. Periksa koneksimu lalu coba lagi.", "Couldn't load the book. Check your connection and try again.")}</p>
        <ActionButton onClick={() => location.reload()}>{bi("Coba lagi", "Try again")}</ActionButton>
        <ActionButton variant="text" onClick={backToShelf}>{bi("Kembali ke rak", "Back to shelf")}</ActionButton>
      </> : <p role="status">{bi("Membuka buku…", "Opening book…")}</p>}
    </article>
  </dialog>;
}

export default function Library({ route }: { route: string }) {
  const reading = route !== "library";
  const bi = useBi(), soon = useSoon();
  usePack("library");
  const [picked, pick] = useState<Book>();
  const origin = useRef<HTMLElement | null>(null), shelfY = useRef<number | undefined>(history.state?.shelf?.y);
  const title = useRef<HTMLHeadingElement>(null);
  // Read again whenever the book closes.
  const last = savedPlace(), marks = savedMarks();
  function read(place: Place) {
    origin.current = document.activeElement as HTMLElement;
    shelfY.current = window.scrollY;
    const shelf = { y: shelfY.current };
    history.replaceState({ ...history.state, shelf }, "");
    go(to(`library/${pathOf(place)}`), { state: { fromShelf: true, shelf } });
  }
  useLayoutEffect(() => {
    if (reading) return;
    if (shelfY.current !== undefined) window.scrollTo(0, shelfY.current);
    (origin.current?.isConnected ? origin.current : title.current)?.focus({ preventScroll: true });
    origin.current = null;
  }, [reading]);

  return <>
    <Top><a href={to("")}>Menu</a></Top>
    <main className={css.library} data-open={reading || !!picked} onPointerMove={e => {
      if (reading || picked || e.pointerType !== "mouse" || isCalm()) return;
      e.currentTarget.style.setProperty("--shift", (e.clientX / innerWidth - .5) * 18 + "px");
    }} onPointerLeave={e => e.currentTarget.style.removeProperty("--shift")}>
      <div className={css.room}>
        <Room />
        <div className={css.desk}>
          <h1 ref={title} tabIndex={-1}>{bi(<>Perpustakaan <em>Moci</em></>, <>Moci's <em>Library</em></>)}</h1>
          <section className={css.open} aria-labelledby="main-book">
            <img src={main.cover} alt="" width="480" height="720" />
            <div>
              <h2 id="main-book">{inEnglish(main.title)}</h2>
              <p>{inEnglish(main.synopsis)}</p>
              <p className={css.count}>{bi(`${ready.length} dari ${chapters.length} bab sudah bisa dibaca`, `${ready.length} of ${chapters.length} chapters ready, in Indonesian only for now`)}</p>
            </div>
            <ActionButton onClick={() => read(last ?? start())}>
              {last ? <span>{bi("Lanjut Bab", "Continue Chapter")} {last.chapter.number} <small lang="id">{titleOf(last)}</small></span> : bi("Mulai membaca", "Start reading")}
            </ActionButton>
          </section>
        </div>
      </div>
      <div className={css.collection}>
        <section aria-labelledby="chapters">
          <h2 id="chapters">{bi("Daftar isi", "Contents")}</h2>
          {marks.length > 0 && <details className={css.part}>
            <summary>{bi("Penanda", "Bookmarks")} ({marks.length})</summary>
            <ol>{marks.map(mark => <li key={keyOf(mark)}><button onClick={() => read(mark)}>{bi("Bab", "Chapter")} {mark.chapter.number} · <span lang="id">{titleOf(mark)}</span></button></li>)}</ol>
          </details>}
          {parts.map(part => {
            const any = part.chapters.some(isWritten);
            return <details key={part.number} className={css.part} open={part.number === (last?.chapter.part ?? 1)}>
              <summary><span>{bi("Bagian", "Part")} {part.number}</span> {inEnglish(part.name)}{!any && <small>{soon}</small>}</summary>
              <ol>{part.chapters.map(chapter => <li key={chapter.id}>
                {isWritten(chapter)
                  ? <button onClick={() => read(start(chapter))}><b>{chapter.number}</b> {inEnglish(chapter.name)}<small>{chapter.minutes} {bi("menit", "min")}</small></button>
                  : <span><b>{chapter.number}</b> {inEnglish(chapter.name)}{any && <small>{soon}</small>}</span>}
              </li>)}</ol>
            </details>;
          })}
        </section>
        <section aria-labelledby="coming">
          <h2 id="coming">{bi("Buku lain", "Other books")}</h2>
          <ul className={css.shelf}>
            {coming.map(book => <li key={book.id}>
              <button aria-label={`${inEnglish(book.title)}, ${inEnglish(book.kind)}, ${soon.toLowerCase()}`} aria-haspopup="dialog"
                onClick={e => { origin.current = e.currentTarget; pick(book); }}>
                <img src={book.cover} alt="" width="480" height="720" />
                <span aria-hidden="true">{soon}</span>
              </button>
            </li>)}
          </ul>
          <p>{bi("Cari arti istilah yang belum kamu kenal di ensiklopedia.", "Look up words you don't know yet in the encyclopedia.")}</p>
          <Lookup from="desk" />
        </section>
      </div>
      {reading ? <Reading key={route.split("/").slice(0, 2).join("/")} route={route} /> : picked && <Coming book={picked}
        dismiss={() => { pick(undefined); origin.current?.focus({ preventScroll: true }); origin.current = null; }} />}
    </main>
  </>;
}
