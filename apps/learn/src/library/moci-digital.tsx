import type { ReactNode } from "react";
import { usePalette, type Palette } from "../lib/palette";
import { usePlayback } from "./playback";
import css from "./Media.module.css";

// Draw at a fixed pixel-art resolution. All four tail pixels follow the same clock.
function drawPanel(canvas: HTMLCanvasElement, t: number, colors: Palette) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ink = colors["--ink-strong"], fur = colors["--library-paper"];
  const pink = colors["--signal"], blue = colors["--accent"], shadow = colors["--library-crease"];
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };

  box(0, 0, 192, 100, ink);
  for (let i = 0; i < 42; i++) {
    const x = (i * 59 + Math.round(13 * t)) % 192;
    const y = (i * 37) % 68;
    box(x, y, 2, 2, i % 3 ? colors["--library-print"] : blue);
  }
  for (let i = 0; i < 24; i++) {
    const h = 5 + (i * 23) % 29;
    box(i * 8, 72 - h, 7, h, colors["--library-print"]);
    box(i * 8 + 2, 74 - h, 2, 2, i % 2 ? pink : blue);
  }
  for (const y of [72, 76, 83, 96]) box(0, y, 192, 1, colors["--accent-deep"]);
  for (let y = 0; y < 28; y++) {
    for (let x = -8; x <= 8; x++) box(96 + x * (12 + y), 72 + y, 1, 1, colors["--accent-deep"]);
  }

  const turn = Math.max(0, Math.min(1, (t - .14) * 3));
  const lift = Math.sin(Math.PI * turn) * 4;
  const x = 69 + Math.round(turn * 8), y = 42 - Math.round(lift);
  box(55, 84, 66, 4, ink);
  // Curled tail. Its tip splits into four squares as Moci turns around.
  for (let i = 0; i < 38; i++) {
    const angle = i / 37 * 2.6;
    const tx = 108 + Math.sin(angle) * 27;
    const ty = 53 + Math.cos(angle) * 22;
    box(tx - 5, ty - 5, 11, 11, ink);
  }
  for (let i = 0; i < 38; i++) {
    const angle = i / 37 * 2.6;
    box(105 + Math.sin(angle) * 27, 50 + Math.cos(angle) * 22, 7, 7, shadow);
  }
  for (let i = 0; i < 4; i++) {
    const u = Math.max(0, Math.min(1, (t - .39 - i * .07) * 2.6));
    const tx = 120 - i * 5 + u * (20 + i * 13);
    const ty = 32 - u * (6 + (i % 2) * 11) - Math.sin(u * Math.PI) * 7;
    box(tx - 1, ty - 1, 7, 7, u ? blue : ink);
    box(tx, ty, 5, 5, fur);
  }
  box(65, 55, 46, 29, ink);
  box(68, 57, 40, 23, shadow);
  box(71, 57, 26, 22, fur);
  for (const px of [65, 89]) {
    box(px, 77, 19, 9, ink);
    box(px + 2, 78, 15, 6, fur);
  }
  // Ears, cheeks and whiskers.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 17; i++) {
      const tip = x + 22 * side;
      box(tip - (side === 1 ? i : 0) - 2, y - 30 + i, i + 5, 1, ink);
      if (i >= 4) box(tip - (side === 1 ? i - 3 : 1), y - 30 + i, i - 3, 1, i > 8 ? pink : fur);
    }
  }
  box(x - 25, y - 16, 51, 34, ink);
  box(x - 28, y - 8, 57, 19, ink);
  box(x - 22, y - 14, 45, 29, fur);
  box(x - 25, y - 7, 51, 17, fur);
  for (const side of [-1, 1]) {
    const eye = x + 10 * side + Math.round(turn * 6);
    const blink = t > .2 && t < .26;
    box(eye - 3, y - 5, 6, blink ? 2 : 9, ink);
    if (!blink) box(eye - 2, y - 5, 2, 3, fur);
    box(x + side * 18 - 3, y + 5, 6, 2, colors["--library-wood-top"]);
    for (const dy of [1, 6]) box(x + side * 28 - 6, y + dy, 12, 1, blue);
  }
  box(x - 2 + turn * 6, y + 3, 5, 3, pink);
  if (turn === 1) {
    box(107, 9, 4, 10, colors["--library-glint"]);
    box(107, 22, 4, 4, colors["--library-glint"]);
  }
}

export function Panel({ children }: { children: ReactNode }) {
  const colors = usePalette();
  const { ref, phase, play, pause } = usePlayback<HTMLCanvasElement>(3200,
    (canvas, t) => drawPanel(canvas, t, colors));
  return <div className={css.panel}>
    <div hidden={phase === "playing" || phase === "paused"}>{children}</div>
    <canvas hidden={phase === "ready" || phase === "done"} ref={ref} width="192" height="100" role="img"
      aria-label={phase === "done" ? "Moci menoleh ke empat kotak putih di ujung ekornya." : "Moci berada di kota yang terbuat dari kotak-kotak."} />
    <button onClick={phase === "playing" ? pause : play}>
      {{ ready: "Putar adegan ekor", playing: "Jeda", paused: "Lanjutkan", done: "Putar ulang" }[phase]}
    </button>
  </div>;
}
