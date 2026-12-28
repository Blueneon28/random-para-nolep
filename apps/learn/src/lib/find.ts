import { terms } from "./istilah";
import type { Skill, Sub, Trunk } from "./tree";

export type Found = { skill: Skill; sub: Sub; trunk: Trunk; /** The technical word that led here, when the name does not have it. */ word?: string };

const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
/** Lower is closer: how a name starts, a word in it starts, or anywhere in it. */
const near = (text: string, part: string) => { const at = plain(text).indexOf(part); return at < 0 ? null : at === 0 ? 0 : /[^a-z0-9]/.test(plain(text)[at - 1]!) ? 1 : 2; };

/** Every skill that has all the words someone typed: in its name, a word it teaches, where it belongs, or what it is about. */
export function find(trunks: Trunk[], typed: string): Found[] {
  const parts = plain(typed).split(/\s+/).filter(Boolean);
  if (!parts.length) return [];
  const found: (Found & { far: number })[] = [];
  for (const trunk of trunks) for (const sub of trunk.subs) for (const skill of sub.skills) {
    const { lesson } = skill, taught = lesson ? Object.keys(terms).filter((name) => terms[name]!.from.split("/")[0] === lesson.id) : [];
    let far = 0, word: string | undefined;
    const all = parts.every((part) => {
      const own = [skill.label, skill.name, lesson?.code].flatMap((text) => (text ? near(text, part) ?? [] : []));
      if (own.length) { far = Math.max(far, Math.min(...own)); return true; }
      const term = taught.find((name) => (near(name, part) ?? 2) < 2);
      if (term) { word = term; far = Math.max(far, 3); return true; }
      if ([sub.name, trunk.name].some((text) => near(text, part) !== null)) { far = Math.max(far, 4); return true; }
      // From three letters on, or every sentence has them somewhere.
      if (part.length > 2 && [skill.ask, lesson?.about].some((text) => text && (near(text, part) ?? 2) < 2)) { far = Math.max(far, 5); return true; }
      return false;
    });
    if (all) found.push({ skill, sub, trunk, word, far });
  }
  return found.sort((a, b) => a.far - b.far).map(({ far: _, ...one }) => one);
}
