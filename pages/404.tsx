import Head from "next/head";
import { ButtonLink } from "components/Button/Button";
import Layout from "components/Layout/Layout";
import { AUTHOR_NAME } from "lib/site";

const NotFound = () => (
  <Layout>
    <Head>
      <title>{`Page not found — ${AUTHOR_NAME}`}</title>
    </Head>
    <h1>Page not found</h1>
    <p style={{ marginBottom: 24 }}>The page may have moved, or the link has a typo.</p>
    <ButtonLink href="/">Go to the homepage</ButtonLink>
  </Layout>
);

export default NotFound;
