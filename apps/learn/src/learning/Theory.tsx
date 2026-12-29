import { type ReactNode, useState } from "react";
import { read } from "../Istilah";
import { tx, txNode, useBi } from "../lib/lang";
import { ActionButton } from "../ui/controls/Action";
import type { Card } from "./cards";
import { Pane } from "./Pane";
import css from "./Theory.module.css";

/** A small page with a few choices under it. */
export function Try<T extends string>({ label, options, children }: { label: string; options: [T, string][]; children: (picked: T) => ReactNode }) {
  useBi();
  const [picked, setPicked] = useState(options[0]![0]);
  return (
    <div className="try">
      <div className="screen-page" aria-live="polite">{txNode(children(picked))}</div>
      <div className="choices" role="group" aria-label={tx(label)}>{options.map(([id, name]) => <button type="button" key={id} aria-pressed={picked === id} onClick={() => setPicked(id)}>{tx(name)}</button>)}</div>
    </div>
  );
}

/** What is on a card, without the frame around it. */
export const TheoryCard = ({ card, scope }: { card: Card; scope?: string }) => {
  const bi = useBi();
  return (
    <>
      <Pane className="lesson-text" label={bi("Penjelasan", "Explanation")}>
        <p>{read(card.text, scope)}</p>
        <p className="sample">{card.code}</p>
        <p className="rule"><b>{bi("Pegangan", "Key rule")}</b><span>{read(card.rule, scope)}</span></p>
      </Pane>
      <card.Demo />
    </>
  );
};

/** All cards inside a dialog, opened at the one that is needed. */
export function TheoryBook({ cards, start, scope, onDone }: { cards: Card[]; start: number; scope?: string; onDone: () => void }) {
  const bi = useBi();
  const [at, setAt] = useState(start);
  const card = cards[at]!;
  return (
    <div className={css.book}>
      <h1 tabIndex={-1}>{tx(card.name, scope)}</h1>
      <div className="tabs" role="group" aria-label={bi("Pilih kartu teori", "Choose a theory card")}>{cards.map((one, i) => <button type="button" key={one.name} aria-pressed={i === at} onClick={() => setAt(i)}>{tx(one.name, scope)}</button>)}</div>
      <div className={css.spread} key={at}><TheoryCard card={card} scope={scope} /></div>
      <ActionButton onClick={onDone}>{bi("Balik main", "Back to lesson")}</ActionButton>
    </div>
  );
}
