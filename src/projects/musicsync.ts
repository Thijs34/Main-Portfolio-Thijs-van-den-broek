import type { Project } from "./types";

export const musicsync: Project = {
  slug: "musicsync",
  cover: "musicsync/cover.png",
  name: "MusicSync",
  color: "#19e07a",
  summary: {
    en: "A personal tool for copying playlists between Spotify, YouTube Music and SoundCloud.",
    nl: "Met MusicSync zet je in een paar klikken je afspeellijsten over tussen Spotify, YouTube Music en SoundCloud.",
  },
  tagline: { en: "Copy a playlist to another service", nl: "Je afspeellijsten overzetten" },
  intro: {
    en: "A personal tool for transferring playlists between streaming platforms. Built because I use Spotify, YouTube Music, and SoundCloud and constantly had to rebuild the same playlists by hand.",
    nl: "Ik luister via Spotify, YouTube Music en SoundCloud. Ik was het zat om dezelfde afspeellijst drie keer samen te stellen, dus bouwde ik MusicSync.",
  },
  caption: {
    en: "The transfer flow working live across platforms.",
    nl: "Zo zet je een afspeellijst over van de ene muziekdienst naar de andere.",
  },
  video: {
    youtubeId: "ekm5upEG02E",
    poster: "musicsync/cover.png",
    title: { en: "MusicSync demo", nl: "Demonstratie van MusicSync" },
  },
  sections: [
    {
      title: { en: "Why I built it", nl: "Eén afspeellijst, drie accounts" },
      text: {
        en: "MusicSync started as a personal frustration. I use multiple streaming platforms depending on where I am or what I am doing, and keeping playlists aligned between them was always a chore. There was no clean tool that handled it well, so I built one. The app connects to your accounts, reads your playlists, and lets you transfer them across platforms in a few clicks. It currently supports Spotify, YouTube Music, and SoundCloud, with more platforms planned as the project grows.",
        nl: "Welke muziekdienst ik gebruik, hangt af van waar ik ben en wat ik doe. Voegde ik op Spotify een nummer toe, dan moest ik het op de andere platforms weer opzoeken. Met MusicSync koppel ik mijn accounts en kies ik welke afspeellijsten ik wil kopiëren.",
      },
    },
    {
      title: { en: "The transfer flow", nl: "Zo zet je muziek over" },
      text: {
        en: "Select the source platform, pick the playlist you want to transfer, choose the destination, and the app handles the rest. Tracks are matched by name and artist across platforms, and any that cannot be found automatically are flagged so you can resolve them manually.",
        nl: "Kies de muziekdienst waar je afspeellijst staat, selecteer een lijst en geef aan waar die naartoe moet. MusicSync zoekt elk nummer op aan de hand van de titel en de artiest. Ontbreekt er iets? Dan zie je meteen welke nummers je nog zelf moet opzoeken.",
      },
      gallery: {
        layout: "wide",
        items: [
          {
            src: "musicsync/select-platform.png",
            alt: { en: "Select platform", nl: "Muziekdienst kiezen" },
          },
          {
            src: "musicsync/choose-playlist.png",
            alt: { en: "Choose playlist", nl: "Afspeellijst bekijken" },
          },
          {
            src: "musicsync/transfer.png",
            alt: { en: "Ready to transfer", nl: "Van Spotify naar SoundCloud" },
          },
        ],
      },
    },
    {
      title: { en: "Supported and planned services", nl: "Welke diensten kun je koppelen?" },
      facts: [
        {
          value: "Spotify",
          label: { en: "Live", nl: "Beschikbaar" },
        },
        {
          value: "YouTube Music",
          label: { en: "Live", nl: "Beschikbaar" },
        },
        {
          value: "SoundCloud",
          label: { en: "Live", nl: "Beschikbaar" },
        },
        {
          value: "Apple Music",
          label: { en: "Planned", nl: "Gepland" },
        },
        {
          value: "Tidal",
          label: { en: "Planned", nl: "Gepland" },
        },
      ],
    },
  ],
  role: [
    {
      en: "Designed and built the full application from scratch",
      nl: "MusicSync zelf ontworpen en gebouwd",
    },
    {
      en: "Integrated the Spotify, YouTube Music, and SoundCloud APIs",
      nl: "De API’s van Spotify, YouTube Music en SoundCloud gekoppeld",
    },
    {
      en: "Designed the UI in Figma with a focus on simplicity",
      nl: "Een eenvoudige interface ontworpen in Figma",
    },
    {
      en: "Ongoing development: matching logic, error handling, new platforms",
      nl: "Zoekfunctie en foutafhandeling verbeterd",
    },
  ],
  skills: [
    {
      en: "Third-party API integration and OAuth flows",
      nl: "Externe API’s koppelen en toegang regelen met OAuth",
    },
    {
      en: "Frontend development with React and Tailwind CSS",
      nl: "Interfaces bouwen met React en Tailwind CSS",
    },
    {
      en: "UX design for a multi-step transfer workflow",
      nl: "Het overzetten van muziek in eenvoudige stappen opdelen",
    },
  ],
  tools: ["React", "Tailwind CSS", "CSS", "JavaScript", "Figma"],
  toolsNote: {
    en: "Built with React and Tailwind CSS for the frontend, with vanilla JavaScript handling the platform API integrations. Designed in Figma before development to keep the interface clean and focused.",
    nl: "Ik werkte het ontwerp eerst uit in Figma. Voor de interface gebruikte ik React en Tailwind CSS. De koppelingen met de muziekdiensten schreef ik in JavaScript.",
  },
  outcome: {
    title: { en: "Work in progress", nl: "Wat ik nog wil toevoegen" },
    text: {
      en: "MusicSync is an ongoing personal project. The core transfer flow works across the three supported platforms and the foundation is solid. Next up is improving track-matching accuracy and adding Apple Music and Tidal support.",
      nl: "Je kunt nu afspeellijsten overzetten tussen Spotify, YouTube Music en SoundCloud. Ik verfijn de zoekfunctie zodat MusicSync vaker het juiste nummer vindt. Ook wil ik Apple Music en Tidal toevoegen.",
    },
  },
};
