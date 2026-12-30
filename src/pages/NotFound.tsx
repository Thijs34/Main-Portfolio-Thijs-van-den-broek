import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";

export const NotFound = () => {
  const { t } = useLanguage();
  return (
    <div className="page not-found">
      <h1>{t(ui.notFound.heading)}</h1>
      <p>{t(ui.notFound.text)}</p>
      <a href="/" className="button">
        {t(ui.notFound.home)}
      </a>
    </div>
  );
};
