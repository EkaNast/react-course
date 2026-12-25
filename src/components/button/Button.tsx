import type { ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "large" | "regular" | "small";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size = "large",
  type = "button",
  disabled,
}: ButtonProps) {
  const sizeClass = size === "large" ? "" : styles[size];

  return (
    <button
      className={`${styles.root} ${styles[variant]} ${sizeClass}`}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}