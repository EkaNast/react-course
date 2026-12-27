import type { ReactNode } from "react";
import styles from "./CardSurface.module.css";

type CardSurfaceProps = {
  children: ReactNode;
};

export function CardSurface({ children }: CardSurfaceProps) {
  return <div className={styles.root}>{children}</div>;
}