import { type ReactNode, useState } from "react";
import { plainTx, tell } from "../Istilah";
import { tx, txNode, useBi, usePack } from "../lib/lang";
import { Frame } from "./Frame";
import { Drawing } from "./Props";
import css from "./Comic.module.css";

export type Beat = { view:string; art:ReactNode; text:string; night?:boolean };

/** The whole story on one page of four panels, opened one by one, then said in one sentence. Nothing here is graded. */
export function Recap({part,beats,line,onDone,onNext,next,scope}:{part:string;beats:Beat[];line:string;onDone?:()=>void;onNext:()=>void;next:string;scope?:string}) {
  const bi = useBi();
  usePack(scope);
  const [open,show]=useState(0), all=open===beats.length;
  return <Frame part={part} shot="strip" focus="start"
    status={<>
      <p className={all?undefined:css.task}>{all?bi("Kesimpulannya","The takeaway"):bi("Ceritanya dari awal, dalam empat gambar.","The whole story, in four panels.")}</p>
      <p className={open?css.task:undefined}>{all?tell(line,scope):open?tell(beats[open-1]!.text,scope):bi("Buka gambarnya satu-satu.","Open the panels one by one.")}</p>
    </>}
    actions={<button onClick={()=>{ if(all) return onNext(); show(open+1); if(open+1===beats.length) onDone?.(); }}>{all?tx(next,scope):open?bi("Terus?","Next?"):bi("Buka gambar pertama","Open first panel")}</button>}>
    {beats.map(({view,art,text,night},i)=><section key={text} className={i<open?(night?css.dusk:css.day):css.shut} data-open={i<open || undefined}>
      {i<open ? <><Drawing view={view}>{txNode(art,scope)}</Drawing><h2>{plainTx(text,scope)}</h2></> : <b aria-hidden="true">{i+1}</b>}
    </section>)}
  </Frame>;
}
