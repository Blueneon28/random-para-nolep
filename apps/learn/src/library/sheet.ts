/** The size of the paper. A5 is 148 by 210 mm. */
const A5 = 210 / 148;
export type Sheet = { page: number; tall: number; spread: 1 | 2; margin: number; head: number; foot: number };

/** Fits the paper in the room there is: two A5 pages side by side, one page, or on a phone a page as big as the screen. */
export function fit(wide: number, high: number): Sheet {
  let page: number, tall: number, spread: 1 | 2 = 1;
  const small = wide < 560 || high < 420;
  if (wide < 560) [page, tall] = [wide, high];
  else if (high < 420) [page, tall, spread] = wide >= 700 ? [wide / 2, high, 2] : [wide, high, 1];
  else {
    tall = Math.min(high, 1010);
    page = tall / A5;
    if (page * 2 <= wide || wide >= 900) {
      spread = 2;
      if (page * 2 > wide) { page = wide / 2; tall = page * A5; }
    } else if (page > wide) { page = wide; tall = page * A5; }
  }
  page = Math.floor(page);
  return { page, tall: Math.floor(tall), spread, margin: Math.round(Math.min(56, Math.max(20, page * 0.095))), head: high < 420 ? 40 : 46, foot: small ? 12 : 38 };
}
