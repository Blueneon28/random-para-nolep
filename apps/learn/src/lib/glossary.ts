import { type Term, terms } from "./istilah";
import { enTerms } from "./istilah-en";
import type { Entry } from "./journal";
import { getLang } from "./lang";
import { knownIn } from "./progress";
import { treeOf } from "./tree";

const lessonOf = (term: Term) => term.from.split("/")[0]!;

/** The words of mastered lessons, in the groups and the order of the map. Of the others only how many: a learner sees the thing before its name. */
export function glossaryOf(all: Entry[]) {
  const known = knownIn(all), every = Object.entries(terms), en = getLang() === "en";
  const groups = treeOf(all).flatMap((trunk) => trunk.subs).map((sub) => ({
    id: sub.id, name: sub.name,
    words: sub.skills.flatMap(({ lesson }) => (!lesson || !known.has(lesson.id) ? [] : every.filter(([, term]) => lessonOf(term) === lesson.id).map(([key, { plain, means }]) => {
      const tr = en ? enTerms[key] : undefined;
      return { key, name: tr?.label ?? key, plain: en ? tr?.plain : plain, means: tr?.means ?? means, lesson };
    }))),
  })).filter((group) => group.words.length);
  return { groups, hidden: every.length - groups.reduce((sum, group) => sum + group.words.length, 0) };
}
