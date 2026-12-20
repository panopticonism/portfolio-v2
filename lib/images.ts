/**
 * Notion's links to uploaded files expire after an hour, so pages use copies
 * kept in Vercel Blob (lib/storedImages.ts), or /api/notion-image as a fallback.
 */
export const IMAGE_KINDS = ["project", "post-icon", "post-image"] as const;
export type ImageKind = (typeof IMAGE_KINDS)[number];

export const KIND_WIDTHS: Record<ImageKind, number[]> = {
  project: [400, 800, 1200, 1600],
  "post-icon": [64],
  "post-image": [800, 1600],
};

/** The only widths /api/notion-image will produce. */
export const IMAGE_WIDTHS = [64, 400, 800, 1200, 1600];
export const DEFAULT_IMAGE_WIDTH = 1600;

export type ImageVariant = { width: number; url: string };

export type SiteImage = {
  /** Narrowest first. Width 0 means unknown (hosted elsewhere). */
  variants: ImageVariant[];
  width: number | null;
  height: number | null;
  colour: string | null;
};

const IMAGE_ROUTE = "/api/notion-image";

/** The edit time is part of the URL, so a replaced image gets a new address. */
export const notionImage = (kind: ImageKind, id: string, editedAt: string) =>
  `${IMAGE_ROUTE}/${kind}/${id}?v=${Date.parse(editedAt)}`;

export const routeImage = (kind: ImageKind, id: string, editedAt: string): SiteImage => ({
  variants: KIND_WIDTHS[kind].map((width) => ({
    width,
    url: `${notionImage(kind, id, editedAt)}&w=${width}`,
  })),
  width: null,
  height: null,
  colour: null,
});

export const hostedImage = (url: string): SiteImage => ({
  variants: [{ width: 0, url }],
  width: null,
  height: null,
  colour: null,
});

export const imageAtWidth = (image: SiteImage, width: number) =>
  (image.variants.find((variant) => variant.width >= width) ?? image.variants.at(-1))!.url;

export const imageSrcSet = (image: SiteImage) => {
  const sized = image.variants.filter((variant) => variant.width > 0);
  return sized.length > 1
    ? sized.map(({ width, url }) => `${url} ${width}w`).join(", ")
    : undefined;
};
