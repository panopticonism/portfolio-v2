import sharp, { type Sharp } from "sharp";
import type { ImageKind } from "./images";

export const openImage = async (kind: ImageKind, link: string): Promise<Sharp> => {
  const upload = await fetch(link);
  if (!upload.ok) throw new Error(`Notion file responded ${upload.status}`);

  const image = sharp(Buffer.from(await upload.arrayBuffer()), { animated: true });
  const { hasAlpha, pages = 1 } = await image.metadata();
  // Empty space around a cut-out would push it out of line with the other projects.
  if (kind === "project" && hasAlpha && pages === 1) {
    image.trim({ background: "#00000000" });
  }
  return image;
};

export const toWebp = (image: Sharp, width: number) =>
  image
    .clone()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 75 })
    .toBuffer({ resolveWithObject: true });

export const mainColour = async (data: Buffer) => {
  const { dominant } = await sharp(data).stats();
  return `rgb(${dominant.r} ${dominant.g} ${dominant.b})`;
};
