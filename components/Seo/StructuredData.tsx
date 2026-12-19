import Head from "next/head";
import { AUTHOR_NAME, DEFAULT_DESCRIPTION, PROFILE_URLS, SITE_URL } from "lib/site";

const personId = `${SITE_URL}/#person`;

const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: AUTHOR_NAME,
      alternateName: "MAL",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      url: `${SITE_URL}/`,
      mainEntity: {
        "@type": "Person",
        "@id": personId,
        name: AUTHOR_NAME,
        alternateName: "MAL",
        jobTitle: "Software Engineer",
        description: DEFAULT_DESCRIPTION,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/illustrated-self.png`,
        sameAs: Object.values(PROFILE_URLS),
      },
    },
  ],
};

/** Tells search engines whose site this is and which profiles belong to you. */
const StructuredData = () => (
  <Head>
    <script
      key="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  </Head>
);

export default StructuredData;
