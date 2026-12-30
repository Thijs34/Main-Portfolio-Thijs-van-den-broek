import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";
import type { Lang } from "./i18n/language";

export { metaFor, paths } from "./lib/meta";

export const render = (path: string, lang: Lang) =>
  renderToString(
    <StrictMode>
      <App path={path} lang={lang} />
    </StrictMode>,
  );
