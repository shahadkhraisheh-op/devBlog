import styles from "./Filtter.module.css";
import { useEffect, useState } from "react";
import type { Author, Category } from "@/app/lib/types";

interface Props {
  q: string;
  category: string;
  author: string;
  categories: Category[];
  authors: Author[];
  onChange: (name: string, value: string) => void;
  onClear: () => void;
}

export default function Filters({
  q,
  category,
  author,
  categories,
  authors,
  onChange,
  onClear,
}: Props) {
  const [searchText, setSearchText] = useState(q);

  useEffect(() => {
    if (searchText === q) {
      return;
    }

    const timeoutId = setTimeout(() => onChange("q", searchText), 300);
    return () => clearTimeout(timeoutId);
  }, [onChange, q, searchText]);

  return (
    <div className={styles.filters}>
      <label className={styles.search}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </svg>
        <input
          aria-label="Search posts by title"
          placeholder="Search posts by title..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </label>
      <select
        aria-label="Category"
        value={category}
        onChange={(e) => onChange("category", e.target.value)}
      >
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select
        aria-label="Author"
        value={author}
        onChange={(e) => onChange("author", e.target.value)}
      >
        <option value="">All authors</option>
        {authors.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>
      {(q || category || author) && (
        <button type="button" className={styles.clearFilters} onClick={onClear}>
          × Clear filters
        </button>
      )}
    </div>
  );
}
