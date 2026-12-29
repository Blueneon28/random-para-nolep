import css from "./Kit.module.css";

/** Which of the three inks a point of the night picture has. x and y go from 0 to 1. */
function inkAt(x: number, y: number) {
  const roofs = [0.18, 0.3, 0.12, 0.24, 0.34, 0.16, 0.27, 0.1];
  if (y > 1 - roofs[Math.min(7, Math.floor(x * 8))]!) return "dark";
  const within = (cx: number, cy: number, r: number) => (x - cx) ** 2 + (y - cy) ** 2 < r ** 2;
  return within(0.5, 0.36, 0.25) && !within(0.61, 0.29, 0.22) ? "light" : "sky";
}
/** The same picture with more or fewer pixels. */
export function Pixels({ across }: { across: number }) {
  const paths = { dark: "", light: "", sky: "" };
  for (let y = 0; y < across; y++) for (let x = 0; x < across; x++) paths[inkAt((x + 0.5) / across, (y + 0.5) / across)] += `M${x} ${y}h1v1h-1z`;
  return <svg className={css.pixels} viewBox={`0 0 ${across} ${across}`} shapeRendering="crispEdges" role="img" aria-label={`Bulan sabit di atas kota, ${across} kali ${across} piksel`}>
    <path d={paths.sky} className={css.inkSky} /><path d={paths.dark} className={css.inkDark} /><path d={paths.light} className={css.inkLight} />
  </svg>;
}

const sound = (t: number) => 0.62 * Math.sin(2 * Math.PI * 1.5 * t) + 0.3 * Math.sin(2 * Math.PI * 4 * t + 0.6);
/** A piece of sound with the heights that were measured. */
export function Samples({ count }: { count: number }) {
  const line = Array.from({ length: 121 }, (_, i) => `${i ? "L" : "M"}${(i / 120 * 300).toFixed(1)} ${(50 - 44 * sound(i / 120)).toFixed(1)}`).join("");
  return <svg className={css.graph} viewBox="0 0 300 100" role="img" aria-label={`Gelombang suara yang diukur ${count} kali`}>
    <path d="M0 50H300" className={css.axis} />
    {Array.from({ length: count }, (_, i) => { const t = (i + 0.5) / count, y = 50 - 44 * sound(t); return <path key={i} d={`M${(t * 300).toFixed(1)} 50V${y.toFixed(1)}`} className={css.stick} />; })}
    <path d={line} className={css.curve} />
  </svg>;
}

/** Eight bits as high and low levels in a cable. */
export function Pulses({ bits }: { bits: string }) {
  const high = 12, low = 52, wide = 300 / bits.length;
  const line = [...bits].map((bit, i) => { const y = bit === "1" ? high : low; return `${i ? "V" : "M0 "}${y}H${(i + 1) * wide}`; }).join("");
  return <svg className={css.graph} viewBox="0 0 300 78" role="img" aria-label={`Sinyal untuk ${bits}`}>
    {[...bits].map((bit, i) => <g key={i}><path d={`M${i * wide} 4V60`} className={css.axis} /><text x={(i + 0.5) * wide} y="75" textAnchor="middle">{bit}</text></g>)}
    <path d={line} className={css.curve} />
  </svg>;
}

/** A radio wave that is strong for 1 and weak for 0. */
export function Strength({ bits }: { bits: string }) {
  const wide = 300 / bits.length;
  const line = Array.from({ length: 601 }, (_, i) => {
    const x = i / 2, bit = bits[Math.min(bits.length - 1, Math.floor(x / wide))];
    return `${i ? "L" : "M"}${x} ${(34 - (bit === "1" ? 28 : 8) * Math.sin(x / wide * 2 * Math.PI * 4)).toFixed(1)}`;
  }).join("");
  return <svg className={css.graph} viewBox="0 0 300 84" role="img" aria-label={`Gelombang radio untuk ${bits}`}>
    {[...bits].map((bit, i) => <g key={i}><path d={`M${i * wide} 2V66`} className={css.axis} /><text x={(i + 0.5) * wide} y="81" textAnchor="middle">{bit}</text></g>)}
    <path d={line} className={css.thin} />
  </svg>;
}

/** Waves of one length, drawn to scale: the drawing is 40 centimetres wide. */
export function Lengths({ centimetres }: { centimetres: number }) {
  const line = Array.from({ length: 601 }, (_, i) => `${i ? "L" : "M"}${i / 2} ${(25 - 20 * Math.sin(i / 600 * 40 / centimetres * 2 * Math.PI)).toFixed(1)}`).join("");
  return <svg className={css.graph} viewBox="0 0 300 50" role="img" aria-label={`Gelombang sepanjang ${centimetres} sentimeter`}><path d="M0 25H300" className={css.axis} /><path d={line} className={css.thin} /></svg>;
}

/** A row of pixels: b for blue sky, k for dark roof, y for a lit window. */
export const Row = ({ cells }: { cells: string }) => <div className={css.cells} aria-hidden="true">{[...cells].map((cell, i) => <i key={i} data-ink={cell} />)}</div>;

/** Two roads from Jakarta to Makassar, what each part costs, and the one that is taken. */
export function Roads({ by, broken }: { by?: "Surabaya" | "Balikpapan"; broken: boolean }) {
  const line = (d: string, used: boolean, cut = false) => <path d={d} className={used ? css.curve : css.thin} strokeDasharray={cut ? "3 7" : undefined} />;
  return <svg className={css.graph} viewBox="0 0 300 150" role="img" aria-label={`${by ? `Jalur yang digunakan melalui ${by}` : "Belum ada jalur yang digunakan"}${broken ? ". Surabaya ke Makassar terputus" : ""}`}>
    {line("M30 75L150 25", by === "Balikpapan")}{line("M150 25L270 75", by === "Balikpapan")}
    {line("M30 75L150 125", by === "Surabaya")}{line("M150 125L270 75", by === "Surabaya", broken)}
    {[[30, 75], [150, 25], [270, 75], [150, 125]].map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="7" className={css.inkDark} />)}
    <text x="0" y="101">Jakarta</text><text x="150" y="12" textAnchor="middle">Balikpapan</text><text x="300" y="101" textAnchor="end">Makassar</text><text x="150" y="148" textAnchor="middle">Surabaya</text>
    <text x="80" y="42" textAnchor="middle">8</text><text x="220" y="42" textAnchor="middle">3</text><text x="80" y="118" textAnchor="middle">4</text><text x="220" y="118" textAnchor="middle">{broken ? "putus" : "5"}</text>
  </svg>;
}
