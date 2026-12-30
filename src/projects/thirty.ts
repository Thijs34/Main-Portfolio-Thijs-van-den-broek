import type { Project } from "./types";

export const thirty: Project = {
  slug: "thirty",
  cover: "thirty/cover.jpg",
  name: "Thirty!",
  color: "#ffc61a",
  summary: {
    en: "A party game for two to six teams on one phone. Describe the words on screen while your teammates race the clock.",
    nl: "Een gezelschapsspel voor twee tot zes teams op één telefoon. Jij omschrijft de woorden op het scherm en je teamgenoten proberen ze op tijd te raden.",
  },
  tagline: { en: "Half a minute of beautiful chaos", nl: "Een halve minuut chaos" },
  intro: {
    en: "By default, you have thirty seconds to describe five words without saying them. Tap each word your team guesses or skip it and move on. Then pass the phone to the next team.",
    nl: "Standaard heb je dertig seconden om vijf woorden te omschrijven zonder ze te noemen. Tik een woord aan als je team het raadt of sla het over. Daarna geef je de telefoon door aan het volgende team.",
  },
  caption: {
    en: "Drawn by hand, or at least it looks that way.",
    nl: "Het lijkt wel met waskrijt getekend.",
  },
  facts: [
    { value: "30", label: { en: "Seconds by default", nl: "Seconden per beurt (standaard)" } },
    { value: "5", label: { en: "Words by default", nl: "Woorden per beurt (standaard)" } },
    { value: "1", label: { en: "Phone", nl: "Telefoon" } },
  ],
  sections: [
    {
      title: { en: "Pass the phone", nl: "Geef de telefoon door" },
      text: {
        en: "Choose team names and categories, then hand the phone to the first clue-giver. The clock, words and score are large enough to read at a glance. The app adds up the points and keeps track of whose turn it is.",
        nl: "Kies de teamnamen en categorieën en geef de telefoon aan de eerste speler. De tijd, de woorden en de score staan groot in beeld. De app telt de punten op en houdt bij welk team aan de beurt is.",
      },
      gallery: {
        layout: "phone",
        items: [
          { src: "thirty/home.jpg", alt: { en: "Start", nl: "Het startscherm" } },
          { src: "thirty/teams.jpg", alt: { en: "Who's playing?", nl: "Teams en spelregels kiezen" } },
          { src: "thirty/ready.jpg", alt: { en: "Pass the phone", nl: "Geef de telefoon door" } },
          { src: "thirty/round.jpg", alt: { en: "Three down, two to go", nl: "Drie geraden, nog twee te gaan" } },
        ],
      },
    },
    {
      title: { en: "Crayons in code", nl: "Tekenen met code" },
      text: {
        en: "Most party games shout in neon. Thirty! looks like something you drew yourself on a rainy afternoon. Every button, frame and underline is a wobbly line with real crayon texture, drawn by code, so it stays sharp on every screen.",
        nl: "Ik wilde dat Thirty! eruitzag als een tekening die je op een regenachtige middag aan de keukentafel maakt. Met code bootste ik de korrel en de wiebelige lijnen van waskrijt na. Zo zien de knoppen, randen en strepen eruit alsof ze met de hand zijn getekend en blijven ze op elk scherm scherp.",
      },
    },
  ],
  role: [
    { en: "Game idea and rules", nl: "Spel bedacht en spelregels uitgewerkt" },
    { en: "Hand-drawn style and all screens", nl: "Tekenstijl uitgewerkt en alle schermen ontworpen" },
    { en: "Developed the app", nl: "App ontwikkeld" },
  ],
  skills: [
    { en: "A visual style that is built from code", nl: "Met code de structuur van waskrijt nabootsen" },
    { en: "Interfaces for loud rooms", nl: "Schermen ontwerpen die je in één oogopslag begrijpt" },
    { en: "One app for Android and iOS", nl: "Eén app bouwen voor Android en iOS" },
  ],
  tools: ["React Native", "Expo", "TypeScript"],
  toolsNote: {
    en: "I built Thirty! with React Native and Expo. You can play offline. Premium players can create their own categories and save them on the phone.",
    nl: "Ik bouwde Thirty! met React Native en Expo. Je kunt offline spelen. Met de premiumversie kun je ook zelf categorieën maken en op je telefoon bewaren.",
  },
  outcome: {
    title: { en: "Your own rules", nl: "Je eigen spelregels" },
    text: {
      en: "You can adjust the timer and the number of words, play to a target score or choose a set number of rounds. The game finishes the round so every team gets the same number of turns.",
      nl: "Je kunt de tijd en het aantal woorden per beurt aanpassen. Speel tot een afgesproken score of kies een vast aantal rondes. De app laat de laatste ronde uitspelen, zodat alle teams even vaak aan de beurt komen.",
    },
  },
};
