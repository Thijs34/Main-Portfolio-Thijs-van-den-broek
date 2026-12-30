/**
 * Writes a ready-made HTML file for every page, so visitors and search engines see content before
 * any JavaScript runs. Dutch is in the page itself; English travels along in a <template> and a tiny
 * inline script swaps it in before the first paint for visitors who chose English.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { metaFor, paths, render } from "../dist-ssr/entry-server.js";

const dist = resolve(import.meta.dirname, "../dist");
const shell = await readFile(resolve(dist, "index.html"), "utf8");

// Vercel provides the production domain. Absolute links are left out when it is unknown.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = domain ? `https://${domain}` : null;

const escape = (text) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

const metaTags = (path, { title, description }) =>
  [
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="website" />`,
    origin && `<link rel="canonical" href="${origin}${path}" />`,
    origin && `<meta property="og:url" content="${origin}${path}" />`,
    origin && `<meta property="og:image" content="${origin}/og.jpg" />`,
    origin && `<meta name="twitter:card" content="summary_large_image" />`,
  ]
    .filter(Boolean)
    .join("\n    ");

// Mirrors detectLanguage() in src/i18n/language.ts.
const pickLanguage = `<script>
      (() => {
        let saved;
        try { saved = localStorage.getItem("portfolio-lang"); } catch {}
        if (saved !== "en") return;
        document.documentElement.lang = "en";
        document.getElementById("root").replaceChildren(document.getElementById("english").content);
      })();
    </script>`;

/**
 * Tells the browser what a page may load, so code from anywhere else never runs. The small scripts inside
 * the page are allowed by their fingerprint, which is why this is made here and not written by hand.
 */
const withPolicy = (html) => {
  const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(
    ([, code]) => `'sha256-${createHash("sha256").update(code.replaceAll("\r\n", "\n")).digest("base64")}'`,
  );
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${inline.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https://i.ytimg.com",
    "frame-src https://www.youtube-nocookie.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
  ].join("; ");
  return html.replace(
    '<meta charset="UTF-8" />',
    (charset) => `${charset}\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
  );
};

await Promise.all(
  paths.map(async (path) => {
    const meta = metaFor(path, "nl");
    const html = shell
      .replace(/<title>.*<\/title>/, () => `<title>${escape(meta.title)}</title>`)
      .replace("<!--meta-->", () => metaTags(path, meta))
      .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${render(path, "nl")}</div>`)
      .replace("<!--english-->", () => `<template id="english">${render(path, "en")}</template>\n    ${pickLanguage}`);
    const file = resolve(dist, `.${path}`, "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, withPolicy(html));
  }),
);

if (origin) {
  const urls = paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join("\n");
  await writeFile(
    resolve(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}

console.log(`Prerendered ${paths.length} pages in 2 languages.`);
