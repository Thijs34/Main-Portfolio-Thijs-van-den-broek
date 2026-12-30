import signature from "../assets/site/signature.svg?no-inline";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { site } from "../site";

export const Nav = ({ path }: { path: string }) => {
  const { t, lang, setLang } = useLanguage();
  const isHome = path === "/";
  const section = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  return (
    <header className="header">
      <a href="#main" className="skip">
        {t(ui.nav.skip)}
      </a>
      <a href={isHome ? "#home" : "/"} aria-label={t(ui.nav.home)} className="brand">
        <img src={signature} alt="" width={40} height={32} />
        <span>{site.name}</span>
      </a>
      <nav aria-label={t(ui.nav.label)}>
        <ul>
          <li>
            <a href="/projects" aria-current={path === "/projects" ? "page" : undefined}>
              {t(ui.nav.projects)}
            </a>
          </li>
          <li>
            <a href={section("about")}>{t(ui.nav.about)}</a>
          </li>
          <li>
            <a href={section("contact")}>{t(ui.nav.contact)}</a>
          </li>
        </ul>
      </nav>
      <button
        type="button"
        onClick={() => setLang(lang === "nl" ? "en" : "nl")}
        aria-label={t(ui.nav.switchLanguage)}
        className="language"
      >
        {t(ui.nav.otherLanguage)}
      </button>
    </header>
  );
};
