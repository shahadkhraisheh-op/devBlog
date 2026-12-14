import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  title?: string;
  message?: string;
  onClear?: () => void;
}

export default function EmptyState({
  title = "No results found",
  message = "Try another search or clear the filters.",
  onClear,
}: EmptyStateProps) {
  return (
    <div className={styles.container} role="status">
      <h2>{title}</h2>

      <p>{message}</p>

      {onClear && (
        <button type="button" className={styles.button} onClick={onClear}>
          Clear filters
        </button>
      )}
    </div>
  );
}
