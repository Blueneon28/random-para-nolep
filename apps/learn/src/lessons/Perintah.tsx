import { type ReactNode, useEffect, useState } from "react";
import { Pane } from "../learning/Pane";
import { journal } from "../lib/journal";
import { tx, useBi } from "../lib/lang";
import { Amount, Code, Line } from "../toys/Code";
import { isTorn } from "../toys/git/ClearLines";
import { type Look, Places } from "../toys/git/Places";
import type { World } from "../toys/git/repo";
import { leadTo, Said, Terminal, useAway, useLatest } from "../toys/git/Terminal";
import { type Act, type Entry, type Git, useGit, useScript } from "../toys/git/useGit";
import { ActionButton } from "../ui/controls/Action";
import { Goals } from "./Jalankan";
import { Scene, type SceneProps } from "./Scene";

type Seen = { start: World; look?: Look; /** The place in the middle goes by its real name. */ named?: boolean; /** The history shows every branch. */ lines?: boolean; /** Leaves out the place in the middle. */ brief?: boolean; /** Who sits at the terminal. */ who?: string; /** What stands beside it instead of the three places. */ view?: (world: World, git?: Git) => ReactNode };
type Told = SceneProps & Seen & { id: string; title: string; ask: ReactNode; todo: ReactNode; done: ReactNode; hints?: string[] };
/** Said beside an answer of Git instead of the general advice, where that would lead away from this exercise. The answer itself stays as it is. */
export type Aside = (last: Entry, world: World) => string | undefined;

export type Script = ReturnType<typeof useScript>;
/** Commands that run by themselves, with what Git says to the one that is running. */
export const ScriptLine = ({ run, at, children }: { run: Script; at: number; children: ReactNode }) => <><Line hot={run.line === at}>{children}</Line>{run.line === at && run.reply && <Said out={run.reply.out} />}</>;

type Guess = { text: string; no?: string; belief?: [thought: string, truth: string] };
/** Any guess is really run, so a wrong one is shown wrong by Git itself. */
export function GuessGit({ start, look, named, lines, brief, who, view, commands, guesses, done, ...frame }: Told & { commands: string[]; guesses: Guess[] }) {
  const bi = useBi();
  const [picked, pick] = useState<number | null>(null), run = useScript(start, commands, {}, who), one = picked === null ? undefined : guesses[picked]!;
  const right = !!one && !one.no, [sealed, seal] = useState(false), solved = sealed || (right && run.ended);
  if (solved && !sealed) seal(true);
  const last = useLatest(`${run.at >= 0} ${run.ended}`);
  const choose = (i: number) => {
    if (run.playing || solved) return;
    pick(i);
    run.play();
    const { no, belief } = guesses[i]!;
    journal.add({ lesson: frame.lesson, scene: frame.id, kind: "guess", ok: !no, ...(belief && { thought: belief[0], truth: belief[1] }) });
  };
  return (
    <Scene {...frame} guess miss={!!one?.no && run.ended} solved={solved} say={solved ? done : one?.no && run.ended ? <p>{one.no}</p> : undefined}>
      <Pane className="case" label={bi("Isi tiga tempat", "Three places")}><div data-fills="">{view?.(run.world) ?? <Places desk={run.desk} look={look} named={named} lines={lines} brief={brief} />}</div></Pane>
      <div className="stack">
        <div ref={last} data-machine=""><Code title="Terminal" still>{commands.map((line, i) => <ScriptLine key={line} run={run} at={i + 1}>{line}</ScriptLine>)}</Code></div>
        <div className="options" role="group" aria-label={bi("Pilih tebakanmu", "Pick your guess")}>{guesses.map(({ text }, i) => <button type="button" key={text} aria-pressed={picked === i} onClick={() => choose(i)}>{tx(text, frame.lesson)}</button>)}</div>
      </div>
    </Scene>
  );
}

