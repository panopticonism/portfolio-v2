import { describe, expect, it } from "vitest";
import { hostedImage, imageAtWidth, imageSrcSet, notionImage, routeImage } from "../images";
import { storedImage, withStoredImages } from "../storedImages";

const editedAt = "2026-01-28T10:00:00.000Z";
const route = notionImage("project", "abc", editedAt);
const hosted = "https://example.com/a.png";

describe("notionImage", () => {
  it("gets a new address when the page is edited", () => {
    expect(route).toBe(`/api/notion-image/project/abc?v=${Date.parse(editedAt)}`);
    expect(notionImage("project", "abc", "2026-01-29T10:00:00.000Z")).not.toBe(route);
  });
});

describe("imageAtWidth and imageSrcSet", () => {
  const image = routeImage("project", "abc", editedAt);

  it("pick the narrowest version that is wide enough", () => {
    expect(imageAtWidth(image, 800)).toBe(`${route}&w=800`);
    expect(imageAtWidth(image, 500)).toBe(`${route}&w=800`);
    expect(imageAtWidth(image, 4000)).toBe(`${route}&w=1600`);
  });

  it("list every version", () => {
    expect(imageSrcSet(image)).toBe(
      [400, 800, 1200, 1600].map((width) => `${route}&w=${width} ${width}w`).join(", "),
    );
  });

  it("leave images hosted elsewhere untouched", () => {
    expect(imageAtWidth(hostedImage(hosted), 800)).toBe(hosted);
    expect(imageSrcSet(hostedImage(hosted))).toBeUndefined();
  });
});

describe("without Vercel Blob", () => {
  it("serves uploads through the image route", async () => {
    expect(await storedImage("project", "abc", editedAt, "https://s3/x")).toEqual(
      routeImage("project", "abc", editedAt),
    );
  });

  it("replaces expiring links in posts and nothing else", async () => {
    const image = {
      id: "b1",
      type: "image",
      last_edited_time: editedAt,
      image: { type: "file", caption: [], file: { url: "https://s3/x?X-Amz-Expires=3600" } },
    };
    const external = { id: "b2", type: "image", image: { type: "external", external: { url: hosted } } };
    const text = { id: "b3", type: "paragraph", paragraph: {} };

    const [stored, ...rest] = await withStoredImages([image, external, text]);

    expect(stored.image.file.url).toBe(`${notionImage("post-image", "b1", editedAt)}&w=1600`);
    expect(stored.image.stored).toEqual(routeImage("post-image", "b1", editedAt));
    expect(rest).toEqual([external, text]);
  });
});
