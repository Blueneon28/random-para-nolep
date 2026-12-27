import { recall, remember } from "../lib/libraryPlace";
import { books, outline, type Book } from "./catalog";

// L01 used the displayed title as the storage key. Keep the original spelling here.
const legacyTitles: Record<string, string> = {
  "internet": "Bagaimana Internet Bekerja?",
  "bulan": "Mengapa Bulan Tidak Jatuh?",
  "moci-digital": "Moci di Dunia Digital",
  "detektif": "Detektif Algoritma",
  "tanpa-sinyal": "Kota Tanpa Sinyal",
  "perpustakaan": "Perpustakaan Terakhir",
};

export function savedPage(book: Book): number | undefined {
  const path = recall("place." + book.id);
  if (path) return pageIndex(book, path);
  const old = legacyTitles[book.id];
  const raw = recall("book." + book.id) ?? (old && recall(old));
  if (!raw) return undefined;
  const value = Number(raw);
  return Number.isInteger(value) && value >= 0 && value < outline(book).count ? value : undefined;
}

export function savePage(book: Book, index: number) {
  const path = pagePath(book, index);
  remember("place." + book.id, path.slice(book.id.length + 1));
  remember("last", book.id);
}

export function lastRead() {
  const id = recall("last");
  const book = books.find(item => item.id === id);
  if (!book) return;
  const index = savedPage(book);
  if (index !== undefined) return { book, index };
}

// The reader uses a zero-based index across the book. Links and bookmarks use
// a one-based page within a stable chapter so earlier chapters can grow.
export function pagePath(book: Book, index: number) {
  for (const chapter of book.chapters) {
    if (index < chapter.pages.length) return `${book.id}/${chapter.id}/${index + 1}`;
    index -= chapter.pages.length;
  }
  throw new RangeError("Halaman di luar buku");
}

export function readingAt(route: string) {
  const [, id, ...path] = route.split("/");
  const book = books.find(item => item.id === id);
  if (!book) return;
  const index = path.length ? pageIndex(book, path.join("/")) : savedPage(book) ?? 0;
  if (index !== undefined) return { book, index };
}

function pageIndex(book: Book, path: string) {
  const [chapterId, number, ...extra] = path.split("/");
  if (extra.length) return;
  let offset = 0;
  for (const chapter of book.chapters) {
    if (chapter.id === chapterId) {
      const page = Number(number ?? 1);
      if (!Number.isInteger(page) || page < 1 || page > chapter.pages.length) return;
      return offset + page - 1;
    }
    offset += chapter.pages.length;
  }
}

export function isMarked(book: Book, index: number) {
  return recall("mark." + pagePath(book, index)) === "1";
}

export function setMarked(book: Book, index: number, marked: boolean) {
  remember("mark." + pagePath(book, index), marked ? "1" : "0");
}

export function markedBooks() {
  return books.flatMap(book => {
    const pages = book.chapters.flatMap(chapter => chapter.pages)
      .flatMap((page, index) => isMarked(book, index) ? [{ index, title: page.title ?? "Pembuka" }] : []);
    return pages.length ? [{ book, pages }] : [];
  });
}
