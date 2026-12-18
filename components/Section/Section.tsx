import type { ReactNode } from "react";
import styles from "./Section.module.css";

type SectionProps = {
  /** Anchor for links such as /#projects. */
  id?: string;
  title: string;
  children: ReactNode;
};

const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} className={styles.section}>
    <h2 className={styles.title}>{title}</h2>
    {children}
  </section>
);

export default Section;
