import type { Project } from "./types";

export const proveIt: Project = {
  slug: "prove-it",
  cover: "prove-it/cover.jpg",
  name: "Prove It!",
  color: "#a63bff",
  summary: {
    en: "A bluffing game for one phone. Bid on how many answers you can give in a category. If someone calls your bluff, prove it before time runs out.",
    nl: "Hoeveel automerken kun je opnoemen? Bied hoger dan je vrienden of roep ‘bluf’. Wie het laatste bod heeft gedaan, moet het binnen de tijd waarmaken.",
  },
  tagline: { en: "Bid, bluff, prove it", nl: "Bieden, bluffen en bewijzen" },
  intro: {
    en: "“I can name six car brands.” “I can name ten.” “Prove it!” Play on one phone and count the answers yourselves or let the app listen along.",
    nl: "‘Ik kan zes automerken noemen.’ ‘Ik wel tien.’ ‘Bewijs het maar!’ Je speelt samen op één telefoon. Je kunt zelf tellen of de app laten meeluisteren.",
  },
  caption: {
    en: "The key art of the game.",
    nl: "Twee spelers tegenover elkaar, met het logo van Prove It! in het midden.",
  },
  facts: [
    { value: "508", label: { en: "Categories, including 204 free", nl: "Categorieën, waarvan 204 gratis" } },
    { value: { en: "55,000+", nl: "55.000+" }, label: { en: "Answers it knows", nl: "Antwoorden in de app" } },
    { value: "NL + EN", label: { en: "Languages", nl: "Talen" } },
  ],
  sections: [
    {
      title: { en: "How a round goes", nl: "Zo speel je een ronde" },
      text: {
        en: "The tutorial explains the game with Mike and Peter, who are both a little too sure of themselves.",
        nl: "In de speluitleg laten Mike en Peter zien hoe het bieden werkt. Ze zijn allebei nét iets te zeker van hun zaak.",
      },
      gallery: {
        layout: "panel",
        items: [
          { src: "prove-it/story-bid.jpg", alt: { en: "Mike makes a bid", nl: "Mike biedt vier" } },
          { src: "prove-it/story-raise.jpg", alt: { en: "Peter goes higher", nl: "Peter verhoogt naar zes" } },
          { src: "prove-it/story-doubt.jpg", alt: { en: "Can he really?", nl: "Weet Peter er echt zes?" } },
          { src: "prove-it/story-bluff.jpg", alt: { en: "Bluff!", nl: "Mike roept ‘Bluf!’" } },
        ],
      },
    },
    {
      title: { en: "Two ways to keep score", nl: "Zelf tellen of laten meetellen" },
      text: {
        en: "With speech recognition on, the app checks spoken answers against its Dutch and English lists and flags duplicates. You can review the result and correct the count after the round. If you prefer to play without the microphone, enter the score yourselves.",
        nl: "Zet je spraakherkenning aan, dan vergelijkt de app je antwoorden met de Nederlandse en Engelse woordenlijsten. Dubbele antwoorden tellen maar één keer mee. Na de ronde kunnen jullie de telling controleren en aanpassen. Speel je liever zonder microfoon? Dan vul je de score zelf in.",
      },
      gallery: {
        layout: "phone",
        items: [
          { src: "prove-it/category.jpg", alt: { en: "The category", nl: "Categorie ‘Make-upmerken’" } },
          { src: "prove-it/challenge.jpg", alt: { en: "The challenge", nl: "Vijf merken in één minuut" } },
          { src: "prove-it/timer.jpg", alt: { en: "Talking against the clock", nl: "De klok loopt" } },
          { src: "prove-it/result.jpg", alt: { en: "The verdict", nl: "Samen de score controleren" } },
        ],
      },
    },
  ],
  role: [
    { en: "Game idea and rules", nl: "Spel bedacht en spelregels uitgewerkt" },
    { en: "Design of the app and the store images", nl: "App en afbeeldingen voor Google Play ontworpen" },
    { en: "Developed the app", nl: "App ontwikkeld" },
    { en: "Preparing the release on Google Play", nl: "Publicatie op Google Play voorbereid" },
  ],
  skills: [
    { en: "Live speech recognition in two languages", nl: "Gesproken antwoorden direct herkennen in twee talen" },
    { en: "Large lists that are searched instantly", nl: "Grote lijsten met antwoorden snel doorzoeken" },
    { en: "Ads, purchases and privacy rules", nl: "Advertenties en aankopen inbouwen met aandacht voor privacy" },
  ],
  tools: ["React Native", "Expo", "TypeScript"],
  toolsNote: {
    en: "I built Prove It! with React Native and Expo. The categories and accepted answers are stored in the app, including alternative names and spellings.",
    nl: "Ik bouwde Prove It! met React Native en Expo. De categorieën en antwoorden staan in de app, inclusief alternatieve namen en spellingen.",
  },
  outcome: {
    title: { en: "Points or lives", nl: "Punten of levens" },
    text: {
      en: "The group can play for points or with a set number of lives, and choose the time limit. The game keeps track of the score and saves player profiles on the phone.",
      nl: "Je kunt om punten spelen of met een vast aantal levens. Jullie kiezen zelf hoeveel tijd je per beurt krijgt. De app houdt de stand bij en bewaart de spelersprofielen op de telefoon.",
    },
  },
};
