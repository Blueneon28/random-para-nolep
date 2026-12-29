import { isValidElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { recall, remember } from "./lib/libraryPlace";
import { choose, isCalm, useSettings } from "./lib/settings";
import { here, to } from "./lib/route";
import { useBi } from "./lib/lang";
import { chapters, internet, isWritten, parts, type Text, type Written } from "./library/contents";
import { keyOf, marks as savedMarks, pathOf, saveMarks, savePlace, start, titleOf, type Place } from "./library/reading";
import { Cited, Listed } from "./library/Citation";
import { blocksOf, find } from "./library/search";
import { fit, type Sheet } from "./library/sheet";
import css from "./LibraryReader.module.css";

const Ribbon = ({ full }: { full: boolean }) => <svg aria-hidden="true" width="18" height="22" viewBox="0 0 20 24">
  <path d="M3 2h14v19l-7-5-7 5z" stroke="currentColor" strokeWidth="2" fill={full ? "currentColor" : "none"} />
</svg>;

const isText = (node: ReactNode) => isValidElement(node) && node.type === "p";
/** The blocks of a section as they are printed: a picture that waits stands behind the paragraphs it lets pass. */
function inOrder(nodes: ReactNode[], section: string, late: Record<string, number>) {
  const row = nodes.map((node, at) => ({ node, block: at + 1 }));
  for (const [key, by] of Object.entries(late)) {
    const cut = key.lastIndexOf("/"), from = key.slice(0, cut) === section ? row.findIndex((one) => one.block === Number(key.slice(cut + 1))) : -1;
    if (from >= 0) row.splice(from + by, 0, ...row.splice(from, 1));
  }
  return row.map((one, at) => ({ ...one, indent: isText(one.node) && at > 0 && isText(row[at - 1]!.node) }));
}
/**
 * Pictures that were pushed to the next page, left more than three lines empty behind them, and have text after them to fill those.
 * One for each chapter: what moves in a chapter moves the rest of it, but never another chapter.
 */
function gap(flow: HTMLElement, sheet: Sheet, late: Record<string, number>) {
  const bottom = flow.getBoundingClientRect().bottom, line = parseFloat(getComputedStyle(flow).lineHeight);
  return [...flow.querySelectorAll<HTMLElement>("[data-chapter]")].flatMap((chapter) => {
    for (const picture of chapter.querySelectorAll("[data-moves]")) {
      const block = picture.closest<HTMLElement>("[data-block]")!, before = [...block.previousElementSibling?.getClientRects() ?? []].at(-1), own = picture.getClientRects()[0];
      const key = `${chapter.dataset.chapter}/${block.closest<HTMLElement>("[data-section]")!.dataset.section}/${block.dataset.block}`;
      if (!before || !own || own.left < before.left + sheet.page / 2 || (late[key] ?? 0) >= 2) continue;
      if (bottom - before.bottom > 3 * line && block.nextElementSibling?.firstElementChild?.tagName === "P") return key;
    }
    return [];
  });
}

type Turn = { count: number; way: 1 | -1 };
type Panel = "contents" | "search";

/**
 * The whole book is one row of pages, or one long sheet. Every chapter begins on a page of its own.
 * The book itself is only written in Indonesian, so in English only what stands around it changes, and its own words are marked `lang="id"`.
 */
export function Reader({ place: initial, texts, close }: { place: Place; texts: [Written, Text][]; close: () => void }) {
  const next = chapters[texts.at(-1)![0].number];
  const bi = useBi();
  const modal = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null), flow = useRef<HTMLDivElement>(null);
  const place = useRef(initial);
  const [sheet, setSheet] = useState<Sheet>();
  /** The page on which each chapter begins. */
  const [starts, setStarts] = useState<number[]>([]);
  const [pages, setPages] = useState(1), [page, setPage] = useState(0), [turned, setTurned] = useState<Turn>();
  const [scroll, setScroll] = useState(() => {
    const chosen = recall("mode");
    // A phone on its side shows eight lines of a page, so there it is one long sheet until the reader chooses.
    return chosen ? chosen === "scroll" : innerHeight < 480;
  });
  const [marks, setMarks] = useState(savedMarks);
  const [marked, setMarked] = useState<Place[][]>([]);
  /** How many paragraphs a picture lets pass, so that they fill the page it does not fit on. */
  const [late, setLate] = useState<Record<string, number>>({});
  const laid = useRef<unknown>(undefined);
  const [panel, setPanel] = useState<Panel>();
  const opener = useRef<HTMLButtonElement | null>(null);
  const large = useSettings().size === "big";

  useLayoutEffect(() => { modal.current?.showModal(); }, []);
  useLayoutEffect(() => {
    const measure = () => { const { clientWidth, clientHeight } = stage.current!; setSheet(fit(clientWidth, clientHeight)); };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(stage.current!);
    return () => watch.disconnect();
  }, []);

  const elementOf = useCallback(({ chapter, section, block }: Place) => {
    const all = flow.current?.querySelector(`[data-chapter="${chapter.id}"]`);
    // The start of a chapter is its title, which stands above the first heading.
    if (!block && section === chapter.sections[0]!.id) return all?.firstElementChild;
    const box = all?.querySelector(`[data-section="${section}"]`);
    return box?.querySelector(`[data-block="${block}"]`) ?? box?.firstElementChild;
  }, []);
  /** On which page an element begins and ends. */
  const pagesOf = useCallback((element: Element): [number, number] => {
    const parts = element.getClientRects(), left = flow.current!.getBoundingClientRect().left;
    const at = (rect?: DOMRect) => rect ? Math.floor((rect.left - left + 1) / sheet!.page) : 0;
    return [at(parts[0]), at(parts[parts.length - 1])];
  }, [sheet]);
  const blocks = useCallback(() => texts.flatMap(([chapter]) => [...flow.current!.querySelectorAll<HTMLElement>(`[data-chapter="${chapter.id}"] [data-section]`)].flatMap((box) =>
    [...box.children].map((element) => ({ element, place: { chapter, section: box.dataset.section!, block: Number((element as HTMLElement).dataset.block ?? 0) } })))), [texts]);

  const keep = useCallback((now: Place) => {
    place.current = now;
    savePlace(now);
    const path = to(`library/${pathOf(now)}`);
    if (here() !== path) history.replaceState(history.state, "", path);
  }, []);

  /** Lay the text out again: the paper, the letters or the way of reading changed. The paragraph that was open stays open. */
  useLayoutEffect(() => {
    if (!sheet) return;
    let live = true;
    const way = `${sheet.page} ${sheet.tall} ${scroll} ${large}`;
    if (laid.current !== way) {
      laid.current = way;
      if (Object.keys(late).length) return setLate({});
    }
    const lay = () => {
      if (!live || !flow.current) return;
      if (scroll) return elementOf(place.current)?.scrollIntoView({ block: "start" });
      const waits = gap(flow.current, sheet, late);
      if (waits.length) return setLate({ ...late, ...Object.fromEntries(waits.map((key) => [key, (late[key] ?? 0) + 1])) });
      const count = Math.max(1, Math.round((flow.current.scrollWidth + 2 * sheet.margin) / sheet.page));
      setPages(count);
      setStarts([...flow.current.querySelectorAll("[data-chapter] > header")].map((one) => pagesOf(one)[0]));
      const at = elementOf(place.current), on = at ? pagesOf(at)[0] : 0;
      setPage(on - on % sheet.spread);
      keep(place.current);
    };
    lay();
    // Letters that arrive later are wider or narrower than the ones that stood in for them.
    if (document.fonts.status !== "loaded") void document.fonts.ready.then(lay);
    return () => { live = false; };
  }, [sheet, scroll, large, late, texts, elementOf, pagesOf, keep]);

  useLayoutEffect(() => {
    if (!sheet || scroll) return;
    const found: Place[][] = [];
    for (const mark of marks) {
      const element = elementOf(mark);
      if (element) (found[pagesOf(element)[0]] ??= []).push(mark);
    }
    setMarked(found);
  }, [marks, sheet, scroll, large, late, pages, elementOf, pagesOf]);

  const firstOn = (at: number) => {
    const all = blocks();
    return (all.find(({ element }) => pagesOf(element)[0] === at) ?? all.find(({ element }) => pagesOf(element)[1] >= at) ?? all.at(-1)!).place;
  };
  function turn(target: number) {
    const spread = sheet!.spread, at = target - ((target % spread) + spread) % spread;
    if (at < 0 || at >= pages || at === page) return;
    if (!isCalm()) setTurned({ count: (turned?.count ?? 0) + 1, way: at > page ? 1 : -1 });
    setPage(at);
    keep(at ? firstOn(at) : start());
  }
  function visit(target: Place) {
    show(undefined);
    const element = elementOf(target);
    if (!element) return;
    if (scroll) { element.scrollIntoView({ block: "start" }); keep(target); }
    else { turn(pagesOf(element)[0]); keep(target); }
  }
  function show(which: Panel | undefined, button?: HTMLButtonElement) {
    if (button) opener.current = button;
    if (!which) opener.current?.focus({ preventScroll: true });
    setPanel(which);
  }
  function mark(at: number) {
    const own = marked[at] ?? [], keys = own.map(keyOf);
    const left = keys.length ? marks.filter((one) => !keys.includes(keyOf(one))) : [...marks, firstOn(at)];
    saveMarks(left);
    setMarks(savedMarks());
  }
  // While scrolling, the paragraph at the top is where the reader is.
  const waiting = useRef(0);
  function follow() {
    if (!scroll || waiting.current) return;
    waiting.current = requestAnimationFrame(() => {
      waiting.current = 0;
      const top = stage.current?.getBoundingClientRect().top ?? 0;
      const now = blocks().find(({ element }) => element.getBoundingClientRect().bottom > top + 24);
      if (now) keep(now.place);
    });
  }
  useEffect(() => () => cancelAnimationFrame(waiting.current), []);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const last = sheet ? page + sheet.spread >= pages : true;
  const shown = sheet?.spread === 2 && page + 2 <= pages ? `${page + 1}–${page + 2}` : `${page + 1}`;

  /** The chapter that a page belongs to. */
  const chapterOn = (at: number) => texts[Math.max(0, starts.filter((from) => from <= at).length - 1)]![0];
  // Turning a page changes nothing in the text, so the text is made once.
  const book = useMemo(() => texts.map(([chapter, text]) => <article key={chapter.id} data-chapter={chapter.id} className={css.chapter} aria-labelledby={`bab-${chapter.id}`}>
    <Cited value={text.sources}><Listed value={`library/${internet.id}/${chapter.id}/sumber`}>
      <header className={css.opening}>
        <p>Bab {chapter.number}</p>
        <h2 id={`bab-${chapter.id}`}>{chapter.name}</h2>
        {text.opener}
        <p>{chapter.asks}</p>
      </header>
      {chapter.sections.map((section) => <section key={section.id} data-section={section.id} aria-labelledby={`bab-${chapter.id}-${section.id}`}>
        <h3 id={`bab-${chapter.id}-${section.id}`}>{section.title}</h3>
        {inOrder(blocksOf(text.body[section.id]), `${chapter.id}/${section.id}`, late).map(({ block, node, indent }) => <div key={block} data-block={block} data-indent={indent || undefined}>{node}</div>)}
      </section>)}
    </Listed></Cited>
  </article>), [texts, late]);

  return <dialog className={css.reader} ref={modal} aria-label={internet.title} lang="id" data-scroll={scroll} onClose={close}
    onCancel={(event) => { if (panel) { event.preventDefault(); show(undefined); } }}
    onKeyDown={(event) => {
      if (panel || scroll || !sheet || event.altKey || event.ctrlKey || event.metaKey) return;
      const at = { ArrowRight: page + sheet.spread, PageDown: page + sheet.spread, ArrowLeft: page - sheet.spread, PageUp: page - sheet.spread, Home: 0, End: pages - 1 }[event.key];
      if (at === undefined) return;
      event.preventDefault();
      turn(at);
    }}>
    <header lang={bi("id", "en")}>
      <button onClick={() => modal.current?.close()}>{bi("← Rak", "← Shelf")}</button>
      <span lang="id">{internet.title}</span>
      <button className={css.icon} aria-label={bi("Cari di buku", "Search the book")} aria-expanded={panel === "search"} onClick={(event) => show(panel === "search" ? undefined : "search", event.currentTarget)}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
      </button>
      <button onClick={() => choose({ size: large ? "normal" : "big" })} aria-pressed={large} aria-label={bi("Huruf besar", "Large text")}>Aa</button>
      <button aria-expanded={panel === "contents"} onClick={(event) => show(panel === "contents" ? undefined : "contents", event.currentTarget)}>{bi("Daftar isi", "Contents")}</button>
    </header>
    {panel === "contents" && <Contents now={place.current} marks={marks} visit={visit} />}
    {panel === "search" && <Search texts={texts} visit={visit} />}

    <div className={css.stage} ref={stage} onScroll={follow}
      onTouchStart={(event) => {
        const at = event.touches[0];
        touch.current = !scroll && event.touches.length === 1 && at && !(event.target as Element).closest("button,a,input") ? { x: at.clientX, y: at.clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={(event) => {
        const from = touch.current, at = event.changedTouches[0];
        touch.current = null;
        if (!from || !at || !sheet) return;
        const x = at.clientX - from.x;
        if (Math.abs(x) > Math.max(50, 1.5 * Math.abs(at.clientY - from.y))) turn(page - Math.sign(x) * sheet.spread);
      }}>
      <div className={css.book} data-spread={sheet?.spread} style={sheet && { "--page": `${sheet.page}px`, "--tall": `${sheet.tall}px`, "--margin": `${sheet.margin}px`, "--sheets": sheet.spread, "--head": `${sheet.head}px`, "--foot": `${sheet.foot}px` } as CSSProperties}>
        {!scroll && sheet && Array.from({ length: sheet.spread }, (_, side) => {
          const at = page + side, on = !!marked[at]?.length, chapter = chapterOn(at);
          return <div className={css.leaf} key={side}>
            {at < pages && <>
              <div className={css.running}>
                <span>{sheet.spread === 2 && !side ? `Bagian ${chapter.part} · ${parts[chapter.part - 1]!.name}` : `Bab ${chapter.number} · ${chapter.name}`}</span>
                <button aria-label={bi(`Tandai halaman ${at + 1}`, `Bookmark page ${at + 1}`)} aria-pressed={on} onClick={() => mark(at)}><Ribbon full={on} /></button>
              </div>
              <span className={css.number} aria-hidden="true">{at + 1}</span>
            </>}
          </div>;
        })}
        <div className={css.window}>
          <div className={css.flow} ref={flow} lang="id" style={scroll ? undefined : { transform: `translateX(calc(var(--page) * ${-page}))` }}
            // Tab reaches every page, so the book turns to what has the focus.
            onFocus={(event) => { if (!scroll && sheet) { const at = pagesOf(event.target)[0]; if (at < page || at >= page + sheet.spread) turn(at); } }}>
            {book}
            <div className={css.ending}>
              {next && <p><b>Bab {next.number}, {next.name}.</b> Segera hadir.</p>}
              <button onClick={() => modal.current?.close()}>{bi("Kembali ke rak", "Back to shelf")}</button>
            </div>
          </div>
        </div>
        {turned && !scroll && <i key={turned.count} className={css.turning} data-way={turned.way} aria-hidden="true" onAnimationEnd={() => setTurned(undefined)} />}
      </div>
    </div>

    <footer lang={bi("id", "en")}>
      {!scroll && <i className={css.progress} aria-hidden="true" style={{ "--read": Math.min(1, (page + (sheet?.spread ?? 1)) / pages) } as CSSProperties} />}
      <div role="group" aria-label={bi("Cara membaca", "Reading mode")}>{[bi("Halaman", "Pages"), bi("Gulir", "Scroll")].map((label, i) => <button key={i} aria-pressed={scroll === !!i} onClick={() => {
        setScroll(!!i);
        remember("mode", i ? "scroll" : "pages");
      }}>{label}</button>)}</div>
      {!scroll && <div>
        <button className={css.turnPage} aria-label={bi("Halaman sebelumnya", "Previous page")} disabled={!page} onClick={() => turn(page - sheet!.spread)}>←</button>
        <output aria-label={bi("Halaman", "Page")}>{shown} / {pages}</output>
        <button className={css.turnPage} aria-label={bi("Halaman berikutnya", "Next page")} disabled={last} onClick={() => turn(page + sheet!.spread)}>→</button>
      </div>}
    </footer>
  </dialog>;
}

function Contents({ now, marks, visit }: { now: Place; marks: Place[]; visit: (place: Place) => void }) {
  const bi = useBi(), soon = bi("Segera hadir", "Coming soon");
  return <nav className={css.panel} aria-label={bi("Daftar isi", "Contents")}>
    {marks.length > 0 && <details>
      <summary>{bi("Penanda", "Bookmarks")} ({marks.length})</summary>
      <ul>{marks.map((mark) => <li key={keyOf(mark)}><button onClick={() => visit(mark)}>{bi("Bab", "Chapter")} {mark.chapter.number} · {titleOf(mark)}</button></li>)}</ul>
    </details>}
    {parts.map((part) => <details key={part.number} open={part.number === now.chapter.part}>
      <summary>{bi("Bagian", "Part")} {part.number} · {part.name}{!part.chapters.some(isWritten) && <small>{soon}</small>}</summary>
      <ol>{part.chapters.map((chapter) => <li key={chapter.id}>
        {isWritten(chapter)
          ? <><button aria-current={chapter === now.chapter || undefined} onClick={() => visit(start(chapter))}>{chapter.number}. {chapter.name}<small>{chapter.minutes} {bi("menit", "min")}</small></button>
            {chapter === now.chapter && <ul>{chapter.sections.map((section) => <li key={section.id}>
              <button aria-current={section.id === now.section || undefined} onClick={() => visit({ chapter, section: section.id, block: 0 })}>{section.title}</button>
            </li>)}</ul>}</>
          : <span>{chapter.number}. {chapter.name}{part.chapters.some(isWritten) && <small>{soon}</small>}</span>}
      </li>)}</ol>
    </details>)}
  </nav>;
}

function Search({ texts, visit }: { texts: [Written, Text][]; visit: (place: Place) => void }) {
  const bi = useBi();
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { field.current?.focus(); }, []);
  const hits = useMemo(() => find(query, texts), [query, texts]), asked = query.trim().length > 1;
  return <div className={css.panel} role="search">
    <label>{bi("Cari di buku", "Search the book")}<input ref={field} type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    <p role="status">{!asked ? bi("Ketik minimal dua huruf.", "Type at least two letters.") : hits.length ? bi(`${hits.length} tempat`, `${hits.length} ${hits.length === 1 ? "place" : "places"}`) : bi(`“${query.trim()}” belum ada di bab yang sudah jadi.`, `“${query.trim()}” isn't in the finished chapters. The book is in Indonesian.`)}</p>
    <ul>{hits.map(({ place, before, found, after }) => <li key={keyOf(place)}>
      <button onClick={() => visit(place)}><small>{bi("Bab", "Chapter")} {place.chapter.number} · {titleOf(place)}</small>{before}<mark>{found}</mark>{after}</button>
    </li>)}</ul>
  </div>;
}
