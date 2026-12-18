import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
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
  const { pathname } = useRouter();
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  // While the mobile menu covers the page: no scrolling or tabbing to what is
  // behind it, and it closes on Escape or when the window grows into the
  // desktop layout.
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      burger.current?.focus();
    };
    const desktop = window.matchMedia(DESKTOP);

    const covered = [...(header.current?.parentElement?.children ?? [])].filter(
      (element) => element !== header.current,
    );

    covered.forEach((element) => element.toggleAttribute("inert", true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      covered.forEach((element) => element.toggleAttribute("inert", false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <header ref={header} className={styles.header}>
      <Link href="/" aria-label="Home" className={styles.logo} onClick={close}>
        <Logo width={38} height={40} />
      </Link>
      <button
        ref={burger}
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
              <Link
                href={href}
                onClick={close}
                aria-current={pathname === href ? "page" : undefined}
              >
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
