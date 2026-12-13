import type { Post } from "./mock-data";

export const PAGE_SIZE = 6;

export function filterPosts(
  posts: Post[],
  q: string,
  category: string,
  author: string,
): Post[] {
  const query = q.trim().toLowerCase();
  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(query) &&
      (!category || post.category === category) &&
      (!author || String(post.authorId) === author),
  );
}

export function paginate<T>(items: T[], requestedPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const validPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const currentPage = Math.min(validPage, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  return {
    items: items.slice(start, start + PAGE_SIZE),
    currentPage,
    totalPages,
    from: items.length ? start + 1 : 0,
    to: Math.min(start + PAGE_SIZE, items.length),
    total: items.length,
  };
}

export function updateQuery(
  current: string,
  name: string,
  value: string,
): string {
  const params = new URLSearchParams(current);
  if (!value || (name === "page" && value === "1")) params.delete(name);
  else params.set(name, value);
  if (name !== "page") params.delete("page");
  const query = params.toString();
  return query ? `/posts?${query}` : "/posts";
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
