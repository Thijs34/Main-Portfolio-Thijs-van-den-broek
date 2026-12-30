import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LitCover } from "../components/LitScreen";
import { Picture } from "../components/Picture";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { projectImage } from "../lib/images";
import { projects } from "../projects";

const light = (color: string) => ({ "--light": color }) as CSSProperties;

export const Projects = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  // Without a mouse on the list, the project in the middle of the window is the one that lights up.
  useEffect(() => {
    const rows = [...list.current!.children];
    const observer = new IntersectionObserver(
      (entries) => {
        const middle = entries.find(({ isIntersecting }) => isIntersecting);
        const index = middle ? rows.indexOf(middle.target) : -1;
        if (index !== -1 && !list.current?.matches(":hover")) setActive(index);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      <header className="projects-header">
        <h1>{t(ui.projects.heading)}</h1>
        <p>{t(ui.projects.description)}</p>
      </header>
      <div className="projects">
        <ul ref={list}>
          {projects.map(({ slug, name, summary, cover, color, tools }, i) => (
            <li key={slug} style={light(color)}>
              <a
                href={`/${slug}`}
                data-active={i === active}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <Picture image={projectImage(cover)} alt="" sizes="92vw" className="screen" priority={i === 0} />
                <h2>{name}</h2>
                <p>{t(summary)}</p>
                <p className="tools">{tools.join(", ")}</p>
              </a>
            </li>
          ))}
        </ul>
        {/* On wide screens the project someone points at lights up here. */}
        <div className="projects-preview" aria-hidden="true">
          {projects.map((project, i) => (
            <div key={project.slug} style={light(project.color)} data-active={i === active}>
              <LitCover project={project} sizes="50vw" active={i === active} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
