import type { Project } from "./types";

export const innobeweeglab: Project = {
  slug: "innobeweeglab",
  cover: "innobeweeglab/cover.png",
  name: "InnoBeweegLab",
  color: "#ff8a1f",
  summary: {
    en: "A fieldwork app for InnoBeweegLab. Researchers record individual and group observations on site and project managers can export the results to Excel.",
    nl: "Met deze webapp leggen onderzoekers van InnoBeweegLab vast hoe mensen de openbare ruimte gebruiken. Projectleiders kunnen de resultaten direct naar Excel exporteren.",
  },
  tagline: { en: "Observation tool for fieldwork", nl: "Veldonderzoek zonder papier" },
  intro: {
    en: "I built a web app for InnoBeweegLab to replace paper forms. Researchers use it to record how visitors use parks, playgrounds and sports facilities.",
    nl: "Voor InnoBeweegLab verving ik de papieren formulieren door een webapp. Onderzoekers leggen ter plekke vast hoeveel mensen er in een park of speeltuin zijn en welke voorzieningen ze gebruiken.",
  },
  caption: {
    en: "Promo clip showcasing the observation tool in action.",
    nl: "Zo gebruiken onderzoekers de app tijdens het veldwerk.",
  },
  facts: [
    {
      value: { en: "Live", nl: "In gebruik" },
      label: { en: "in production", nl: "bij InnoBeweegLab" },
    },
    {
      value: "2",
      label: { en: "user types", nl: "gebruikersrollen" },
    },
    {
      value: "0",
      label: { en: "paper forms", nl: "papieren formulieren" },
    },
  ],
  video: {
    youtubeId: "OjFUQKNWjEs",
    title: { en: "InnoBeweegLab promo", nl: "De veldwerkapp van InnoBeweegLab" },
  },
  sections: [
    {
      title: { en: "From paper forms to live data", nl: "Van papier naar Excel" },
      text: {
        en: "InnoBeweegLab researches how people use public spaces (parks, playgrounds, sports parks) and shares those insights with municipalities to improve local facilities. When I joined the project, observers were writing everything down on paper during fieldwork and re-entering it all into Excel afterwards. Data was entered twice, mistakes were caught too late, and analysis could only start once fieldwork was completely finished. The goal was to build a digital observation tool that would fit into that fieldwork context: quick to use, readable in sunlight, and reliable on any device. On top of the core app, I also developed early concepts for involving the community more directly, an extension the client was open to exploring.",
        nl: "InnoBeweegLab onderzoekt hoe mensen parken, speeltuinen en sportvelden gebruiken. Met die informatie kunnen gemeenten de voorzieningen verbeteren. Onderzoekers schreven hun waarnemingen eerst op papier en typten alles later over in Excel. Pas dan kwamen fouten aan het licht. Ik wilde dat ze de gegevens ter plekke konden invoeren en controleren.",
      },
    },
    {
      title: { en: "Built for the field", nl: "Leesbaar in de zon" },
      text: {
        en: "Researchers select a project and record observations for one person or a group. Each project has its own fields. Large buttons and short labels make it easier to work outside, and observers can save a draft and finish it later.",
        nl: "Onderzoekers kiezen een project en leggen vast wat ze bij één persoon of een groep zien. Elk project heeft een eigen formulier. Grote knoppen en korte teksten maken het makkelijker om buiten te werken. Onderzoekers kunnen een observatie tussentijds bewaren en later aanvullen.",
      },
      gallery: {
        layout: "mockup",
        items: [
          {
            src: "innobeweeglab/observation-group.png",
            alt: { en: "Group observation", nl: "Een groep observeren" },
          },
          {
            src: "innobeweeglab/observation-individual.png",
            alt: { en: "Individual observation", nl: "Eén bezoeker observeren" },
          },
          {
            src: "innobeweeglab/map.png",
            alt: { en: "Location map", nl: "De locatie op de kaart" },
          },
        ],
      },
    },
    {
      title: { en: "Managing a field study", nl: "Een onderzoek beheren" },
      text: {
        en: "Administrators create projects, assign observers and choose which fields to include. They can view locations on a map, review observations as they come in and export the results to Excel.",
        nl: "Beheerders maken projecten aan, wijzen onderzoekers toe en bepalen welke velden op het formulier staan. Ze kunnen de locaties op een kaart bekijken, binnenkomende waarnemingen volgen en de resultaten naar Excel exporteren.",
      },
      gallery: {
        layout: "mockup",
        items: [
          {
            src: "innobeweeglab/admin-main.png",
            alt: { en: "Admin dashboard", nl: "Projecten beheren" },
          },
          {
            src: "innobeweeglab/admin-data.png",
            alt: { en: "Data overview", nl: "Waarnemingen bekijken" },
          },
          {
            src: "innobeweeglab/admin-edit-project.png",
            alt: { en: "Edit project", nl: "Een project aanpassen" },
          },
        ],
      },
    },
    {
      title: { en: "Every screen, every feature", nl: "Van project tot resultaat" },
      text: {
        en: "A complete run-through of both the observer app and the admin panel, from setting up a project to recording observations and viewing the collected data.",
        nl: "In de video zie je hoe een beheerder een project opzet, hoe een onderzoeker waarnemingen invoert en waar de resultaten terechtkomen.",
      },
      video: {
        youtubeId: "IUqY6SqDL2c",
        poster: "innobeweeglab/cover.png",
        title: { en: "Full walkthrough", nl: "Demonstratie van de app en het beheerpaneel" },
      },
    },
  ],
  role: [
    {
      en: "UX research: user interviews, persona development, and context analysis",
      nl: "Onderzoekers geïnterviewd, hun werkwijze onderzocht en persona’s opgesteld",
    },
    {
      en: "Designed the full observer and admin interface in Figma",
      nl: "Schermen voor onderzoekers en beheerders ontworpen in Figma",
    },
    {
      en: "Developed the complete web application front to back",
      nl: "De volledige webapp gebouwd",
    },
    {
      en: "Deployed and configured the system at InnoBeweegLab",
      nl: "De app ingericht en opgeleverd bij InnoBeweegLab",
    },
    {
      en: "Produced early community-involvement concepts as a follow-up layer",
      nl: "Ideeën uitgewerkt om buurtbewoners bij het onderzoek te betrekken",
    },
  ],
  skills: [
    {
      en: "Outdoor-first UX design (sunlight, time pressure, varying devices)",
      nl: "Ontwerpen voor gebruik in fel zonlicht en onder tijdsdruk",
    },
    {
      en: "User research and stakeholder alignment",
      nl: "Gebruikerswensen in kaart brengen en afstemmen met de opdrachtgever",
    },
    { en: "Full-stack web development", nl: "Frontend en backend van een webapp ontwikkelen" },
    {
      en: "Data usefulness analysis: separating signal from noise in existing reports",
      nl: "Uit bestaande rapporten afleiden welke gegevens onderzoekers nodig hebben",
    },
  ],
  tools: ["Flutter", "Firebase", "Figma", "GitLab"],
  toolsNote: {
    en: "I designed the screens in Figma and built the web app with Flutter. Firebase Authentication handles sign-in and Cloud Firestore keeps the observations in sync. The map uses Google Maps.",
    nl: "Ik ontwierp de schermen in Figma en bouwde de webapp met Flutter. Gebruikers loggen in via Firebase Authentication. Cloud Firestore houdt de waarnemingen op alle apparaten bij en Google Maps toont de onderzoekslocaties.",
  },
  outcome: {
    title: {
      en: "From paper to a working app",
      nl: "Van papieren formulier naar webapp",
    },
    text: {
      en: "InnoBeweegLab put the app into use after delivery. Researchers can enter their observations once, on site, and project managers can export the results without retyping the original forms.",
      nl: "InnoBeweegLab nam de app na oplevering in gebruik. Onderzoekers hoeven hun waarnemingen nog maar één keer in te voeren. Projectleiders kunnen de gegevens in Excel bekijken zonder eerst papieren formulieren over te typen.",
    },
  },
};
