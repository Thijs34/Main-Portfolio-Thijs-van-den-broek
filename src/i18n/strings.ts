import type { Localized } from "../projects/types";

const define = <T extends Record<string, Localized>>(strings: T) => strings;

/** All interface text. Project text lives with its project in src/projects. */
export const ui = {
  nav: define({
    label: { en: "Main", nl: "Hoofdmenu" },
    home: { en: "Thijs van den Broek, home", nl: "Thijs van den Broek, naar de startpagina" },
    projects: { en: "Projects", nl: "Projecten" },
    about: { en: "About", nl: "Over mij" },
    contact: { en: "Contact", nl: "Contact" },
    skip: { en: "Skip to content", nl: "Direct naar de inhoud" },
    switchLanguage: { en: "NL, schakel over naar het Nederlands", nl: "EN, switch to English" },
    /** Shown on the language button: the language you get. */
    otherLanguage: { en: "NL", nl: "EN" },
  }),
  hero: define({
    heading: {
      en: "Websites, apps and games, from first sketch to last line of code.",
      nl: "Websites, apps en games. Van de eerste schets tot de laatste regel code.",
    },
    text: {
      en: "I'm Thijs, a web and app developer from Limburg, the Netherlands.",
      nl: "Ik ben Thijs, web- en appontwikkelaar uit Limburg.",
    },
    role: { en: "Web & App Developer", nl: "Web- en appontwikkelaar" },
    description: {
      en: "I design and develop high-quality websites & applications that are fast, scalable, and user-focused.",
      nl: "Ik ben Thijs van den Broek, web- en appontwikkelaar uit Limburg. Ik ontwerp en bouw snelle, gebruiksvriendelijke websites, apps en games.",
    },
  }),
  about: define({
    heading: {
      en: "I combine design, code and AI to bring ideas to life.",
      nl: "Ik ontwerp net zo graag als ik programmeer.",
    },
    text: {
      en: "I'm a frontend developer living in Herkenbosch, close to nature and always online. I work on Central European Time and enjoy remote collaboration with global teams.",
      nl: "Ik ben frontendontwikkelaar en woon in Herkenbosch, midden in het groen. Ik ontwerp in Figma, gebruik AI bij het programmeren en werk graag op afstand samen met internationale teams.",
    },
    skills: { en: "What I work with", nl: "Waar ik mee werk" },
  }),
  projects: define({
    index: { en: "Projects on this page", nl: "Projecten op deze pagina" },
    view: { en: "View project", nl: "Bekijk project" },
    all: { en: "All projects", nl: "Alle projecten" },
    heading: { en: "Projects", nl: "Projecten" },
    description: {
      en: "Apps, games, tools and client work.",
      nl: "Apps, games en websites die ik voor mezelf en voor anderen bouw.",
    },
  }),
  project: define({
    visit: { en: "Visit live site", nl: "Bezoek de website" },
    role: { en: "My role", nl: "Mijn rol" },
    skills: { en: "Skills in focus", nl: "Vaardigheden" },
    tools: { en: "Tools used", nl: "Gebruikte tools" },
    next: { en: "Next project", nl: "Volgend project" },
    play: { en: "Play video", nl: "Video afspelen" },
    pauseFilms: { en: "Pause moving images", nl: "Video’s pauzeren" },
    playFilms: { en: "Play moving images", nl: "Video’s hervatten" },
    enlarge: { en: "Enlarge image", nl: "Afbeelding vergroten" },
    close: { en: "Close", nl: "Sluiten" },
    previousImage: { en: "Previous image", nl: "Vorige afbeelding" },
    nextImage: { en: "Next image", nl: "Volgende afbeelding" },
  }),
  contact: define({
    heading: { en: "Shall we make something together?", nl: "Samen iets maken?" },
    text: {
      en: "I'm open to internships and collaborations in web or app development.",
      nl: "Heb je een stageplek of wil je samen aan een website of app werken? Stuur me gerust een mailtje.",
    },
    copyEmail: { en: "Copy email address", nl: "E-mailadres kopiëren" },
    copied: { en: "Email copied", nl: "E-mailadres gekopieerd" },
  }),
  notFound: define({
    heading: { en: "This page doesn't exist", nl: "Deze pagina bestaat niet" },
    text: { en: "The link may be old or mistyped.", nl: "Misschien is de link verouderd of staat er een typefout in het adres." },
    home: { en: "Back to home", nl: "Terug naar de startpagina" },
  }),
};
