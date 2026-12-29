import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { bi as biStatic, useBi } from "../lib/lang";
import { Drag } from "./Drag";
import css from "./Stretch.module.css";

export const WIDEST = 640, NARROWEST = 320;
export const device = (width: number) => (width <= 400 ? biStatic("HP", "Phone") : width < 560 ? biStatic("Tablet kecil", "Small tablet") : "Laptop");

/** A page whose right edge can be pulled. What does not fit really sticks out. */
export function Stretch({ width, onWidth, children }: { width: number; onWidth: (width: number) => void; children: ReactNode }) {
  const bi = useBi();
  const room = useRef<HTMLParagraphElement>(null);
  // Tiny until the room is known: at full size the page would first widen the very room it is measured by.
  const [scale, setScale] = useState(.1);
  useLayoutEffect(() => {
    const node = room.current!;
    const read = () => setScale(Math.min(1, (node.clientWidth - 48) / WIDEST));
    read();
    const watcher = new ResizeObserver(read);
    watcher.observe(node);
    return () => watcher.disconnect();
  }, []);
  return (
    <section className="stretch" aria-label={bi("Halaman", "Page")}>
      <p className={css.size} ref={room}><b>{device(width)}</b> {width}px</p>
      <div className={css.screen} style={{ width: width * scale }}>
        <div className={css.inside} style={{ width, zoom: scale, "--scale": scale } as CSSProperties}>{children}</div>
        <Drag label={bi("Lebar layar", "Screen width")} of="width" axis="x" value={width} min={NARROWEST} max={WIDEST} step={20} ratio={scale} onChange={onWidth} />
      </div>
    </section>
  );
}
