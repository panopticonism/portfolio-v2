import { IconProps } from "./types";

// Single-colour logo that inherits the text colour, so it follows the theme.
export const Vercel = (props: IconProps) => {
  const { width, height } = props;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="m24 22.525h-24l12-21.05z" />
    </svg>
  );
};
