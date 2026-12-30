import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { CopyEmail } from "./CopyEmail";
import { SocialLinks } from "./SocialLinks";

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div>
        <p>{t(ui.contact.heading)}</p>
        <SocialLinks />
      </div>
      <CopyEmail />
    </footer>
  );
};
