import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faBehance, faGithub } from "@fortawesome/free-brands-svg-icons";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ButtonLink } from "components/Button/Button";
import type { Project } from "lib/projects";
import styles from "./Projects.module.css";

/** Featured projects get buttons, the others plain text links. */
const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    { label: "Live site", url: project.livePreview, icon: faArrowUpRightFromSquare },
    { label: "GitHub", url: project.github, icon: faGithub },
    { label: "Behance", url: project.behance, icon: faBehance },
  ].flatMap(({ url, ...link }) => (url ? [{ url, ...link }] : []));

  if (links.length === 0) return null;

  return (
    <ul className={styles.links}>
      {links.map(({ label, url, icon }, index) => {
        const props = {
          href: url,
          target: "_blank",
          rel: "noreferrer",
          "aria-label": `${project.title}: ${label} (opens in a new tab)`,
        };

        return (
          <li key={label}>
            {project.featured ? (
              <ButtonLink {...props} variant={index === 0 ? "primary" : "outline"}>
                <FontAwesomeIcon icon={icon as IconProp} />
                {label}
              </ButtonLink>
            ) : (
              <a {...props}>
                {label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default ProjectLinks;
