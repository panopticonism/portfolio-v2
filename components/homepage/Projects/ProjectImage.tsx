import { imageAtWidth, imageSrcSet } from "lib/images";
import type { Project } from "lib/projects";

type ProjectImageProps = { project: Project; widths: number[]; sizes: string };

const ProjectImage = ({ project, widths, sizes }: ProjectImageProps) =>
  project.imageUrl ? (
    <img
      src={imageAtWidth(project.imageUrl, widths[0])}
      srcSet={imageSrcSet(project.imageUrl, widths)}
      sizes={sizes}
      alt={`Screenshot of ${project.title}`}
      loading="lazy"
      decoding="async"
    />
  ) : null;

export default ProjectImage;
