import type { ReactNode } from "react";
import Contact from "components/Contact/Contact";
import Footer from "components/Footer/Footer";
import Header from "components/Header/Header";
import styles from "./Layout.module.css";

/** Everything the pages share: header, contact form and footer. */
const Layout = ({ children }: { children: ReactNode }) => (
  <>
    <Header />
    <main className={styles.main}>
      {children}
      <Contact />
    </main>
    <Footer />
  </>
);

export default Layout;
