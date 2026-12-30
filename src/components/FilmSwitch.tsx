import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { useFilmSwitch } from "../lib/films";
import { Icon } from "./Icon";

/** Stops or starts all the silent films. */
export const FilmSwitch = () => {
  const { t } = useLanguage();
  const [on, toggle] = useFilmSwitch();
  const label = t(on ? ui.project.pauseFilms : ui.project.playFilms);
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="film-switch">
      <Icon name={on ? "pause" : "play"} />
    </button>
  );
};
