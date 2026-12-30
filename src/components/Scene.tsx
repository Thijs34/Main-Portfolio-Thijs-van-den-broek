import { useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { projectImage } from "../lib/images";
import type { Gallery, Section, Shot } from "../projects/types";
import { Facts } from "./Facts";
import { Lightbox } from "./Lightbox";
import { LitScreen } from "./LitScreen";
import { Picture } from "./Picture";

type ViewProps = { items: Shot[]; index: number; open: (index: number) => void };

const STAGE = "(min-width: 56.25rem) 62vw, 92vw";

/** One large screen. The pictures lie on top of each other, so a change is a crossfade. */
const Stage = ({ items, index, open }: ViewProps) => {
  const { t } = useLanguage();
  const pictures = items.map(({ src }, i) => (
    <Picture key={src} image={projectImage(src)} alt="" sizes={STAGE} data-active={i === index} />
  ));
  return (
    <LitScreen reflection={<div className="stage-pictures">{pictures}</div>}>
      <button
        type="button"
        onClick={() => open(index)}
        aria-label={`${t(ui.project.enlarge)}: ${t(items[index].alt)}`}
        className="stage-pictures"
      >
        {pictures}
      </button>
    </LitScreen>
  );
};

/** Standing pictures or phones in a half circle, each with its own reflection. */
const Standing = ({ items, open, layout }: ViewProps & { layout: Gallery["layout"] }) => {
  const { t } = useLanguage();
  return (
    <ul className={`standing standing-${layout}`} style={{ "--count": items.length } as CSSProperties}>
      {items.map(({ src, alt }, i) => {
        const picture = <Picture image={projectImage(src)} alt="" sizes="(min-width: 56.25rem) 20vw, 46vw" />;
        return (
          <li key={src} style={{ "--place": i } as CSSProperties}>
            <button type="button" onClick={() => open(i)} aria-label={`${t(ui.project.enlarge)}: ${t(alt)}`}>
              {picture}
            </button>
            <div className="standing-reflection" aria-hidden="true">
              {picture}
            </div>
            <p>{t(alt)}</p>
          </li>
        );
      })}
    </ul>
  );
};

type SceneProps = { section: Section & { gallery: Gallery }; side: "left" | "right" };

/** A part of the story with its pictures beside it. `side` is where the pictures are. */
export const Scene = ({ section: { title, text, facts, gallery }, side }: SceneProps) => {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const { items, layout } = gallery;
  const open = (next: number) => {
    setIndex(next);
    dialog.current?.showModal();
  };

  return (
    <section className="scene" data-lamp data-side={side}>
      <div className="scene-text">
        <h2>{t(title)}</h2>
        {text && <p>{t(text)}</p>}
        {facts && <Facts facts={facts} />}
        {layout === "wide" && items.length > 1 && (
          <ul className="scene-list">
            {items.map(({ src, alt }, i) => (
              <li key={src}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  onPointerEnter={({ pointerType }) => pointerType === "mouse" && setIndex(i)}
                >
                  {t(alt)}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="scene-view">
        {layout === "wide" ? (
          <Stage items={items} index={index} open={open} />
        ) : (
          <Standing items={items} index={index} open={open} layout={layout} />
        )}
      </div>
      <Lightbox dialog={dialog} items={items} index={index} onChange={setIndex} />
    </section>
  );
};
