import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import "./case-study.css";
import { App } from "./App";
import { detectLanguage } from "./i18n/language";

const path = window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App path={path} lang={detectLanguage()} />
  </StrictMode>
);

// The build writes each page's HTML and notes which page it is. Anything else (the dev server, an
// unknown address that falls back to the homepage) is rendered from scratch.
if (container.dataset.path === path) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  flushSync(() => createRoot(container).render(app));
  // The browser looked for the #section before it existed.
  document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
}
