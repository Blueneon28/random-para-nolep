import css from "./Strip.module.css";

type Shot = { alt: string; line: string; side?: "left" | "right"; sound?: boolean };
export type Strip = { art: string; frames: [Shot, Shot, Shot, Shot, Shot, Shot] };
type Index = 0 | 1 | 2 | 3 | 4 | 5;

function Picture({ story, at }: { story: Strip; at: Index }) {
  return <div role="img" aria-label={story.frames[at].alt} className={css.art}
    style={{ backgroundImage: `url("${story.art}")`, backgroundPosition: `${at % 2 * 100}% ${Math.floor(at / 2) * 50}%` }} />;
}

export function Frame({ story, at, sound }: { story: Strip; at: Index; sound?: string }) {
  const shot = story.frames[at];
  return <figure className={css.frame}>
    <Picture story={story} at={at} />
    <figcaption className={sound || shot.sound ? css.effect : css.bubble} data-side={shot.side} aria-live="polite">
      {sound ?? shot.line}
    </figcaption>
  </figure>;
}

export function Recap({ story, frames, line }: { story: Strip; frames: [Index, Index, Index, Index]; line: string }) {
  return <figure className={css.recap} aria-label="Rekap empat panel">
    {frames.map(at => <Picture key={at} story={story} at={at} />)}
    <figcaption>{line}</figcaption>
  </figure>;
}
