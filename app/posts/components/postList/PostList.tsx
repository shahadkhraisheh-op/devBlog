"use client";

import styles from "./postList.module.css";
import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useApi } from "@/app/lib/use-api";
import { getPostsData } from "@/app/service/postSrevice";
import { updateQuery } from "@/app/lib/post-utils";
import Filters from "@/app/components/filtter/Filtter";
import PostCard from "../postCard/PostCards";
import Pagination from "@/app/components/pagination/pagination";
import Loading from "@/app/components/loading/Loading";
import ErrorMessage from "@/app/components/errorMassege/ErrorMessage";
import NotFound from "@/app/components/notFound/NotFound";
import EmptyState from "@/app/components/emptyState/EmptyState";

export default function PostsList() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const author = searchParams.get("author") ?? "";
  const page = Number(searchParams.get("page") ?? "1");
  const requestedPage = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const loadPosts = useCallback(
    (signal: AbortSignal) =>
      getPostsData(
        {
          search: q,
          category: category,
          author: author,
          page: requestedPage,
          pageSize: 6,
        },
        signal,
      ),
    [q, category, author, requestedPage],
  );

  const { data, loading, error } = useApi(loadPosts);
  function changeQuery(name: string, value: string) {
    const url = updateQuery(window.location.search, name, value);

    if (name === "q") {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }
 function clearFilters() {
   window.history.pushState(null, "", "/posts");
 }
  if (!data) {
    if (error) {
      return (
        <ErrorMessage
          message={error}
          onRetry={() => window.location.reload()}
        />
      );
    }

    return <Loading message="Loading posts"/>;
  }

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const from = data.total === 0 ? 0 : (data.page - 1) * data.pageSize + 1;
  const to = Math.min(data.page * data.pageSize, data.total);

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
       {loading ? (
        <Loading message="Loading posts..." />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={() => window.location.reload()}
        />
      ) : data.total === 0 ? (
        <EmptyState
          title="No posts found"
          message="Try another search or clear the filters."
          onClear={clearFilters}
        />
      ) : (
        <div className={styles.postsGrid}>
          {data.posts.map((post) => {
            const postAuthor = data.authors.find(
              (author) => author.id === post.authorId,
            );

            if (!postAuthor) return null;

            return (
              <PostCard
                key={post.id}
                post={post}
                author={postAuthor}
              />
            );
          })}
        </div>
      )}

      {!loading && !error && (
        <div className={styles.listingBottom}>
          <p aria-live="polite">
            {data.total === 0
              ? "Showing 0 posts"
              : `Showing ${from}–${to} of ${data.total} posts`}
          </p>

          <Pagination
            currentPage={data.page}
            totalPages={totalPages}
            onPageChange={(page) => {
              if (page !== data.page) {
                changeQuery("page", String(page));

                window.scrollTo({
                  top: 0,
                  behavior: "auto",
                });
              }
            }}
          />
        </div>
      )}
    </>
  );
}
