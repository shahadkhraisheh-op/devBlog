"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApi } from "@/app/lib/use-api";
import { createPost } from "@/app/service/postSrevice";
import { getAuthors } from "@/app/service/authorService";
import { getCategories } from "@/app/service/categories";
import { ApiError } from "@/app/service/apiClinet";
import { getCoverImageUrl } from "@/app/lib/post-cover";
import type { Category } from "@/app/lib/types";
import styles from "./CreatePostForms.module.css";
import Loading from "@/app/components/loading/Loading";
import ErrorMessage from "@/app/components/errorMassege/ErrorMessage";

export default function CreatePostForm() {
  const router = useRouter();

  const {
    data: authors,
    loading: authorsLoading,
    error: authorsError,
    retry: retryAuthors,
  } = useApi(getAuthors);

  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
    retry: retryCategories,
  } = useApi(getCategories);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [authorId, setAuthorId] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [canRetrySubmit, setCanRetrySubmit] = useState(false);

  async function publishPost() {
    if (loading) return;

    if (title.trim().length < 3) {
      setError("Title must contain at least 3 characters.");
      setCanRetrySubmit(false);
      return;
    }

    if (!body.trim()) {
      setError("Please enter post content.");
      setCanRetrySubmit(false);
      return;
    }

    if (!category || !authorId) {
      setError("Please select a category and author.");
      setCanRetrySubmit(false);
      return;
    }

    const imageUrl = getCoverImageUrl(coverImage.trim());
    if (!imageUrl) {
      setError("Enter a direct HTTPS image URL from picsum.photos.");
      setCanRetrySubmit(false);
      return;
    }

    try {
      setLoading(true);
      setError("");
      setCanRetrySubmit(false);

      const newPost = await createPost({
        title: title.trim(),
        body: body.trim(),
        category: category,
        authorId: Number(authorId),
        coverImage: imageUrl,
      });

      router.push(`/posts/${newPost.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create post");
      setCanRetrySubmit(
        !(err instanceof ApiError) ||
          err.status === 0 ||
          err.status === 408 ||
          err.status >= 500,
      );
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void publishPost();
  }

  if (authorsError || categoriesError) {
    return (
      <ErrorMessage
        message={authorsError ?? categoriesError ?? "Unable to load form."}
        onRetry={() => {
          if (authorsError) {
            retryAuthors();
          }
          if (categoriesError) {
            retryCategories();
          }
        }}
      />
    );
  }

  if (authorsLoading || categoriesLoading || !authors || !categories) {
    return <Loading message="Loading form..." />;
  }

  return (
    <section className={styles.container}>
      <Link href="/posts" className={styles.backLink}>
        ← Back to posts
      </Link>

      <h1>Create a post</h1>

      <p className={styles.description}>
        Share your knowledge with the developer community.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="title">Post title</label>

          <input
            id="title"
            type="text"
            placeholder="Enter post title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            minLength={3}
            maxLength={120}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="category">Category</label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category | "")}
              required
            >
              <option value="">Select category</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="author">Author</label>

            <select
              id="author"
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
              required
            >
              <option value="">Select author</option>

              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="coverImage">Cover image URL</label>

          <input
            id="coverImage"
            type="url"
            placeholder="https://picsum.photos/seed/my-post/800/450"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            required
          />

          <small>Use a direct image URL, not the Picsum homepage.</small>
        </div>

        <div className={styles.field}>
          <label htmlFor="body">Post content</label>

          <textarea
            id="body"
            placeholder="Write your post here..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={8}
            required
          />
        </div>

        {error && (
          <ErrorMessage
            title={canRetrySubmit ? "Unable to publish post" : "Check your post"}
            message={error}
            onRetry={
              canRetrySubmit
                ? () => {
                    void publishPost();
                  }
                : undefined
            }
          />
        )}

        <div className={styles.actions}>
          <Link href="/posts" className={styles.cancelButton}>
            Cancel
          </Link>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? "Publishing..." : "Publish post"}
          </button>
        </div>
      </form>
    </section>
  );
}
