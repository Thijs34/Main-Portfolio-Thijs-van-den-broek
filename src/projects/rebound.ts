import type { Project } from "./types";

export const rebound: Project = {
  slug: "rebound",
  cover: "rebound/cover.jpg",
  film: "rebound/film.mp4",
  name: "Rebound",
  color: "#ff2f8e",
  summary: {
    en: "A team dodgeball game on Roblox with eleven arenas. Time your catches and pass to teammates to power up your next throw.",
    nl: "Een trefbalgame op Roblox met elf arena’s. Door goed te vangen en samen te spelen, kun je de bal steeds harder teruggooien.",
  },
  tagline: { en: "All-out team dodgeball", nl: "Trefbal in de hoogste versnelling" },
  intro: {
    en: "Curve a throw around a corner, lob it over an opponent or fake a shot to draw out an early catch. Rebound brings team dodgeball to Roblox with special balls and moving obstacles.",
    nl: "Gooi de bal met effect om een hoek, speel hem met een boog over je tegenstander of lok met een schijnworp een te vroege vangpoging uit. In Rebound speel je trefbal met speciale ballen en bewegende obstakels.",
  },
  caption: {
    en: "Moments from the trailer, recorded in the game.",
    nl: "Fragmenten uit de trailer, opgenomen in de game.",
  },
  facts: [
    { value: "2v2 · 3v3 · 4v4", label: { en: "Tested team sizes", nl: "Geteste teamgroottes" } },
    { value: "11", label: { en: "Arenas", nl: "Arena’s" } },
  ],
  sections: [
    {
      title: { en: "The trailer", nl: "De trailer" },
      text: {
        en: "One minute of Rebound, with the sound on.",
        nl: "Zo ziet een minuut Rebound eruit. Zet vooral je geluid aan.",
      },
      video: {
        film: "rebound/trailer.mp4",
        poster: "rebound/team-blue.jpg",
        title: { en: "Rebound trailer", nl: "Trailer van Rebound" },
      },
    },
    {
      title: { en: "Catch it, or fly", nl: "Vangen of vliegen" },
      text: {
        en: "Passing to a teammate or timing a catch well can charge the next throw. That charge wears off, so the team has to decide quickly whether to pass again or take the shot. I tested matches with two, three and four players per team.",
        nl: "Met een pass naar een teamgenoot of een goed getimede vangbal bouw je extra werpkracht op. Die verdwijnt na een tijdje. Speel je nog een keer over of gooi je meteen op je tegenstander? Ik testte wedstrijden met twee, drie en vier spelers per team.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "rebound/catch.jpg", alt: { en: "A catch at the pier", nl: "Een vangbal op de pier" } },
          { src: "rebound/cage-match.jpg", alt: { en: "An oversized ball", nl: "Een reusachtige trefbal" } },
        ],
      },
    },
    {
      title: { en: "Eleven arenas", nl: "Elf arena’s" },
      text: {
        en: "Every map has its own theme and its own surprises. A wrecking ball swings through the building site, the toy room is full of railway crossings, and in the brick world you fight among the clouds.",
        nl: "Op de bouwplaats ontwijk je een slingerende sloopkogel. In de speelkamer kom je overal spoorwegovergangen tegen en in de blokkenwereld speel je hoog tussen de wolken.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "rebound/swing-shift.jpg", alt: { en: "Swing Shift", nl: "Swing Shift" } },
          { src: "rebound/throwback.jpg", alt: { en: "Throwback", nl: "Throwback" } },
          { src: "rebound/off-the-rails.jpg", alt: { en: "Off the Rails", nl: "Off the Rails" } },
          { src: "rebound/glide.jpg", alt: { en: "High above the city", nl: "Hoog boven de stad" } },
        ],
      },
    },
  ],
  role: [
    { en: "Game design: rules, balls, maps and pace", nl: "Spelregels, balsoorten, werelden en speltempo uitgewerkt" },
    { en: "Developed the game in Roblox Studio", nl: "Game gebouwd in Roblox Studio" },
    { en: "Visual style, animation and interface", nl: "Visuele stijl, animaties en interface ontworpen" },
    { en: "Made the trailer", nl: "Trailer gemaakt" },
  ],
  skills: [
    { en: "Multiplayer gameplay that feels fair", nl: "Een eerlijk spelverloop voor beide teams ontwerpen" },
    { en: "Computer players with their own tactics", nl: "Bots met eigen tactieken programmeren" },
    { en: "Animation made by code", nl: "Animaties programmeren" },
    { en: "Level design", nl: "Levels ontwerpen" },
  ],
  tools: ["Roblox Studio", "Luau"],
  toolsNote: {
    en: "I wrote the game in Luau and built automated checks for the rules. Bots can fill open spots, including when a player leaves during a match.",
    nl: "Ik schreef de game in Luau en maakte automatische tests voor de spelregels. Bots kunnen lege plekken in een team opvullen, ook als iemand tijdens een wedstrijd vertrekt.",
  },
  outcome: {
    title: { en: "In development", nl: "In ontwikkeling" },
    text: {
      en: "Matches, training, the Hideout and the shop are in place. I’m testing how the game plays with multiple players and across different devices.",
      nl: "De wedstrijden, de training, de lobby en de winkel zijn klaar. Ik test nu hoe de game speelt met meerdere spelers en op verschillende apparaten.",
    },
  },
};
