import { useRef, type CSSProperties, type ReactNode } from "react";
import { Facts } from "../components/Facts";
import { FilmSwitch } from "../components/FilmSwitch";
import { FilmWall } from "../components/FilmWall";
import { Icon } from "../components/Icon";
import { LightLine } from "../components/LightLine";
import { LitCover, LitScreen } from "../components/LitScreen";
import { Scene } from "../components/Scene";
import { Poster, Video } from "../components/Video";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { nextProject } from "../projects";
import type { Gallery, Localized, Project, Section } from "../projects/types";

/** Lets the stylesheet make the name as large as fits on one line. */
const letters = (name: string) => ({ "--letters": Math.max(name.length, 8) }) as CSSProperties;

/** Text without pictures, large. */
const Statement = ({ title, children }: { title: Localized; children: ReactNode }) => {
  const { t } = useLanguage();
  return (
    <section className="statement" data-lamp>
      <h2>{t(title)}</h2>
      {children}
    </section>
  );
};

const Part = ({ section, side }: { section: Section; side: "left" | "right" }) => {
  const { t } = useLanguage();
  const { title, text, facts, gallery, wall, video } = section;
  if (gallery) return <Scene section={{ ...section, gallery } as Section & { gallery: Gallery }} side={side} />;
  if (!wall && !video) {
    return (
      <Statement title={title}>
        <div>
          {text && <p>{t(text)}</p>}
          {facts && <Facts facts={facts} />}
        </div>
      </Statement>
    );
  }
  return (
    <section className="showing" data-lamp>
      <div className="showing-text">
        <h2>{t(title)}</h2>
        {text && <p>{t(text)}</p>}
      </div>
      {wall && <FilmWall wall={wall} />}
      {video && (
        <LitScreen reflection={<Poster video={video} sizes="30vw" />}>
          <Video video={video} />
        </LitScreen>
      )}
    </section>
  );
};

const Credit = ({ title, items }: { title: Localized; items: string[] }) => {
  const { t } = useLanguage();
  return (
    <div>
      <h2>{t(title)}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

/** The next project, set up exactly like the top of its own page. */
const Next = ({ project }: { project: Project }) => {
  const { t } = useLanguage();
  return (
    <a href={`/${project.slug}`} className="finale" style={{ "--light": project.color } as CSSProperties}>
      <div className="hero-pin" style={letters(project.name)}>
        <div className="hero-screen" data-lamp>
          <LitCover project={project} sizes="(min-width: 56.25rem) 64vw, 92vw" />
        </div>
        <div className="hero-text">
          <div>
            <p className="hero-name">{project.name}</p>
            <p className="hero-tagline">{t(project.tagline)}</p>
          </div>
          <div className="hero-side">
            <span className="button">
              {t(ui.project.next)}
              <Icon name="arrow" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};

export const CaseStudy = ({ project }: { project: Project }) => {
  const { t } = useLanguage();
  const page = useRef<HTMLElement>(null);
  const { name, tagline, intro, caption, facts, video, film, liveUrl, sections, role, skills, tools, outcome, quote } =
    project;
  const next = nextProject(project.slug);
  // The pictures stand on the right and on the left by turns.
  const withPictures = sections.filter(({ gallery }) => gallery);
  const sideOf = (section: Section) => (withPictures.indexOf(section) % 2 === 0 ? "right" : "left");

  return (
    <article ref={page} className="case" style={{ "--light": project.color } as CSSProperties}>
      <LightLine page={page} />

      <header className="hero">
        <div className="hero-pin" style={letters(name)}>
          <div className="hero-screen" data-lamp>
            {video ? (
              <LitScreen reflection={<Poster video={video} sizes="30vw" />}>
                <Video video={video} priority />
              </LitScreen>
            ) : (
              <LitCover project={project} sizes="(min-width: 56.25rem) 100vw, 92vw" priority />
            )}
          </div>
          <div className="hero-text">
            <div>
              <h1 className="hero-name">{name}</h1>
              <p className="hero-tagline">{t(tagline)}</p>
            </div>
            <div className="hero-side">
              <p>{t(intro)}</p>
              <div className="hero-actions">
                {liveUrl && (
                  <a href={liveUrl} target="_blank" rel="noreferrer" className="button">
                    {t(ui.project.visit)}
                    <Icon name="external" />
                  </a>
                )}
                {film && !video && <FilmSwitch />}
                <a href={`/${next.slug}`} className="hero-next" aria-label={`${t(ui.project.next)}: ${next.name}`}>
                  {next.name}
                  <Icon name="arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="case-facts">
        {facts && <Facts facts={facts} />}
        <p>{t(caption)}</p>
      </div>

      {sections.map((section) => (
        <Part key={section.title.en} section={section} side={sideOf(section)} />
      ))}

      <Statement title={outcome.title}>
        <p>{t(outcome.text)}</p>
      </Statement>

      {quote && (
        <figure className="statement" data-lamp>
          <figcaption>{t(quote.title)}</figcaption>
          <blockquote lang="en">“{quote.text}”</blockquote>
        </figure>
      )}

      <section className="credits" data-lamp>
        <Credit title={ui.project.role} items={role.map(t)} />
        <Credit title={ui.project.skills} items={skills.map(t)} />
        <Credit title={ui.project.tools} items={[tools.join(", ")]} />
        <p>{t(project.toolsNote)}</p>
      </section>

      <Next project={next} />
    </article>
  );
};
