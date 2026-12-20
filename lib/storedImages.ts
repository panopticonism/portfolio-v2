import { BlobNotFoundError, head, put } from "@vercel/blob";
import {
  KIND_WIDTHS,
  imageAtWidth,
  routeImage,
  type ImageKind,
  type ImageVariant,
  type SiteImage,
} from "./images";
import { mainColour, openImage, toWebp } from "./resizeImage";

const YEAR = 365 * 24 * 60 * 60;

const known = new Map<string, Promise<SiteImage>>();

const upload = (pathname: string, body: Buffer | string, contentType: string) =>
  put(pathname, body, {
    access: "public",
    contentType,
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: YEAR,
  });

const store = async (folder: string, kind: ImageKind, link: string): Promise<SiteImage> => {
  const image = await openImage(kind, link);
  const targets = KIND_WIDTHS[kind];

  const widest = await toWebp(image, targets.at(-1)!);
  const narrower = targets.filter((width) => width < widest.info.width);
  const copies = [
    ...(await Promise.all(narrower.map((width) => toWebp(image, width)))),
    widest,
  ];

  const variants: ImageVariant[] = await Promise.all(
    copies.map(async ({ data, info }) => ({
      width: info.width,
      url: (await upload(`${folder}/${info.width}.webp`, data, "image/webp")).url,
    })),
  );

  const stored: SiteImage = {
    variants,
    width: widest.info.width,
    height: widest.info.height,
    colour: await mainColour(copies[0].data),
  };
  await upload(`${folder}/image.json`, JSON.stringify(stored), "application/json");
  return stored;
};

const findOrStore = async (folder: string, kind: ImageKind, link: string) => {
  try {
    const { url } = await head(`${folder}/image.json`);
    const note = await fetch(url);
    if (note.ok) return (await note.json()) as SiteImage;
  } catch (error) {
    if (!(error instanceof BlobNotFoundError)) throw error;
  }
  return store(folder, kind, link);
};

/** Falls back to /api/notion-image when Blob isn't set up or storing fails. */
export const storedImage = async (
  kind: ImageKind,
  id: string,
  editedAt: string,
  link: string,
): Promise<SiteImage> => {
  const fallback = routeImage(kind, id, editedAt);
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) return fallback;

  const folder = `images/${kind}/${id}/${Date.parse(editedAt)}`;
  let image = known.get(folder);
  if (!image) {
    image = findOrStore(folder, kind, link);
    known.set(folder, image);
    image.catch(() => known.delete(folder));
  }

  try {
    return await image;
  } catch (error) {
    console.error("Could not store image", folder, error);
    return fallback;
  }
};

export const withStoredImages = (blocks: any[]): Promise<any[]> =>
  Promise.all(
    blocks.map(async (block) => {
      if (block.type !== "image" || block.image.type !== "file") return block;
      const image = await storedImage(
        "post-image",
        block.id,
        block.last_edited_time,
        block.image.file.url,
      );
      return {
        ...block,
        image: { ...block.image, file: { url: imageAtWidth(image, 1600) }, stored: image },
      };
    }),
  );
