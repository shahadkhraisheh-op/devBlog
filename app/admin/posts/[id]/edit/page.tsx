import { notFound } from "next/navigation";

import { requireUser, serverFetch } from "@/app/lib/server-api";

import { getPostOptions, type EditablePost } from "@/app/lib/admin-posts";

import PostForm from "@/app/components/admin/PostForm";

interface EditPostPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  await requireUser("admin");

  const { id } = await params;

  const postId = Number(id);

  if (!Number.isSafeInteger(postId) || postId <= 0 || postId > 2147483647) {
    notFound();
  }

  const response = await serverFetch(`/posts/${postId}`);

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to load post");
  }

  const post: EditablePost = await response.json();

  const { authors, categories } = await getPostOptions();

  return (
    <section>
      <h1>Edit Post</h1>

      <PostForm
        key={post.id}
        authors={authors}
        categories={categories}
        post={post}
      />
    </section>
  );
}
