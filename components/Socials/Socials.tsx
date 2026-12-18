import { icons } from "components/icons";
import styles from "./Socials.module.css";

const PROFILES = [
  { name: "GitHub", url: "https://github.com/PANOPTICONISM", Icon: icons.GitHubIcon },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mariajalmeida/", Icon: icons.LinkedInIcon },
  { name: "Behance", url: "https://www.behance.net/panopticonism", Icon: icons.BehanceIcon },
];

const Socials = () => (
  <ul className={styles.socials}>
    {PROFILES.map(({ name, url, Icon }) => (
      <li key={name}>
        <a href={url} target="_blank" rel="noreferrer" aria-label={`${name} (opens in a new tab)`}>
          <Icon width={24} height={24} />
        </a>
      </li>
    ))}
  </ul>
);

export default Socials;
