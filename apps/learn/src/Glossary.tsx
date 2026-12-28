import { Lookup } from "./Lookup";
import { NavLink } from "./Form";
import { glossaryOf } from "./lib/glossary";
import { progressOf } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { Block, Empty, Page } from "./Page";
import css from "./Glossary.module.css";
import { to } from "./lib/route";

/** The technical words someone has learned, to look one up without playing its lesson again. */
export function Glossary() {
  const all = useJournal(), { groups, hidden } = glossaryOf(all), { next } = progressOf(all);
  return (
    <Page bar={<a href={to("catatan")}>Catatanku</a>} title={<>Kamus <em>istilah</em></>}>
      {groups.length ? <>
        <p className={css.lead}>Istilah dari materi yang sudah kamu kuasai.{hidden > 0 && ` ${hidden} lagi menyusul bersama materinya.`}</p>
        <Lookup from="glossary" className={css.lookup} />
        {groups.map((group) => (
          <Block key={group.id} id={`k-${group.id}`} title={group.name}>
            <dl className={css.words}>{group.words.map(({ name, plain, means, lesson }) => (
              <div key={name}>
                <dt><b>{name}</b>{plain && <span>/{plain}</span>}</dt>
                <dd>{means}<NavLink href={to(lesson.id)}>Materi: {lesson.name}</NavLink></dd>
              </div>
            ))}</dl>
          </Block>
        ))}
      </> : <Empty pose="tanya">
        <p>Belum ada istilah di sini. {hidden} istilah menyusul sedikit demi sedikit, sesudah materinya kamu kuasai.</p>
        {next && <NavLink variant="primary" href={to(next.id)}>{all.length ? "Lanjut main" : "Mulai main"}</NavLink>}
      </Empty>}
    </Page>
  );
}
