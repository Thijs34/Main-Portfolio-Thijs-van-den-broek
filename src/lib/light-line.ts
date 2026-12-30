/** Where the line of light is on the screen, as part of the window height. */
const HEAD = 0.82;
/** Pixels between two measured points along the line. */
const STEP = 14;

type Box = { left: number; top: number; right: number; bottom: number };
type Side = "left" | "right";

/** Position inside the page, no matter how far it is scrolled or how much an animation moves it. */
const boxOf = (element: HTMLElement, page: HTMLElement): Box => {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = element;
  while (node && node !== page) {
    left += node.offsetLeft;
    // What sticks to the window has moved away from its place. Its parent hasn't.
    if (getComputedStyle(node).position !== "sticky") top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top, right: left + element.offsetWidth, bottom: top + element.offsetHeight };
};

/** From one side of the page to the other, like a cable that lies on the floor. */
const across = (from: number, to: number, top: number, bottom: number) => {
  const height = bottom - top;
  const middle = (top + bottom) / 2;
  const reach = (to - from) * 0.2;
  return [
    `C${from} ${top + height * 0.45} ${from + reach} ${middle - height * 0.06} ${(from + to) / 2} ${middle}`,
    `C${to - reach} ${middle + height * 0.06} ${to} ${bottom - height * 0.45} ${to} ${bottom}`,
  ].join("");
};

/**
 * Runs a line of light down a project page. It passes below the screen at the top, goes from scene to
 * scene along the edges of the page and ends below the next project. Elements with `data-lamp` are
 * dark until the light gets to them; `data-side` tells on which side of the page they stand.
 */
export const startLightLine = (page: HTMLElement, svg: SVGSVGElement, tip: HTMLElement) => {
  const strokes = [...svg.querySelectorAll("path")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lamps: { element: HTMLElement; at: number }[] = [];
  let points: { x: number; y: number }[] = [];
  let length = 0;
  let head = -1;
  let heat = 0;
  let frame = 0;
  let last = 0;

  /** How far along the line this height is reached for the first time. */
  const reach = (y: number) => {
    const index = points.findIndex((point) => point.y >= y);
    return index === -1 ? length : index * STEP;
  };

  const build = () => {
    const width = page.clientWidth;
    const height = page.offsetHeight;
    const found = [...page.querySelectorAll<HTMLElement>("[data-lamp]")].map((element) => ({
      element,
      side: element.dataset.side as Side | undefined,
      ...boxOf(element, page),
    }));
    const [first, ...others] = found;
    const end = others.pop();
    if (!first || !end) return;

    // In the empty space beside the content: never far away from it, but on a phone clear of the text.
    const edge = Math.min(...others.map(({ left }) => left), end.left, width * 0.06);
    const inset = Math.max(edge / 2 - 5, edge - 60);
    const gutter = { left: inset, right: width - inset };

    let side: Side = "right";
    // Below the first screen, and then around the corner. In a narrow page everything is tighter.
    const bend = Math.min(110, width * 0.12);
    const slope = Math.min(38, width * 0.03);
    const drop = Math.min(24, 8 + width * 0.02);
    const floor = first.bottom + drop;
    let d = `M-30 ${floor + slope}C${width * 0.3} ${floor + slope * 0.9} ${width * 0.6} ${floor + 2} ${gutter.right - bend} ${floor}`;
    d += `C${gutter.right - bend * 0.35} ${floor - 1} ${gutter.right} ${floor + bend * 0.4} ${gutter.right} ${floor + bend}`;
    let bottom = page.querySelector<HTMLElement>(".hero")!.offsetHeight;
    for (const lamp of others) {
      if (lamp.side && lamp.side !== side) {
        const gap = lamp.top - bottom;
        d += `L${gutter[side]} ${bottom + gap * 0.12}`;
        side = lamp.side;
        d += across(gutter[side === "left" ? "right" : "left"], gutter[side], bottom + gap * 0.12, lamp.top - gap * 0.12);
      }
      bottom = lamp.bottom;
      d += `L${gutter[side]} ${bottom}`;
    }
    const inwards = side === "right" ? -1 : 1;
    d += `L${gutter[side]} ${end.bottom - 40}`;
    d += `C${gutter[side]} ${end.bottom + drop * 1.6} ${gutter[side] + inwards * width * 0.12} ${end.bottom + drop * 1.1} ${width / 2} ${end.bottom + drop}`;

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    strokes.forEach((stroke) => stroke.setAttribute("d", d));
    length = strokes[0].getTotalLength();
    strokes.forEach((stroke) => (stroke.style.strokeDasharray = `${length} ${length + 100}`));
    points = Array.from({ length: Math.ceil(length / STEP) + 1 }, (_, i) => {
      const { x, y } = strokes[0].getPointAtLength(i * STEP);
      return { x, y };
    });
    lamps = [...others, end].map(({ element, top }) => ({ element, at: reach(top + 60) }));
  };

  const target = () => {
    const seen = window.scrollY - page.offsetTop;
    const atTheEnd = seen + window.innerHeight >= page.offsetHeight - 4;
    return atTheEnd ? length : reach(seen + window.innerHeight * HEAD);
  };

  const draw = () => {
    strokes.forEach((stroke) => (stroke.style.strokeDashoffset = String(length - head)));
    const { x, y } = points[Math.min(points.length - 1, Math.round(head / STEP))];
    tip.style.translate = `${x}px ${y}px`;
    tip.style.opacity = String(heat);
    lamps = lamps.filter(({ element, at }) => {
      if (head < at) return true;
      delete element.dataset.dark;
      return false;
    });
  };

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const distance = target() - head;
    // It never goes back: what is lit stays lit.
    const step = Math.max(0, Math.min(distance * (1 - Math.exp(-dt * 5)), (2600 + distance) * dt));
    head = distance < 0.5 ? Math.max(head, target()) : head + step;
    heat += ((distance > 4 ? 1 : 0.35) - heat) * (1 - Math.exp(-dt * 4));
    draw();
    frame = distance > 0.5 || Math.abs(heat - 0.35) > 0.02 ? requestAnimationFrame(tick) : 0;
  };

  const wake = () => {
    if (frame || still || !points.length) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const measure = () => {
    const part = length ? head / length : -1;
    build();
    if (!points.length) return;
    if (still) head = length;
    // On arrival the light runs in, unless the page opens further down.
    else if (part >= 0) head = part * length;
    else head = window.scrollY > 200 ? target() : 0;
    draw();
    wake();
  };

  if (!still) {
    [...page.querySelectorAll<HTMLElement>("[data-lamp]")].slice(1).forEach((element) => (element.dataset.dark = ""));
  }
  const observer = new ResizeObserver(measure);
  observer.observe(page);
  window.addEventListener("scroll", wake, { passive: true });

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", wake);
    cancelAnimationFrame(frame);
    page.querySelectorAll<HTMLElement>("[data-dark]").forEach((element) => delete element.dataset.dark);
  };
};
