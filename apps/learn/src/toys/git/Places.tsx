import type { ReactNode } from "react";
import { getLang, tx, useBi } from "../../lib/lang";
import { Graph } from "./Graph";
import css from "./Places.module.css";
import { type Desk, type Files, filesAt, history, short, stateOf, tip } from "./repo";

/** The part of a file worth showing beside its name, such as the line that keeps changing. */
export type Look = (file: string, text: string) => string | undefined;
const SAID_ID: Record<string, string> = { "new file": "baru", modified: "berubah", deleted: "dihapus" };
const SAID_EN: Record<string, string> = { "new file": "new", modified: "changed", deleted: "deleted" };

export const Chip = ({ file, more, mark }: { file: string; more?: string | undefined; mark?: string | undefined }) => (
  <li className={css.chip} data-mark={mark ? "" : undefined}><b>{file}</b>{mark && <i>{mark}</i>}{more && <span>{more}</span>}</li>
);
export const Row = ({ name, empty, beside, children }: { name: string; empty: string; beside?: ReactNode; children: ReactNode[] }) => (
  <section aria-label={name}><h2>{name}</h2><div>{children.length ? <ul>{children}</ul> : <p>{empty}</p>}{beside}</div></section>
);
/**
 * The three places a change goes through. `named` calls the middle one by its real name, from the card that gives it on.
 * A place shows its own version of a file, so one line that differs can be followed from the folder to the history.
 */
export function Places({ desk, named, look = () => undefined, edit, shut, lines, brief }: { /** Only the folder and the history, where nothing is said about what is ready. */ brief?: boolean; /** What stands there instead of the history, when it is for the learner to open. */ shut?: string | false | undefined; /** Every branch, as lines that part and meet. */ lines?: boolean; desk: Desk; named?: boolean; look?: Look; /** Something in the folder that can be changed. */ edit?: ReactNode }) {
  const bi = useBi();
  const said = getLang() === "en" ? SAID_EN : SAID_ID;
  const { repo, files } = desk, state = repo && stateOf(desk, repo), marks = Object.fromEntries([...(state?.changed ?? []).map(([kind, file]) => [file, said[kind]!]), ...(state?.fresh ?? []).map((file) => [file, bi("baru", "new")]), ...(state?.clash ?? []).map(([, file]) => [file, bi("konflik", "conflict")])]);
  const chips = (names: string[], from: Files, mark?: Record<string, string>) => names.map((file) => <Chip key={`${file}${from[file]}`} file={file} mark={mark?.[file]} more={from[file] === undefined ? undefined : look(file, from[file])} />);
  const commits = repo ? history(repo.commits, tip(repo)) : [];
  return (
    <div className={css.places} data-places="">
      <Row name="Folder" empty={bi("Kosong.", "Empty.")} beside={edit && <div className={css.edit}>{edit}</div>}>{chips(Object.keys(files).sort(), files, marks)}</Row>
      {!brief && <Row name={named ? "Staging" : bi("Yang disiapkan", "Staged")} empty={repo ? bi("Kosong.", "Empty.") : bi("Belum ada.", "None yet.")}>{repo ? state!.ready.map(([kind, file]) => <Chip key={`${file}${repo.index[file]}`} file={file} mark={kind === "deleted" ? said[kind] : undefined} more={repo.index[file] === undefined ? undefined : look(file, repo.index[file])} />) : []}</Row>}
      <Row name={bi("Riwayat", "History")} empty={repo ? bi("Kosong.", "Empty.") : bi("Belum ada.", "None yet.")}>{shut ? [<li key="shut">{tx(shut)}</li>] : lines && repo && commits.length ? [<li key="lines"><Graph repo={repo} look={look} /></li>] : commits.map((one) => {
        const old = filesAt(repo!, one.parents[0]), touched = Object.keys({ ...old, ...one.files }).filter((file) => old[file] !== one.files[file]).sort();
        return <li key={one.id} className={css.commit}><b><code>{short(one.id)}</code> {one.message}</b><ul>{chips(touched, one.files)}</ul></li>;
      })}</Row>
    </div>
  );
}
