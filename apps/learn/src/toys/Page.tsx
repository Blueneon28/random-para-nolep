import type { ReactNode } from "react";
import { Pane } from "../learning/Pane";
import { useBi } from "../lib/lang";

/** The little website being worked on, shown as a page inside a browser frame. */
export function Page({ address, children, className = "", named }: { address: string; children: ReactNode; className?: string; /** The address says which version this is, so it stays where room is short. */ named?: boolean }) {
  const bi = useBi();
  return (
    <section className={`page ${className}`} aria-label={bi("Halaman", "Page")} data-named={named || undefined}>
      <header><i /><i /><i /><span>{address}</span></header>
      <Pane className="paper" label={bi("Isi halaman", "Page content")}>{children}</Pane>
    </section>
  );
}
