import type { KeyboardEvent, RefObject } from "react";
import { useLanguage } from "../i18n/language";
import { ui } from "../i18n/strings";
import { projectImage } from "../lib/images";
import type { Shot } from "../projects/types";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

type Props = {
  /** Open it with showModal(). */
  dialog: RefObject<HTMLDialogElement | null>;
  items: Shot[];
  index: number;
  onChange: (index: number) => void;
};

/** One picture as large as the window allows, with the arrow keys to go through the others. */
export const Lightbox = ({ dialog, items, index, onChange }: Props) => {
  const { t } = useLanguage();
  const current = items[index];
  const step = (by: number) => onChange((index + by + items.length) % items.length);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  return (
    <dialog
      ref={dialog}
      aria-label={t(current.alt)}
      className="lightbox"
      onKeyDown={onKeyDown}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
    >
      <Picture key={current.src} image={projectImage(current.src)} alt={t(current.alt)} sizes="100vw" />
      <div className="lightbox-bar">
        <p>{t(current.alt)}</p>
        {items.length > 1 && (
          <>
            <button type="button" onClick={() => step(-1)} aria-label={t(ui.project.previousImage)}>
              <Icon name="back" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t(ui.project.nextImage)}>
              <Icon name="arrow" />
            </button>
          </>
        )}
        <button type="button" onClick={() => dialog.current?.close()} aria-label={t(ui.project.close)}>
          <Icon name="close" />
        </button>
      </div>
    </dialog>
  );
};
