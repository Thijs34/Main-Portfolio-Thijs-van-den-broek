# Portfolio of Thijs van den Broek

React 19, TypeScript, three.js, Tailwind CSS 4 and Vite 7. Every page is written to static HTML at build time, in Dutch and English.

```bash
npm install
npm run dev      # local development
npm run check    # type check and lint
npm run build    # production build in dist/
npm run preview  # serve that build
```

## Add or replace a project

1. Put the images in `src/assets/projects/<slug>/`. PNG or JPEG is fine: the build resizes them and converts them to WebP. The cover is the screen in the 3D scene and has to be 16:9, at least 1920 x 1080. Up to 2560 x 1440 makes it sharper on large screens.
2. Copy an existing file in `src/projects/`, such as `musicsync.ts`, and change the content. `color` is the colour of the light around the project. The types tell you what is missing, including translations.
3. Add it to `src/projects/index.ts`. `projects` is everything on `/projects`, `featured` is what the homepage shows. The order there is the order on the site.

That gives you the page at `/<slug>`, the stop in the 3D scene, the links to it and the search and share tags. The scene adjusts to any number of featured projects.

To rename a project, change `name` in its file. `tagline` is the short line below it. The address of its page is `slug`.

To remove a project, take it out of `src/projects/index.ts` and delete its file and image folder.

A tool that is not in the list yet: add it to `ToolName` in `src/projects/types.ts`.

### Films

A project can have a `film`: a short 16:9 MP4 without sound that plays on its screen, on the homepage and on its own page. Let the end run on into the start, and keep it to about ten megabytes. The cover stays visible until the film plays.

- Two more versions can stand next to `film.mp4`, and the site picks the best one for each device. `film-small.mp4` is for phones. `film-av1.mp4` looks better at the same size and is for devices with a chip for that format; the others get `film.mp4`.
- `panels: 3` is for three standing films side by side in one 16:9 picture, like Physics Shorts Studio. The scene then shows three separate screens.
- `wall` in a section shows many small standing films. Each needs a still with the same name, as `.jpg`.
- `video` is for a film with sound, from YouTube or from the project folder. It only loads after a click.

Always start from the original recording, not from a film that was compressed before. With [ffmpeg](https://ffmpeg.org), a lower `-crf` gives a better picture and a larger file:

```bash
ffmpeg -i original.mp4 -an -vf "fps=30,scale=1920:-2" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart film.mp4
ffmpeg -i original.mp4 -an -vf "fps=30,scale=1280:-2" -c:v libx264 -preset slow -crf 25 -maxrate 2M -bufsize 4M -pix_fmt yuv420p -movflags +faststart film-small.mp4
ffmpeg -i original.mp4 -an -vf "scale=1920:-2" -c:v libsvtav1 -preset 4 -crf 42 -pix_fmt yuv420p10le -movflags +faststart film-av1.mp4
```

Films load when their screen is almost in view. One button stops all of them, and they don't start by themselves for visitors who prefer less motion or less data. See `src/lib/films.ts`.

## How a project page works

Every project uses the same page, `src/pages/CaseStudy.tsx`. It takes the `sections` of the project from top to bottom, and what a section contains decides how it looks:

| A section with | Becomes |
| --- | --- |
| only `text` or `facts` | large text |
| `gallery` with `layout: "wide"` | one large screen, with a list of names that change the picture |
| `gallery` with `"phone"`, `"mockup"` or `"panel"` | standing pictures next to each other. `phone` draws a phone around a screenshot, `mockup` is for pictures that already have one, `panel` is for other upright pictures |
| `wall` or `video` | films over the full width, or one large video |

The sections with a gallery stand on the right and on the left by turns. The page ends with the next project from `src/projects/index.ts`.

The line of light is drawn by `src/lib/light-line.ts`. It finds its own way along everything with `data-lamp`, and those parts stay dark until the light gets there. Walking up to the screen at the top is a CSS scroll animation; browsers without support show the page without it.

## How the homepage works

The homepage is normal HTML with a 3D scene behind it. Every section with `data-stop` is a place where the camera comes to rest. `src/scene/stage.ts` turns the scroll position into a position on the camera's route and handles the direct links. Sizes, colours and the camera route are in `src/scene/world.ts`.

Visitors who prefer less motion, or whose device can't show or keep up with the scene, get the same page with ordinary images. An inline script in `index.html` decides that before anything is drawn (`data-scene` on `<html>`).

## Safety and updates

- `npm audit` shows known problems in packages, `npm update --save` installs the safe updates. Run `npm run check` and `npm run build` afterwards.
- `vercel.json` sets the security headers for every address, including the privacy pages. It also lets browsers keep everything in `/assets/` for a year, which is safe because those names change with their content.
- `scripts/prerender.mjs` writes a Content-Security-Policy into every page of the portfolio. Something from a new outside address, such as another video site, only works after you add it there. The policy is not active during `npm run dev`, so check that with `npm run build` and `npm run preview`.

## Where things are

| Path | What |
| --- | --- |
| `src/site.ts` | Email address, social links, skills |
| `src/i18n/strings.ts` | All interface text in both languages |
| `src/projects/` | One file per project |
| `src/pages/` | Homepage, project list, and the page every project uses (`CaseStudy.tsx`) |
| `src/scene/world.ts` | The 3D scene: signature, line, screens, camera |
| `src/scene/film.ts` | A film as the picture on a screen |
| `src/scene/sharpness.ts` | How many pixels the scene is drawn with, and fewer on a slow device |
| `src/scene/shaders.ts` | How the glass, screens and floor look |
| `src/scene/pipeline.ts` | Reflections, glow and the final picture |
| `src/index.css` | Colours, type and layout |
| `src/case-study.css` | The look of the project pages |
| `scripts/prerender.mjs` | Writes the HTML files after the build |
| `public/*-privacy/` | Privacy policies of separate apps, not part of this site |
| `archive/` | Images and files the site no longer uses, not deployed |

`public/icon.svg` is the icon in the browser tab, `public/apple-touch-icon.png` the one on a phone’s home screen. `public/og.jpg` is the image shown when the site is shared. Absolute share links and the sitemap need the production domain, which Vercel provides through `VERCEL_PROJECT_PRODUCTION_URL`.