export type Verdict = { goals: [goal: string, met: boolean][]; /** Why this cannot go on. The exercise starts over. */ wrong?: ReactNode; belief?: [thought: string, truth: string]; /** Something to add while it can still go on. */ tell?: ReactNode };
/** Whole commands to press into place. They stop where Git refuses one. */
export function OrderGit({ start, look, named, lines, who, view, pieces, acts, judge, done, ...frame }: Told & { pieces: string[]; /** Pieces that are done by hand. */ acts?: Act; /** `lines` are the ones that ran. What stands under a refused one never did. */ judge: (run: Script, lines: string[]) => Verdict }) {
  const bi = useBi();
  const [chosen, choose] = useState<string[]>([]), run = useScript(start, chosen, acts, who), [sealed, seal] = useState(false);
  const verdict = run.ended ? judge(run, chosen.slice(0, run.stops)) : undefined, right = !!verdict && verdict.goals.every(([, met]) => met), solved = sealed || right;
  if (right && !sealed) seal(true);
  useEffect(() => {
    if (!right && verdict?.belief) journal.add({ lesson: frame.lesson, scene: frame.id, kind: "guess", ok: false, thought: verdict.belief[0], truth: verdict.belief[1] });
  }, [run.ended]);
  const miss = !!verdict && !right && !solved, last = useLatest(`${run.at >= 0} ${run.ended} ${solved}`);
  return (
    <Scene {...frame} solved={solved} miss={miss} action={solved ? undefined : <ActionButton disabled={!run.stops || run.playing} onClick={run.play}>{run.playing ? bi("Lagi jalan", "Running") : bi("Jalankan", "Run")}</ActionButton>}
      say={solved ? done : miss ? <p>{verdict.wrong}</p> : undefined}>
      <Pane className="case" label={bi("Isi tiga tempat", "Three places")}><div data-fills="">{view?.(run.world) ?? <Places desk={run.desk} look={look} named={named} lines={lines} />}</div></Pane>
      <div className="stack">
        <div ref={last} data-machine=""><Code title="Terminal" still={solved || !chosen.length}>
          {chosen.map((line, i) => solved ? <Line key={line} hot={run.line === i + 1}>{line}</Line>
            : <div key={line}><button type="button" className={run.line === i + 1 ? "line hot" : "line"} aria-label={bi(`${line} Kembalikan baris ${i + 1}`, `${line} Remove line ${i + 1}`)} onClick={() => choose(chosen.filter((one) => one !== line))}>{line}</button>{run.line === i + 1 && run.reply && <Said out={run.reply.out} />}</div>)}
          {!chosen.length && <Line><span className="dim">{bi("# belum ada perintah", "# no commands yet")}</span></Line>}
        </Code></div>
        {!solved && <div className="options paths" role="group" aria-label={bi("Perintah yang bisa dipakai", "Available commands")}>
          {pieces.filter((line) => !chosen.includes(line)).map((line) => <button type="button" key={line} onClick={() => choose([...chosen, line])}><code>{line}</code></button>)}
        </div>}
      </div>
    </Scene>
  );
}

