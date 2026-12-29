import { useState, useSyncExternalStore } from "react";
import { ActionButton, NavLink } from "./Form";
import { useAccount } from "./lib/account";
import { journal } from "./lib/journal";
import { useBi } from "./lib/lang";
import { useEnded } from "./lib/sync";
import css from "./Ended.module.css";
import { to } from "./lib/route";

/** Says that the session ended by itself. From then on play belongs to a guest, and nothing else on the page shows that. */
export function Ended({ playing }: { /** Leaving the page would lose an answer. */ playing: boolean }) {
  const bi = useBi();
  const { status } = useAccount(), ended = useEnded() && status === "ready", [later, setLater] = useState(false), kept = useSyncExternalStore(journal.subscribe, journal.isKept);
  if (!ended && later) setLater(false);
  return (
    <div role="status" className={css.place}>
      {ended && !later && <div className={css.note} data-ended>
        <p><b>{bi("Kamu sudah keluar dari akun.", "You've been signed out.")}</b> {kept ? bi("Yang kamu mainkan sekarang tersimpan di browser ini, dan ikut ke akun yang masuk berikutnya.", "What you play now stays in this browser and will sync to the next account that signs in.") : bi("Browser ini menolak menyimpan, jadi yang kamu mainkan sekarang hilang saat halaman ditutup.", "This browser blocks storage, so what you play now will clear when you close the page.")}</p>
        <div>
          <ActionButton variant="quiet" onClick={() => { setLater(true); document.querySelector<HTMLElement>(".gear")?.focus(); }}>{bi("Nanti saja", "Later")}</ActionButton>
          <NavLink variant="primary" href={to("masuk")} {...(playing && { target: "_blank", rel: "noopener" })}>{playing ? bi("Masuk di tab baru", "Sign in in new tab") : bi("Masuk lagi", "Sign in again")}</NavLink>
        </div>
      </div>}
    </div>
  );
}
