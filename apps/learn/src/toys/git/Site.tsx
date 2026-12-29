import type { ReactNode } from "react";
import { useBi } from "../../lib/lang";
import { commitsIn, sidesOf } from "./hub";
import { diffText } from "./lines";
import css from "./Site.module.css";
import { type Proposal, short, type World } from "./repo";
import { Said } from "./Terminal";

/** The lines that change, without the head that only Git needs. */
export const changedLines = (world: World, url: string, from: string) => diffText(...sidesOf(world, url, from)).filter((line) => !/^(diff|index|---|\+\+\+|@@)/.test(line)).join("\n");
/** The place where a proposal is read. It is drawn in our own way, so nobody takes it for the real site. */
export function Site({ world, url, ask, children }: { world: World; url: string; ask?: Proposal | undefined; children?: ReactNode }) {
  const bi = useBi();
  const all = ask ? commitsIn(world, url, ask.from) : [];
  return (
    <section className={css.site} aria-label={bi("Pull request di GitHub", "Pull request on GitHub")}>
      <h2>{bi("Pull request di GitHub", "Pull request on GitHub")}</h2>
      <div>
        {ask ? <>
          <p><b>{ask.title}</b> #{ask.number} <i data-merged={!!ask.merged || undefined}>{ask.merged ? bi("Sudah digabung", "Merged") : bi("Terbuka", "Open")}</i></p>
          <p className={css.way}><code>{ask.from}</code> {bi("ke", "into")} <code>main</code></p>
          {children}
          {!ask.merged && <><ul>{all.map((one) => <li key={one.id}><code>{short(one.id)}</code> {one.message}</li>)}</ul><Said out={changedLines(world, url, ask.from)} /></>}
        </> : <><p>{bi("Belum ada.", "None yet.")}</p>{children}</>}
      </div>
    </section>
  );
}
