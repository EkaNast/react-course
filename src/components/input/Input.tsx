import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./Input.module.css";

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> & {
  label?: string;
  size?: "large" | "regular" | "small";
  error?: boolean;
};

export function Input({
  label,
  size = "large",
  error,
  className,
  ...rest
}: InputProps) {
  const id = useId();
  const isEmpty =
    !rest.placeholder && (rest.value ?? rest.defaultValue ?? "") === "";

  return (
    <div className={styles.root}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      )}

      <input
        {...rest}
        id={id}
        className={[
          styles.input,
          size !== "large" && styles[size],
          size === "regular" && isEmpty && styles.empty,
          error && styles.error,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        aria-invalid={error ? true : rest["aria-invalid"]}
      />
    </div>
  );
}