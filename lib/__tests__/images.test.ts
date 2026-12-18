import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  contentfulImage,
  contentfulSrcSet,
  imageAtWidth,
  imageSrcSet,
  notionImage,
  withPermanentImages,
} from "../images";

const editedAt = "2026-01-28T10:00:00.000Z";
const uploaded = notionImage("project", "abc", editedAt);
const hosted = "https://example.com/a.png";

describe("notionImage", () => {
  it("gets a new address when the page is edited", () => {
    expect(uploaded).toBe(`/api/notion-image/project/abc?v=${Date.parse(editedAt)}`);
    expect(notionImage("project", "abc", "2026-01-29T10:00:00.000Z")).not.toBe(uploaded);
  });
});

describe("imageAtWidth and imageSrcSet", () => {
  it("request resized versions of uploaded images", () => {
    expect(imageAtWidth(uploaded, 800)).toBe(`${uploaded}&w=800`);
    expect(imageSrcSet(uploaded, [400, 800])).toBe(
      `${uploaded}&w=400 400w, ${uploaded}&w=800 800w`,
    );
  });

  it("leave images hosted elsewhere untouched", () => {
    expect(imageAtWidth(hosted, 800)).toBe(hosted);
    expect(imageSrcSet(hosted, [400, 800])).toBeUndefined();
  });
});

describe("withPermanentImages", () => {
  it("replaces expiring links and nothing else", () => {
    const image = {
      id: "b1",
      type: "image",
      last_edited_time: editedAt,
      image: { type: "file", caption: [], file: { url: "https://s3/x?X-Amz-Expires=3600" } },
    };
    const external = { id: "b2", type: "image", image: { type: "external", external: { url: hosted } } };
    const text = { id: "b3", type: "paragraph", paragraph: {} };

    const result = withPermanentImages([image, external, text]);

    expect(result[0].image).toEqual({
      type: "file",
      caption: [],
      file: { url: notionImage("post-image", "b1", editedAt) },
    });
    expect(result.slice(1)).toEqual([external, text]);
  });
});

const photo = "https://images.ctfassets.net/space/asset/hash/Frame_261.png";
const vector = "https://images.ctfassets.net/space/asset/hash/logo.svg";

describe("absoluteUrl", () => {
  it("adds https to protocol-relative URLs", () => {
    expect(absoluteUrl("//images.ctfassets.net/x.png")).toBe(
      "https://images.ctfassets.net/x.png",
    );
  });

  it("returns null for missing URLs", () => {
    expect(absoluteUrl(undefined)).toBeNull();
  });
});

describe("contentfulImage", () => {
  it("requests a resized WebP", () => {
    expect(contentfulImage(photo, 800)).toBe(`${photo}?w=800&fm=webp&q=75`);
  });

  it("leaves SVGs and non-Contentful URLs untouched", () => {
    expect(contentfulImage(vector, 48)).toBe(vector);
    expect(contentfulImage("https://example.com/a.png", 48)).toBe(
      "https://example.com/a.png",
    );
  });
});

describe("contentfulSrcSet", () => {
  it("lists one variant per width", () => {
    expect(contentfulSrcSet(photo, [400, 800])).toBe(
      `${photo}?w=400&fm=webp&q=75 400w, ${photo}?w=800&fm=webp&q=75 800w`,
    );
  });

  it("is undefined when the image can't be resized", () => {
    expect(contentfulSrcSet(vector, [400, 800])).toBeUndefined();
  });
});
