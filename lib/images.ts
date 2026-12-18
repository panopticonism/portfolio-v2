/**
 * Notion signs the links to uploaded files and expires them after an hour, so
 * they can't be put on a page that stays cached for longer. Pages link to
 * /api/notion-image instead, which looks up a fresh link when it's needed.
 */
export const IMAGE_KINDS = ["project", "post-icon", "post-image"] as const;
export type ImageKind = (typeof IMAGE_KINDS)[number];

/** The only widths /api/notion-image will produce. */
export const IMAGE_WIDTHS = [64, 400, 800, 1200, 1600];
export const DEFAULT_IMAGE_WIDTH = 1600;

const IMAGE_ROUTE = "/api/notion-image";

/** The edit time is part of the URL, so a replaced image gets a new address. */
export const notionImage = (kind: ImageKind, id: string, editedAt: string) =>
  `${IMAGE_ROUTE}/${kind}/${id}?v=${Date.parse(editedAt)}`;

/** Resized version of an uploaded image. Images hosted elsewhere pass through. */
export const imageAtWidth = (url: string, width: number) =>
  url.startsWith(IMAGE_ROUTE) ? `${url}&w=${width}` : url;

/** `srcset` with one variant per width; undefined when resizing isn't possible. */
export const imageSrcSet = (url: string, widths: number[]) =>
  url.startsWith(IMAGE_ROUTE)
    ? widths.map((width) => `${imageAtWidth(url, width)} ${width}w`).join(", ")
    : undefined;

/** Swaps the expiring links in a post's image blocks for permanent ones. */
export const withPermanentImages = (blocks: any[]): any[] =>
  blocks.map((block) =>
    block.type === "image" && block.image.type === "file"
      ? {
          ...block,
          image: {
            ...block.image,
            file: { url: notionImage("post-image", block.id, block.last_edited_time) },
          },
        }
      : block,
  );

/** Contentful returns protocol-relative URLs ("//images.ctfassets.net/..."). */
export const absoluteUrl = (url?: string | null) => {
  if (!url) return null;
  return url.startsWith("//") ? `https:${url}` : url;
};

/**
 * Resized WebP version of a Contentful image, via the Contentful Images API.
 * SVGs are vector already and the API can't convert them, so they pass through.
 * https://www.contentful.com/developers/docs/references/images-api/
 */
export const contentfulImage = (url: string, width: number) => {
  if (!url.includes("images.ctfassets.net") || /\.svg($|\?)/i.test(url)) {
    return url;
  }
  return `${url}?w=${width}&fm=webp&q=75`;
};

/** `srcset` with one resized variant per width; undefined when resizing isn't possible. */
export const contentfulSrcSet = (url: string, widths: number[]) => {
  if (contentfulImage(url, widths[0]) === url) return undefined;
  return widths.map((width) => `${contentfulImage(url, width)} ${width}w`).join(", ");
};
