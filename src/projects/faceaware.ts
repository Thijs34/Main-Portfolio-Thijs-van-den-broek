import type { Project } from "./types";

export const faceaware: Project = {
  slug: "faceaware",
  cover: "faceaware/cover.png",
  name: "FaceAware",
  color: "#ff2a1f",
  summary: {
    en: "At Night of the Nerds, visitors scanned their faces on a website and later saw themselves in a fictional news clip in VR.",
    nl: "Eerst scan je je gezicht op een website. Even later zie je jezelf in een verzonnen nieuwsbericht in VR. Zo maakten we de risico’s van deepfakes zichtbaar op Night of the Nerds.",
  },
  tagline: { en: "Exploring deepfakes in VR", nl: "Je eigen gezicht in een deepfake" },
  intro: {
    en: "Our team built a web and VR installation for Night of the Nerds in Eindhoven. We wanted visitors to see what can happen when someone reuses a scan of their face.",
    nl: "Voor Night of the Nerds in Eindhoven maakten we een interactieve installatie. Bezoekers ontdekten wat er kan gebeuren als iemand een scan van hun gezicht voor iets anders gebruikt.",
  },
  caption: {
    en: "Clip from the live trailer captured during Night of the Nerds.",
    nl: "Beelden van FaceAware tijdens Night of the Nerds in Eindhoven.",
  },
  video: {
    youtubeId: "PSMM_yQ7abI",
    poster: "faceaware/cover.png",
    title: { en: "FaceAware trailer", nl: "Trailer van FaceAware" },
  },
  sections: [
    {
      title: {
        en: "Immersive literacy for Night of the Nerds",
        nl: "Waar geef je toestemming voor?",
      },
      text: {
        en: 'FaceAware is an interactive learning experience created by a team of six for the Night of the Nerds festival in Eindhoven. The experience begins on the web, where visitors fill in basic personal details, accept a vague user agreement, and scan their face just as they would on a normal website. It then continues in VR, where teens watch a fictional "data hijack" unfold and see their own face appear inside deepfake scenes in a stylized control room. Our goal was to show how easily personal data and facial recognition can be misused, and to help teachers start meaningful conversations about digital safety. Within the team, I designed the overall experience, wrote the narrative, and developed the face-scan web flow as well as the interactive elements inside the VR environment.',
        nl: "Voor je het weet, heb je online de voorwaarden geaccepteerd. Maar wat mag een website vervolgens met een scan van je gezicht doen? Met een team van zes maakten we FaceAware om jongeren en docenten daarover in gesprek te laten gaan. Ik schreef het verhaal, bouwde de gezichtsscan en ontwierp de overstap van de website naar VR.",
      },
    },
    {
      title: { en: "From web onboarding to VR agency", nl: "Van gezichtsscan tot nepnieuws" },
      text: {
        en: 'Visitors begin on the website, where they enter a few personal details, accept a vague user agreement, and scan their face. After this setup, they put on the VR headset and see how their data has been "hijacked." Inside a stylized control room, they watch deepfake clips created from their own likeness and interact with the scene to understand how quickly identity can be manipulated when consent is ignored.',
        nl: "Op de website vul je een paar gegevens in, accepteer je de nogal vage voorwaarden en scan je je gezicht. Zodra je de VR-bril opzet, sta je in een virtuele controlekamer. Op een van de schermen zie je wat er met je gegevens is gebeurd. Je speelt ineens de hoofdrol in een verzonnen nieuwsbericht.",
      },
      gallery: {
        layout: "wide",
        items: [
          {
            src: "faceaware/cover.png",
            alt: { en: "Web onboarding", nl: "Gezichtsscan via de webcam" },
          },
          {
            src: "faceaware/vr-environment.png",
            alt: { en: "VR environment", nl: "De virtuele controlekamer" },
          },
          {
            src: "faceaware/deepfake-reveal.png",
            alt: { en: "Deepfake reveal", nl: "De deepfake in het nieuws" },
          },
        ],
      },
    },
    {
      title: { en: "Full end-to-end walkthrough", nl: "Kijk mee met een bezoeker" },
      text: {
        en: "This video shows the full experience from start to finish, including the web onboarding, the transition into VR, and the final reveal of how the deepfake is used inside the environment.",
        nl: "In deze video volg je alle stappen, van het invullen van je gegevens op de website tot het moment waarop je de deepfake ziet.",
      },
      video: {
        youtubeId: "hMK0f0T0WjY",
        title: { en: "Full walkthrough", nl: "Demonstratie van FaceAware" },
      },
    },
    {
      title: {
        en: "Dozens of students stepped into FaceAware",
        nl: "Op de festivalvloer",
      },
      text: {
        en: "Presented at Night of the Nerds in Eindhoven, experienced by dozens of students.",
        nl: "Tijdens Night of the Nerds probeerden tientallen jongeren FaceAware uit. Ik hielp ze op weg bij onze stand.",
      },
      gallery: {
        layout: "wide",
        items: [
          {
            src: "faceaware/event-visitor.jpeg",
            alt: { en: "A visitor trying FaceAware", nl: "Een bezoeker probeert FaceAware uit" },
          },
          {
            src: "faceaware/event-entrance.jpeg",
            alt: { en: "The sign at the entrance", nl: "De ingang van het festival" },
          },
          {
            src: "faceaware/event-booth.jpeg",
            alt: { en: "Visitors at the booth", nl: "Bezoekers bij de stand" },
          },
          {
            src: "faceaware/event-guiding.jpeg",
            alt: { en: "Guiding visitors", nl: "Uitleg bij de stand" },
          },
        ],
      },
    },
  ],
  role: [
    {
      en: "Experience designer for the blended web-to-VR journey",
      nl: "Verhaal geschreven en de overstap van de website naar VR ontworpen",
    },
    {
      en: "Developed the face-scan onboarding flow",
      nl: "Gezichtsscan op de website gebouwd",
    },
    {
      en: "Built interactive elements inside the VR environment",
      nl: "Interactieve onderdelen van de VR-omgeving ontwikkeld",
    },
    {
      en: "Helped run and guide visitors during the live event",
      nl: "Bezoekers begeleid tijdens het festival",
    },
  ],
  skills: [
    { en: "Narrative UX & onboarding design", nl: "Een interactief verhaal opbouwen" },
    { en: "Prototyping the transition from a website to VR", nl: "De overgang van een website naar VR uitproberen" },
    {
      en: "Interaction design for immersive experiences",
      nl: "Interacties voor VR ontwerpen",
    },
  ],
  tools: ["HTML", "CSS", "JavaScript", "Node.js", "Figma", "WebXR"],
  toolsNote: {
    en: "The website uses HTML, CSS and JavaScript for the webcam step. A Node.js server handles the images for the deepfake. We prototyped the control room in Figma and built the interactive VR environment with WebXR.",
    nl: "Voor de gezichtsscan via de webcam gebruikten we HTML, CSS en JavaScript. Een Node.js-server verwerkte de beelden voor de deepfake. We maakten eerst een prototype van de controlekamer in Figma en bouwden de interactieve VR-omgeving met WebXR.",
  },
  outcome: {
    title: { en: "What students took away", nl: "Het gesprek na de scan" },
    text: {
      en: "The interactive format made the topic feel real. Students were surprised when their scanned face appeared in completely fabricated scenes, and many immediately started talking about consent, deepfakes, and digital footprints. Several teachers asked for our debrief materials so they could continue the discussion back at school. I also walked away with useful insights for the next version, including the need for clearer language around data consent and better accessibility guidance.",
      nl: "Veel jongeren waren verrast toen ze hun gezicht in het nieuwsbericht zagen. Ze begonnen meteen te praten over toestemming en de sporen die ze online achterlaten. Verschillende docenten vroegen om ons lesmateriaal om het gesprek in de klas voort te zetten. In een volgende versie wil ik duidelijker uitleggen waar bezoekers toestemming voor geven en de ervaring toegankelijker maken.",
    },
  },
};
