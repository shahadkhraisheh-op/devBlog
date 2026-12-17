import PostForm from "@/app/components/admin/PostForm";

import { requireUser } from "@/app/lib/server-api";
import { getPostOptions } from "@/app/lib/admin-posts";

export default async function CreatePostPage() {
  await requireUser("admin");

  const { authors, categories } = await getPostOptions();

  return (
    <section>
      <h1>Create Post</h1>

      <PostForm authors={authors} categories={categories} />
    </section>
  );
}
