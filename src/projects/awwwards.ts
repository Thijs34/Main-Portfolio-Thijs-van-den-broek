import type { Project } from "./types";

export const awwwards: Project = {
  slug: "awwwards",
  cover: "awwwards/cover.png",
  name: "Awwwards Recreation",
  color: "#22b8d6",
  summary: {
    en: "For a frontend assignment, I recreated the Mangusta Yachts homepage and built the photo carousel with CSS scroll snapping.",
    nl: "Voor een opdracht tijdens mijn opleiding bouwde ik de homepage van Mangusta Yachts na. De fotocarrousel maakte ik met CSS Scroll Snap.",
  },
  tagline: { en: "Recreating the Mangusta Yachts homepage", nl: "De homepage van Mangusta Yachts nagebouwd" },
  intro: {
    en: "The assignment was to recreate a website featured on Awwwards, focusing on HTML and CSS. I chose Mangusta Yachts for its full-width photography and horizontal galleries.",
    nl: "Voor mijn opleiding moest ik een website van Awwwards nabouwen, met de nadruk op HTML en CSS. Ik koos voor Mangusta Yachts vanwege de schermbrede foto’s en de horizontale fotogalerijen.",
  },
  caption: {
    en: "The opening image of my version of the Mangusta homepage.",
    nl: "Het openingsbeeld van de nagebouwde website van Mangusta.",
  },
  liveUrl: "https://i523591.hera.fontysict.net/awwwards/",
  sections: [
    {
      title: { en: "Rebuilding the layout", nl: "De pagina nabouwen" },
      text: {
        en: "I used semantic HTML and CSS media queries to adjust the layout for different screen sizes. A small JavaScript function changes the background of the navigation bar when the visitor scrolls.",
        nl: "Ik bouwde de pagina op met semantische HTML. Met mediaqueries in CSS paste ik de indeling aan voor verschillende schermformaten. Een klein stukje JavaScript verandert de achtergrond van de navigatiebalk zodra je naar beneden scrolt.",
      },
    },
    {
      title: { en: "A carousel with CSS Scroll Snap", nl: "Een fotocarrousel met CSS" },
      text: {
        en: "My teacher challenged me to make the carousel work by scrolling. I removed the buttons, enabled horizontal scrolling and set snap points in CSS. The tricky part was getting each image to stop at the right position, even when the screen width changed.",
        nl: "Mijn docent daagde me uit om de fotocarrousel met een veegbeweging te laten werken. Ik haalde de knoppen weg, maakte horizontaal scrollen mogelijk en stelde in CSS in waar elke foto moest stoppen. Vooral de breedte en de positie van de foto’s vroegen om veel uitproberen.",
      },
      gallery: {
        layout: "wide",
        items: [
          {
            src: "awwwards/slider.png",
            alt: { en: "Image slider", nl: "Fotocarrousel met motorjachten" },
          },
          {
            src: "awwwards/shipyard.png",
            alt: { en: "Shipyard section", nl: "De scheepswerf bij avondlicht" },
          },
          {
            src: "awwwards/footer.png",
            alt: { en: "Footer", nl: "Navigatie onderaan de pagina" },
          },
        ],
      },
    },
  ],
  role: [
    {
      en: "Selected and studied the Mangusta Yachts homepage",
      nl: "De website van Mangusta gekozen en geanalyseerd",
    },
    {
      en: "Recreated the layout in HTML and CSS",
      nl: "Alle onderdelen nagebouwd met semantische HTML en CSS",
    },
    {
      en: "Built and refined the scrolling galleries",
      nl: "De fotocarrousel gebouwd en verfijnd",
    },
  ],
  skills: [
    { en: "Responsive layout systems", nl: "Pagina’s ontwerpen voor verschillende schermformaten" },
    {
      en: "CSS Scroll Snap and horizontal scrolling",
      nl: "Horizontaal scrollen met CSS Scroll Snap",
    },
    {
      en: "Handling scroll events with JavaScript",
      nl: "Met JavaScript reageren op scrollen",
    },
  ],
  tools: ["HTML", "CSS", "JavaScript"],
  toolsNote: {
    en: "I used the browser’s developer tools to inspect the original layout. CSS handles the carousel and JavaScript toggles a class on the header.",
    nl: "Met de ontwikkelaarstools van de browser onderzocht ik de originele pagina. De fotocarrousel werkt met CSS. JavaScript voegt bij het scrollen een CSS-klasse toe aan de navigatiebalk of haalt die weer weg.",
  },
  outcome: {
    title: { en: "What I gained", nl: "Wat ik leerde" },
    text: {
      en: "Getting the carousel right taught me how element widths, spacing and snap points interact. A small difference in the width of a slide can shift the next image out of position.",
      nl: "Bij de fotocarrousel merkte ik hoeveel verschil een paar pixels kunnen maken. Als de breedte van een foto en de ruimte ernaast niet op elkaar aansluiten, stopt de volgende foto net op de verkeerde plek.",
    },
  },
};
