import { useId } from "react";
import type { ReactNode } from "react";
import styles from "./CityField.module.css";

export type CityFieldProps = {
  label: string;
  city: string;
  suggestions: string[];
  onOpen: () => void;
  onSelect: (city: string) => void;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  disabled?: boolean
};

export function CityField({
  label,
  city,
  suggestions,
  onOpen,
  onSelect,
  leftIcon,
  rightIcon,
  disabled
}: CityFieldProps) {
  const labelId = useId();
  const cityId = useId();

  return (
    <div className={styles.root}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>

      <button
        type="button"
        className={styles.select}
        onClick={onOpen}
        aria-labelledby={`${labelId} ${cityId}`}
        title={city}
        disabled={disabled}
      >
        {leftIcon && (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
        )}
        <span id={cityId} className={styles.city}>
          {city}
        </span>
        {rightIcon && (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
        )}
            </button>

      <div className={styles.suggestions}>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            className={styles.suggestion}
            onClick={() => onSelect(suggestion)}
            disabled={disabled}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}