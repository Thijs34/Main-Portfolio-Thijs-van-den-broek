import type { Project } from "./types";

export const horecarePlanning: Project = {
  slug: "horecare-planning",
  cover: "horecare-planning/cover.jpg",
  film: "horecare-planning/film.mp4",
  name: "Horecare Planning",
  color: "#ffcf8a",
  summary: {
    en: "A scheduling and timekeeping module for Horecare. Managers plan shifts, compare contract hours with hours worked and check the figures before payroll.",
    nl: "Voor Horecare bouwde ik een module voor roosters en urenregistratie. Managers plannen diensten en controleren de gewerkte uren voor de loonadministratie.",
  },
  tagline: { en: "From staff schedules to payroll", nl: "Van weekrooster tot loonadministratie" },
  intro: {
    en: "Horecare handles payroll for hospitality businesses. My module brings the schedule, contract hours and hours worked together so managers can check discrepancies before exporting the figures.",
    nl: "Horecare verzorgt de loonadministratie voor horecabedrijven. Met mijn module vergelijken managers de contracturen van medewerkers met de geplande en gewerkte uren. Verschillen kunnen ze vóór de loonverwerking controleren.",
  },
  caption: {
    en: "Planning a week and moving a shift. The restaurant and the names are made up.",
    nl: "Een dienst verplaatsen in het weekrooster. Het restaurant en de namen in de demo zijn verzonnen.",
  },
  facts: [
    { value: "2", label: { en: "Views for managers and employees", nl: "Omgevingen voor managers en medewerkers" } },
    { value: "NL + EN", label: { en: "Languages", nl: "Talen" } },
  ],
  sections: [
    {
      title: { en: "It started with conversations", nl: "Wat heeft het team nodig?" },
      text: {
        en: "Before anything was drawn, I talked to people who make rosters and people who work by them. That gave a clear list of what the first version had to do, what would be nice, and what could wait.",
        nl: "Voordat ik de eerste schets maakte, sprak ik met de mensen die de roosters opstellen en de medewerkers die ermee werken. Zo kon ik bepalen welke functies vanaf dag één nodig waren en welke tot een volgende versie konden wachten.",
      },
    },
    {
      title: { en: "Planning a week", nl: "Een weekrooster maken" },
      text: {
        en: "Managers can move, copy and extend shifts in a draft schedule. They can check availability and compare estimated labour costs with the budget. Employees see the changes once the manager publishes the schedule.",
        nl: "Managers kunnen diensten in een conceptrooster verplaatsen, kopiëren en verlengen. Ze zien wie beschikbaar is en of de verwachte personeelskosten binnen het budget passen. Medewerkers zien de wijzigingen zodra de manager het rooster publiceert.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "horecare-planning/cover.jpg", alt: { en: "The week per department", nl: "Weekrooster per afdeling" } },
          { src: "horecare-planning/day.jpg", alt: { en: "The day per employee", nl: "Dagrooster per medewerker" } },
        ],
      },
    },
    {
      title: { en: "The roster in your pocket", nl: "Je rooster op zak" },
      text: {
        en: "Employees can check their shifts, update their availability, swap shifts, request leave and report their hours from a phone. A manager who also works shifts can use the same account for both parts of the web app.",
        nl: "Op hun telefoon kunnen medewerkers hun rooster bekijken, hun beschikbaarheid doorgeven, diensten ruilen, verlof aanvragen en gewerkte uren doorgeven. Managers die zelf meewerken, gebruiken voor beide onderdelen van de webapp hetzelfde account.",
      },
      gallery: {
        layout: "phone",
        items: [
          { src: "horecare-planning/phone-team.jpg", alt: { en: "The team app", nl: "Mijn diensten" } },
          { src: "horecare-planning/phone-planner.jpg", alt: { en: "Planning on the phone", nl: "Een dienst inplannen" } },
        ],
      },
    },
  ],
  role: [
    { en: "Interviews and choosing what goes first", nl: "Medewerkers geïnterviewd en prioriteiten bepaald" },
    { en: "Designed the planner and employee views", nl: "Planningsomgeving en medewerkersportaal ontworpen" },
    { en: "Development of frontend and backend", nl: "Frontend en backend gebouwd" },
    { en: "Testing and preparing for release", nl: "Webapp getest en de ingebruikname voorbereid" },
  ],
  skills: [
    { en: "User research turned into priorities", nl: "Op basis van interviews bepalen welke functies voorrang krijgen" },
    { en: "Dense information that stays readable", nl: "Uitgebreide roosters overzichtelijk weergeven" },
    { en: "Drag and drop on desktop and phone", nl: "Diensten versleepbaar maken op computer en telefoon" },
    { en: "Automatic testing of the whole flow", nl: "Het hele planningsproces automatisch testen" },
  ],
  tools: ["React", "TypeScript", "Vite", "CSS", "PHP", "Laravel", "MySQL", "Playwright"],
  toolsNote: {
    en: "I built the web app in React and TypeScript and the API in Laravel with MySQL. I use Playwright to test how the different parts of the app work together.",
    nl: "Ik bouwde de webapp met React en TypeScript en de API met Laravel en MySQL. Met Playwright test ik hoe de verschillende onderdelen van de app samenwerken.",
  },
  outcome: {
    title: { en: "Preparing for launch", nl: "Voorbereiding op de lancering" },
    text: {
      en: "In the first working version, managers can publish schedules, review reported hours and export the data for payroll. The next steps include checking the payroll calculations with Horecare and testing both views on phones.",
      nl: "In de eerste werkende versie kunnen managers roosters publiceren, opgegeven uren controleren en gegevens voor de loonadministratie exporteren. Voor de lancering staan onder meer controles van de berekeningen met Horecare en tests op verschillende telefoons gepland.",
    },
  },
};
