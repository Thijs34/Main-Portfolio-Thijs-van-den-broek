import type { Lang } from "../i18n/language";
import { ui } from "../i18n/strings";
import { findProject, projects } from "../projects";
import { site } from "../site";

/** Every page that gets its own HTML file at build time. */
export const paths = ["/", "/projects", ...projects.map(({ slug }) => `/${slug}`)];

const withName = (title: string) => `${title} | ${site.name}`;

export const metaFor = (path: string, lang: Lang) => {
  if (path === "/") return { title: `${site.name} | ${ui.hero.role[lang]}`, description: ui.hero.description[lang] };
  if (path === "/projects") {
    return { title: withName(ui.projects.heading[lang]), description: ui.projects.description[lang] };
  }
  const project = findProject(path.slice(1));
  if (!project) return { title: withName(ui.notFound.heading[lang]), description: ui.notFound.text[lang] };
  return { title: withName(project.name), description: project.intro[lang] };
};
