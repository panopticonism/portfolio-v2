import { Client, isFullBlock, isFullPage } from "@notionhq/client";
import type { PageObjectResponse } from "@notionhq/client/build/src/api-endpoints";
import { highlightCode } from "./highlightCode";
import { hostedImage, type ImageKind } from "./images";
import {
  assignSlugs,
  isSameNotionId,
  sortByNewest,
  type PostIcon,
  type PostSummary,
} from "./posts";
import type { Project } from "./projects";
import { storedImage } from "./storedImages";

export const notionClient = new Client({ auth: process.env.NOTION_API_KEY });

const PUBLISHED_STATUS = "Done";

type Section = "Frontpage" | "Blog" | "Projects";

const listBlocks = async (blockId: string) => {
  const response = await notionClient.blocks.children.list({ block_id: blockId });
  return response.results.filter(isFullBlock);
};

/**
 * Everything on the site lives under one Notion page (NOTION_PAGE_ID), which
 * holds three pages: "Frontpage", "Blog" and "Projects". The last two each
 * contain a database. Renaming those pages in Notion breaks the lookup.
 */
const findPage = async (section: Section) => {
  const blocks = await listBlocks(process.env.NOTION_PAGE_ID ?? "");
  const page = blocks.find(
    (block) => block.type === "child_page" && block.child_page.title === section,
  );
  if (!page) throw new Error(`No "${section}" page found under NOTION_PAGE_ID`);
  return page.id;
};

const findDatabase = async (section: Section) => {
  const blocks = await listBlocks(await findPage(section));
  const database = blocks.find((block) => block.type === "child_database");
  if (!database) throw new Error(`The "${section}" page in Notion has no database`);
  return database.id;
};

/** Remembers a looked-up id for five minutes, so it isn't fetched every time. */
const remember = (find: () => Promise<string>) => {
  let cached: { id: Promise<string>; expires: number } | undefined;

  return () => {
    if (!cached || cached.expires < Date.now()) {
      const id = find();
      id.catch(() => (cached = undefined));
      cached = { id, expires: Date.now() + 5 * 60 * 1000 };
    }
    return cached.id;
  };
};

const getFrontpageId = remember(() => findPage("Frontpage"));
const getBlogId = remember(() => findDatabase("Blog"));
const getProjectsId = remember(() => findDatabase("Projects"));

export type FrontpageCodeBlock = {
  id: string;
  content: string;
  html: string;
};

const plainText = (items: { plain_text: string }[]) =>
  items.map((item) => item.plain_text).join("");

const isPublished = (page: PageObjectResponse) => {
  const status = page.properties.Status;
  return status?.type === "status" && status.status?.name === PUBLISHED_STATUS;
};

const toIcon = async ({ id, icon, last_edited_time }: PageObjectResponse): Promise<PostIcon> => {
  switch (icon?.type) {
    case "emoji":
      return { type: "emoji", emoji: icon.emoji };
    case "external":
      return { type: "image", image: hostedImage(icon.external.url) };
    case "file":
      return {
        type: "image",
        image: await storedImage("post-icon", id, last_edited_time, icon.file.url),
      };
    default:
      return null;
  }
};

const toPost = async (page: PageObjectResponse): Promise<Omit<PostSummary, "slug">> => {
  const { Name, Summary, Tags, Date: date, Preview } = page.properties;

  return {
    id: page.id,
    title: Name?.type === "title" ? plainText(Name.title) : "",
    summary: Summary?.type === "rich_text" ? plainText(Summary.rich_text) : "",
    tags:
      Tags?.type === "multi_select"
        ? Tags.multi_select.map(({ id, name }) => ({ id, name }))
        : [],
    icon: await toIcon(page),
    date: (date?.type === "date" && date.date?.start) || page.created_time,
    previewUrl: Preview?.type === "url" ? Preview.url : null,
  };
};

