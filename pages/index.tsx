import type { GetStaticProps, NextPage } from "next";
import { Approach, EarlierWork, Introduction, Projects, Tech } from "components/homepage";
import Layout from "components/Layout/Layout";
import Seo from "components/Seo/Seo";
import StructuredData from "components/Seo/StructuredData";
import { getFrontpageBlocks, getProjects, type FrontpageCodeBlock } from "lib/notion";
import type { Project } from "lib/projects";

type HomeProps = {
  projects: Project[];
  frontpageBlocks: FrontpageCodeBlock[];
};

const Home: NextPage<HomeProps> = ({ projects, frontpageBlocks }) => (
  <Layout>
    <Seo path="/" />
    <StructuredData />
    <Introduction blocks={frontpageBlocks} />
    <Projects projects={projects} />
    <Approach />
    <EarlierWork projects={projects} />
    <Tech />
  </Layout>
);

// Built statically and refreshed in the background at most once a minute, so
// visitors get a cached page instead of waiting on Notion.
export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const [frontpageBlocks, projects] = await Promise.all([
    getFrontpageBlocks(),
    getProjects(),
  ]);

  return {
    props: { projects, frontpageBlocks },
    revalidate: 60,
  };
};

export default Home;
