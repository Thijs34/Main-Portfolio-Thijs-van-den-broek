import type { Project } from "./types";

export const nightfall: Project = {
  slug: "nightfall",
  cover: "nightfall/cover.jpg",
  film: "nightfall/film.mp4",
  name: "Nightfall",
  color: "#ff8a1c",
  summary: {
    en: "My Windows launcher and workspace. I organise projects, apps and games on my laptop and use Vesper to manage them from my Android phone.",
    nl: "Mijn eigen werkomgeving voor Windows. In Nightfall beheer ik mijn projecten, apps en games. Via Vesper kan ik daar ook vanaf mijn Android-telefoon bij.",
  },
  tagline: { en: "A Windows workspace with a phone companion", nl: "Mijn laptop bedienen vanaf mijn telefoon" },
  intro: {
    en: "I built Nightfall to launch apps, keep project notes and see what my coding assistants are working on. Vesper lets me ask questions and start tasks by voice or text.",
    nl: "Ik bouwde Nightfall om programma’s te starten, projectnotities te bewaren en te zien waar mijn programmeerassistenten aan werken. Via Vesper kan ik vragen stellen en opdrachten typen of inspreken.",
  },
  caption: {
    en: "The home screen. Every project orbits the core and can be opened from there.",
    nl: "Op het startscherm open ik een project door op de bijbehorende planeet te klikken.",
  },
  facts: [
    { value: "Windows + Android", label: { en: "One system", nl: "Eén systeem" } },
    { value: { en: "Local AI", nl: "Lokale AI" }, label: { en: "The model runs on my laptop", nl: "Het taalmodel draait op mijn laptop" } },
  ],
  sections: [
    {
      title: { en: "Everything in one place", nl: "Alles op één plek" },
      text: {
        en: "The library holds my projects, programs, websites and games. Each project has its own page with a board, notes, media and saved versions. A separate page shows how hard the computer is working, and another keeps track of the coding assistants and tells me when one of them has a question.",
        nl: "Elk project heeft een eigen pagina met een planbord, notities, mediabestanden en eerdere versies. In Nightfall zie ik ook hoe zwaar mijn computer belast is en waar mijn programmeerassistenten aan werken. Heeft een assistent een vraag, dan krijg ik een melding.",
      },
      gallery: {
        layout: "wide",
        items: [
          { src: "nightfall/library.jpg", alt: { en: "The library", nl: "Mijn bibliotheek" } },
          { src: "nightfall/notes.jpg", alt: { en: "Notes with a project", nl: "Notities bij een project" } },
          { src: "nightfall/agents.jpg", alt: { en: "Assistants at work", nl: "Taken van de AI-assistenten" } },
          { src: "nightfall/system.jpg", alt: { en: "The state of the computer", nl: "Prestaties van mijn laptop" } },
        ],
      },
    },
    {
      title: { en: "Vesper, on the phone too", nl: "Vesper op mijn telefoon" },
      text: {
        en: "From my phone I can ask Vesper why the laptop is slow, open a project or follow a coding task in Codex or Claude Code. The language model for local questions runs on my laptop. When a coding assistant needs approval, I can review the request on my phone.",
        nl: "Vanaf mijn telefoon kan ik Vesper vragen waarom mijn laptop traag is, een project openen of een opdracht in Codex of Claude Code volgen. Voor lokale vragen draait het taalmodel op mijn laptop. Als een programmeerassistent toestemming nodig heeft, kan ik het verzoek op mijn telefoon bekijken en beantwoorden.",
      },
      gallery: {
        layout: "phone",
        items: [
          { src: "nightfall/phone-home.jpg", alt: { en: "A new conversation", nl: "Een nieuw gesprek" } },
          { src: "nightfall/phone-build.jpg", alt: { en: "Starting a build", nl: "Een build starten" } },
          { src: "nightfall/phone-status.jpg", alt: { en: "Why is my laptop slow?", nl: "Waarom is mijn laptop traag?" } },
        ],
      },
    },
    {
      title: { en: "One light, one language", nl: "Eén lichtbron" },
      text: {
        en: "Projects orbit a glowing core on the home screen. On the system page, the ring around it shows the computer’s load over the past minute. In Vesper, the light shows whether the assistant is listening, thinking or speaking. The screenshots use sample projects.",
        nl: "Op het startscherm draaien de projecten om een lichtgevende bol. Op de systeempagina laat de ring eromheen zien hoe zwaar de computer de afgelopen minuut belast was. In Vesper zie je aan het licht of de assistent luistert, nadenkt of spreekt. In de screenshots staan voorbeeldprojecten.",
      },
    },
  ],
  role: [
    { en: "Came up with the concept and the visual language", nl: "Concept en visuele stijl bedacht" },
    { en: "Designed the launcher and the phone app", nl: "Launcher en mobiele app ontworpen" },
    {
      en: "Developed both, together with AI coding assistants",
      nl: "Beide apps gebouwd met hulp van AI-assistenten",
    },
    { en: "Use it on my own laptop and keep improving it", nl: "Nieuwe functies toegevoegd die ik zelf miste" },
  ],
  skills: [
    { en: "Interface design built around one strong idea", nl: "Een herkenbare stijl doorvoeren in de hele interface" },
    { en: "Real-time graphics with WebGL", nl: "Beelden in realtime weergeven met WebGL" },
    { en: "Running a language model locally", nl: "Een taalmodel lokaal laten draaien" },
    { en: "Connecting a phone and a laptop safely", nl: "Een telefoon veilig met een laptop verbinden" },
  ],
  tools: ["Rust", "C#", "WebGL", "JavaScript", "HTML", "CSS", "Kotlin", "Jetpack Compose"],
  toolsNote: {
    en: "The core of the launcher is written in Rust and C#, with a dashboard in HTML, CSS and JavaScript. The phone app is made in Kotlin with Jetpack Compose.",
    nl: "Ik schreef de kern van de launcher in Rust en C# en bouwde het dashboard met HTML, CSS en JavaScript. Voor de Android-app gebruikte ik Kotlin en Jetpack Compose.",
  },
  outcome: {
    title: { en: "My own tool", nl: "Voor eigen gebruik" },
    text: {
      en: "I built Nightfall for my own laptop and phone. I use it to pick up where I left off, from the last note I wrote to a task waiting for my approval.",
      nl: "Ik maakte Nightfall voor mijn eigen laptop en telefoon. Als ik na een pauze verder werk, zie ik mijn laatste notities en welke taken op mijn goedkeuring wachten.",
    },
  },
};
