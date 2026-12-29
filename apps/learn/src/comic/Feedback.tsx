import { useLang } from "../lib/lang";
import { type Feedback, Mark, signWord } from "../ui/art/Mark";
import css from "./Feedback.module.css";

/** The word and the shape of the last press, on the edge of the box. */
export const Tag = ({ of }: { of: Feedback }) => {
  useLang();
  return <><strong className={css.tag}><Mark of={of} /><span>{signWord(of)}</span></strong>{" "}</>;
};
