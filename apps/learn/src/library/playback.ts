import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { motionLoop } from "../lib/motion";
import { isCalm, useSettings } from "../lib/settings";

export function useVisibility(ref: RefObject<HTMLElement | null>, hide: () => void, active: boolean) {
  useLayoutEffect(() => {
    if (!active) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => !entry.isIntersecting)) hide();
    });
    observer.observe(ref.current!);
    const check = () => { if (document.hidden) hide(); };
    document.addEventListener("visibilitychange", check);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", check);
    };
  }, [ref, hide, active]);
}

type Phase = "ready" | "playing" | "paused" | "done";
const pause = (phase: Phase): Phase => phase === "playing" ? "paused" : phase;

// Both scenes run only after a press. Keep elapsed time outside React's render cycle.
export function usePlayback<T extends HTMLElement>(duration: number, paint: (node: T, progress: number) => void) {
  const ref = useRef<T>(null);
  const elapsed = useRef(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const { motion } = useSettings();
  const stopPlaying = useCallback(() => setPhase(pause), []);
  useVisibility(ref, stopPlaying, phase === "playing");

  useLayoutEffect(() => {
    const node = ref.current!;
    let last = performance.now();
    const loop = motionLoop(1000 / 30, () => phase === "playing" && elapsed.current < duration, advance => {
      const now = performance.now();
      if (phase !== "ready" && isCalm()) elapsed.current = duration;
      else if (advance) elapsed.current = Math.min(duration, elapsed.current + now - last);
      last = now;
      paint(node, elapsed.current / duration);
      if (elapsed.current === duration && phase !== "done") setPhase("done");
    });
    loop.refresh();
    return () => loop.stop();
  }, [duration, phase, paint, motion]);

  function play() {
    if (phase !== "paused") elapsed.current = 0;
    ref.current?.scrollIntoView({ block: "nearest" });
    setPhase("playing");
  }
  function reset() {
    elapsed.current = 0;
    setPhase("ready");
  }
  return { ref, phase, play, reset, pause: stopPlaying };
}
