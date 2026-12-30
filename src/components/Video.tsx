import { useState } from "react";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { projectImage } from "../lib/images";
import { filmUrl } from "../lib/films";
import type { LocalVideo, YouTubeVideo } from "../projects/types";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

type AnyVideo = YouTubeVideo | LocalVideo;
type PosterProps = { video: AnyVideo; sizes: string; priority?: boolean };

export const Poster = ({ video, sizes, priority = false }: PosterProps) =>
  video.poster || !("youtubeId" in video) ? (
    <Picture image={projectImage(video.poster!)} alt="" sizes={sizes} priority={priority} />
  ) : (
    <img
      src={`https://i.ytimg.com/vi/${video.youtubeId}/${video.hd === false ? "sddefault" : "maxresdefault"}.jpg`}
      alt=""
      width={1280}
      height={720}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );

const load = (film: string) => (video: HTMLVideoElement | null) => {
  if (video && !video.src) filmUrl(film).then((url) => (video.src = url));
};

/** Loads the film or YouTube's player only after a click. Until then it is a single image. */
export const Video = ({ video, priority = false }: { video: AnyVideo; priority?: boolean }) => {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const title = t(video.title);

  if (playing && "film" in video) {
    return <video ref={load(video.film)} controls autoPlay playsInline aria-label={title} className="video" />;
  }

  if (playing && "youtubeId" in video) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        className="video"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${t(ui.project.play)}: ${title}`}
      className="video"
    >
      <Poster video={video} sizes="(min-width: 1500px) 1400px, 92vw" priority={priority} />
      <span className="video-play">
        <Icon name="play" className="size-7" />
      </span>
    </button>
  );
};
