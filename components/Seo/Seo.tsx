import Head from "next/head";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SHARE_IMAGE,
  SITE_URL,
} from "lib/site";

type SeoProps = {
  /** Page-specific title; your name is appended. Omit for the default title. */
  title?: string;
  description?: string;
  /** Path of the page, starting with "/". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
  /** When an article was published. */
  date?: string;
};

const Seo = ({ title, description, path, type = "website", date }: SeoProps) => {
  const fullTitle = title ? `${title} — ${AUTHOR_NAME}` : DEFAULT_TITLE;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}${SHARE_IMAGE}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      {date && <meta property="article:published_time" content={date} />}
      <meta property="og:site_name" content={AUTHOR_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${AUTHOR_NAME}, software engineer`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />
    </Head>
  );
};

export default Seo;
