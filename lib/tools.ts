import { MCP } from "components/icons/MCP";
import { Rust } from "components/icons/Rust";
import { Vercel } from "components/icons/Vercel";
import { SKILLS, type Skill } from "./site";

// Icons for project tools that aren't in the homepage tech stack.
const PROJECT_TOOLS: Skill[] = [
  { title: "CSS", icon: "/skills/css.svg" },
  { title: "Go", icon: "/skills/go.webp" },
  { title: "HTML", icon: "/skills/html.svg" },
  { title: "JavaScript", icon: "/skills/javascript.svg" },
  { title: "MCP", icon: MCP },
  { title: "Rust", icon: Rust },
  { title: "Sanity Studio", icon: "/skills/sanity-studio.webp" },
  { title: "SASS", icon: "/skills/sass.webp" },
  { title: "Svelte", icon: "/skills/svelte.webp" },
  { title: "Swift", icon: "/skills/swift.svg" },
  { title: "SwiftUI", icon: "/skills/swift.svg" },
  { title: "Vercel", icon: Vercel },
  { title: "Vite", icon: "/skills/vite.svg" },
  { title: "VS Code API", icon: "/skills/vscode.svg" },
];

const icons = new Map(
  [...SKILLS, ...PROJECT_TOOLS].map(({ title, icon }) => [title.toLowerCase(), icon]),
);

/** Icon for a tool tagged in Notion; tools without one are shown as text only. */
export const toolIcon = (title: string) => icons.get(title.trim().toLowerCase());
