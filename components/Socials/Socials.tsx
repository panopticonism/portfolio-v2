import { icons } from "components/icons";
import { PROFILE_URLS } from "lib/site";
import styles from "./Socials.module.css";

const PROFILES = [
  { name: "GitHub", url: PROFILE_URLS.github, Icon: icons.GitHubIcon },
  { name: "LinkedIn", url: PROFILE_URLS.linkedin, Icon: icons.LinkedInIcon },
  { name: "Behance", url: PROFILE_URLS.behance, Icon: icons.BehanceIcon },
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
