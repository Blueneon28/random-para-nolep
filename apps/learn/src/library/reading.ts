import { recall, remember } from "../lib/libraryPlace";
import { chapters, internet, isWritten, ready, type Written } from "./contents";

/** A place is a paragraph, not a page: how many pages there are depends on the screen and the size of the letters. 0 is the heading. */
export type Place = { chapter: Written; section: string; block: number };

/** The eight pages of the first version, and where each of them is told now. */
const FIRST = ["foto", "titip", "paket", "minta", "titip", "cek", "minta", "sumber"];
const LAST = "place.internet", MARKS = "marks.internet", PAGES = "pages.internet";

export const pathOf = ({ chapter, section, block }: Place) => `${internet.id}/${keyOf({ chapter, section, block })}`;
export const keyOf = ({ chapter, section, block }: Place) => `${chapter.id}/${section}${block ? `/${block}` : ""}`;
export const start = (chapter: Written = ready[0]!): Place => ({ chapter, section: chapter.sections[0]!.id, block: 0 });

/** Reads "satu-ketukan/paket/3", and "foto/3" from before. */
export function placeAt(key: string): Place | undefined {
  const [id, section, block = "0", ...extra] = key.split("/");
  if (extra.length) return;
  if (id === "foto") {
    const now = FIRST[Number(section ?? 1) - 1];
    return now ? { chapter: ready[0]!, section: now, block: 0 } : undefined;
  }
  const chapter = chapters.find((one) => one.id === id);
  if (!isWritten(chapter)) return;
  if (section === undefined) return start(chapter);
  if (!chapter.sections.some((one) => one.id === section) || !/^\d+$/.test(block)) return;
  return { chapter, section, block: Number(block) };
}

export function savedPlace(): Place | undefined {
  const key = recall(LAST);
  if (key) return placeAt(key);
  // The prototype kept only a page counted from 0, under the id or the title of the book.
  const old = recall("book.internet") ?? recall(internet.title);
  return old && /^\d+$/.test(old) ? placeAt(`foto/${Number(old) + 1}`) : undefined;
}
export const savePlace = (place: Place) => remember(LAST, keyOf(place));

/** The bookmarks, in the order of the book. */
export function marks(): Place[] {
  let keys: string[];
  try { keys = JSON.parse(recall(MARKS) ?? "null") ?? old(); } catch { keys = []; }
  const order = (one: Place) => [one.chapter.number, one.chapter.sections.findIndex((it) => it.id === one.section), one.block] as const;
  return [...new Set(keys)].map(placeAt).filter((one) => one !== undefined).sort((a, b) => {
    const [x, y] = [order(a), order(b)];
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
  });
}
const old = () => FIRST.flatMap((_, at) => {
  const place = recall(`mark.internet/foto/${at + 1}`) === "1" && placeAt(`foto/${at + 1}`);
  return place ? [keyOf(place)] : [];
});
export const saveMarks = (places: Place[]) => remember(MARKS, JSON.stringify(places.map(keyOf)));

/** How many pages each chapter had on the last few sizes of paper, so that the numbers are there before every chapter is laid out again. */
function savedPages(): [paper: string, pages: number[]][] {
  try { const saved: unknown = JSON.parse(recall(PAGES) ?? "[]"); return Array.isArray(saved) ? saved.filter((one) => Array.isArray(one) && Array.isArray(one[1])) : []; } catch { return []; }
}
export const pagesFor = (paper: string): (number | undefined)[] => (savedPages().find(([one]) => one === paper)?.[1] ?? []).map((count) => Number.isInteger(count) && count > 0 ? count : undefined);
export const savePages = (paper: string, pages: number[]) => remember(PAGES, JSON.stringify([[paper, pages], ...savedPages().filter(([one]) => one !== paper)].slice(0, 4)));

export const titleOf = ({ chapter, section }: Place) => chapter.sections.find((one) => one.id === section)!.title;

/** What an address such as library/internet/satu-ketukan asks for. */
export function readingAt(route: string): Place | undefined {
  const [, book, ...rest] = route.split("/");
  if (book !== internet.id) return;
  return rest.length ? placeAt(rest.join("/")) : savedPlace() ?? start();
}
