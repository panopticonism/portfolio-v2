import Section from "components/Section/Section";
import type { Project } from "lib/projects";
import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";
import styles from "./Projects.module.css";

const EarlierWork = ({ projects }: { projects: Project[] }) => {
  const earlier = projects.filter((project) => !project.featured);
  if (earlier.length === 0) return null;

  return (
    <Section title="Earlier work">
      {earlier.map((project) => (
        <article key={project.id} className={styles.earlier}>
          <div className={styles.thumbnail}>
            <ProjectImage project={project} widths={[400]} sizes="165px" />
          </div>
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.tools.length > 0 && (
              <p className={styles.toolNames}>{project.tools.join(" / ")}</p>
            )}
          </div>
          <ProjectLinks project={project} />
        </article>
      ))}
    </Section>
  );
};

export default EarlierWork;
