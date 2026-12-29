import { tell } from "../Istilah";
import { useBi } from "../lib/lang";
import { ActionButton } from "../ui/controls/Action";
import type { Briefing } from "./briefing";
import css from "./Brief.module.css";

/** What a lesson is for, how to play it, and what may confuse. */
export const Brief = ({ name, brief, onDone }: { name: string; brief: Briefing; onDone: () => void }) => {
  const bi = useBi();
  return (
    <div className={css.brief}>
      <div className={css.read}>
        <div>
          <h1 tabIndex={-1}>{name}</h1>
          <p className={css.why}>{tell(brief.why)}</p>
          <p><b>{bi("Habis ini kamu bisa", "After this you'll be able to")}</b> {tell(brief.can)}</p>
          <div className={css.note}><h2>{bi("Catatan penting", "Good to know")}</h2><p>{tell(brief.note)}</p></div>
        </div>
        <div>
          <h2>{bi("Cara main", "How to play")}</h2>
          <ol>{brief.how.map((step) => <li key={step}>{tell(step)}</li>)}</ol>
          {brief.example && <><h2>{bi("Contohnya", "Example")}</h2><dl>{brief.example.map(([who, what]) => <div key={who}><dt>{who}</dt><dd>{what}</dd></div>)}</dl></>}
        </div>
      </div>
      <ActionButton onClick={onDone}>{bi("Paham", "Got it")}</ActionButton>
    </div>
  );
};
