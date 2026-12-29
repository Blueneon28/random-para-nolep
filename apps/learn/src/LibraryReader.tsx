import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { recall, remember } from "./lib/libraryPlace";
import { choose, isCalm, useSettings } from "./lib/settings";
import { here, to } from "./lib/route";
import { useBi, useLang } from "./lib/lang";
import { chapters, internet, isWritten, parts, type Text, type Written } from "./library/contents";
import { keyOf, marks as savedMarks, pagesFor, pathOf, saveMarks, savePages, savePlace, start, titleOf, type Place } from "./library/reading";
import { Chapter, pageIn } from "./library/Chapter";
import { find } from "./library/search";
import { fit, type Sheet } from "./library/sheet";
import css from "./LibraryReader.module.css";

const Ribbon = ({ full }: { full: boolean }) => <svg aria-hidden="true" width="18" height="22" viewBox="0 0 20 24">
  <path d="M3 2h14v19l-7-5-7 5z" stroke="currentColor" strokeWidth="2" fill={full ? "currentColor" : "none"} />
</svg>;

/** Runs something when the page has nothing else to do. Safari learned this late. */
function whenIdle(run: () => void) {
  if (!("requestIdleCallback" in window)) { const id = setTimeout(run, 40); return () => clearTimeout(id); }
  const id = requestIdleCallback(run, { timeout: 400 });
  return () => cancelIdleCallback(id);
}

type Turn = { count: number; way: 1 | -1 };
type Panel = "contents" | "search";

/**
 * The whole book is one row of pages, or one long sheet. Every chapter begins on a page of its own.
 * The chapter that is open is laid out first. The others follow one by one while the reader reads.
 * The book itself is only written in Indonesian, so in English only what stands around it changes, and its own words are marked `lang="id"`.
 */
