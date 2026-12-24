import { useId } from "react";
import styles from "./Input.module.css";

type InputProps = {
  label: string;
  placeholder?: string;
  disabled?: boolean;
  size?: "large" | "regular" | "small";
  state?: "empty" | "placeholder" | "value" | "focus" | "error" | "errorFocus";
  defaultValue?: string;
};

export function Input({
  label,
  placeholder,
  disabled,
  size = "large",
  state = "empty",
  defaultValue

}: InputProps) {
  const id = useId();
  const sizeClass = size === "large" ? "" : styles[size];
  const stateClass = state === "placeholder" || state === "value" ? "" : styles[state];

  return (
    <div className={styles.root}>
      <label className={styles.label} htmlFor={id}>
        {label}
        
      </label>
      <input
      className={`${styles.input} ${sizeClass} ${stateClass}`}
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        defaultValue={defaultValue}
      />
    </div>
  );
}