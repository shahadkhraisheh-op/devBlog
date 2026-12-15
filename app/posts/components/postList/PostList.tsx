"use client";

import styles from "./postList.module.css";
import { useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { useApi } from "@/app/lib/use-api";
import { getPosts } from "@/app/service/postSrevice";
import { getAuthors } from "@/app/service/authorService";
import { getCategories } from "@/app/service/categories";
import { updateQuery } from "@/app/lib/post-utils";

import Filters from "@/app/components/filtter/Filtter";
import PostCard from "../postCard/PostCards";
import Pagination from "@/app/components/pagination/pagination";
import Loading from "@/app/components/loading/Loading";
import ErrorMessage from "@/app/components/errorMassege/ErrorMessage";
import EmptyState from "@/app/components/emptyState/EmptyState";

export default function PostsList() {
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const author = searchParams.get("author") ?? "";

  const rawPage = searchParams.get("page");
  const page = Number(rawPage ?? "1");
  const validPage = Number.isSafeInteger(page) && page > 0;

  const requestedPage = validPage ? page : 1;

  useEffect(() => {
    if (rawPage !== null && !validPage) {
      const params = new URLSearchParams(window.location.search);
      params.set("page", "1");
      window.history.replaceState(null, "", `/posts?${params.toString()}`);
    }
  }, [rawPage, validPage]);

  const loadPosts = useCallback(
    async (signal: AbortSignal) => {
      const postsPage = await getPosts(
        {
          search: q,
          category,
          author,
          page: requestedPage,
          pageSize: 6,
        },
        signal,
      );

      const currentParams = new URLSearchParams(window.location.search);
      const currentPage = Number(currentParams.get("page") ?? "1");
      const filtersMatch =
        (currentParams.get("q") ?? "") === q &&
        (currentParams.get("category") ?? "") === category &&
        (currentParams.get("author") ?? "") === author;

      if (
        !signal.aborted &&
        filtersMatch &&
        currentPage === requestedPage &&
        postsPage.page !== requestedPage
      ) {
        currentParams.set("page", String(postsPage.page));
        window.history.replaceState(
          null,
          "",
          `/posts?${currentParams.toString()}`,
        );
      }

      return postsPage;
    },
    [q, category, author, requestedPage],
  );

  const {
    data: postsPage,
    loading: postsLoading,
    error: postsError,
    retry: retryPosts,
  } = useApi(loadPosts);
  const {
    data: authors,
    error: authorsError,
    retry: retryAuthors,
  } = useApi(getAuthors);
  const {
    data: categories,
    error: categoriesError,
    retry: retryCategories,
  } = useApi(getCategories);

  const changeQuery = useCallback((name: string, value: string) => {
    const url = updateQuery(window.location.search, name, value);

    if (name === "q") {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }, []);

  const clearFilters = useCallback(() => {
    window.history.pushState(null, "", "/posts");
  }, []);

  const retryMetadata = useCallback(() => {
    if (authorsError) {
      retryAuthors();
    }
    if (categoriesError) {
      retryCategories();
    }
  }, [authorsError, categoriesError, retryAuthors, retryCategories]);

  if (authorsError || categoriesError) {
    return (
      <ErrorMessage
        message={authorsError ?? categoriesError ?? "Unable to load filters."}
        onRetry={retryMetadata}
      />
    );
  }

  if (!authors || !categories) {
    return <Loading message="Loading posts..." />;
  }

  if (!postsPage) {
    if (postsError) {
      return <ErrorMessage message={postsError} onRetry={retryPosts} />;
    }

    return <Loading message="Loading posts..." />;
  }

  const data = {
    posts: postsPage.items,
    authors,
    categories,
    total: postsPage.total,
    page: postsPage.page,
    pageSize: postsPage.page_size,
  };
  const authorsById = new Map(data.authors.map((author) => [author.id, author]));
  const postsWithAuthors = data.posts.flatMap((post) => {
    const postAuthor = authorsById.get(post.authorId);
    return postAuthor ? [{ post, author: postAuthor }] : [];
  });

  if (postsWithAuthors.length !== data.posts.length) {
    return (
      <ErrorMessage
        message="The backend returned a post with an unknown author."
        onRetry={() => {
          retryPosts();
          retryAuthors();
        }}
      />
    );
  }

  const totalPages = Math.max(1, Math.ceil(data.total / data.pageSize));

  const from = data.total === 0 ? 0 : (data.page - 1) * data.pageSize + 1;

  const to = Math.min(data.page * data.pageSize, data.total);

  function handlePageChange(page: number) {
    if (page !== data.page) {
      changeQuery("page", String(page));

      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }
  }

  return (
    <>
      <Filters
        q={q}
        category={category}
        author={author}
        key={q}
        categories={data.categories}
        authors={data.authors}
        onChange={changeQuery}
        onClear={clearFilters}
      />

      {postsLoading ? (
        <Loading message="Loading posts..." />
      ) : postsError ? (
        <ErrorMessage message={postsError} onRetry={retryPosts} />
      ) : data.total === 0 ? (
        <EmptyState
          title="No posts found"
          message="Try another search or clear the filters."
          onClear={clearFilters}
        />
      ) : (
        <div className={styles.postsGrid}>
          {postsWithAuthors.map(({ post, author }) => (
            <PostCard key={post.id} post={post} author={author} />
          ))}
        </div>
      )}

      {!postsLoading && !postsError && (
        <div className={styles.listingBottom}>
          <p aria-live="polite">
            {data.total === 0
              ? "Showing 0 posts"
              : `Showing ${from}–${to} of ${data.total} posts`}
          </p>

          <Pagination
            currentPage={data.page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
}
