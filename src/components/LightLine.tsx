import { useEffect, useRef, type RefObject } from "react";
import { startLightLine } from "../lib/light-line";

/** Width and strength of the layers that together look like a glowing line. */
const layers = [
  [46, 0.035],
  [32, 0.045],
  [21, 0.07],
  [12, 0.13],
  [6, 0.3],
];

/** The line of light from the homepage, running on behind the content of a page. */
export const LightLine = ({ page }: { page: RefObject<HTMLElement | null> }) => {
  const svg = useRef<SVGSVGElement>(null);
  const tip = useRef<HTMLDivElement>(null);

  useEffect(() => startLightLine(page.current!, svg.current!, tip.current!), [page]);

  return (
    <div className="light-line" aria-hidden="true">
      <svg ref={svg} fill="none" preserveAspectRatio="none">
        {layers.map(([width, opacity]) => (
          <path key={width} stroke="var(--light)" strokeWidth={width} strokeOpacity={opacity} />
        ))}
        <path stroke="color-mix(in srgb, var(--light) 35%, white)" strokeWidth={2.2} />
      </svg>
      <div ref={tip} />
    </div>
  );
};
