import { useSyncExternalStore } from "react";
import { smallScreen } from "./screen";

/**
 * Every MP4 in src/assets/projects. Next to "film.mp4" there can be two more versions of it:
 * "film-small.mp4" for phones, and "film-av1.mp4", which looks better at the same file size.
 */
const films = import.meta.glob<string>("../assets/projects/**/*.mp4", {
  eager: true,
  import: "default",
  query: "?url",
});

/** Whether this device has a chip that plays AV1. Without one, playing it costs too much power. */
let av1: Promise<boolean> | undefined;
const playsAv1 = () =>
  (av1 ??= (async () => {
    try {
      const { supported, powerEfficient } = await navigator.mediaCapabilities.decodingInfo({
        type: "file",
        video: {
          contentType: 'video/mp4; codecs="av01.0.09M.10"',
          width: 1920,
          height: 1080,
          bitrate: 6_000_000,
          framerate: 60,
        },
      });
      return supported && powerEfficient;
    } catch {
      return false;
    }
  })());

/** The best version for this device. `path` is relative to src/assets/projects, for example "rebound/film.mp4". */
export const filmUrl = async (path: string) => {
  const version = (suffix: string) => films[`../assets/projects/${path.replace(/\.mp4$/, `${suffix}.mp4`)}`];
  if (!version("")) throw new Error(`Film not found: src/assets/projects/${path}`);
  if (smallScreen() && version("-small")) return version("-small");
  return version("-av1") && (await playsAv1()) ? version("-av1") : version("");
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
