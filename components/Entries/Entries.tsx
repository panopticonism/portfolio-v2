import Link from "next/link";
import { imageAtWidth } from "lib/images";
import type { PostSummary } from "lib/posts";
import styles from "./Entries.module.css";

export const Entries = ({ posts }: { posts: PostSummary[] }) => (
  <ul className={styles.entries}>
    {posts.map(({ id, slug, title, summary, tags, icon }) => (
      <li key={id} className={styles.entry}>
        <span className={styles.icon} aria-hidden="true">
          {icon?.type === "emoji" && icon.emoji}
          {icon?.type === "image" && (
            <img src={imageAtWidth(icon.url, 64)} alt="" width={28} height={28} />
          )}
        </span>
        <div>
          <h2 className={styles.title}>
            <Link href={`/blog/${slug}`}>{title}</Link>
          </h2>
          {summary && <p className={styles.summary}>{summary}</p>}
          {tags.length > 0 && (
            <p className={styles.tags}>{tags.map(({ name }) => name).join(" · ")}</p>
          )}
        </div>
      </li>
    ))}
  </ul>
);
