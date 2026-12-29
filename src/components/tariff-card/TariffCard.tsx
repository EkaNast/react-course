import type { ReactNode } from "react";
import styles from "./TariffCard.module.css";

export type TariffCardProps = {
  title: string;
  price: string;
  duration: string;
  icon: ReactNode;
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
};

export function TariffCard({
  title,
  price,
  duration,
  icon,
  name,
  value,
  checked,
  onChange
}: TariffCardProps) {
  return (
      <label className={[styles.root, checked && styles.selected].filter(Boolean).join(" ")}>
      <input
        className={styles.radio}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
      />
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
    </label>
  );
}