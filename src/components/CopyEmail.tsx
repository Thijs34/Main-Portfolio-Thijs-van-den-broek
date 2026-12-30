import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { site } from "../site";
import { Icon } from "./Icon";

export const CopyEmail = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // No clipboard access: open the mail app instead.
      window.location.href = `mailto:${site.email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={copy} className="button">
      <Icon name={copied ? "check" : "copy"} />
      {/* Both texts take up space, so the button keeps its width. */}
      <span className="grid text-left" aria-live="polite">
        <span className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}>{t(ui.contact.copyEmail)}</span>
        <span className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}>{t(ui.contact.copied)}</span>
      </span>
    </button>
  );
};
