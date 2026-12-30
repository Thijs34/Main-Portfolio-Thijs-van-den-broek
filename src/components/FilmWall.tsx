import { useLanguage } from "../i18n/language";
import { projectImage } from "../lib/images";
import type { FilmWall as Wall } from "../projects/types";
import { Loop } from "./Loop";
import { Picture } from "./Picture";

const COLUMNS = 6;

/** Small standing films side by side. The columns slide past each other while the page scrolls. */
export const FilmWall = ({ wall: { films, alt } }: { wall: Wall }) => {
  const { t } = useLanguage();
  return (
    <div className="wall" role="img" aria-label={t(alt)}>
      {Array.from({ length: COLUMNS }, (_, column) => (
        <div key={column}>
          {films
            .filter((_, i) => i % COLUMNS === column)
            .map((film) => (
              <Loop key={film} film={film}>
                <Picture image={projectImage(film.replace(/\.mp4$/, ".jpg"))} alt="" sizes="(min-width: 48rem) 16vw, 32vw" />
              </Loop>
            ))}
        </div>
      ))}
    </div>
  );
};
