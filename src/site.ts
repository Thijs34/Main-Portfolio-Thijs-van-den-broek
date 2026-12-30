import type { Localized, ToolName } from "./projects/types";

export const site: {
  name: string;
  email: string;
  socials: { label: string; href: string }[];
  skills: { title: Localized; tools: ToolName[] }[];
} = {
  name: "Thijs van den Broek",
  email: "thijsvdbroek27@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/thijs-van-den-broek-aa1aa4245" },
    { label: "GitHub", href: "https://github.com/Thijs34" },
    { label: "GitLab", href: "https://git.fhict.nl/I523591" },
    { label: "YouTube", href: "https://youtube.com/@thijsvandenbroek872" },
  ],
  skills: [
    {
      title: { en: "Frontend", nl: "Frontend" },
      tools: ["React", "TypeScript", "JavaScript", "Three.js", "HTML", "CSS", "Tailwind CSS", "Alpine.js"],
    },
    {
      title: { en: "Apps, games and VR", nl: "Apps, games en VR" },
      tools: ["React Native", "Flutter", "Kotlin", "Electron", "Roblox Studio", "Luau", "WebXR"],
    },
    { title: { en: "Webshops", nl: "Webshops" }, tools: ["Magento 2", "Hyvä", "PHP", "XML"] },
    {
      title: { en: "Backend and AI", nl: "Backend en AI" },
      tools: ["Node.js", "Laravel", "MySQL", "Firebase", "Azure", "OpenAI API"],
    },
    { title: { en: "Design", nl: "Design" }, tools: ["Figma", "Illustrator", "InDesign"] },
  ],
};
