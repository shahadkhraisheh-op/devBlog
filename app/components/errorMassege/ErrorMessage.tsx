"use client";

import styles from "./Error.Message.module.css";

interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  title = "Something went wrong",
  message = "Unable to load data. Please try again.",
  onRetry,
}: ErrorMessageProps) {
  return (
    <div className={styles.container} role="alert">
      <div className={styles.icon}>!</div>

      <h2>{title}</h2>

      <p>{message}</p>

      {onRetry && (
        <button type="button" className={styles.button} onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
