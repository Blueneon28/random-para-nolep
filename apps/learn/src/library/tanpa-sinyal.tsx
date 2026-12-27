import { useId } from "react";
import css from "./Media.module.css";

export const opening = "Senja itu kota mendadak sunyi. Raka mengangkat ponselnya tinggi-tinggi. Satu pesan masuk dari nomor yang sudah ia hapus tiga tahun lalu.";
export const action = "Baca pesan";
export const ending = "“Jangan turun. Dari sana kamu bisa melihat satu-satunya jendela yang masih menyala.”";
export const question = "Kalau kamu menjadi Raka, apakah kamu akan membalas pesan itu?";

export function Illustration() {
  const sky = useId();
  return <svg viewBox="0 0 480 212" className={css.city} role="img"
    aria-label="Raka mengangkat ponsel di atap sekolah. Satu jendela bercahaya di antara gedung yang gelap.">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="var(--library-letters)" />
        <stop offset=".37" stopColor="var(--library-flyleaf)" />
        <stop offset=".74" stopColor="var(--library-wood-top)" />
      </linearGradient>
    </defs>
    <path fill={`url(#${sky})`} d="M0 0h480v212H0z" />
    <circle cx="306" cy="111" r="44" fill="var(--library-glint)" />
    <path fill="var(--library-paper)" opacity=".45" d="M180 70h117l-30 3H170zM324 77h104l-34 3h-97zM0 54h93l-60 4H0z" />
    <g fill="var(--library-flyleaf)">
      {Array.from({ length: 48 }, (_, i) => <rect key={i} x={i * 10} y={105 + (i * 31 % 46)} width="11" height="75" />)}
    </g>
    <g fill="var(--library-letters)">
      <path d="M0 73h60v56h42v30h91v-42h18v-5h30v35h92V94h16V84h31v10h11v37h36V67h53v145H0z" />
      <path d="M359 84l6-60 6 60h-3l-3-37-3 37zM354 56h22v2h-22zM356 45h18v2h-18z" />
      <g stroke="var(--library-letters)" fill="none" strokeWidth="2">
        <path d="M365 48Q422 119 480 64M365 48Q437 101 480 57" />
      </g>
    </g>
    <g fill="var(--ink-strong)">
      {Array.from({ length: 32 }, (_, i) => <rect key={i} x={339 + (i % 4) * 13} y={100 + Math.floor(i / 4) * 10} width="8" height="6" />)}
      <path d="M0 175h267v37H0zM234 192h246v20H234zM0 135h260v4H0zM17 135h5v50h-5zM75 135h5v50h-5zM215 135h5v50h-5z" />
      <path d="M144 78q-12-5-10-19l-4 1 6-8-2-4 9 1q15-7 23 6l-3 4 2 12-7 3-2 7 12 6 13-15 1-11 5 2 1 14-16 27-10-3 9 36-9 2 5 32 8 3v4h-19l-10-40-12 36v5h-17l2-5 6-4 4-35-10-3 8-34-5 22-6-2 5-32 18-7z" />
      <rect x="180" y="44" width="12" height="22" rx="2" transform="rotate(9 186 55)" />
    </g>
    <path d="M183 47l7 1-2 12-7-1z" fill="var(--accent)" />
    <rect x="346" y="114" width="20" height="18" fill="var(--library-glint)" opacity=".16" />
    <path d="M352 120h8v6h-8z" fill="var(--library-glint)" />
  </svg>;
}
