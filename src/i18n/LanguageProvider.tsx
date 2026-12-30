import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Localized } from "../projects/types";
import { LANGUAGE_KEY, LanguageContext, type Lang } from "./language";

export const LanguageProvider = ({ initial, children }: { initial: Lang; children: ReactNode }) => {
  const [lang, setLangState] = useState(initial);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANGUAGE_KEY, next);
    } catch {
      // The choice then lasts for this page only.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang, t: (text: Localized) => text[lang] }), [lang, setLang]);

  return <LanguageContext value={value}>{children}</LanguageContext>;
};
