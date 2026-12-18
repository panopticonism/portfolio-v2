import Socials from "components/Socials/Socials";
import { ThemeSwitch } from "components/ThemeSwitch/ThemeSwitch";
import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <span>© 2021 – {new Date().getFullYear()} MAL. All rights reserved.</span>
    <div className={styles.actions}>
      <ThemeSwitch />
      <Socials />
    </div>
  </footer>
);

export default Footer;
