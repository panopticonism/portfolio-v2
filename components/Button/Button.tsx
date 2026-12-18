import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "outline";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export const ButtonLink = ({ variant = "outline", ...props }: ButtonLinkProps) => (
  <Link {...props} className={`${styles.button} ${styles[variant]}`} />
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export const Button = ({ variant = "outline", ...props }: ButtonProps) => (
  <button type="button" {...props} className={`${styles.button} ${styles[variant]}`} />
);
