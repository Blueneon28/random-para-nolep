import { useContext, useState } from "react";
import { Theory } from "../learning/cards";
import { TheoryCard } from "../learning/Theory";
import { tx, useBi } from "../lib/lang";
import { ActionButton } from "../ui/controls/Action";
import { Scene, type SceneProps } from "./Scene";

export { type Card, Theory } from "../learning/cards";
export { TheoryBook, Try } from "../learning/Theory";

/** The cards as a scene: read one, press its example, go on. Skipping is always allowed. */
export function ReadTheory({ then = "Kerjain bareng", ...props }: SceneProps & { /** What the way on after the last card says. */ then?: string }) {
  const bi = useBi();
  const { cards } = useContext(Theory);
  const [at, setAt] = useState(0);
  const card = cards[at]!, last = at === cards.length - 1;
  return (
    <Scene key={at} {...props} id={`teori-${at + 1}`} title={tx(card.name, props.lesson)} solved more
      ask={bi(`Teori ${at + 1} dari ${cards.length}.`, `Theory ${at + 1} of ${cards.length}.`)}
      todo={bi("Baca, lalu pencet contohnya.", "Read it, then tap the example.")}
      next={last ? (then === "Kerjain bareng" ? bi("Kerjain bareng", "Try together") : tx(then, props.lesson)) : bi("Kartu berikutnya", "Next card")}
      onNext={() => (last ? props.onNext() : setAt(at + 1))}
      action={at ? <ActionButton variant="quiet" onClick={() => setAt(at - 1)}>{bi("Sebelumnya", "Previous")}</ActionButton> : <ActionButton variant="quiet" onClick={props.onNext}>{bi("Lewati teori", "Skip theory")}</ActionButton>}>
      <TheoryCard card={card} scope={props.lesson} />
    </Scene>
  );
}
