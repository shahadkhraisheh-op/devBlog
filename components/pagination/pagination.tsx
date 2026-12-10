import styles from "./pagination.module.css";
import Button from "../button/Button";

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}
export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: Props) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <nav className={styles.pagination} aria-label="Post pagination">
      <Button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <span className={styles.desktopLabel}>← Previous</span>
        <span className={styles.mobileLabel}>← Prev</span>
      </Button>
      <div className={styles.pageNumbers}>
        {pages.map((page) => (
          <Button
            className={styles.pageButton}
            key={page}
            variant={page === currentPage ? "primary" : "secondary"}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        ))}
      </div>
      <span className={styles.mobilePage}>
        Page {currentPage} of {totalPages}
      </span>
      <Button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next →
      </Button>
    </nav>
  );
}
