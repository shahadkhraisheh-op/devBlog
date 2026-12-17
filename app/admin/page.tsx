import Link from "next/link";
import { requireUser } from "@/app/lib/server-api";

export default async function AdminPage() {
  const admin = await requireUser("admin");

  return (
    <section>
      <h1>Admin Dashboard</h1>

      <p>Welcome, {admin.name}</p>

      <div>
        <Link href="/admin/users">Manage Users</Link>
      </div>

      <div>
        <Link href="/admin/posts">Manage Posts</Link>
      </div>

      <div>
        <Link href="/posts/create">Create Post</Link>
      </div>

      <div>
        <Link href="/posts">View Blog</Link>
      </div>
    </section>
  );
}
