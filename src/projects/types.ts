/** Every tool a project can mention. A list keeps the spelling the same everywhere. */
export type ToolName =
  | "React"
  | "Preact"
  | "TypeScript"
  | "JavaScript"
  | "Three.js"
  | "WebGL"
  | "Vite"
  | "Node.js"
  | "Express"
  | "HTML"
  | "CSS"
  | "Tailwind CSS"
  | "Alpine.js"
  | "PHP"
  | "Laravel"
  | "MySQL"
  | "XML"
  | "Kotlin"
  | "Jetpack Compose"
  | "Flutter"
  | "React Native"
  | "Expo"
  | "Electron"
  | "Rust"
  | "C#"
  | "Python"
  | "FFmpeg"
  | "Whisper"
  | "Playwright"
  | "Roblox Studio"
  | "Luau"
  | "WebXR"
  | "Firebase"
  | "Azure"
  | "OpenAI API"
  | "GitHub"
  | "GitLab"
  | "Magento 2"
  | "Hyvä"
  | "Figma"
  | "Illustrator"
  | "InDesign";

/** Text in both site languages. A missing translation is a type error. */
export type Localized = { en: string; nl: string };

/** Path of an image inside src/assets/projects, e.g. "musicsync/cover.png". */
export type ImagePath = string;

/** Path of an MP4 inside src/assets/projects, e.g. "rebound/film.mp4". */
export type FilmPath = string;

export type Shot = { src: ImagePath; alt: Localized };

export type YouTubeVideo = {
  youtubeId: string;
  title: Localized;
  /** Set to false when YouTube only has a small thumbnail for the video (it then shows a grey one). */
  hd?: boolean;
  /** Shown before the video starts, instead of YouTube's own thumbnail. */
  poster?: ImagePath;
};

/** A film with sound that is part of the site itself, with the usual controls. */
export type LocalVideo = { film: FilmPath; title: Localized; poster: ImagePath };

/**
 * wide: one large screen, with a list to go through the pictures.
 * phone: screenshots of a phone, which get a phone around them. mockup: pictures that already have one.
 * panel: other standing pictures.
 */
export type Gallery = { layout: "wide" | "phone" | "mockup" | "panel"; items: Shot[] };

/** Small standing films that repeat without sound. Each one has a still with the same name, as .jpg. */
export type FilmWall = { films: FilmPath[]; alt: Localized };

export type Fact = { value: string | Localized; label: Localized };

/** One part of a project page: a title with text, and optionally facts, images or a video below it. */
export type Section = {
  title: Localized;
  text?: Localized;
  facts?: Fact[];
  gallery?: Gallery;
  wall?: FilmWall;
  video?: YouTubeVideo | LocalVideo;
};

export type Project = {
  /** The page lives at /<slug>. */
  slug: string;
  /** 16:9, about 1920 pixels wide. */
  cover: ImagePath;
  /** Brings the cover to life: a short 16:9 film without sound, of which the end runs on into the start. */
  film?: FilmPath;
  /** Set to 3 when the cover and film are three standing pictures next to each other. */
  panels?: 3;

  /** Short name, for menus, lists and the browser tab. */
  name: string;
  /** The colour of the light around this project. Pick one from its own design. */
  color: string;
  /** One or two sentences, shown on the homepage and on /projects. */
  summary: Localized;

  /** Top of the project page, below the name. Without a video the cover is shown, or its film. */
  tagline: Localized;
  intro: Localized;
  caption: Localized;
  facts?: Fact[];
  video?: YouTubeVideo | LocalVideo;
  liveUrl?: string;

  sections: Section[];
  role: Localized[];
  skills: Localized[];
  tools: ToolName[];
  toolsNote: Localized;
  /** The highlighted block near the end. */
  outcome: { title: Localized; text: Localized };
  quote?: { title: Localized; text: string };
};
