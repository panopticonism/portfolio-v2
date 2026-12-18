import Head from "next/head";
import {
  AUTHOR_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SHARE_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "lib/site";

type SeoProps = {
  /** Page-specific title; the site name is appended. Omit for the default title. */
  title?: string;
  description?: string;
  /** Path of the page, starting with "/". Used for the canonical URL. */
  path: string;
  type?: "website" | "article";
};

const Seo = ({ title, description, path, type = "website" }: SeoProps) => {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
  const metaDescription = description || DEFAULT_DESCRIPTION;
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}${SHARE_IMAGE}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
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
