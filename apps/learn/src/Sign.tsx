import { ENOUGH } from "./lib/journal";
import { bi, getLang } from "./lib/lang";
import type { SkillState } from "./lib/progress";
import type { Skill, Trunk } from "./lib/tree";
import css from "./Sign.module.css";

const dayId = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long" });
const dayEn = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long" });
/** Every state a skill can be in, and the one the rules leave as open or halfway: covered by an exam that was passed. */
export type Look = SkillState | "proven";
export const lookAt = (skill: Skill, trunks: Trunk[]): Look => ((skill.state === "open" || skill.state === "now") && trunks.some((trunk) => trunk.subs.some((sub) => sub.state === "whole" && sub.skills.some((own) => own.key === skill.key))) ? "proven" : skill.state);
/** When and how far the reviews are. Every screen says it with these two, so they cannot disagree. No date means its turn comes after others. */
export const whenOf = (due: Date | null) => {
  if (!due) return bi("menyusul", "coming up");
  const now = new Date(), tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  if (due < tomorrow) return bi("hari ini", "today");
  if (due.getTime() === tomorrow.getTime()) return bi("besok", "tomorrow");
  return (getLang() === "en" ? dayEn : dayId).format(due).replace(" ", "\u00a0");
};
export const countOf = (reviews: number) => bi(`${reviews} dari ${ENOUGH} hari berhasil`, `${reviews} of ${ENOUGH} days passed`);
export const noteOf = ({ state, due, reviews }: { state: Look; due: Date | null; reviews: number }) => ({
  none: bi("Segera hadir", "Coming soon"),
  proven: bi("Dikuasai lewat ujian", "Mastered via exam"),
  again: bi(`Waktunya tes ulang, ${countOf(reviews)}`, `Time to review, ${countOf(reviews)}`),
  firm: bi("Udah nempel", "Mastered"),
  done: bi(`Lulus, tes ulang ${whenOf(due)}, ${countOf(reviews)}`, `Passed, review ${whenOf(due)}, ${countOf(reviews)}`),
  now: bi("Lanjut dari sini", "Continue here"),
  open: bi("Bisa dimainkan", "Available"),
  locked: bi("Terkunci", "Locked"),
})[state];

const PLAY = "M7 3l13 9-13 9z", CHECK = "M2 13l4-4 4 4 8-9 4 4-12 13z";
/** One sign for each state, told apart by shape. Not made yet has none, which is what sets it apart. */
const SIGNS: Record<Exclude<Look, "none">, string> = {
  locked: "M6 10V6l3-4h6l3 4v4h2v12H4V10zM9 10h6V7l-1.5-2h-3L9 7z", open: PLAY, now: PLAY, done: CHECK,
  again: "M12 4V0l8 6-8 6V8H8l-2 2v4l2 2h8l2-2h4v2l-4 4H6l-4-4V8l4-4z",
  firm: "M0 13l3-3 3 3 7-8 3 3-10 11zM10 17l2-2 9-10 3 3-11 12z",
  proven: "M2 3h13v3H5v13h13v-6h3v9H2zM7 11l3-3 3 3 7-8 3 3-10 11z",
};
/** The same sign for a canvas. */
export const outlineOf = (look: string): string | undefined => SIGNS[look as keyof typeof SIGNS];
export const Sign = ({ look }: { look: string }) => (look in SIGNS ? <svg className={css.sign} viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={SIGNS[look as keyof typeof SIGNS]} /></svg> : null);

/** One or two words for each state. The panel and the legend use the same ones. */
export const WORDS: Record<Look, string> = { open: "Bisa", now: "Bisa", locked: "Terkunci", done: "Lulus", again: "Tes ulang", firm: "Nempel", proven: "Lewat ujian", none: "Segera hadir" };
const EN_WORDS: Record<Look, string> = { open: "Open", now: "Open", locked: "Locked", done: "Passed", again: "Review", firm: "Mastered", proven: "Via exam", none: "Coming soon" };
export const wordOf = (look: Look) => (getLang() === "en" ? EN_WORDS[look] : WORDS[look]);
