import type { Project } from "./types";

export const b2bMagento: Project = {
  slug: "b2b-magento",
  cover: "b2b-magento/cover.png",
  name: "B2B Magento",
  color: "#2f6bff",
  summary: {
    en: "I built modules for a Magento 2 webshop so business customers could order multiple product variants at once and fill in address and company details faster.",
    nl: "Met mijn modules voor Magento 2 kunnen zakelijke klanten meerdere producten tegelijk bestellen en hun adres en bedrijfsgegevens automatisch laten invullen.",
  },
  tagline: { en: "Hyvä modules for Magento 2", nl: "Hyvä-modules voor Magento 2" },
  intro: {
    en: "Internship project at Sparkable where I built Hyvä-ready B2B modules that replace slow legacy extensions and keep Magento storefronts fast.",
    nl: "Tijdens mijn stage bij Sparkable bouwde ik nieuwe modules voor zakelijke webshops. Ze werken met het Hyvä-thema voor Magento 2 en vervangen oudere modules die het bestellen vertraagden.",
  },
  caption: {
    en: "Snapshot of the Hyvä storefront modules I delivered at Sparkable.",
    nl: "De startpagina van de demowinkel met het Hyvä-thema.",
  },
  sections: [
    {
      title: { en: "Upgrading Magento B2B for Hyvä", nl: "Wat ontbrak er nog in Hyvä?" },
      text: {
        en: "During my internship at Sparkable I joined their push to modernize Magento 2 storefronts with the Hyvä theme. The storefronts were fast, but many checkout flows and B2B add-ons still relied on legacy third-party modules that didn’t work with Hyvä and slowed everything down. My assignment was to research those gaps, design new Hyvä-compatible modules, and deliver working prototypes Sparkable could ship to real clients.",
        nl: "Met Hyvä laadden de webshops van Sparkable sneller. Alleen bij het bestellen en afrekenen zat de oude techniek nog in de weg. Sommige uitbreidingen van andere leveranciers werkten traag of helemaal niet meer. Ik zocht uit welke functies zakelijke klanten nodig hadden en bouwde ze opnieuw voor Hyvä.",
      },
    },
    {
      title: { en: "Research, rebuild, document", nl: "Sneller bestellen en afrekenen" },
      text: {
        en: "I mapped the steps in a business order, then built a form for ordering several product variants at once. I used Google for address suggestions and the Dutch Chamber of Commerce (KVK) for company details. The modules had to fit Magento’s data structures and work with the Hyvä theme.",
        nl: "Ik bracht eerst het bestelproces in kaart. Daarna bouwde ik een formulier waarmee klanten in één keer meerdere productvarianten kunnen bestellen. Ook liet ik de webshop adressen aanvullen via Google en bedrijfsgegevens ophalen bij de KVK. De modules moesten aansluiten op de datastructuur van Magento zonder de pagina’s te vertragen.",
      },
      gallery: {
        layout: "wide",
        items: [
          {
            src: "b2b-magento/checkout.png",
            alt: { en: "Checkout", nl: "Adresvoorstellen tijdens het afrekenen" },
          },
          {
            src: "b2b-magento/autofill-module.png",
            alt: { en: "Autofill module", nl: "Instellingen voor adresaanvulling" },
          },
          {
            src: "b2b-magento/product-page.png",
            alt: { en: "Product page", nl: "Meerdere maten tegelijk bestellen" },
          },
        ],
      },
    },
    {
      title: { en: "Full module walkthrough", nl: "De modules in actie" },
      text: {
        en: "The demo shows how customers can order several variants at once and use address suggestions at checkout.",
        nl: "In de video zie je hoe je meerdere productvarianten tegelijk bestelt en hoe de webshop tijdens het afrekenen je adres aanvult.",
      },
      video: {
        youtubeId: "FuP3z1JFzEE",
        hd: false,
        title: { en: "Full walkthrough", nl: "Demonstratie van de Hyvä-modules" },
      },
    },
  ],
  role: [
    {
      en: "Researched gaps between legacy B2B modules and Hyvä",
      nl: "Onderzocht welke bestaande modules niet goed met Hyvä werkten",
    },
    {
      en: "Designed and built Hyvä-compatible bulk order, Google Address Autofill, and KVK autofill modules",
      nl: "Bestelformulier en koppelingen met Google en de KVK gebouwd",
    },
    {
      en: "Documented implementation details for the Sparkable team",
      nl: "Technische documentatie geschreven voor het team van Sparkable",
    },
    {
      en: "Collaborated with senior Magento developers to validate architecture",
      nl: "Technische keuzes besproken met ervaren Magento-ontwikkelaars",
    },
  ],
  skills: [
    {
      en: "Hyvä component architecture & Tailwind styling",
      nl: "Hyvä-componenten bouwen en vormgeven met Tailwind CSS",
    },
    {
      en: "Alpine.js interaction patterns for Magento",
      nl: "Formulieren in Magento interactief maken met Alpine.js",
    },
    { en: "Magento 2 XML/PHP integration workflows", nl: "Modules in Magento 2 integreren met XML en PHP" },
  ],
  tools: ["Magento 2", "Hyvä", "Tailwind CSS", "Alpine.js", "JavaScript", "XML", "PHP", "HTML", "CSS", "Figma"],
  toolsNote: {
    en: "Magento 2 with the Hyvä theme and checkout, Tailwind CSS, Alpine.js, JavaScript, XML layout files, HTML/CSS, plus Figma for planning flows and documenting module behaviors.",
    nl: "In Figma werkte ik de stappen van het bestelproces uit. Ik bouwde de modules in PHP en XML voor Magento 2 met Hyvä Checkout. Voor de interface gebruikte ik HTML, Tailwind CSS, JavaScript en Alpine.js.",
  },
  outcome: {
    title: { en: "Delivering production-ready modules", nl: "Klaar voor gebruik bij klanten" },
    text: {
      en: "Sparkable plans to reuse parts of the modules in client projects. Discussing the implementation with experienced Magento developers helped me explain my technical decisions and decide when to move from research to a working prototype.",
      nl: "Sparkable wil delen van mijn modules hergebruiken in webshops van klanten. Door mijn aanpak met ervaren ontwikkelaars te bespreken, leerde ik mijn technische keuzes beter te onderbouwen. Ook leerde ik inschatten wanneer ik genoeg wist om een eerste versie te bouwen.",
    },
  },
  quote: {
    title: { en: "Words from Sparkable", nl: "Mijn stagebegeleider over mijn werk" },
    text: "Thijs is an outstanding mid-program intern: self-directed, thoughtful about his delivery, and able to balance research with shipping code without losing sight of the bigger picture. We’re happy with the modules he built and plan to reuse them with clients. He fits the team well, quiet at first, but he quickly finds his voice, and whenever I gave feedback he acted on it immediately. I’d gladly take ten more like him.",
  },
};
