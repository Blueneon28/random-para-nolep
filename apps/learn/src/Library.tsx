import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lookup } from "./Lookup";
import { Top } from "./Top";
import { ActionButton } from "./ui/controls/Action";
import { isCalm } from "./lib/settings";
import { Reader } from "./LibraryReader";
import { lastRead, markedBooks, pagePath, readingAt, savedPage } from "./library/reading";
import { books, kinds, outline, type Book, type Leaf } from "./library/catalog";
import css from "./Library.module.css";
import { go, to } from "./lib/route";

function Preview({ book, dismiss, read }: { book: Book; dismiss: () => void; read: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | undefined>(undefined);
  const { count, interactions } = outline(book);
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
      <button className={css.close} aria-label="Tutup buku" onClick={() => modal.current?.close()}>×</button>
      <div className={css.summary}>
        <img src={book.cover} alt="" width="96" height="144" />
        <div>
          <h2 id="book-title">{book.title}</h2>
          <p>{book.excerpt && "Cuplikan · "}{count} halaman · sekitar {book.minutes} menit</p>
          {interactions.length > 0 && <p className={css.hint}>{interactions.join(" · ")}</p>}
        </div>
      </div>
      <p>{book.synopsis}</p>
      <ActionButton onClick={read}>
        {savedPage(book) !== undefined ? "Lanjut membaca →" : "Mulai membaca →"}
      </ActionButton>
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
  const target = readingAt(route);
  const book = target?.book;
  const modal = useRef<HTMLDialogElement>(null);
  const [pages, setPages] = useState<Leaf[]>();
  const [failed, fail] = useState(false);
  useLayoutEffect(() => { modal.current?.showModal(); }, []);
  useEffect(() => {
    if (!book) return;
    let active = true;
    Promise.all(book.chapters.map(chapter => chapter.load(book))).then(
      chapters => { if (active) setPages(chapters.flat()); },
      () => { if (active) fail(true); },
    );
    return () => { active = false; };
  }, [book]);

  if (pages && target) return <Reader {...target} pages={pages} close={backToShelf} />;
  return <dialog ref={modal} className={css.preview} aria-label="Buka bacaan" onClose={backToShelf}>
    <article>
      <button className={css.close} aria-label="Kembali ke rak" onClick={backToShelf}>×</button>
      {!book ? <>
        <p role="alert">Halaman ini tidak ditemukan.</p>
        <ActionButton onClick={backToShelf}>Kembali ke rak</ActionButton>
      </> : failed ? <>
        <p role="alert">Bacaan belum bisa dimuat. Periksa koneksimu lalu coba lagi.</p>
        <ActionButton onClick={() => location.reload()}>Coba lagi</ActionButton>
      </> : <p role="status">Membuka buku…</p>}
    </article>
  </dialog>;
}

export default function Library({ route }: { route: string }) {
  const reading = route !== "library";
  const [query, setQuery] = useState<string>(() => history.state?.shelf?.query ?? "");
  const [kind, setKind] = useState<typeof kinds[number]>(() => history.state?.shelf?.kind ?? "Semua");
  const last = lastRead();
  const [showMarks, setShowMarks] = useState<boolean>(() => history.state?.shelf?.showMarks ?? false);
  const marksButton = useRef<HTMLButtonElement>(null);
  // Keep the triggering button mounted behind the reader and refresh on return.
  const groups = useMemo(markedBooks, [reading]);
  const markCount = groups.reduce((sum, group) => sum + group.pages.length, 0);
  const [picked, pick] = useState<Book>();
  const origin = useRef<HTMLElement | null>(null);
  const shelfY = useRef<number | undefined>(history.state?.shelf?.y);
  function read(book: Book, index = savedPage(book) ?? 0) {
    origin.current ??= document.activeElement as HTMLElement;
    shelfY.current = window.scrollY;
    const shelf = { query, kind, showMarks, y: shelfY.current };
    history.replaceState({ ...history.state, shelf }, "");
    go(to("library/" + pagePath(book, index)), { state: { fromShelf: true, shelf } });
    pick(undefined);
  }
  function open(book: Book) {
    origin.current = document.activeElement as HTMLElement;
    pick(book);
  }
  const term = query.trim().toLowerCase();
  const list = books.filter(book => (kind === "Semua" || kind === book.kind) &&
    [book.title, book.topic, book.kind, ...book.genres].join(" ").toLowerCase().includes(term));
  function surprise() {
    const pool = list.length ? list : books;
    open(pool[Math.floor(Math.random() * pool.length)]!);
  }
  const title = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (reading) return;
    if (shelfY.current !== undefined) window.scrollTo(0, shelfY.current);
    const fallback = marksButton.current?.getAttribute("aria-expanded") === "true" ? marksButton.current : title.current;
    const target = origin.current?.isConnected ? origin.current : fallback;
    target?.focus({ preventScroll: true });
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
          <h1 ref={title} tabIndex={-1}>Perpustakaan <em>Moci</em></h1>
          <ActionButton onClick={surprise} aria-haspopup="dialog">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3-2 4-3m4-6c1-1 2-3 4-3h3m-4-4 4 4-4 4"/></svg>
            Pilihkan buku
          </ActionButton>
          <Lookup from="desk" className={css.index} />
        </div>
      </div>
      <section className={css.collection} aria-label="Rak buku">
        {(last || markCount > 0 || showMarks) && <div className={css.readingTools}>
          {last && <button className={css.resume} onClick={() => read(last.book)}>
            <strong>Lanjut membaca</strong>
            <span>{last.book.title}</span>
            <span>Halaman {last.index + 1} dari {outline(last.book).count} →</span>
          </button>}
          <button ref={marksButton} className={css.marksButton} aria-expanded={showMarks}
            aria-controls="library-marks" onClick={() => setShowMarks(!showMarks)}>
            <svg aria-hidden="true" width="16" height="20" viewBox="0 0 20 24">
              <path d="M3 2h14v19l-7-5-7 5z" stroke="currentColor" strokeWidth="2" fill={markCount ? "currentColor" : "none"} />
            </svg>
            Penanda Saya ({markCount})
          </button>
        </div>}
        <section id="library-marks" className={css.marks} aria-label="Penanda Saya" hidden={!showMarks}>
          {!markCount && <p>Belum ada penanda. Ketuk ikon pita di halaman buku untuk menandainya.</p>}
          {showMarks && groups.map(({ book, pages }) => <section key={book.id}>
            <h2>
              <button className={css.bookStart} onClick={() => read(book, 0)}>
                <img src={book.cover} alt="" width="48" height="72" />
                <span>{book.title}</span>
                <span className={css.startLabel}>Baca dari awal →</span>
              </button>
            </h2>
            {pages.map(({ index, title }) => <button className={css.markPage} key={index} onClick={() => read(book, index)}>
              <span className={css.pageNumber}>Halaman {index + 1}</span>
              <span>{title}</span>
              <span className={css.openLabel}>Buka halaman →</span>
            </button>)}
          </section>)}
        </section>
        <div className={css.tools}>
          <div role="group" aria-label="Jenis buku" className={css.filters}>
            {kinds.map(name => <button key={name} aria-pressed={kind === name} onClick={() => setKind(name)}>{name}</button>)}
          </div>
          <label className={css.search}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
            <input type="search" placeholder="Cari judul atau topik" aria-label="Cari judul atau topik" value={query} onChange={e => setQuery(e.target.value)} />
          </label>
        </div>
        <p className="sr" role="status">{list.length} buku</p>
        {list.length ? <ul className={css.shelf}>
          {list.map(book => <li key={book.id}>
            <button aria-label={book.title + ", " + book.kind} aria-haspopup="dialog"
              data-picked={book === picked} onClick={() => open(book)}>
              <img src={book.cover} alt="" width="480" height="720" />
              {savedPage(book) !== undefined && <span className={css.ribbon} aria-label="Sedang dibaca" />}
            </button>
          </li>)}
        </ul> : <div className={css.empty}>
          <p>Tidak ada buku yang cocok.</p>
          <ActionButton variant="text" onClick={() => { setQuery(""); setKind("Semua"); }}>Tampilkan semua buku</ActionButton>
        </div>}
      </section>
      {reading ? <Reading key={route} route={route} /> : picked && <Preview book={picked} read={() => read(picked)}
        dismiss={() => { pick(undefined); origin.current?.focus({preventScroll:true}); origin.current = null; }} />}
    </main>
  </>;
}
