import type { SiteImage } from "./images";

export type Project = {
  id: string;
  title: string;
  featured: boolean;
  description: string;
  image: SiteImage | null;
  categories: string[];
  tools: string[];
  behance: string | null;
  github: string | null;
  livePreview: string | null;
};
