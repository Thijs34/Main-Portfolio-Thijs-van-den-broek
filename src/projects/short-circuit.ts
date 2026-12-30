import type { Project } from "./types";

export const shortCircuit: Project = {
  slug: "short-circuit",
  cover: "short-circuit/cover.jpg",
  film: "short-circuit/film.mp4",
  panels: 3,
  name: "Physics Shorts Studio",
  color: "#1fd8a4",
  summary: {
    en: "I built a tool that runs physics simulations and turns the results into vertical videos for YouTube Shorts, TikTok and Reels.",
    nl: "Ik bouwde een programma voor digitale simulaties van beweging en botsingen. Van de resultaten maak ik verticale video’s voor YouTube Shorts, TikTok en Reels.",
  },
  tagline: { en: "Physics simulations for short videos", nl: "Van simulatie naar Short" },
  intro: {
    en: "What happens when a chain of beads spills out of a cup? I built a simulator to try out experiments like this and turn the most interesting runs into short videos.",
    nl: "Wat gebeurt er als je een kralenketting uit een beker laat vallen? Ik bouwde een programma om dit soort experimenten digitaal uit te voeren en van de interessantste uitkomsten korte video’s te maken.",
  },
  caption: {
    en: "A selection of simulations rendered in the studio.",
    nl: "Een selectie van de simulaties die ik met het programma heb gemaakt.",
  },
  facts: [
    { value: "53", label: { en: "Simulation formats", nl: "Soorten simulaties" } },
    { value: "60 fps", label: { en: "1080 × 1920 export", nl: "Export op 1080 × 1920 pixels" } },
    { value: "8", label: { en: "Runs per batch", nl: "Simulaties per klik" } },
  ],
  sections: [
    {
      title: { en: "Setting the rules", nl: "De spelregels van een simulatie" },
      text: {
        en: "I set the starting conditions and the rules for each experiment. The simulation then calculates how objects move and collide. Will the two halves of a raindrop meet again? Will the last tile flip? I can change the settings and run the experiment again to see what happens.",
        nl: "Voor elk experiment bepaal ik de beginsituatie en de regels. Het programma berekent vervolgens hoe voorwerpen bewegen en op elkaar botsen. Komen de twee helften van een regendruppel weer bij elkaar? Draait de laatste tegel nog om? Ik kan de instellingen aanpassen en hetzelfde experiment opnieuw uitvoeren.",
      },
      wall: {
        films: [
          "short-circuit/wall/candy.mp4",
          "short-circuit/wall/ferro.mp4",
          "short-circuit/wall/crown.mp4",
          "short-circuit/wall/magnet.mp4",
          "short-circuit/wall/jelly.mp4",
          "short-circuit/wall/chain.mp4",
          "short-circuit/wall/tile.mp4",
          "short-circuit/wall/lily.mp4",
          "short-circuit/wall/safe.mp4",
          "short-circuit/wall/hole.mp4",
          "short-circuit/wall/shield.mp4",
          "short-circuit/wall/grain.mp4",
          "short-circuit/wall/domino.mp4",
          "short-circuit/wall/coin.mp4",
          "short-circuit/wall/pull.mp4",
          "short-circuit/wall/stack.mp4",
          "short-circuit/wall/pour.mp4",
          "short-circuit/wall/drop.mp4",
        ],
        alt: {
          en: "Eighteen simulations running side by side",
          nl: "Achttien simulaties naast elkaar",
        },
      },
    },
    {
      title: { en: "Comparing eight runs", nl: "Acht uitkomsten vergelijken" },
      text: {
        en: "I can run the same experiment eight times with different starting conditions. If I want a close duel, I can ask the studio to search for one. It runs more simulations and shows the closest match it finds within twenty seconds.",
        nl: "Met één klik voer ik acht varianten van hetzelfde experiment uit. Wil ik bijvoorbeeld een duel dat op het nippertje wordt beslist? Dan laat ik het programma verder zoeken. Het voert nieuwe simulaties uit en toont binnen twintig seconden de uitkomst die het dichtst bij mijn voorkeur ligt.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "short-circuit/takes.jpg", alt: { en: "Eight runs of the same simulation", nl: "Acht varianten van dezelfde simulatie" } },
          { src: "short-circuit/formats.jpg", alt: { en: "The simulation library", nl: "Bibliotheek met simulaties" } },
        ],
      },
    },
    {
      title: { en: "Editing a recorded simulation", nl: "Van experiment naar video" },
      text: {
        en: "The studio saves the motion of the objects in each run. I can move the camera, slow down a collision or add a replay without changing the outcome. The sound effects follow the action. For a seamless loop, I can blend the end of the video into the beginning.",
        nl: "Het programma slaat de bewegingen van alle voorwerpen op. Zo kan ik de camera verplaatsen, een botsing vertragen of een herhaling toevoegen zonder de uitkomst te veranderen. De geluidseffecten volgen de bewegingen in beeld. Voor een video die zich blijft herhalen, laat ik het einde naadloos overgaan in het begin.",
      },
    },
  ],
  role: [
    { en: "Concept, art direction and interface design", nl: "Concept bedacht en de visuele stijl en interface ontworpen" },
    { en: "Developed the simulator and video editor", nl: "Simulator en video-editor gebouwd" },
    { en: "Designed experiments and edited the resulting videos", nl: "Experimenten bedacht en de video’s gemonteerd" },
  ],
  skills: [
    { en: "3D graphics in the browser", nl: "3D-animaties maken voor de browser" },
    { en: "Repeatable physics simulations", nl: "Herhaalbare simulaties van beweging en botsingen bouwen" },
    { en: "Generated sound", nl: "Geluidseffecten genereren" },
    { en: "Building an editor for recorded simulations", nl: "Opgeslagen simulaties bewerken op een tijdlijn" },
  ],
  tools: ["Three.js", "Preact", "JavaScript", "CSS", "Node.js", "FFmpeg"],
  toolsNote: {
    en: "The simulation runs in JavaScript. Three.js draws the scenes and Preact powers the controls. A local Node.js server passes the frames and audio to FFmpeg for export.",
    nl: "De simulaties draaien in JavaScript. Ik gebruik Three.js voor de 3D-beelden en Preact voor de bediening. Bij het exporteren stuurt een lokale Node.js-server de beelden en het geluid naar FFmpeg.",
  },
  outcome: {
    title: { en: "Ready for a vertical feed", nl: "Klaar om te delen" },
    text: {
      en: "I can now go from one of 53 simulation formats to a vertical MP4 on my own computer. Before exporting, I can check where Shorts, TikTok or Reels will put their buttons and captions so the action stays visible.",
      nl: "Ik kan nu kiezen uit 53 soorten simulaties en het resultaat op mijn eigen computer als verticale video opslaan. Voor het exporteren kan ik zien waar YouTube Shorts, TikTok en Reels hun knoppen en tekst plaatsen. Zo weet ik of het belangrijkste moment goed in beeld blijft.",
    },
  },
};
