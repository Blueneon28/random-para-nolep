import { bi, tx } from "../lib/lang";
import { Box, Memory, type View } from "../toys/Machine";
import { type Broke, type Step, stepAt } from "../toys/run";
import css from "./bantu.module.css";
import { Try } from "./Teori";

/** What a program remembers after its last line, for the example of a card. */
export function After({ code }: { code: string }) {
  const { calls, things } = stepAt(code, code.split("\n").length)!;
  return <div className={css.row}>{calls[0]!.holds.map(({ name, value }) => <Box key={name} name={name} value={value} things={things} />)}</div>;
}
/** One moment of the memory for the example of a card, with its calls when there are any. */
export const Moment = ({ step, ...view }: { step?: Step } & View) => <div className={css.dark}><Memory step={step} bare {...view} /></div>;
/** What a program remembers after its last line, with arrays and objects by themselves and an arrow from every name that points at one. */
export const Pointing = ({ code, lost }: { code: string; lost?: boolean }) => <Moment step={stepAt(code, code.split("\n").length)} apart lost={lost} />;
/** What went wrong in the words of the engine, with the way out this exercise knows instead of the general one. */
export const stopped = ({ line, text }: Broke, more: string) => <><b>{bi(`Baris ${line}.`, `Line ${line}.`)}</b> {tx(text.split(/(?<=\.) /)[0]!, "global")} {tx(more)}</>;
/** The same for calls without an end. The engine counts them, and here they get their name. */
export const overflow = ({ line }: Broke, why: string) => <><b>{bi(`Baris ${line}.`, `Line ${line}.`)}</b> Stack overflow. {tx(why)}</>;
/** The example of a card where every choice is told in one sentence. */
export const says = (label: string, options: [choice: string, means: string][]) => () => <Try label={label} options={options.map(([choice]) => [choice, choice])}>{(choice) => <p>{options.find(([one]) => one === choice)![1]}</p>}</Try>;
