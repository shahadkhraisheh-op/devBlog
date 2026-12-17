"use client";

import { useActionState, useState } from "react";

import { savePost } from "@/app/action/admin";

import type { FormState } from "@/app/lib/auth-types";

import type { AuthorOption, EditablePost } from "@/app/lib/admin-posts";

import styles from "./PostForm.module.css";

interface PostFormProps {
  authors: AuthorOption[];
  categories: string[];
  post?: EditablePost;
}

const initialState: FormState = {};

export default function PostForm({ authors, categories, post }: PostFormProps) {
  const [state, action, pending] = useActionState(savePost, initialState);

  const [title, setTitle] = useState(post?.title ?? "");

  const [body, setBody] = useState(post?.body ?? "");

  const [authorId, setAuthorId] = useState(
    post?.authorId ?? authors[0]?.id ?? "",
  );

  const [category, setCategory] = useState(
    post?.category ?? categories[0] ?? "",
  );

  const [coverImage, setCoverImage] = useState(post?.coverImage ?? "");

  return (
    <form action={action} className={styles.form}>
      {post && <input type="hidden" name="postId" value={post.id} />}

      <label>
        Title
        <input
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          required
        />
      </label>

      <label>
        Author
        <select
          name="authorId"
          value={authorId}
          onChange={(e) => setAuthorId(Number(e.target.value))}
          required
        >
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Category
        <select
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label>
        Cover Image
        <input
          name="coverImage"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="Enter image URL"
        />
      </label>

      <label>
        Content
        <textarea
          name="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={10}
          required
        />
      </label>

      {state.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || authors.length === 0 || categories.length === 0}
      >
        {pending ? "Saving..." : post ? "Save Changes" : "Publish Post"}
      </button>

      {(!authors.length || !categories.length) && (
        <p role="alert">An author and category are required.</p>
      )}
    </form>
  );
}
