import Layout from "components/Layout/Layout";
import { renderBlocks } from "components/Notion/Blocks";
import { GetStaticPaths, GetStaticProps } from "next";
import styles from "./Post.module.css";
import Seo from "components/Seo/Seo";
import { highlightNotionBlocks } from "lib/highlightCode";
import { getPublishedPosts, notionClient } from "lib/notion";
import { withStoredImages } from "lib/storedImages";
import { formatDate, isSameNotionId, type PostSummary } from "lib/posts";

type PostProps = {
  post: PostSummary;
  blocks: { id: string }[];
};

export default function Post({ post, blocks }: PostProps) {
  return (
    <Layout>
      <Seo
        title={post.title}
        description={post.summary}
        path={`/blog/${post.slug}`}
        type="article"
        date={post.date}
      />
      <article className={styles.article}>
        <h1>{post.title}</h1>
        <p className={styles.date}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        {renderBlocks(blocks)}
        {post.previewUrl && (
          <p className={styles.source}>
            <a href={post.previewUrl} target="_blank" rel="noreferrer">
              View the source on CodeSandbox
            </a>
          </p>
        )}
      </article>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts();

  return {
    paths: posts.map((post) => ({ params: { slug: post.slug } })),
    // Unknown slugs are resolved on demand: posts published after the last
    // build, and old /blog/<notion-id> links, which redirect to the slug.
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<PostProps, { slug: string }> = async ({
  params,
}) => {
  const slug = params?.slug ?? "";
  const posts = await getPublishedPosts();

  const legacyMatch = posts.find((post) => isSameNotionId(post.id, slug));
  if (legacyMatch) {
    return {
      redirect: { destination: `/blog/${legacyMatch.slug}`, permanent: true },
    };
  }

  const post = posts.find((candidate) => candidate.slug === slug);
  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  const blocks = await notionClient.blocks.children.list({ block_id: post.id });

  return {
    props: {
      post,
      blocks: await highlightNotionBlocks(await withStoredImages(blocks.results)),
    },
    revalidate: 60,
  };
};
