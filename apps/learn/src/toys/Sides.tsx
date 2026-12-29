import type { ReactNode } from "react";
import css from "./Sides.module.css";

/** The two sides of =, in the colours they keep everywhere: where it goes, as the box that is filled, and what is worked out. */
export const Left = ({ children }: { children: ReactNode }) => <span className={css.left}>{children}</span>;
export const Right = ({ children }: { children: ReactNode }) => <span className={css.right}>{children}</span>;

/** In a note only “Sisi kanan” / “Right side” is meant: kiri and kanan may be names in the program. */
const NOTE = /((?<=Sisi )kanan\b|(?<=(?:Right ))side\b|(?<=(?:dihitung dulu|disambung|calculated first|joined): ).+?(?= = | hasilnya | gives ))/, SENTENCE = /((?<!")\bkiri\b|(?<!")\bkanan\b|(?<!")\bleft\b|(?<!")\bright\b)/;
/** Colours a line such as “uang = uang - 2;” or “moci.umur = 4;”, and the words kiri/kanan (left/right) in a sentence. `note` is for what the machine says about a line, with the sum in it. */
export function Sides({ text, note }: { text: string; note?: boolean }) {
  const line = /^((?:let |const )?)([\w.[\]]+)( = )([^\n]+)(;)$/.exec(text);
  if (line) return <>{line[1]}<Left>{line[2]}</Left>{line[3]}<Right>{line[4]}</Right>{line[5]}</>;
  return text.split(note ? NOTE : SENTENCE).map((part, i) => i % 2 === 0 ? part : part === "kiri" || part === "left" ? <Left key={i}>{part}</Left> : <Right key={i}>{part}</Right>);
}
