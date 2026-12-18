import type { GetStaticProps, NextPage } from "next";
import { Entries } from "components/Entries/Entries";
import Layout from "components/Layout/Layout";
import Seo from "components/Seo/Seo";
import { getPublishedPosts } from "lib/notion";
import type { PostSummary } from "lib/posts";

type BlogProps = {
  posts: PostSummary[];
};

const Blog: NextPage<BlogProps> = ({ posts }) => (
  <Layout>
    <Seo
      title="Blog"
      description="Notes and write-ups on frontend development, React and TypeScript."
      path="/blog"
    />
    <h1>Blog</h1>
    <Entries posts={posts} />
  </Layout>
);

export default Blog;

export const getStaticProps: GetStaticProps<BlogProps> = async () => {
  return {
    props: { posts: await getPublishedPosts() },
    revalidate: 60,
  };
};
