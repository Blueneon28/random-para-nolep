import { isValidElement, memo, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { internet, type Text, type Written } from "./contents";
import { Cited, Listed } from "./Citation";
import { blocksOf } from "./search";
import css from "../LibraryReader.module.css";

/** How many paragraphs a picture lets pass, so that they fill the page it does not fit on. */
type Late = Record<string, number>;
const NONE: Late = {};

const isText = (node: ReactNode) => isValidElement(node) && node.type === "p";
/** The blocks of a section as they are printed: a picture that waits stands behind the paragraphs it lets pass. */
function inOrder(nodes: ReactNode[], section: string, late: Late) {
  const row = nodes.map((node, at) => ({ node, block: at + 1 }));
  for (const [key, by] of Object.entries(late)) {
    const [own, block] = key.split("/"), from = own === section ? row.findIndex((one) => one.block === Number(block)) : -1;
    if (from >= 0) row.splice(from + by, 0, ...row.splice(from, 1));
  }
  return row.map((one, at) => ({ ...one, indent: isText(one.node) && at > 0 && isText(row[at - 1]!.node) }));
}
/** The first picture that was pushed to the next page, left more than three lines empty behind it, and has text after it to fill those. */
function gap(chapter: HTMLElement, page: number, late: Late) {
  const bottom = chapter.getBoundingClientRect().bottom, line = parseFloat(getComputedStyle(chapter).lineHeight);
  for (const picture of chapter.querySelectorAll("[data-moves]")) {
    const block = picture.closest<HTMLElement>("[data-block]")!, before = [...block.previousElementSibling?.getClientRects() ?? []].at(-1), own = picture.getClientRects()[0];
    const key = `${block.closest<HTMLElement>("[data-section]")!.dataset.section}/${block.dataset.block}`;
    if (!before || !own || own.left < before.left + page / 2 || (late[key] ?? 0) >= 2) continue;
    if (bottom - before.bottom > 3 * line && block.nextElementSibling?.firstElementChild?.tagName === "P") return key;
  }
}

/** The page of its chapter on which a part of an element stands, counted from 0. */
export const pageIn = (chapter: Element, rect: DOMRect | undefined, page: number) => rect ? Math.max(0, Math.floor((rect.left - chapter.getBoundingClientRect().left) / page)) : 0;

/**
 * One chapter, on a row of pages of its own. It lays out only itself, so the cost of opening the book does not grow with the book.
 * `way` is the paper, the letters and the way of reading it has to be laid out for. Until the chapter has one it is only as wide as its pages.
 */
export const Chapter = memo(function Chapter({ at, chapter, text, way, page, pages, laid, end }: {
  at: number; chapter: Written; text: Text; way?: string;
  /** How wide a page is, or 0 on one long sheet. */
  page: number; pages: number; laid: (at: number, way: string, pages: number) => void; end?: ReactNode;
}) {
  const box = useRef<HTMLElement>(null);
  const [moved, setMoved] = useState<{ way?: string; late: Late }>({ late: NONE });
  const late = moved.way === way ? moved.late : NONE;

  useLayoutEffect(() => {
    if (!way || !page) return;
    const own = box.current!, waits = gap(own, page, late);
    if (waits) return setMoved({ way, late: { ...late, [waits]: (late[waits] ?? 0) + 1 } });
    laid(at, way, pageIn(own, [...own.lastElementChild!.getClientRects()].at(-1), page) + 1);
    // The width of a page is part of the way. It changes a moment earlier, before it is this chapter's turn.
  }, [at, way, late, laid]);

  const drawn = !!way;
  // Turning a page changes nothing in the text, so the text is made once.
  const body = useMemo(() => drawn && <Cited value={text.sources}><Listed value={`library/${internet.id}/${chapter.id}/sumber`}>
    <header className={css.opening}>
      <p>Bab {chapter.number}</p>
      <h2 id={`bab-${chapter.id}`}>{chapter.name}</h2>
      {text.opener}
      <p>{chapter.asks}</p>
    </header>
    {chapter.sections.map((section) => <section key={section.id} data-section={section.id} aria-labelledby={`bab-${chapter.id}-${section.id}`}>
      <h3 id={`bab-${chapter.id}-${section.id}`}>{section.title}</h3>
      {inOrder(blocksOf(text.body[section.id]), section.id, late).map(({ block, node, indent }) => <div key={block} data-block={block} data-indent={indent || undefined}>{node}</div>)}
    </section>)}
    {end}
  </Listed></Cited>, [drawn, chapter, text, late, end]);

  return <article ref={box} data-chapter={chapter.id} className={css.chapter} aria-labelledby={drawn ? `bab-${chapter.id}` : undefined} style={{ "--count": pages } as CSSProperties}>{body}</article>;
});
