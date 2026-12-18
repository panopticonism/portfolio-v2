import { SKILLS, type Skill } from "./site";

// Icons for project tools that aren't in the homepage tech stack.
const PROJECT_TOOLS: Skill[] = [
  { title: "CSS", icon: "/skills/css.svg" },
  { title: "Go", icon: "/skills/go.webp" },
  { title: "HTML", icon: "/skills/html.svg" },
  { title: "JavaScript", icon: "/skills/javascript.svg" },
  { title: "Sanity Studio", icon: "/skills/sanity-studio.webp" },
  { title: "SASS", icon: "/skills/sass.webp" },
  { title: "Svelte", icon: "/skills/svelte.webp" },
  { title: "Vercel", icon: "/skills/vercel.svg" },
  { title: "Vite", icon: "/skills/vite.svg" },
];

const icons = new Map(
  [...SKILLS, ...PROJECT_TOOLS].map(({ title, icon }) => [title.toLowerCase(), icon]),
);

/** Icon for a tool tagged in Notion; tools without one are shown as text only. */
export const toolIcon = (title: string) => icons.get(title.trim().toLowerCase());
