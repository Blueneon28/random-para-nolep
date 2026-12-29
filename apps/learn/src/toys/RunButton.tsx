import { useBi } from "../lib/lang";
import { ActionButton } from "../ui/controls/Action";
import type { Run } from "./useRun";

export const RunButton = ({ run }: { run: Run }) => {
  const bi = useBi();
  return <ActionButton disabled={!run.stops || run.playing} onClick={run.play}>{run.playing ? bi("Lagi jalan", "Running") : bi("Jalankan", "Run")}</ActionButton>;
};
