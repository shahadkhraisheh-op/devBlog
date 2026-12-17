import Link from "next/link";

import { requireUser, serverFetch } from "@/app/lib/server-api";

import type { PostPage } from "@/app/lib/admin-posts";

import DeletePostButton from "@/app/components/admin/DeletePostButton";

import styles from "./Posts.module.css";

interface ManagePostsProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function ManagePosts({ searchParams }: ManagePostsProps) {
  await requireUser("admin");

  const query = await searchParams;

  const requestedPage = Number(query.page ?? 1);

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= 1000000
      ? requestedPage
      : 1;

  const pageSize = 6;

  const response = await serverFetch(
    `/posts?page=${page}&page_size=${pageSize}`,
  );

  if (!response.ok) {
    throw new Error("Failed to load posts");
  }

  const data: PostPage = await response.json();

  const totalPages = Math.max(1, Math.ceil(data.total / data.page_size));

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h1>Manage Posts</h1>

        <Link href="/posts/create" className={styles.create}>
          + Create Post
        </Link>
      </div>

      <p>Total Posts: {data.total}</p>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.items.map((post) => (
              <tr key={post.id}>
                <td>{post.id}</td>

                <td>{post.title}</td>

                <td>{post.category}</td>

                <td>
                  <div className={styles.actions}>
                    <Link href={`/posts/${post.id}`}>View</Link>

                    <Link href={`/admin/posts/${post.id}/edit`}>Edit</Link>

                    <DeletePostButton id={post.id} title={post.title} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data.items.length === 0 && <p>No posts found on this page.</p>}
      </div>

      <nav className={styles.pagination} aria-label="Post pagination">
        {page > 1 && (
          <Link href={`/admin/posts?page=${Math.min(page - 1, totalPages)}`}>
            Previous
          </Link>
        )}

        <span>
          Page {page} of {totalPages}
        </span>

        {page < totalPages && (
          <Link href={`/admin/posts?page=${page + 1}`}>Next</Link>
        )}
      </nav>
    </section>
  );
}
