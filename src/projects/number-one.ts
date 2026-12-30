import type { Project } from "./types";

export const numberOne: Project = {
  slug: "number-one",
  cover: "number-one/cover.jpg",
  film: "number-one/film.mp4",
  name: "Video Ranking",
  color: "#7a55ff",
  summary: {
    en: "A Windows editor for ranking videos. Import clips from links or local files, put them in order and export a vertical Short or a widescreen compilation.",
    nl: "Met deze Windows-app maak je een video waarin je aftelt naar nummer één. Je kunt losse clips monteren tot een verticale Short of een langere compilatie in breedbeeld.",
  },
  tagline: { en: "An editor for ranking videos", nl: "Een video-editor voor ranglijsten" },
  intro: {
    en: "I built Video Ranking to make countdown videos. I can arrange the clips in a list, trim each one and choose when to reveal its rank. The editor keeps the numbering in sync.",
    nl: "Ik bouwde Video Ranking om video’s te maken waarin je aftelt naar de eerste plaats. Ik zet de clips op volgorde, knip ze bij en kies wanneer de kijker de positie van elke clip te zien krijgt.",
  },
  caption: {
    en: "A top five made with NASA footage, one example of a ranking video.",
    nl: "Een voorbeeld van een top 5 met raketbeelden van NASA.",
  },
  facts: [
    { value: "9:16", label: { en: "For Shorts", nl: "Voor Shorts" } },
    { value: "16:9", label: { en: "For long videos", nl: "Voor lange video’s" } },
  ],
  sections: [
    {
      title: { en: "From clips to a countdown", nl: "Van losse clips naar een ranglijst" },
      text: {
        en: "Paste a list of links or drag video files into the editor. Each clip gets a place in the ranking. Drag clips to reorder them and choose whether to count down to number one or play them in list order.",
        nl: "Plak een lijst met links in de editor of sleep er videobestanden in. Elke clip krijgt een plek in de ranglijst. Je kunt de volgorde aanpassen en kiezen of de video aftelt naar nummer één of de lijst van boven naar beneden afspeelt.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "number-one/clips.jpg", alt: { en: "Links become clips", nl: "Clips in de ranglijst" } },
          { src: "number-one/zoom.jpg", alt: { en: "A zoom on the right moment", nl: "Inzoomen op het juiste moment" } },
          { src: "number-one/long-form.jpg", alt: { en: "The same video, widescreen", nl: "Dezelfde video in breedbeeld" } },
        ],
      },
    },
    {
      title: { en: "Subtitles, sound and zooms", nl: "Ondertiteling, geluid en zoom" },
      text: {
        en: "I can generate subtitles, highlight each word as it is spoken and lower the music during speech. To add a zoom, I pick a moment in the clip, aim the frame and set how far and how long to zoom.",
        nl: "Ik kan ondertitels laten maken, woorden laten oplichten zodra je ze hoort en de muziek zachter zetten als iemand praat. Voor een zoom kies ik het moment, bepaal ik wat er in beeld blijft en stel ik in hoever en hoelang de camera inzoomt.",
      },
    },
    {
      title: { en: "On your own computer", nl: "Op je eigen computer" },
      text: {
        en: "The Windows app saves projects locally so I can pick up where I left off. I can also generate subtitles, separate vocals from background music and export the final MP4 on my own computer.",
        nl: "De Windows-app slaat projecten automatisch op mijn computer op. Daar kan ik ook ondertitels genereren, stemmen van achtergrondmuziek scheiden en het eindresultaat als MP4 exporteren.",
      },
    },
  ],
  role: [
    { en: "Product idea and interface design", nl: "Concept bedacht en interface ontworpen" },
    { en: "Developed the app, from timeline to export", nl: "Editor gebouwd, van de tijdlijn tot de exportfunctie" },
    { en: "Installer, updates and licences", nl: "Installatieprogramma, updates en licenties geregeld" },
  ],
  skills: [
    { en: "Making a complex tool feel simple", nl: "Een editor met veel functies overzichtelijk houden" },
    { en: "Video processing", nl: "Videobeelden verwerken en monteren" },
    { en: "Speech recognition on the device", nl: "Spraak lokaal herkennen" },
    { en: "Shipping desktop software", nl: "Desktopsoftware uitbrengen en bijwerken" },
  ],
  tools: ["Electron", "React", "Vite", "Node.js", "Express", "FFmpeg", "Python", "Whisper"],
  toolsNote: {
    en: "I built the interface in React and packaged the app with Electron. FFmpeg handles video processing and export. Whisper generates subtitles and Demucs separates vocals from the rest of the audio.",
    nl: "Ik bouwde de interface met React en maakte er met Electron een desktopapp van. FFmpeg verwerkt en exporteert de video’s. Whisper maakt de ondertitels en Demucs scheidt stemmen van de rest van het geluid.",
  },
  outcome: {
    title: { en: "Two formats, one editor", nl: "Eén editor voor twee beeldformaten" },
    text: {
      en: "I can now make a vertical countdown or a longer widescreen compilation in the same editor. The library keeps my projects and exports together, so I can reopen an earlier edit and try a different order.",
      nl: "In dezelfde editor maak ik zowel korte, verticale video’s als langere compilaties in breedbeeld. De bibliotheek bewaart mijn projecten en exports. Zo kan ik een eerdere montage openen en een andere volgorde uitproberen.",
    },
  },
};
