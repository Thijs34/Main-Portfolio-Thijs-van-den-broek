import { useRef, type ReactNode } from "react";
import { projectImage } from "../lib/images";
import type { Project } from "../projects/types";
import { Loop } from "./Loop";
import { Picture } from "./Picture";

type LitScreenProps = { reflection: ReactNode; panels?: number; children: ReactNode };

/** A picture or video that gives light, with its reflection in the floor below it. */
export const LitScreen = ({ reflection, panels = 1, children }: LitScreenProps) => (
  <div className="lit" data-panels={panels}>
    {panels > 1 && Array.from({ length: panels }, (_, i) => <div key={i} className="lit-panel" />)}
    <div className="screen">{children}</div>
    <div className="lit-reflection" aria-hidden="true">
      {reflection}
    </div>
  </div>
);

type LitCoverProps = { project: Project; sizes: string; priority?: boolean; active?: boolean };

/** The cover of a project as a lit screen. It comes to life if the project has a film. */
export const LitCover = ({ project, sizes, priority, active }: LitCoverProps) => {
  const { cover, film, panels } = project;
  const mirror = useRef<HTMLCanvasElement>(null);
  const picture = <Picture image={projectImage(cover)} alt="" sizes={sizes} priority={priority} />;
  return (
    <LitScreen
      panels={panels}
      reflection={
        <>
          <Picture image={projectImage(cover)} alt="" sizes="30vw" />
          {film && <canvas ref={mirror} width={96} height={54} />}
        </>
      }
    >
      {film ? (
        <Loop film={film} mirror={mirror} active={active}>
          {picture}
        </Loop>
      ) : (
        picture
      )}
    </LitScreen>
  );
};
