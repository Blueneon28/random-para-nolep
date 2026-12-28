import { ActionButton } from "../ui/controls/Action";
import type { Run } from "./useRun";

export const RunButton = ({ run }: { run: Run }) => <ActionButton disabled={!run.stops || run.playing} onClick={run.play}>{run.playing ? "Lagi jalan" : "Jalankan"}</ActionButton>;
