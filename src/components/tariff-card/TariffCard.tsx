import type { ReactNode } from "react";
import styles from "./TariffCard.module.css";

type TariffCardProps = {
  title: string;
  price: string;
  duration: string;
  icon: ReactNode;
  //name: string;
  //value: string;
  //checked: boolean;
  //onChange: () => void;
};

export function TariffCard({
  title,
  price,
  duration,
  icon,
}: TariffCardProps) {
  return (
    <div className={styles.root}>
      <span className={styles.top}>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>

        <span className={styles.details}>
          <span className={styles.title}>{title}</span>
          <span className={styles.price}>{price}</span>
        </span>

        <span className={styles.arrow} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M7.5 15L12.5 10L7.5 5"
              stroke="var(--muted-foreground)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>

      <span className={styles.duration}>{duration}</span>
    </div>
  );
}