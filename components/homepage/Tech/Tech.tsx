import Section from "components/Section/Section";
import SkillIcon from "components/SkillIcon/SkillIcon";
import { SKILLS } from "lib/site";
import styles from "./Tech.module.css";

const Tech = () => (
  <Section title="Tech stack">
    <ul className={styles.list}>
      {SKILLS.map(({ title, icon }) => (
        <li key={title}>
          <SkillIcon icon={icon} size={24} />
          {title}
        </li>
      ))}
    </ul>
  </Section>
);

export default Tech;