/** Blog posts with Status "Done", newest first, each with a URL slug. */
export const getPublishedPosts = async (): Promise<PostSummary[]> => {
  const response = await notionClient.databases.query({
    database_id: await getBlogId(),
  });

  const posts = await Promise.all(
    response.results.filter(isFullPage).filter(isPublished).map(toPost),
  );

  return assignSlugs(sortByNewest(posts));
};

/** The code snippets shown next to the portrait on the homepage. */
export const getFrontpageBlocks = async (): Promise<FrontpageCodeBlock[]> => {
  const blocks = await listBlocks(await getFrontpageId());
  const codeBlocks = blocks.flatMap((block) => (block.type === "code" ? [block] : []));

  return Promise.all(
    codeBlocks.map(async (block) => {
      const content = plainText(block.code.rich_text).trim();
      return {
        id: block.id,
        content,
        html: await highlightCode(content, block.code.language),
      };
    }),
  );
};

const isTicked = (page: PageObjectResponse, name: string) => {
  const property = page.properties[name];
  return property?.type === "checkbox" && property.checkbox;
};

const projectImage = (page: PageObjectResponse) => {
  const image = page.properties.Image;
  return image?.type === "files" ? image.files[0] : undefined;
};

const toProject = async (page: PageObjectResponse): Promise<Project> => {
  const { Name, Description, Categories, Tools } = page.properties;
  const image = projectImage(page);

  const names = (property: typeof Tools) =>
    property?.type === "multi_select"
      ? property.multi_select.map(({ name }) => name)
      : [];
  const url = (name: string) => {
    const property = page.properties[name];
    return property?.type === "url" ? property.url : null;
  };

  let siteImage: Project["image"] = null;
  if (image && "external" in image) siteImage = hostedImage(image.external.url);
  else if (image) {
    siteImage = await storedImage("project", page.id, page.last_edited_time, image.file.url);
  }

  return {
    id: page.id,
    title: Name?.type === "title" ? plainText(Name.title) : "",
    featured: isTicked(page, "Featured"),
    description:
      Description?.type === "rich_text" ? plainText(Description.rich_text) : "",
    image: siteImage,
    categories: names(Categories),
    tools: names(Tools),
    behance: url("Behance"),
    github: url("GitHub"),
    livePreview: url("Live link"),
  };
};

/** Projects with "Published" ticked, newest first. */
export const getProjects = async (): Promise<Project[]> => {
  const response = await notionClient.databases.query({
    database_id: await getProjectsId(),
    filter: { property: "Published", checkbox: { equals: true } },
    sorts: [{ property: "Date", direction: "descending" }],
  });

  return Promise.all(response.results.filter(isFullPage).map(toProject));
};

const getPage = async (id: string, databaseId: string) => {
  const page = await notionClient.pages.retrieve({ page_id: id });
  return isFullPage(page) &&
    page.parent.type === "database_id" &&
    isSameNotionId(page.parent.database_id, databaseId)
    ? page
    : null;
};

/**
 * A fresh link to an uploaded image, or null unless it belongs to a published
 * project or post. Anyone can call the image route, so drafts must not resolve.
 */
export const getImageLink = async (
  kind: ImageKind,
  id: string,
): Promise<string | null> => {
  if (kind === "project") {
    const page = await getPage(id, await getProjectsId());
    if (!page || !isTicked(page, "Published")) return null;
    const image = projectImage(page);
    return image && "file" in image ? image.file.url : null;
  }

  if (kind === "post-icon") {
    const page = await getPage(id, await getBlogId());
    if (!page || !isPublished(page)) return null;
    return page.icon?.type === "file" ? page.icon.file.url : null;
  }

  const block = await notionClient.blocks.retrieve({ block_id: id });
  if (!isFullBlock(block) || block.type !== "image") return null;
  if (block.parent.type !== "page_id" || block.image.type !== "file") return null;
  const page = await getPage(block.parent.page_id, await getBlogId());
  return page && isPublished(page) ? block.image.file.url : null;
};
