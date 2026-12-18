import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "components/icons/Logo";
import styles from "./Header.module.css";

const LINKS = [
  { href: "/#projects", label: "Projects" },
  { href: "/#approach", label: "What I bring" },
  { href: "/blog", label: "Blog" },
  { href: "#contact_me", label: "Contact me" },
];

// Same width as the breakpoint in Header.module.css.
const DESKTOP = "(min-width: 800px)";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  // While the mobile menu covers the page: no scrolling behind it, and it
  // closes on Escape or when the window grows into the desktop layout.
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const desktop = window.matchMedia(DESKTOP);

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <Link href="/" aria-label="Home" className={styles.logo} onClick={close}>
        <Logo width={38} height={40} />
      </Link>
      <button
        type="button"
        className={`${styles.burger} ${isOpen ? styles.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="primary-nav"
      >
        <span aria-hidden="true" />
      </button>
      <nav aria-label="Primary">
        <ul id="primary-nav" className={`${styles.list} ${isOpen ? styles.open : ""}`}>
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} onClick={close}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
