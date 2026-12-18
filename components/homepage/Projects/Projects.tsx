import Section from "components/Section/Section";
import SkillIcon from "components/SkillIcon/SkillIcon";
import type { Project } from "lib/projects";
import { toolIcon } from "lib/tools";
import ProjectImage from "./ProjectImage";
import ProjectLinks from "./ProjectLinks";
import styles from "./Projects.module.css";

const FeaturedProject = ({ project }: { project: Project }) => (
  <article className={styles.featured}>
    <div className={styles.stage}>
      <ProjectImage
        project={project}
        widths={[800, 1200, 1600]}
        sizes="(min-width: 1200px) 620px, (min-width: 900px) 54vw, calc(100vw - 64px)"
      />
    </div>
    <div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.tools.length > 0 && (
        <ul className={styles.tags}>
          {project.tools.map((tool) => (
            <li key={tool}>
              <SkillIcon icon={toolIcon(tool)} size={16} />
              {tool}
            </li>
          ))}
        </ul>
      )}
      <ProjectLinks project={project} />
    </div>
  </article>
);

/** Projects with "Featured" ticked in Notion. The rest are in EarlierWork. */
const Projects = ({ projects }: { projects: Project[] }) => (
  <Section id="projects" title="Projects">
    <div className={styles.featuredList}>
      {projects
        .filter((project) => project.featured)
        .map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
    </div>
  </Section>
);

export default Projects;
