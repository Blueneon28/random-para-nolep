import { type Feedback, Mark, signs } from "../ui/art/Mark";
import css from "./Feedback.module.css";

/** The word and the shape of the last press, on the edge of the box. */
export const Tag = ({ of }: { of: Feedback }) => <><strong className={css.tag}><Mark of={of} /><span>{signs[of][0]}</span></strong>{" "}</>;
