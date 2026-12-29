import { Children, isValidElement, type ReactNode } from "react";
import type { Text, Written } from "./contents";
import type { Place } from "./reading";

type Props = { children?: ReactNode; word?: string; after?: string; thought?: string; ask?: ReactNode; caption?: ReactNode };
/** The words of a piece of text, without drawing it. What a component makes up by itself is not in it. */
export function wordsOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(wordsOf).join("");
  if (!isValidElement<Props>(node)) return "";
  const { children, word, after, thought, ask, caption } = node.props;
  // Spaces around it, so that two items of a list do not run into one word. `plain` takes out those that are too many.
  return ` ${[word && word + (after ?? ""), thought, wordsOf(ask), wordsOf(children), wordsOf(caption)].filter(Boolean).join(" ")} `;
}
/** The elements of a section, in the order in which they stand on the page. */
export const blocksOf = (body: ReactNode) => Children.toArray(isValidElement<Props>(body) ? body.props.children : body);

export type Hit = { place: Place; before: string; found: string; after: string };
const plain = (text: string) => text.replace(/\s+/g, " ").replace(/ ([.,?!:;)])/g, "$1").trim();

export function find(query: string, texts: [Written, Text][]): Hit[] {
  const term = plain(query).toLowerCase(), hits: Hit[] = [];
  if (term.length < 2) return hits;
  for (const [chapter, text] of texts) for (const section of chapter.sections) {
    const all = [section.title, ...blocksOf(text.body[section.id]).map(wordsOf)].map(plain);
    all.forEach((words, block) => {
      const at = words.toLowerCase().indexOf(term);
      if (at < 0) return;
      const from = at < 40 ? 0 : words.indexOf(" ", at - 36) + 1, end = at + term.length, stop = words.indexOf(" ", end + 40);
      hits.push({ place: { chapter, section: section.id, block }, before: (from ? "… " : "") + words.slice(from, at), found: words.slice(at, end), after: stop < 0 ? words.slice(end) : `${words.slice(end, stop)} …` });
    });
  }
  return hits;
}
