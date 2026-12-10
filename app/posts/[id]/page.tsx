import PostDetails from "../components/postDetails/PostDetails";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PostDetails id={id} />;
}
