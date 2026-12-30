import { useCallback, useEffect, useRef, useState } from "react";
import { startStage } from "./stage";
import type { ScreenSource } from "./world";

/** Runs the 3D scene on a canvas, unless the inline script in index.html found that it can't. */
export const useStage = (sources: ScreenSource[]) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<ReturnType<typeof startStage>>(null);
  /** The stop the visitor is at, or closest to. */
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!canvas.current || document.documentElement.dataset.scene !== "on") return;
    const started = startStage(canvas.current, sources, setCurrent);
    stage.current = started;
    return started.stop;
  }, [sources]);

  const tint = useCallback((color: string | null) => stage.current?.tint(color), []);

  return { canvas, current, tint };
};