type Typed = Omit<Told, "done"> & { /** Or told from what the history became. */ done: ReactNode | ((world: World) => ReactNode); note?: Aside; /** Already run when the scene opens. */ shown?: string[]; pieces?: string[][] | ((log: Entry[]) => string[][]); /** The history stays closed until it is solved. */ shut?: string; buttons?: string[]; /** Everyone with a terminal of their own, to go back and forth between. */ people?: [who: string, name: string][]; /** The learner says when it is found. The check gives the reply to a wrong claim. */ claim?: { label: string; check: (world: World) => string | undefined }; judge: (world: World, last: Entry | undefined, log: Entry[]) => Verdict; /** In the folder: a file that can be changed. */ edit?: (git: Git, solved: boolean) => ReactNode };
/** A terminal to work in. Whatever reaches the goals is right, by any way that gets there. */
export function WorkGit({ start, look, named, shown, pieces, buttons, lines, claim, judge, done, edit, shut, who, view, people, note, ...frame }: Typed) {
  const bi = useBi();
  const git = useGit(start, shown, who), [by, sit] = useState(people?.[0]![0] ?? who ?? "dini"), [line, write] = useState(""), [sealed, seal] = useState(false);
  const [claimed, stake] = useState<World>(), said = claim && claimed === git.world ? claim.check(git.world) : undefined;
  const { goals, wrong = said, tell, belief } = judge(git.world, git.fresh ? undefined : git.log.at(-1), git.log), right = claim ? claimed === git.world && !said : goals.every(([, met]) => met), solved = sealed || right, miss = !solved && !!wrong;
  if (right && !sealed) seal(true);
  // On a phone the next thing to do can be off the screen, and then the main button leads there.
  const torn = edit && Object.keys(git.desk.files).find((file) => isTorn(git.desk.files[file])), key = `${solved} ${miss} ${torn} ${git.log.length} ${git.world.asks?.length}`, offered = useAway("[data-offer]", key), away = useAway("[data-prompt]", key), lost = useAway("[data-torn]", key);
  const lead = line.trim() ? undefined : torn && lost ? <ActionButton onClick={() => leadTo("[data-torn]", "[data-torn] ~ :last-child")}>{bi(`Bereskan ${torn}`, `Resolve ${torn}`)}</ActionButton> : offered ? <ActionButton onClick={() => leadTo("[data-offer]")}>{bi("Lihat GitHub", "View GitHub")}</ActionButton> : away ? <ActionButton onClick={() => leadTo("[data-prompt]", "[data-pieces]")}>{bi("Tulis perintah", "Type a command")}</ActionButton> : undefined;
  useEffect(() => {
    if (!right && belief) journal.add({ lesson: frame.lesson, scene: frame.id, kind: "guess", ok: false, thought: belief[0], truth: belief[1] });
  }, [git.world]);
  const last = git.fresh ? undefined : git.log.at(-1), aside = last && note?.(last, git.world), log = aside ? [...git.log.slice(0, -1), { ...last, note: aside }] : git.log;
  const run = (one: string) => { git.run(one, by); write(""); }, again = () => { git.reset(); write(""); };
  const list = goals.length > 1 && !git.fresh ? <Goals list={solved ? goals.map(([goal]) => [goal, true]) : goals} /> : null;
  return (
    <Scene {...frame} solved={solved} miss={miss}
      action={solved || (buttons && !claim) ? undefined : claim ? <ActionButton disabled={git.fresh || miss} onClick={() => { stake(git.world); journal.add({ lesson: frame.lesson, scene: frame.id, kind: "guess", ok: !claim.check(git.world) }); }}>{tx(claim.label, frame.lesson)}</ActionButton> : miss ? <ActionButton onClick={again}>{bi("Coba lagi", "Try again")}</ActionButton> : lead ?? <ActionButton disabled={!line.trim()} onClick={() => run(line)}>{bi("Jalankan", "Run")}</ActionButton>}
      say={solved ? <>{list}{typeof done === "function" ? done(git.world) : done}</> : miss ? <p>{wrong}</p> : list || tell ? <>{list}{tell && <p>{tell}</p>}</> : undefined}>
      <Pane className="case" label={bi("Isi tiga tempat", "Three places")}><div data-fills="">{view?.(git.world, solved ? undefined : git) ?? <Places desk={git.desk} look={look} named={named} edit={edit?.(git, solved)} shut={!solved && shut} lines={lines} />}</div></Pane>
      <Terminal key={by} log={people ? log.filter((one) => one.who === by) : log} tabs={people && <div className="tabs" role="group" aria-label={bi("Laptop siapa", "Whose laptop")}>{people.map(([id, name]) => <button type="button" key={id} aria-pressed={by === id} onClick={() => sit(id)}>{tx(name, frame.lesson)}</button>)}</div>} told={solved || miss} asked={git.fresh} onRun={run} onReset={solved || miss || claim || git.fresh ? undefined : again}
        {...(!solved && (!miss || claim) && (buttons ? { buttons } : { line, onLine: write, pieces: typeof pieces === "function" ? pieces(git.log) : pieces! }))} />
    </Scene>
  );
}

/** A number in a file of the folder, changed without opening the file. */
export function Dial({ git, file, word, unit }: { git: Git; file: string; word: string; unit: string }) {
  const text = git.desk.files[file]!, at = new RegExp(`(${word} )(\\d+)`);
  return <span>{word} <Amount label={word} unit="" value={Number(at.exec(text)?.[2])} min={1} max={9} step={1} onChange={(value) => git.write(file, text.replace(at, `$1${value}`))} /> {unit}</span>;
}
