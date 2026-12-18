export type Project = {
  id: string;
  title: string;
  featured: boolean;
  description: string;
  imageUrl: string | null;
  categories: string[];
  tools: string[];
  behance: string | null;
  github: string | null;
  livePreview: string | null;
};
