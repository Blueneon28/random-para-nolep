import { Fragment, type ReactNode, useId } from "react";
import { MARK, terms } from "./lib/istilah";
import { enTermLabel, enTerms } from "./lib/istilah-en";
import { getLang, tx, txNode, useLang } from "./lib/lang";
import css from "./Istilah.module.css";

/** A technical word with its everyday one, and its meaning one press away. */
export function Istilah({ word }: { word: string }) {
  const id = useId(), lang = useLang(), key = word.toLowerCase(), term = terms[key];
  if (!term) throw new Error(`"${word}" is not in lib/istilah.ts`);
  const en = lang === "en" ? enTerms[key] : undefined;
  const shown = en ? enTermLabel(key, word) : word;
  const plain = en ? en.plain : term.plain;
  const means = en ? en.means : term.means;
  const head = en ? (en.label ?? key) : key;
  return (
    <span className={css.term} data-istilah={key} data-no-tx="">
      <button type="button" popoverTarget={id}>{shown}{plain && <i>/{plain}</i>}</button>
      <span id={id} popover="auto" className={css.meaning} role="note"><b>{head}</b> {means}</span>
      {/* Keeps a full stop or -nya on the same line. */}{"\u2060"}
    </span>
  );
}

/** A script as plain words, for headings that only a screen reader hears and for places without room to press. */
export const plainTx = (script: string, scope?: string) =>
  tx(script, scope).replace(MARK, (_, word: string) => (getLang() === "en" ? enTermLabel(word.toLowerCase(), word) : word));

/** For places that also take ready-made pieces: only a plain sentence is read as a script. */
export const read = (piece: ReactNode, scope?: string) => (typeof piece === "string" ? tell(piece, scope) : txNode(piece, scope));

/** A script with its marks turned into words that can be pressed. A reply may repeat what a learner typed, so a word without a meaning stays as it was written. */
export const tell = (script: string, scope?: string) => {
  const resolved = tx(script, scope);
  return resolved.split(MARK).map((piece, i) => (i % 2 && terms[piece.toLowerCase()] ? <Istilah key={i} word={piece} /> : <Fragment key={i}>{i % 2 ? `[${piece}]` : piece}</Fragment>));
};
