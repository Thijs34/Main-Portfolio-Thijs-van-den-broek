import type { CSSProperties } from "react";
import signature from "../assets/site/signature.svg?no-inline";
import { CopyEmail } from "../components/CopyEmail";
import { FilmSwitch } from "../components/FilmSwitch";
import { Icon } from "../components/Icon";
import { Picture } from "../components/Picture";
import { SocialLinks } from "../components/SocialLinks";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { projectImage } from "../lib/images";
import { featured } from "../projects";
import type { Project } from "../projects/types";
import { useStage } from "../scene/useStage";
import { site } from "../site";

const screens = featured.map(({ cover, film, panels, color }) => ({ image: projectImage(cover), film, panels, color }));
const light = (color: string) => ({ "--light": color }) as CSSProperties;

const Opening = () => {
  const { t } = useLanguage();
  return (
    <section id="home" data-stop className="stop opening">
      <div className="pin">
        <img src={signature} alt="" width={187} height={150} className="flat opening-signature" />
        <div className="opening-text">
          <h1>{t(ui.hero.heading)}</h1>
          <p>{t(ui.hero.text)}</p>
        </div>
      </div>
    </section>
  );
};

const ProjectStop = ({ project, side }: { project: Project; side: "left" | "right" }) => {
  const { t } = useLanguage();
  const { slug, name, summary, cover, film, color, tools } = project;
  return (
    <article id={slug} data-stop data-side={side} className="stop project-stop" style={light(color)}>
      <div className="pin">
        <Picture image={projectImage(cover)} alt="" sizes="(min-width: 900px) 56vw, 100vw" className="flat screen" />
        <div className="project-text">
          <h2>{name}</h2>
          <p>{t(summary)}</p>
          <p className="tools">{tools.join(", ")}</p>
          <div className="project-actions">
            <a href={`/${slug}`} className="button" aria-label={`${t(ui.projects.view)}: ${name}`}>
              {t(ui.projects.view)}
              <Icon name="arrow" />
            </a>
            {film && <FilmSwitch />}
          </div>
        </div>
      </div>
    </article>
  );
};

/** Always on screen while the projects pass by, so nobody has to scroll to reach one. */
const ProjectIndex = ({ current, tint }: { current: number; tint: (color: string | null) => void }) => {
  const { t } = useLanguage();
  return (
    <nav className="project-index" aria-label={t(ui.projects.index)} data-hidden={current > featured.length}>
      <ul>
        {featured.map(({ slug, name, color }, i) => (
          <li key={slug} style={light(color)}>
            <a
              href={`#${slug}`}
              aria-current={current === i + 1 ? "true" : undefined}
              onPointerEnter={() => tint(color)}
              onPointerLeave={() => tint(null)}
            >
              <span>{name}</span>
            </a>
          </li>
        ))}
        <li>
          <a href="/projects">
            <span>{t(ui.projects.all)}</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

const About = () => {
  const { t } = useLanguage();
  return (
    <section id="about" data-stop className="stop about">
      <div className="about-inner">
        <div className="about-text">
          <h2>{t(ui.about.heading)}</h2>
          <p>{t(ui.about.text)}</p>
        </div>
        <div>
          <h3 className="sr-only">{t(ui.about.skills)}</h3>
          <dl className="skills">
            {site.skills.map(({ title, tools }) => (
              <div key={title.en}>
                <dt>{t(title)}</dt>
                {tools.map((tool) => (
                  <dd key={tool}>{tool}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { t } = useLanguage();
  return (
    <section id="contact" data-stop className="stop contact">
      <div className="pin">
        <img src={signature} alt="" width={187} height={150} className="flat contact-signature" loading="lazy" />
        <div className="contact-text">
          <h2>{t(ui.contact.heading)}</h2>
          <p>{t(ui.contact.text)}</p>
          <CopyEmail />
          <SocialLinks />
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  const { canvas, current, tint } = useStage(screens);
  return (
    <>
      <canvas ref={canvas} className="stage" aria-hidden="true" />
      <Opening />
      {featured.map((project, i) => (
        <ProjectStop key={project.slug} project={project} side={i % 2 === 0 ? "left" : "right"} />
      ))}
      <About />
      <Contact />
      <ProjectIndex current={current} tint={tint} />
    </>
  );
};
