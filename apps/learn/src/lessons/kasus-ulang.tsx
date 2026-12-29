import { type Display, type Experiment, picture } from "./Experiment";
import { bi } from "../lib/lang";

/** What a wrong choice believes, without the numbers of the case, so the notes can see it come back another day. */
type Belief = readonly [thought: string, truth: string];
/** The right ones have a label only. `found` and `after` are for a choice that ends differently from the others. */
export type Choice = { label: string; miss?: string; belief?: Belief; found?: string; after?: Display };
export const right = (label: string, own: Pick<Choice, "found" | "after"> = {}): Choice => ({ label, ...own });
export const wrong = (label: string, miss: string, belief: Belief, own: Pick<Choice, "found" | "after"> = {}): Choice => ({ label, miss, belief, ...own });

export type Variant = {
  ask: string; more?: string; task: string; says: string; before: Display;
  choices: Choice[];
  /** What came of it, asked about while it is still in sight. */
  found: string; after: Display;
  /** Left out when the variants come from one function: the case then has a question for each. */
  why?: string;
  /** What comes of a wrong action that has no result of its own. The picture then stays as it was. */
  stuck?: string;
  reasons: Choice[];
};
export type Case = {
  /** One situation in three states. Neighbours have different answers. */
  variants: [Variant, Variant, Variant];
  /** What is asked about each result, in the order of the variants. It names the result, since “why is that” leaves a learner guessing. */
  whys?: [string, string, string];
  hint: string;
  /** What this has in common with the lesson. */
  same: { ask: string; more: string; lesson: string[]; today: string[] };
};
/** The first is for the first day that succeeds, the second for the day after. */
export type Cases = [Case, Case];

const judge = ({ belief }: Choice) => belief ? { thought: belief[0], truth: belief[1] } : "correct" as const;

/** A miss goes on with the next state, never with the same question. */
export function play(one: Case, turn: number): Experiment {
  const now = one.variants[turn % one.variants.length]!;
  const again = [{ label: bi("Coba keadaan lain", "Try another case"), next: () => play(one, turn + 1) }];
  return {
    feedback: "guess", ask: now.ask, more: now.more, task: now.task, says: now.says, display: now.before,
    moves: now.choices.map((choice) => {
      const stuck = !!choice.miss && now.stuck;
      const found = choice.found ?? (stuck || now.found), display = choice.after ?? (stuck ? now.before : now.after);
      return { label: choice.label, assessment: judge(choice), next: (): Experiment => choice.miss
        ? { ask: found, more: choice.miss, display, says: bi("Lho, kok begitu?", "Wait, why did that happen?"), moves: again }
        // The verdict has a screen of its own, or it reads as one on the question below it.
        : { ask: found, more: bi("Hasilnya terlihat di gambar.", "The result is shown in the picture."), task: bi("Sekarang cari sebabnya.", "Now find out why."), display, says: bi("Tepat!", "Spot on!"), moves: [{ label: bi("Cari sebabnya", "Find out why"), next: () => ({
          ask: found, task: now.why ?? one.whys?.[turn % one.variants.length] ?? "", display, says: bi("Kenapa, ya?", "Hmm, why?"), moves: now.reasons.map((reason) => ({
            label: reason.label, assessment: judge(reason), next: (): Experiment => reason.miss
              ? { ask: bi("Hasilnya tepat, sebabnya belum.", "Right result, not the right reason yet."), more: reason.miss, display, says: bi("Bukan itu.", "Not that one."), moves: again }
              : { ask: one.same.ask, more: one.same.more, display: beside(one.same.lesson, one.same.today), says: bi("Mirip, ya!", "Pretty similar!"), complete: true },
          })),
        }) }] } };
    }),
  };
}

/** Names on the left, what they are now on the right. `look` points at rows by their place. */
export function sheet(rows: [name: string, value: string][], look: number[] = [], legend?: string[]): Display {
  const top = (180 - rows.length*44)/2;
  return { ...picture(<>{rows.map(([name, value], i) => <g key={name} transform={`translate(8 ${top + i*44})`}>
    <rect width="404" height="38" rx="4" strokeWidth="3" fill={look.includes(i) ? "var(--tone-hint)" : "var(--text)"} />
    <text x="12" y="29" fontSize="26" fontWeight="bold" stroke="none">{name}</text>
    <text x="392" y="29" fontSize="26" stroke="none" textAnchor="end">{value}</text>
  </g>)}</>, rows.map(([name, value]) => `${name}: ${value}.`).join(" ")), legend: legend ?? ["Keadaan sekarang"] };
}

/** The situation of the lesson next to the one of today. */
function beside(lesson: string[], today: string[]): Display {
  return { ...picture(<>{[["Di materi", lesson], ["Hari ini", today]].map(([title, lines], i) => <g key={i} transform={`translate(${4 + i*210} 6)`}>
    <rect width="202" height="168" rx="6" strokeWidth="3" fill={i ? "var(--accent)" : "var(--text)"} />
    <text x="12" y="31" fontSize="22" stroke="none">{title as string}</text>
    {(lines as string[]).map((line, row) => <text key={line} x="12" y={73 + row*37} fontSize="24" fontWeight="bold" stroke="none">{line}</text>)}
  </g>)}</>, `Di materi: ${lesson.join(", ")}. Hari ini: ${today.join(", ")}.`), legend: ["Di materi", "Hari ini"] };
}
