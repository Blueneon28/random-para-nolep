import { useLayoutEffect, useRef, useState } from "react";
import { recall, remember } from "./lib/libraryPlace";
import { choose, useSettings } from "./lib/settings";
import { here, to } from "./lib/route";
import { isMarked, pagePath, savePage, setMarked } from "./library/reading";
import type { Book, Leaf } from "./library/catalog";
import css from "./LibraryReader.module.css";
import hidden from "./styles/hidden.module.css";

export function Reader({ book, pages, index: initial, close }: {
  book: Book; pages: Leaf[]; index: number; close: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const gesture = useRef<{x:number; y:number} | null>(null);
  const [index, go] = useState(initial);
  const [scroll, setScroll] = useState(() => recall("mode") === "scroll");
  const large = useSettings().size === "big";
  const [wide, setWide] = useState(() => matchMedia("(min-width: 920px)").matches);
  const [contents, list] = useState(false);
  const contentsButton = useRef<HTMLButtonElement>(null);
  const [markedOnly, filterMarks] = useState(false);
  const [marks, setMarks] = useState(() => pages.map((_, i) => isMarked(book, i)));
  function toggleMark(i: number) {
    setMarked(book, i, !marks[i]);
    setMarks(marks.map((marked, page) => page === i ? !marked : marked));
  }
  const spread = !scroll && wide && !large ? 2 : 1;
  const start = index - index % spread;

  useLayoutEffect(() => {
    modal.current?.showModal();
    const mq = matchMedia("(min-width: 920px)");
    const update = () => setWide(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  useLayoutEffect(() => {
    savePage(book, index);
    const path = to("library/" + pagePath(book, index));
    if (here() !== path) history.replaceState(history.state, "", path);
  }, [book, index]);

  function reveal(n: number) {
    const element = viewport.current?.children[n];
    element?.scrollIntoView({ block:"start" });
  }
  // A mode change needs one reposition. Ordinary scrolling must never snap back.
  useLayoutEffect(() => {
    if (scroll) {
      const frame = requestAnimationFrame(() => reveal(index));
      return () => cancelAnimationFrame(frame);
    }
  }, [scroll, wide, large]);
  useLayoutEffect(() => {
    if (scroll || !viewport.current) return;
    for (const page of viewport.current.children) page.scrollTop = 0;
  }, [start, scroll]);
  function navigate(to: number) {
    if (contents) contentsButton.current?.focus();
    list(false);
    if (to < 0 || to >= pages.length) return;
    go(to);
    if (scroll) reveal(to);
  }
  function track() {
    const area = viewport.current!;
    if (!scroll) return;
    const line = area.getBoundingClientRect().top + Math.min(area.clientHeight * .25, 96);
    const active = Array.from(area.children).findIndex(el => el.getBoundingClientRect().bottom > line);
    if (active >= 0) go(active);
  }
  return <dialog className={css.reader} ref={modal} aria-label={book.title} onClose={close}
    onCancel={e => { if (contents) { e.preventDefault(); list(false); contentsButton.current?.focus(); } }}
    onKeyDown={e => {
      if (contents || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") navigate(start + spread);
      if (e.key === "ArrowLeft") navigate(start - spread);
    }}>
    <header>
      <button onClick={() => modal.current?.close()}>← Rak</button>
      <span>{book.title}</span>
      <button onClick={() => choose({ size: large ? "normal" : "big" })} aria-pressed={large} aria-label="Huruf besar">Aa</button>
      <button ref={contentsButton} aria-expanded={contents} onClick={() => { filterMarks(false); list(!contents); }}>Daftar isi</button>
    </header>
    {contents && <nav aria-label="Daftar isi">
      <button aria-pressed={markedOnly} onClick={() => filterMarks(!markedOnly)}>
        Hanya penanda ({marks.filter(Boolean).length})
      </button>
      {markedOnly && !marks.some(Boolean) && <p>Ketuk pita di samping nomor halaman untuk menandainya.</p>}
      {pages.map((page, i) => (!markedOnly || marks[i]) &&
        <button key={i} aria-current={index === i ? "page" : undefined} onClick={() => navigate(i)}>
          {i + 1}. {page.title}{marks[i] && " · Ditandai"}
        </button>)}
    </nav>}
    <div className={css.viewport} ref={viewport} data-comic={book.kind === "Komik"} data-scroll={scroll} data-large={large} data-spread={spread}
      onScroll={track}
      onTouchStart={e => {
        const touch = e.touches[0];
        gesture.current = !scroll && e.touches.length === 1 && touch && !(e.target as Element).closest("button,a,input,video,canvas")
          ? {x:touch.clientX,y:touch.clientY} : null;
      }}
      onTouchCancel={() => { gesture.current = null; }}
      onTouchEnd={e => {
        const from = gesture.current, to = e.changedTouches[0];
        gesture.current = null;
        if (!from || !to || scroll) return;
        const dx = to.clientX - from.x;
        if (Math.abs(dx) > Math.max(50, 1.5 * Math.abs(to.clientY - from.y))) navigate(start - Math.sign(dx) * spread);
      }}>
      {pages.map((page, i) => <article key={i} hidden={!scroll && (i < start || i >= start + spread)}
        tabIndex={0} aria-label={"Halaman " + (i+1)} onFocus={() => { if (!scroll) go(i); }}>
        <div className={css.folio}>
          <small>RPN &nbsp; / &nbsp; {book.kind} &nbsp; · &nbsp; {i + 1}</small>
          <button aria-label={"Tandai halaman " + (i + 1)} aria-pressed={marks[i]} onClick={() => toggleMark(i)}>
            <svg aria-hidden="true" width="20" height="24" viewBox="0 0 20 24">
              <path d="M3 2h14v19l-7-5-7 5z" stroke="currentColor" strokeWidth="2" fill={marks[i] ? "currentColor" : "none"} />
            </svg>
          </button>
        </div>
        <h2 className={book.kind === "Komik" ? hidden.hidden : undefined}>{page.title}</h2>
        {page.body}
        {i === pages.length - 1 && <button onClick={() => modal.current?.close()}>Kembali ke rak</button>}
      </article>)}
    </div>
    <footer>
      <div>{["Halaman","Gulir"].map((label,i) => <button key={label} aria-pressed={scroll === !!i} onClick={() => {
        setScroll(!!i);
        remember("mode", i ? "scroll" : "pages");
      }}>{label}</button>)}</div>
      <div>
        <button className={css.turnPage} aria-label="Sebelumnya" disabled={!start} onClick={() => navigate(start-spread)}>←</button>
        <output>{start+1}{spread === 2 && start+1 < pages.length && "–"+(start+2)} / {pages.length}</output>
        <button className={css.turnPage} aria-label="Berikutnya" disabled={start+spread >= pages.length} onClick={() => navigate(start+spread)}>→</button>
      </div>
    </footer>
  </dialog>;
}