export function Reader({ place: initial, texts, close }: { place: Place; texts: [Written, Text][]; close: () => void }) {
  const next = chapters[texts.at(-1)![0].number];
  const bi = useBi(), lang = useLang();
  const modal = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null), flow = useRef<HTMLDivElement>(null);
  const place = useRef(initial);
  const indexOf = useCallback((chapter: Written) => texts.findIndex(([one]) => one === chapter), [texts]);
  const [sheet, setSheet] = useState<Sheet>();
  /** The open page, counted within its chapter: the chapters before it may still get their pages. */
  const [spot, setSpot] = useState(() => ({ chapter: indexOf(initial.chapter), page: 0 }));
  const [turned, setTurned] = useState<Turn>();
  const [scroll, setScroll] = useState(() => {
    const chosen = recall("mode");
    // A phone on its side shows eight lines of a page, so there it is one long sheet until the reader chooses.
    return chosen ? chosen === "scroll" : innerHeight < 480;
  });
  const [marks, setMarks] = useState(savedMarks);
  const [marked, setMarked] = useState<{ mark: Place; chapter: number; page: number }[]>([]);
  /** For which way each chapter was asked to lay itself out, and how many pages that gave. */
  const [asked, setAsked] = useState<Record<number, string>>({});
  const [laid, setLaid] = useState<Record<number, { way: string; pages: number }>>({});
  const nowLaid = useRef(laid);
  /** Goes up when the reader asks for another place. */
  const [seek, setSeek] = useState(0);
  const placed = useRef("");
  /** Goes up when letters arrive that are wider or narrower than the ones that stood in for them. */
  const [letters, setLetters] = useState(0);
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

  useEffect(() => {
    const arrived = () => setLetters((count) => count + 1);
    document.fonts.addEventListener("loadingdone", arrived);
    return () => document.fonts.removeEventListener("loadingdone", arrived);
  }, []);

  const paper = sheet && `${sheet.page} ${sheet.tall} ${large ? "besar" : "biasa"}`, way = paper && `${scroll ? "gulir" : ""} ${paper} ${letters}`;
  const before = useMemo(() => paper ? pagesFor(paper) : [], [paper]);
  // A chapter that has not had its turn has as many pages as last time, or about as many as its length says.
  const known = (at: number) => way && laid[at]?.way === way ? laid[at]!.pages : before[at];
  const counts = texts.map(([chapter], at) => known(at) ?? chapter.minutes * 2);
  const exact = texts.every((_, at) => known(at) !== undefined);
  /** The page on which each chapter begins. */
  const starts = counts.map((_, at) => counts.slice(0, at).reduce((sum, one) => sum + one, 0));
  const pages = starts.at(-1)! + counts.at(-1)!;
  const onSpread = (at: number) => at - at % (sheet?.spread ?? 1);
  const page = onSpread(starts[spot.chapter]! + Math.min(spot.page, counts[spot.chapter]! - 1));

  const ask = useCallback((at: number) => { if (way) setAsked((old) => old[at] === way ? old : { ...old, [at]: way }); }, [way]);
  const lay = useCallback((at: number, way: string, pages: number) => {
    nowLaid.current = { ...nowLaid.current, [at]: { way, pages } };
    setLaid(nowLaid.current);
  }, []);

  const articleOf = useCallback((chapter: Written) => flow.current?.querySelector<HTMLElement>(`[data-chapter="${chapter.id}"]`), []);
  const elementOf = useCallback(({ chapter, section, block }: Place) => {
    const all = articleOf(chapter);
    // The start of a chapter is its title, which stands above the first heading.
    if (!block && section === chapter.sections[0]!.id) return all?.firstElementChild;
    const box = all?.querySelector(`[data-section="${section}"]`);
    return box?.querySelector(`[data-block="${block}"]`) ?? box?.firstElementChild;
  }, [articleOf]);
  /** On which page of its chapter an element begins and ends. */
  const pagesOf = useCallback((element: Element): [number, number] => {
    const parts = element.getClientRects(), chapter = element.closest("[data-chapter]")!;
    return [pageIn(chapter, parts[0], sheet!.page), pageIn(chapter, parts[parts.length - 1], sheet!.page)];
  }, [sheet]);
  const blocks = (chapter: Written) => [...articleOf(chapter)?.querySelectorAll<HTMLElement>("[data-section]") ?? []].flatMap((box) =>
    [...box.children].map((element) => ({ element, place: { chapter, section: box.dataset.section!, block: Number((element as HTMLElement).dataset.block ?? 0) } })));

  const keep = useCallback((now: Place) => {
    place.current = now;
    savePlace(now);
    const path = to(`library/${pathOf(now)}`);
    if (here() !== path) history.replaceState(history.state, "", path);
  }, []);

  // The paper, the letters or the way of reading changed, or the reader went elsewhere: the chapter with that paragraph comes first.
  useLayoutEffect(() => { ask(indexOf(place.current.chapter)); }, [ask, indexOf, seek]);
  /** When it is there, the book opens at the paragraph. */
  useLayoutEffect(() => {
    const at = indexOf(place.current.chapter), goal = `${way} ${seek}`;
    // Both: a chapter that comes back from the long sheet still has its old count of pages, but not yet its pages.
    if (!way || placed.current === goal || asked[at] !== way || (!scroll && laid[at]?.way !== way)) return;
    const moved = placed.current.startsWith(`${way} `), element = elementOf(place.current);
    placed.current = goal;
    if (scroll) element?.scrollIntoView({ block: "start" });
    else {
      const own = element ? pagesOf(element)[0] : 0, target = onSpread(starts[at]! + own);
      if (moved && target !== page && !isCalm()) setTurned((old) => ({ count: (old?.count ?? 0) + 1, way: target > page ? 1 : -1 }));
      setSpot({ chapter: at, page: own });
    }
    keep(place.current);
  });

  /** On one long sheet, what is drawn above the reader pushes the text down. This holds the chapter where it was. */
  const hold = useRef<{ chapter: HTMLElement; top: number } | undefined>(undefined);
  useLayoutEffect(() => {
    if (hold.current) stage.current!.scrollTop += hold.current.chapter.getBoundingClientRect().top - hold.current.top;
    hold.current = undefined;
  }, [asked]);
  useEffect(() => {
    if (!way) return;
    const at = indexOf(place.current.chapter), next = [at, at + 1, at - 1, ...texts.keys()].find((one) => texts[one] && asked[one] !== way);
    if (next === undefined) {
      if (!scroll && texts.every((_, one) => laid[one]?.way === way)) savePages(paper!, texts.map((_, one) => laid[one]!.pages));
      return;
    }
    return whenIdle(() => {
      const chapter = scroll && articleOf(place.current.chapter);
      if (chapter) hold.current = { chapter, top: chapter.getBoundingClientRect().top };
      ask(next);
    });
  }, [way, paper, scroll, asked, laid, spot, texts, ask, indexOf, articleOf]);

  useLayoutEffect(() => {
    if (!way || scroll) return;
    setMarked(marks.flatMap((mark) => {
      const chapter = indexOf(mark.chapter), element = laid[chapter]?.way === way && elementOf(mark);
      return element ? [{ mark, chapter, page: pagesOf(element)[0] }] : [];
    }));
  }, [marks, way, scroll, laid, indexOf, elementOf, pagesOf]);

  /** The chapter that a page belongs to. */
  const chapterOn = (at: number) => Math.max(0, starts.filter((from) => from <= at).length - 1);
  const marksOn = (at: number) => marked.filter((one) => starts[one.chapter]! + one.page === at).map((one) => one.mark);
  const firstOn = (at: number, own: number) => {
    const chapter = texts[at]![0], all = blocks(chapter);
    return (all.find(({ element }) => pagesOf(element)[0] === own) ?? all.find(({ element }) => pagesOf(element)[1] >= own) ?? all.at(-1))?.place ?? start(chapter);
  };
  function turn(target: number) {
    const spread = sheet!.spread, at = target - ((target % spread) + spread) % spread;
    if (at < 0 || at >= pages || at === page) return;
    const chapter = chapterOn(at);
    if (nowLaid.current[chapter]?.way !== way) flushSync(() => ask(chapter));
    // Its pages were a guess until now. Going back, the reader comes in at its end.
    const count = nowLaid.current[chapter]!.pages, own = chapter < spot.chapter ? count - (starts[chapter + 1]! - at) : at - starts[chapter]!;
    const next = Math.min(count - 1, Math.max(0, own));
    if (!isCalm()) setTurned({ count: (turned?.count ?? 0) + 1, way: at > page ? 1 : -1 });
    setSpot({ chapter, page: next });
    keep(at ? firstOn(chapter, next) : start());
  }
  function visit(target: Place) {
    show(undefined);
    place.current = target;
    setSeek((count) => count + 1);
  }
  function show(which: Panel | undefined, button?: HTMLButtonElement) {
    if (button) opener.current = button;
    if (!which) opener.current?.focus({ preventScroll: true });
    setPanel(which);
  }
  function mark(at: number) {
    const keys = marksOn(at).map(keyOf), chapter = chapterOn(at);
    const left = keys.length ? marks.filter((one) => !keys.includes(keyOf(one))) : [...marks, firstOn(chapter, at - starts[chapter]!)];
    saveMarks(left);
    setMarks(savedMarks());
  }
  // While scrolling, the paragraph at the top is where the reader is.
  const waiting = useRef(0), resting = useRef(0);
  function follow() {
    if (!scroll || waiting.current) return;
    waiting.current = requestAnimationFrame(() => {
      waiting.current = 0;
      const top = stage.current?.getBoundingClientRect().top ?? 0;
      const below = (element: Element) => element.getBoundingClientRect().bottom > top + 24;
      const chapter = texts.find(([one]) => { const all = articleOf(one); return all?.firstElementChild && below(all); })?.[0];
      const now = chapter && blocks(chapter).find(({ element }) => below(element));
      if (!now) return;
      place.current = now.place;
      // The address is written when the scrolling rests. Safari refuses more than a hundred in a short time.
      clearTimeout(resting.current);
      resting.current = window.setTimeout(() => { resting.current = 0; keep(place.current); }, 200);
    });
  }
  useEffect(() => () => {
    cancelAnimationFrame(waiting.current);
    clearTimeout(resting.current);
    if (resting.current) savePlace(place.current);
  }, []);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const last = sheet ? page + sheet.spread >= pages : true;
  const shown = sheet?.spread === 2 && page + 2 <= pages ? `${page + 1}–${page + 2}` : `${page + 1}`;

  const ending = useMemo(() => <div className={css.ending}>
    {next && <p><b>Bab {next.number}, {next.name}.</b> Segera hadir.</p>}
    <button lang={lang} onClick={() => modal.current?.close()}>{lang === "en" ? "Back to shelf" : "Kembali ke rak"}</button>
  </div>, [next, lang]);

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
          const at = page + side, on = marksOn(at).length > 0, chapter = texts[chapterOn(at)]![0];
          return <div className={css.leaf} key={side}>
            {at < pages && <>
              <div className={css.running}>
                <span>{sheet.spread === 2 && !side ? `Bagian ${chapter.part} · ${parts[chapter.part - 1]!.name}` : `Bab ${chapter.number} · ${chapter.name}`}</span>
                <button aria-label={exact ? bi(`Tandai halaman ${at + 1}`, `Bookmark page ${at + 1}`) : bi("Tandai halaman ini", "Bookmark this page")} aria-pressed={on} onClick={() => mark(at)}><Ribbon full={on} /></button>
              </div>
              <span className={css.number} aria-hidden="true">{exact && at + 1}</span>
            </>}
          </div>;
        })}
        <div className={css.window}>
          <div className={css.flow} ref={flow} lang="id" style={scroll ? undefined : { transform: `translateX(calc(var(--page) * ${-page}))` }}
            // Tab reaches every page, so the book turns to what has the focus. A window that a word opened has it too, but stands outside the book.
            onFocus={({ target }) => {
              const id = target.closest<HTMLElement>("[data-chapter]")?.dataset.chapter;
              if (scroll || !sheet || !id) return;
              const at = starts[texts.findIndex(([one]) => one.id === id)]! + pagesOf(target)[0];
              if (at < page || at >= page + sheet.spread) turn(at);
            }}>
            {texts.map(([chapter, text], at) => <Chapter key={chapter.id} at={at} chapter={chapter} text={text} way={asked[at]} page={scroll ? 0 : sheet?.page ?? 0} pages={counts[at]!} laid={lay} end={at === texts.length - 1 ? ending : undefined} />)}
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
        <output aria-label={bi("Halaman", "Page")}>{exact ? `${shown} / ${pages}` : "…"}</output>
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
