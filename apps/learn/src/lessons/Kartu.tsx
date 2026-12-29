import { bi } from "../lib/lang";
import css from "./Kartu.module.css";

/** `out` can no longer be the one, `here` is the one to look at, and `done` lies where it belongs. */
export type Card = { value: number; closed?: boolean; is?: "out" | "here" | "done"; /** Names that stand under it, such as kiri and kanan. */ marks?: string[]; /** Said under it instead of its place. */ note?: string };
/** Playing cards in a row. With `onPick` they are buttons, and `name` says what a press does. */
export const Cards = ({ cards, places, label, onPick, name, off }: { cards: Card[]; /** The number of its place under each card. */ places?: boolean; label: string; onPick?: (at: number) => void; name?: (at: number) => string; off?: (at: number) => boolean }) => (
  // A short row never breaks, because what lies in the middle is what it is about. Names under the cards need their width, and may.
  <ul className={css.row} aria-label={label} data-pressed={onPick ? "" : undefined} style={cards.length <= 7 && !cards.some((one) => one.marks) ? { gridTemplateColumns: `repeat(${cards.length},minmax(0,1fr))` } : undefined}>
    {cards.map(({ value, closed, is, marks, note }, at) => (
      <li key={at} className={css.card} data-is={is}>
        {onPick ? <button type="button" className={css.face} data-closed={closed || undefined} disabled={off?.(at)} aria-label={name?.(at)} onClick={() => onPick(at)}>{closed ? "" : value}</button>
          : <span className={css.face} data-closed={closed || undefined}>{closed ? <span className="sr">{bi("Tertutup", "Face down")}</span> : value}</span>}
        {(places || note) && <small>{note ?? at}</small>}
        {marks?.map((one) => <i key={one}>{one}</i>)}
      </li>
    ))}
  </ul>
);
