import { APIErrorCode, isNotionClientError } from "@notionhq/client";
import type { NextApiRequest, NextApiResponse } from "next";
import sharp from "sharp";
import {
  DEFAULT_IMAGE_WIDTH,
  IMAGE_KINDS,
  IMAGE_WIDTHS,
  type ImageKind,
} from "lib/images";
import { getImageLink } from "lib/notion";

const NOT_FOUND_CODES: string[] = [
  APIErrorCode.ObjectNotFound,
  APIErrorCode.ValidationError,
];

const isImageKind = (kind: unknown): kind is ImageKind =>
  IMAGE_KINDS.includes(kind as ImageKind);

/** Serves an image uploaded to Notion, resized and cached. See lib/images.ts. */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { kind, id, w } = req.query;
  const width = w === undefined ? DEFAULT_IMAGE_WIDTH : Number(w);

  res.setHeader("Cache-Control", "no-store");
  if (!isImageKind(kind) || typeof id !== "string" || !IMAGE_WIDTHS.includes(width)) {
    return res.status(400).end();
  }

  try {
    const link = await getImageLink(kind, id);
    if (!link) return res.status(404).end();

    const upload = await fetch(link);
    if (!upload.ok) throw new Error(`Notion file responded ${upload.status}`);

    const original = sharp(Buffer.from(await upload.arrayBuffer()), { animated: true });
    const { hasAlpha, pages = 1 } = await original.metadata();
    // Empty space around a cut-out would push it out of line with the other projects.
    if (kind === "project" && hasAlpha && pages === 1) {
      original.trim({ background: "#00000000" });
    }

    const image = await original
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toBuffer();

    // The URL changes when the image does, so it can be cached for good.
    res.setHeader("Cache-Control", "public, max-age=31536000, s-maxage=31536000, immutable");
    res.setHeader("Content-Type", "image/webp");
    return res.send(image);
  } catch (error) {
    if (isNotionClientError(error) && NOT_FOUND_CODES.includes(error.code)) {
      return res.status(404).end();
    }
    console.error("Could not serve Notion image", kind, id, error);
    return res.status(502).end();
  }
}
