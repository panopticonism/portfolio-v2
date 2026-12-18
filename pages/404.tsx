import Head from "next/head";
import { ButtonLink } from "components/Button/Button";
import Layout from "components/Layout/Layout";

const NotFound = () => (
  <Layout>
    <Head>
      <title>Page not found — MAL</title>
    </Head>
    <h1>Page not found</h1>
    <p style={{ marginBottom: 24 }}>The page may have moved, or the link has a typo.</p>
    <ButtonLink href="/">Go to the homepage</ButtonLink>
  </Layout>
);

export default NotFound;
