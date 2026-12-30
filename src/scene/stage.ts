import type { ScreenSource, World } from "./world";

/** Part of a window height in which the page already stands still but the camera is still on its way. */
const SETTLE = 0.22;
const MAX_DENSITY = 1.5;

/** Back to the plain page, see [data-scene] in index.css. */
const fallBack = () => delete document.documentElement.dataset.scene;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

type Hold = { start: number; end: number };

/**
 * Ties the scroll position to the 3D world. Every element with `data-stop` is a place where the camera
 * comes to rest; its text gets `--near`, 1 at the stop and 0 away from it. Links to the id of a stop
 * go straight there.
 */
export const startStage = (surface: HTMLCanvasElement, sources: ScreenSource[], onChange: (stop: number) => void) => {
  const stops = [...document.querySelectorAll<HTMLElement>("[data-stop]")];
  let holds: Hold[] = [];
  let cancelled = false;
  let frame = 0;
  let last = performance.now();
  let progress = -1;
  let shown = -1;
  let density = Math.min(window.devicePixelRatio, MAX_DENSITY);
  let slowFrames = 0;
  let size = "";
  let world: World | null = null;

  const measure = () => {
    const { innerHeight: height, scrollY } = window;
    holds = stops.map((stop, i) => {
      const box = stop.getBoundingClientRect();
      const top = box.top + scrollY;
      // Text that simply scrolls by has no pause to take the time from.
      const settle = stop.querySelector(".pin") ? height * SETTLE : 0;
      const start = i === 0 ? 0 : top + settle;
      const end = top + box.height - height - (i === stops.length - 1 ? 0 : settle);
      return { start, end: Math.max(start, end) };
    });
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = surface;
    // Minimised or covered, the window can have no size at all. Nothing changes until it is back.
    if (!width || !height) return;
    const next = `${width}x${height}@${density}`;
    if (next !== size) world?.resize(width, height, density);
    if (world) size = next;
    measure();
  };

  /** The scroll position as a number of stops, and how far through the pause at a stop it is. */
  const locate = (y: number) => {
    const next = holds.findIndex(({ start }) => y < start);
    const at = next === -1 ? holds.length - 1 : Math.max(0, next - 1);
    const { start, end } = holds[at];
    if (y <= end || at === holds.length - 1) {
      const linger = end > start ? Math.min(1, (y - start) / (end - start)) * 2 - 1 : 0;
      return { place: at, linger };
    }
    return { place: at + (y - end) / (holds[at + 1].start - end), linger: 1 };
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const elapsed = now - last;
    last = now;
    // Animations don't jump after a hiccup, but the camera does keep up with the scroll position.
    const dt = Math.min(elapsed / 1000, 0.05);
    const follow = 1 - Math.exp((-Math.min(elapsed, 250) / 1000) * 7);
    const { place, linger } = locate(window.scrollY);
    progress = progress < 0 ? place : progress + (place - progress) * follow;
    if (Math.abs(place - progress) < 0.0005) progress = place;

    stops.forEach((stop, i) => {
      const near = 1 - Math.min(1, Math.max(0, (Math.abs(progress - i) - 0.08) / 0.2));
      stop.style.setProperty("--near", near.toFixed(3));
      stop.toggleAttribute("data-away", near === 0);
    });
    const closest = Math.round(progress);
    if (closest !== shown) {
      shown = closest;
      onChange(closest);
    }

    if (!world) return;
    world.progress = progress;
    world.linger += (linger - world.linger) * follow;
    world.frame(dt);

    // Too slow for this device: draw fewer pixels, and without any left to give, show the plain page.
    slowFrames = elapsed > 24 && elapsed < 1000 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
    if (slowFrames > 40) {
      slowFrames = 0;
      if (density > 0.8) {
        density = Math.max(0.75, density * 0.75);
        resize();
      } else if (elapsed > 60) {
        giveUp();
      }
    }
  };

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    world?.point((event.clientX / window.innerWidth) * 2 - 1, 1 - (event.clientY / window.innerHeight) * 2);
  };

  let flying = 0;
  const scrollTo = (top: number) => window.scrollTo({ top, behavior: "instant" });
  const restingPlace = (stop: number) => {
    const { start, end } = holds[stop];
    return stop !== 0 && stops[stop].querySelector(".pin") ? start + (end - start) * 0.4 : start;
  };

  const cut = (stop: number) => {
    scrollTo(restingPlace(stop));
    progress = stop;
    world?.cut(stop);
  };

  const goTo = (stop: number) => {
    const target = restingPlace(stop);
    const from = window.scrollY;
    cancelAnimationFrame(flying);

    // Far away: cut to it in the dark, instead of racing past everything on the way.
    if (Math.abs(stop - progress) > 1.2) {
      surface.dataset.dark = "";
      window.setTimeout(() => {
        cut(stop);
        delete surface.dataset.dark;
      }, 320);
      return;
    }
    const started = performance.now();
    const length = 1500;
    const step = (now: number) => {
      const t = Math.min(1, (now - started) / length);
      scrollTo(from + (target - from) * ease(t));
      if (t < 1) flying = requestAnimationFrame(step);
    };
    flying = requestAnimationFrame(step);
  };
  // The visitor always wins from an animation that is still running.
  const release = () => cancelAnimationFrame(flying);

  const stopWithId = (hash: string) => stops.findIndex(({ id }) => id && id === hash.slice(1));

  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const stop = link ? stopWithId(link.hash) : -1;
    if (!link || stop === -1 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState(null, "", link.hash);
    goTo(stop);
  };

  // Tabbing to a link that is out of sight brings its stop into view.
  const onFocus = (event: FocusEvent) => {
    const target = event.target as Element;
    const stop = stops.findIndex((element) => element.contains(target));
    if (stop !== -1 && Math.abs(stop - progress) > 0.5 && target.matches(":focus-visible")) cut(stop);
  };

  const start = async () => {
    try {
      const { World } = await import("./world");
      if (cancelled) return;
      const next = new World(surface, sources);
      // Without a size yet, any size will do: the real one follows as soon as there is one.
      next.resize(surface.clientWidth || 1, surface.clientHeight || 1, density);
      await next.prepare();
      if (cancelled) {
        next.dispose();
        return;
      }
      world = next;
    } catch {
      giveUp();
      return;
    }
    resize();
    if (progress > 0.3) world.cut(Math.round(progress));
    surface.dataset.ready = "";
  };

  const giveUp = () => {
    stop();
    fallBack();
  };

  const stop = () => {
    cancelled = true;
    cancelAnimationFrame(frame);
    release();
    observer.disconnect();
    listeners.abort();
    world?.dispose();
    world = null;
    stops.forEach((element) => {
      element.style.removeProperty("--near");
      element.removeAttribute("data-away");
    });
  };

  const observer = new ResizeObserver(resize);
  observer.observe(surface);
  observer.observe(document.body);
  const listeners = new AbortController();
  const { signal } = listeners;
  surface.addEventListener("webglcontextlost", giveUp, { signal });
  document.addEventListener("click", onClick, { signal });
  document.addEventListener("focusin", onFocus, { signal });
  window.addEventListener("pointermove", onPointer, { passive: true, signal });
  window.addEventListener("wheel", release, { passive: true, signal });
  window.addEventListener("touchstart", release, { passive: true, signal });
  measure();
  const linked = stopWithId(window.location.hash);
  if (linked > 0) cut(linked);
  frame = requestAnimationFrame(tick);
  start();
  return {
    stop,
    /** Colours the signature in the opening. */
    tint: (color: string | null) => {
      if (world) world.accent = color;
    },
  };
};
