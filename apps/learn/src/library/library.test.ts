import { beforeAll, expect, test } from "bun:test";
import { isValidElement, type ReactNode } from "react";
import { chapters, parts, ready, type Text, type Written } from "./contents";
import { keyOf, marks, placeAt, readingAt, savedPlace, savePlace, saveMarks } from "./reading";
import { remember } from "../lib/libraryPlace";
import { blocksOf, find, wordsOf } from "./search";
import { fit } from "./sheet";
import { terms } from "../lib/istilah";

let texts: [Written, Text][], Citation: unknown;
beforeAll(async () => {
  const none = () => {};
  Object.assign(globalThis, { location: { origin: "http://tes" }, addEventListener: none, document: { addEventListener: none, visibilityState: "hidden", documentElement: { dataset: {} } } });
  ({ Citation } = await import("./Citation"));
  texts = await Promise.all(ready.map(async (chapter): Promise<[Written, Text]> => [chapter, await chapter.load()]));
});
/** Every element in a piece of text, in reading order. */
function* walk(node: ReactNode): Generator<{ type: unknown; props: Record<string, unknown> }> {
  if (Array.isArray(node)) for (const one of node) yield* walk(one);
  else if (isValidElement<Record<string, unknown>>(node)) {
    yield node;
    for (const value of Object.values(node.props)) if (typeof value === "object") yield* walk(value as ReactNode);
  }
}

test("the outline has 48 chapters in 9 parts, numbered through, each with an id of its own", () => {
  expect([parts.length, chapters.length]).toEqual([9, 48]);
  expect(chapters.map((one) => one.number)).toEqual(chapters.map((_, at) => at + 1));
  expect(new Set(chapters.map((one) => one.id)).size).toBe(48);
});
test("a chapter that can be read has a text for each of its sections and no other", () => {
  for (const [chapter, text] of texts) expect(Object.keys(text.body)).toEqual(chapter.sections.map((one) => one.id));
});
test("sources are numbered in the order in which they come up, and none is listed without being used", () => {
  for (const [chapter, text] of texts) {
    const cited = chapter.sections.flatMap((section) => [...walk(text.body[section.id])]).filter((one) => one.type === Citation).map((one) => one.props.id);
    expect([...new Set(cited)] as unknown[], chapter.name).toEqual(text.sources);
  }
});
test("every word that opens the encyclopedia is in it, and is only pointed out the first time", () => {
  for (const [chapter, text] of texts) {
    const words = chapter.sections.flatMap((section) => [...walk(text.body[section.id])]).flatMap((one) => typeof one.props.word === "string" ? [one.props.word.toLowerCase()] : []);
    expect(words.filter((word) => !terms[word]), chapter.name).toEqual([]);
    expect(words.filter((word, at) => words.indexOf(word) !== at), chapter.name).toEqual([]);
  }
});
test("the time it says is the time it takes, at 180 words a minute", () => {
  for (const [chapter, text] of texts) {
    const words = chapter.sections.filter((one) => one.id !== "sumber").map((one) => wordsOf(text.body[one.id])).join(" ").split(/\s+/).length;
    expect(Math.abs(words / 180 - chapter.minutes), `${chapter.name}: ${words} kata`).toBeLessThan(1.5);
  }
});

test("addresses and bookmarks from the first version lead to where that page is told now", () => {
  expect([1, 2, 3, 4, 8].map((page) => keyOf(placeAt(`foto/${page}`)!))).toEqual(["satu-ketukan/foto", "satu-ketukan/titip", "satu-ketukan/paket", "satu-ketukan/minta", "satu-ketukan/sumber"]);
  expect([placeAt("foto/9"), placeAt("satu-ketukan/tidak-ada"), placeAt("satu-ketukan/foto/x"), placeAt("wifi"), readingAt("library/bulan")]).toEqual([undefined, undefined, undefined, undefined, undefined]);
  remember("Bagaimana Internet Bekerja?", "2");
  expect(keyOf(savedPlace()!)).toBe("satu-ketukan/paket");
  remember("place.internet", "foto/4");
  expect(keyOf(savedPlace()!)).toBe("satu-ketukan/minta");
  for (const page of [3, 2, 5]) remember(`mark.internet/foto/${page}`, "1");
  expect(marks().map(keyOf)).toEqual(["satu-ketukan/titip", "satu-ketukan/paket"]);
  // Once changed, the old ones no longer count.
  saveMarks([placeAt("satu-ketukan/jalan/2")!]);
  savePlace(placeAt("satu-ketukan/jalan/2")!);
  expect([marks().map(keyOf), keyOf(readingAt("library/internet")!)]).toEqual([["satu-ketukan/jalan/2"], "satu-ketukan/jalan/2"]);
});
test("search finds words in text, in captions and behind a word that can be pressed, with the paragraph they are in", () => {
  expect(find("disebut paket.", texts).map((hit) => keyOf(hit.place))).toEqual(["satu-ketukan/paket/3"]);
  expect(find("hampir SEMUA data", texts)[0]).toMatchObject({ found: "Hampir semua data" })
  // Two items of a list stay two words.
  expect(find("diminta oleh penerimanya. bab 38 kabel laut", texts)).toHaveLength(1);
  expect(find("dasar laut", texts)[0]).toMatchObject({ before: "… melewati kabel yang dipasang di ", after: ". Menurut ITU, badan PBB untuk urusan telekomunikasi, …" });
  expect([find("a", texts), find("tidak ada kata ini", texts)]).toEqual([[], []]);
  expect(blocksOf(texts[0]![1].body.paket)).toHaveLength(6);
});
test("the paper keeps the shape of A5 wherever there is room, and fills a phone", () => {
  for (const [wide, high, spread] of [[1338, 650, 2], [1880, 960, 2], [788, 1060, 1], [1000, 800, 2]] as const) {
    const sheet = fit(wide, high);
    expect(sheet.spread).toBe(spread);
    expect(Math.abs(sheet.tall / sheet.page - 210 / 148), `${wide} x ${high}`).toBeLessThan(0.01);
    expect(sheet.page * spread <= wide && sheet.tall <= high).toBe(true);
  }
  expect(fit(393, 660)).toMatchObject({ page: 393, tall: 660, spread: 1 });
});
