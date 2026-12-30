import { useSyncExternalStore } from "react";
import { smallScreen } from "./screen";

/**
 * Every MP4 in src/assets/projects. A film that is used large can have a lighter version for phones
 * next to it: "film-small.mp4" beside "film.mp4".
 */
const films = import.meta.glob<string>("../assets/projects/**/*.mp4", {
  eager: true,
  import: "default",
  query: "?url",
});

/** `path` is relative to src/assets/projects, for example "rebound/film.mp4". */
export const filmUrl = (path: string) => {
  const url = films[`../assets/projects/${path}`];
  if (!url) throw new Error(`Film not found: src/assets/projects/${path}`);
  const small = films[`../assets/projects/${path.replace(/\.mp4$/, "-small.mp4")}`];
  return (smallScreen() && small) || url;
};

type Connection = { saveData?: boolean };

/** Films start on their own, except for people who stopped them or asked for less motion or less data. */
const wanted = () => {
  try {
    const choice = sessionStorage.getItem("films");
    if (choice) return choice === "on";
  } catch {
    // Storage is blocked. The switch still works on the page itself.
  }
  const saveData = (navigator as Navigator & { connection?: Connection }).connection?.saveData;
  return !saveData && !matchMedia("(prefers-reduced-motion: reduce)").matches;
};

let playing = typeof window === "undefined" || wanted();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const filmsPlay = () => playing;

/** One switch for all the silent films on the site. */
export const useFilmSwitch = () => {
  const on = useSyncExternalStore(subscribe, filmsPlay, () => true);
  const toggle = () => {
    playing = !playing;
    listeners.forEach((listener) => listener());
    try {
      sessionStorage.setItem("films", playing ? "on" : "off");
    } catch {
      // Storage is blocked, so the choice lasts for this page only.
    }
  };
  return [on, toggle] as const;
};
