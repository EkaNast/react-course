import styles from "./Button.module.css";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "large" | "regular" | "small";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export function Button({
  children,
  variant = "primary",
  size = "large",
  type = "button",
  leftIcon,
  rightIcon,
  className,
  ...rest
}: ButtonProps) {
   const classes = [
    styles.root,
    styles[variant],
    size !== "large" && styles[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
    
    return (
    <button className={classes} type={type} {...rest}>
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}