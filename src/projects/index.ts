import type { Project } from "./types";
import { awwwards } from "./awwwards";
import { b2bMagento } from "./b2b-magento";
import { faceaware } from "./faceaware";
import { horecarePlanning } from "./horecare-planning";
import { innobeweeglab } from "./innobeweeglab";
import { musicsync } from "./musicsync";
import { nightfall } from "./nightfall";
import { numberOne } from "./number-one";
import { proveIt } from "./prove-it";
import { rebound } from "./rebound";
import { shortCircuit } from "./short-circuit";
import { thirty } from "./thirty";

/** The projects along the light on the homepage, in this order. */
export const featured: Project[] = [nightfall, shortCircuit, rebound, numberOne, horecarePlanning];

/** Everything on /projects, in this order. */
export const projects: Project[] = [
  ...featured,
  proveIt,
  thirty,
  faceaware,
  b2bMagento,
  innobeweeglab,
  musicsync,
  awwwards,
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

/** The project after this one, wrapping around at the end. */
export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};
