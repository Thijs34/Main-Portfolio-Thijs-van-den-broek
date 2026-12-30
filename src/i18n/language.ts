import { createContext, useContext } from "react";
import type { Localized } from "../projects/types";

export type Lang = keyof Localized;

/** Also read by the inline script in scripts/prerender.mjs, so keep the two in sync. */
export const LANGUAGE_KEY = "portfolio-lang";

export type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the text for the current language. */
  t: (text: Localized) => string;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
};

/** Dutch, unless the visitor chose English before. */
export const detectLanguage = (): Lang => {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "en" ? "en" : "nl";
  } catch {
    // Storage can be blocked.
    return "nl";
  }
};
