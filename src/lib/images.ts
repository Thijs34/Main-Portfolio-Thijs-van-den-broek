/**
 * Every PNG or JPEG in src/assets/projects is resized and converted to WebP at
 * build time. Drop in the original and refer to it by its path; no manual exporting needed.
 */
export type ResponsiveImage = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

const images = import.meta.glob<ResponsiveImage>("../assets/projects/**/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
  query: { w: "480;960;1440;1920;2560", format: "webp", quality: "88", as: "picture", withoutEnlargement: "true" },
});

/** The address of the smallest version that is at least this wide. */
export const imageUrl = ({ sources, img }: ResponsiveImage, width: number) => {
  const versions = Object.values(sources)[0].split(", ").map((version) => version.split(" "));
  return versions.find(([, size]) => parseInt(size) >= width)?.[0] ?? img.src;
};

/** `path` is relative to src/assets/projects, for example "musicsync/cover.png". */
export const projectImage = (path: string) => {
  const image = images[`../assets/projects/${path}`];
  if (!image) throw new Error(`Image not found: src/assets/projects/${path}`);
  return image;
};
