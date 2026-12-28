/**
 * How many cards each way looks at, counted by really doing it. Plain functions and not the machine that goes line by
 * line, because sorting 2000 cards takes two million looks. A result is kept, so nothing is counted twice.
 */
export const WAYS = ["Cari satu per satu", "Binary search", "Selection sort"] as const;
export type Way = typeof WAYS[number];

function oneByOne(cards: number) { let looks = 0; for (let i = 0; i < cards; i++) looks++; return looks; }
/** The most it ever needs, so every card is looked for once. */
function byHalves(cards: number) {
  let most = 0;
  for (let wanted = 0; wanted < cards; wanted++) {
    let left = 0, right = cards - 1, looks = 0;
    while (left <= right) {
      const middle = Math.floor((left + right) / 2);
      looks++;
      if (middle === wanted) break;
      if (middle < wanted) left = middle + 1; else right = middle - 1;
    }
    most = Math.max(most, looks);
  }
  return most;
}
/** The order they start in does not matter: it compares just as often. */
function bySelection(cards: number) {
  const row = Array.from({ length: cards }, (_, i) => cards - i);
  let looks = 0;
  for (let front = 0; front < cards; front++) {
    let least = front;
    for (let i = front + 1; i < cards; i++) { looks++; if (row[i]! < row[least]!) least = i; }
    [row[front], row[least]] = [row[least]!, row[front]!];
  }
  return looks;
}
const HOW: Record<Way, (cards: number) => number> = { "Cari satu per satu": oneByOne, "Binary search": byHalves, "Selection sort": bySelection }, kept = new Map<string, number>();
export function looksOf(way: Way, cards: number): number {
  const key = `${way} ${cards}`, known = kept.get(key);
  if (known !== undefined) return known;
  const looks = HOW[way](cards);
  kept.set(key, looks);
  return looks;
}
