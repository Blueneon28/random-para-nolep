import type { ReactNode } from "react";
import css from "./Places.module.css";
import { Graph } from "./Graph";
import { Chip, type Look, Row } from "./Places";
import { type Commit, history, short, stateOf, tip, type World } from "./repo";

/** Repos beside each other, each with its own history: a laptop by the name of who it belongs to, and `hub` for the site. */
export function Desks({ world, url, order, look, lines, edit }: { world: World; url: string; order: [who: string, name: string][]; look: Look; lines?: boolean; /** Something to change on the first laptop. */ edit?: ReactNode }) {
  const list = (all: Commit[]) => all.map((one, i) => <li key={one.id} className={css.commit}><b><code>{short(one.id)}</code> {one.message}</b>{!i && Object.entries(one.files).map(([file, text]) => { const more = look(file, text); return more && <small key={file}>{more}</small>; })}</li>);
  return (
    <div className={css.places} data-places="" data-desks="">{order.map(([who, name], at) => {
      if (who === "hub") { const hub = world.hubs[url]!; return <Row key={who} name={name} empty="Kosong.">{lines ? [<li key="lines"><Graph repo={hub} look={look} /></li>] : list(history(hub.commits, hub.branches[hub.head]))}</Row>; }
      const desk = world.desks[who]!, { repo } = desk, state = repo && stateOf(desk, repo), loose = state ? [...state.ready.map(([, file]) => [file, "di staging"]), ...state.changed.map(([, file]) => [file, "berubah"])] : [];
      return (
        <Row key={who} name={name} empty="Masih kosong." beside={(loose.length > 0 || (!at && edit)) && <><ul className={css.loose}>{loose.map(([file, mark]) => <Chip key={`${file}${mark}`} file={file!} mark={mark} more={look(file!, desk.files[file!] ?? "")} />)}</ul>{!at && edit && <div className={css.edit}>{edit}</div>}</>}>
          {!repo || !tip(repo) ? [] : lines ? [<li key="lines"><Graph repo={repo} look={look} /></li>] : list(history(repo.commits, tip(repo)))}
        </Row>
      );
    })}</div>
  );
}
