import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import css from "./Arrows.module.css";

type Arrow = { d: string; head: string; touched: boolean };
/** Between two arrows that end at the same thing. */
const APART = 11;

/**
 * Draws an arrow from every `data-to` inside it to the `data-thing` with the same number, through the room between the
 * two columns. The words say the same, so a screen reader and a very narrow screen lose nothing.
 */
export function Arrows({ className, children }: { className?: string; children: ReactNode }) {
  const field = useRef<HTMLDivElement>(null), [arrows, setArrows] = useState<Arrow[]>([]);
  const draw = () => {
    const node = field.current!, from = node.getBoundingClientRect(), ends = new Map<Element, number>();
    const fresh = [...node.querySelectorAll<HTMLElement>("[data-to]")].flatMap((one): Arrow[] => {
      const thing = node.querySelector(`[data-thing="${one.dataset.to}"]`), own = one.closest("[data-thing]");
      if (!thing) return [];
      // From a name it leaves on the right. From inside a thing it goes out on the left, where the others arrive.
      const box = (own ?? one.closest("[data-box]") ?? one).getBoundingClientRect(), line = one.getBoundingClientRect(), to = thing.getBoundingClientRect(), nth = ends.get(thing) ?? 0;
      ends.set(thing, nth + 1);
      const x = (own ? box.left : box.right) - from.left, y = line.top + line.height / 2 - from.top, end = to.left - from.left, at = to.top - from.top + Math.min(14 + nth * APART, to.height - 8);
      const bend = own ? end - 30 : x + (end - x) / 2;
      return [{ d: `M${x} ${y}C${bend} ${y} ${bend} ${at} ${end - 9} ${at}`, head: `M${end - 11} ${at - 6}L${end} ${at}L${end - 11} ${at + 6}Z`, touched: !!one.closest("[data-touched]") }];
    });
    setArrows((old) => (JSON.stringify(old) === JSON.stringify(fresh) ? old : fresh));
  };
  // After every step, and when the text or the window gets another size.
  useLayoutEffect(draw);
  useLayoutEffect(() => {
    const watch = new ResizeObserver(draw);
    watch.observe(field.current!);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={field} className={className}>
      {children}
      <svg className={css.arrows} aria-hidden="true">{arrows.map(({ d, head, touched }, i) => <g key={i} data-touched={touched || undefined}><path d={d} /><path d={head} /></g>)}</svg>
    </div>
  );
}
