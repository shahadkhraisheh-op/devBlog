"use client";
import styles from "./postList.module.css";
import { useSearchParams } from "next/navigation";
import { useApi } from "@/lib/use-api";
import { getPostsData } from "@/service/postSrevice";
import { filterPosts, paginate, updateQuery } from "@/lib/post-utils";
import Filters from "@/components/filtter/Filtter";
import PostCard from "../postCard/PostCards";
import Pagination from "@/components/pagination/pagination";

export default function PostsList() {
  const searchParams = useSearchParams();
  const { data, loading, error } = useApi(getPostsData);
  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const author = searchParams.get("author") ?? "";
  const requestedPage = Number(searchParams.get("page") ?? "1");
  function changeQuery(name: string, value: string) {
    const url = updateQuery(window.location.search, name, value);

    if (name === "q") {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }

  if (loading) {
    return <p role="status">Loading posts...</p>;
  }

  if (error || !data) {
    return <p role="alert">{error || "Unable to load posts."}</p>;
  }

  const filtered = filterPosts(data.posts, q, category, author);
  const result = paginate(filtered, requestedPage);

  return (
    <>
      <Filters
        q={q}
        category={category}
        author={author}
        categories={data.categories}
        authors={data.authors}
        onChange={changeQuery}
        onClear={() => window.history.pushState(null, "", "/posts")}
      />

      {result.total === 0 ? (
        <p className={styles.emptyState} role="status">
          No posts found. Try another search or clear the filters.
        </p>
      ) : (
        <div className={styles.postsGrid}>
          {result.items.map((post) => {
            const postAuthor = data.authors.find(
              (author) => author.id === post.authorId,
            );

            if (!postAuthor) return null;

            return <PostCard key={post.id} post={post} author={postAuthor} />;
          })}
        </div>
      )}

      <div className={styles.listingBottom}>
        <p aria-live="polite">
          {result.total === 0
            ? "Showing 0 posts"
            : `Showing ${result.from}–${result.to} of ${result.total} posts`}
        </p>

        <Pagination
          currentPage={result.currentPage}
          totalPages={result.totalPages}
          onPageChange={(page) => {
            if (page !== result.currentPage) {
              changeQuery("page", String(page));

              window.scrollTo({
                top: 0,
                behavior: "auto",
              });
            }
          }}
        />
      </div>
    </>
  );
}
