import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { filmUrl, useFilmSwitch } from "../lib/films";

type Props = {
  /** Path inside src/assets/projects. */
  film: string;
  /** Set to false to hold it, for example while something else is in front. */
  active?: boolean;
  /** Gets a small, live copy of the picture, for a reflection. */
  mirror?: RefObject<HTMLCanvasElement | null>;
  /** The image that is there until the film plays. */
  children: ReactNode;
};

/** A silent film that repeats. It loads when it comes into view and stops when it leaves. */
export const Loop = ({ film, active = true, mirror, children }: Props) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [on] = useFilmSwitch();
  const play = active && on;

  useEffect(() => {
    const video = ref.current!;
    video.muted = true;
    if (!play) return;
    let visible = false;
    const observer = new IntersectionObserver(async ([{ isIntersecting }]) => {
      visible = isIntersecting;
      if (!visible) return video.pause();
      if (!video.src) {
        const url = await filmUrl(film);
        if (!visible) return;
        if (!video.src) video.src = url;
      }
      // Not allowed to start, on a phone that saves its battery for example: the image stays.
      video.play().catch(() => {});
    });
    observer.observe(video);
    return () => {
      visible = false;
      observer.disconnect();
      video.pause();
    };
  }, [film, play]);

  useEffect(() => {
    const canvas = mirror?.current;
    const video = ref.current!;
    if (!canvas || !play) return;
    const context = canvas.getContext("2d")!;
    const timer = window.setInterval(() => {
      if (video.paused || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.dataset.ready = "";
    }, 80);
    return () => window.clearInterval(timer);
  }, [mirror, play]);

  return (
    <div className="loop">
      {children}
      <video
        ref={ref}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={({ currentTarget }) => (currentTarget.dataset.ready = "")}
      />
    </div>
  );
};
