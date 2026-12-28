import { useEffect, useMemo, useState } from "react";
import { isCalm } from "../../lib/settings";
import { put, type World } from "./repo";
import { type Reply, run } from "./run";

/** A command that was run, with its answer. */
export type Entry = Omit<Reply, "world"> & { line: string; who: string };
const entryOf = (who: string, line: string, { ok, out, note }: Reply): Entry => ({ who, line, ok, out, note });

/** One person at a terminal. `shown` was already run when the scene opens. */
export function useGit(start: World, shown: string[] = [], who = "dini") {
  const first = useMemo(() => shown.reduce<{ world: World; log: Entry[] }>(({ world, log }, line) => { const reply = run(world, who, line); return { world: reply.world, log: [...log, entryOf(who, line, reply)] }; }, { world: start, log: [] }), [start]);
  const [{ world, log }, set] = useState(first);
  return {
    world, log, desk: world.desks[who]!, fresh: log.length === first.log.length,
    run: (line: string, by = who) => { const reply = run(world, by, line); set({ world: reply.world, log: [...log, entryOf(by, line, reply)] }); },
    /** Something done outside the terminal, such as a button on the site. */
    act: (how: (world: World) => World) => set({ world: how(world), log }),
    write: (file: string, text: string) => set({ world: put(world, who, file, text), log }),
    reset: () => set(first),
  };
}
export type Git = ReturnType<typeof useGit>;

const PACE = 900;
/** A step that is no command, such as clearing up a file by hand. */
export type Act = Record<string, (world: World) => World>;
/** Commands that run one after the other, until one is refused. A merge that stops halfway did change something, so what follows still runs. It is played and reset as useRun is. */
export function useScript(start: World, lines: string[], acts: Act = {}, who = "dini") {
  const key = lines.join("\n");
  const steps = useMemo(() => {
    const done: Reply[] = [];
    for (const line of lines) {
      const world = done.at(-1)?.world ?? start, act = acts[line], reply = act ? { world: act(world), out: "", ok: true, note: "" } : run(world, who, line);
      done.push(reply);
      if (!reply.ok && reply.world.desks === world.desks) break;
    }
    return done;
  }, [key, start]);
  const [ran, setRan] = useState(key), [was, setAt] = useState(-1), [playing, setPlaying] = useState(false);
  if (ran !== key) { setRan(key); setAt(-1); setPlaying(false); }
  const at = ran === key ? was : -1, stops = steps.length, ended = stops > 0 && at >= stops - 1;
  useEffect(() => {
    if (!playing) return;
    if (ended) return setPlaying(false);
    const timer = window.setTimeout(() => setAt(at + 1), PACE);
    return () => clearTimeout(timer);
  }, [playing, at, ended]);
  const reply = at < 0 ? undefined : steps[at];
  return {
    reply, world: reply?.world ?? start, desk: (reply?.world ?? start).desks[who]!, at, line: at + 1, stops, ended, playing,
    play: () => { if (!stops) return; if (isCalm()) return setAt(stops - 1); setAt(0); setPlaying(true); },
    reset: () => { setPlaying(false); setAt(-1); },
    next: () => { setPlaying(false); if (stops) setAt(ended ? 0 : at + 1); },
  };
}
