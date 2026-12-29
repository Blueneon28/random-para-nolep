import { Lookup } from "./Lookup";
import { NavLink } from "./Form";
import { lessonName } from "./lib/en/meta";
import { glossaryOf } from "./lib/glossary";
import { useBi } from "./lib/lang";
import { progressOf } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { Block, Empty, Page } from "./Page";
import css from "./Glossary.module.css";
import { to } from "./lib/route";

/** The technical words someone has learned, to look one up without playing its lesson again. */
export function Glossary() {
  const bi = useBi();
  const all = useJournal(), { groups, hidden } = glossaryOf(all), { next } = progressOf(all);
  return (
    <Page bar={<a href={to("catatan")}>{bi("Catatanku", "Notes")}</a>} title={bi(<>Kamus <em>istilah</em></>, <>Tech <em>glossary</em></>)}>
      {groups.length ? <>
        <p className={css.lead}>{bi("Istilah dari materi yang sudah kamu kuasai.", "Terms from the lessons you've mastered.")}{hidden > 0 && bi(` ${hidden} lagi menyusul bersama materinya.`, ` ${hidden} more unlock as you go.`)}</p>
        <Lookup from="glossary" className={css.lookup} />
        {groups.map((group) => (
          <Block key={group.id} id={`k-${group.id}`} title={group.name}>
            <dl className={css.words}>{group.words.map(({ name, plain, means, lesson }) => (
              <div key={name}>
                <dt><b>{name}</b>{plain && <span>/{plain}</span>}</dt>
                <dd>{means}<NavLink href={to(lesson.id)}>{bi("Materi", "Lesson")}: {lessonName(lesson)}</NavLink></dd>
              </div>
            ))}</dl>
          </Block>
        ))}
      </> : <Empty pose="tanya">
        <p>{bi(`Belum ada istilah di sini. ${hidden} istilah menyusul sedikit demi sedikit, sesudah materinya kamu kuasai.`, `No terms here yet. ${hidden} terms unlock bit by bit as you master their lessons.`)}</p>
        {next && <NavLink variant="primary" href={to(next.id)}>{all.length ? bi("Lanjut main", "Keep playing") : bi("Mulai main", "Start playing")}</NavLink>}
      </Empty>}
    </Page>
  );
}
