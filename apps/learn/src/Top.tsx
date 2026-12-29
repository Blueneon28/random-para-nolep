import { type ReactNode, useRef } from "react";
import emblem from "../../landing/src/assets/emblem.svg";
import { ActionButton } from "./ui/controls/Action";
import { choose, type Settings, useSettings } from "./lib/settings";
import { type Lang, setLang, useLang } from "./lib/lang";
import css from "./Top.module.css";
import { to } from "./lib/route";

/** The cat's face and the name. */
export const Brand = ({ home = true }: { home?: boolean }) => {
  const lang = useLang();
  const face = <><img src={emblem} width="36" height="30" alt="" /><span>Random Para Nolep</span></>;
  return home ? <a className="brand" href={to("")} aria-label={lang === "en" ? "Random Para Nolep, back to menu" : "Random Para Nolep, ke menu"}>{face}</a> : <span className="brand">{face}</span>;
};

/** The bar with the name on it. */
export const Top = ({ home, children }: { home?: boolean; children?: ReactNode }) => (
  <header className="bar top"><Brand home={home} /><i className="slashes" aria-hidden="true" />{children}<LanguageSwitch /><SettingsButton /></header>
);

const NAMES: Record<Lang, string> = { id: "Indonesia", en: "English" };
/** Goes to the other language, under its own name, so that someone who cannot read this one still finds it. */
export function LanguageSwitch({ className }: { className?: string }) {
  const next: Lang = useLang() === "en" ? "id" : "en";
  return <button type="button" lang={next} className={className ?? css.lang} onClick={() => setLang(next)}>{NAMES[next]}</button>;
}

type ChoiceMap = { [K in keyof Settings]: { name: string; note: string; of: [Settings[K], string][] } };
const CHOICES: Record<Lang, ChoiceMap> = {
  id: {
    texture: { name: "Tekstur", note: "Titik, butiran, dan garis layar tabung.", of: [["full", "Penuh"], ["light", "Ringan"], ["off", "Mati"]] },
    motion: { name: "Gerak", note: "Perpindahan dan animasi.", of: [["on", "Nyala"], ["off", "Mati"]] },
    size: { name: "Ukuran huruf", note: "Untuk semua tulisan.", of: [["normal", "Biasa"], ["big", "Besar"]] },
  },
  en: {
    texture: { name: "Texture", note: "Dots, grain, and CRT screen lines.", of: [["full", "Full"], ["light", "Light"], ["off", "Off"]] },
    motion: { name: "Motion", note: "Transitions and animations.", of: [["on", "On"], ["off", "Off"]] },
    size: { name: "Text size", note: "Applies to all text.", of: [["normal", "Normal"], ["big", "Large"]] },
  },
};

/** Opens the choices about looks. They apply at once, so there is nothing to save. */
export function SettingsButton() {
  const box = useRef<HTMLDialogElement>(null), now = useSettings(), lang = useLang();
  const choices = CHOICES[lang];
  return (
    <>
      <button type="button" className={`gear ${css.gear}`} aria-label={lang === "en" ? "Display and language settings" : "Pengaturan tampilan dan bahasa"} aria-haspopup="dialog" onClick={() => box.current?.showModal()}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M2 5h11v3H2zM19 5h3v3h-3zM2 16h3v3H2zM11 16h11v3H11zM14 2h4v9h-4zM6 13h4v9H6z" /></svg>
      </button>
      {/* A press outside the box lands on the dialog itself. */}
      <dialog ref={box} className={`settings ${css.settings}`} aria-labelledby="settings" onClick={(event) => { if (event.target === box.current) box.current.close(); }}>
        <div>
          <h2 id="settings">{lang === "en" ? "Settings" : "Pengaturan"}</h2>
          <div className={css.choices}>
            <fieldset>
              <legend>{lang === "en" ? "Language" : "Bahasa"}</legend>
              <div>
                {(["id", "en"] as const).map((one) => <button type="button" key={one} lang={one} aria-pressed={lang === one} onClick={() => setLang(one)}>{NAMES[one]}</button>)}
              </div>
              <p>{lang === "en" ? "Interface, lessons, and comics." : "Tampilan, materi, dan komik."}</p>
            </fieldset>
            {(Object.keys(choices) as (keyof Settings)[]).map((key) => (
              <fieldset key={key}>
                <legend>{choices[key].name}</legend>
                <div>{choices[key].of.map(([value, name]) => <button type="button" key={value} aria-pressed={now[key] === value} onClick={() => choose({ [key]: value })}>{name}</button>)}</div>
                <p>{choices[key].note}</p>
              </fieldset>
            ))}
          </div>
          <ActionButton className={css.done} onClick={() => box.current?.close()}>{lang === "en" ? "Done" : "Selesai"}</ActionButton>
        </div>
      </dialog>
    </>
  );
}
