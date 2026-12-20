import Picture from "components/Picture/Picture";
import type { Project } from "lib/projects";

type ProjectImageProps = { project: Project; sizes: string };

const ProjectImage = ({ project, sizes }: ProjectImageProps) =>
  project.image ? (
    <Picture image={project.image} sizes={sizes} alt={`Screenshot of ${project.title}`} />
  ) : null;

export default ProjectImage;
