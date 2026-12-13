import { NextResponse, NextRequest } from "next/server";
import { posts } from "@/app/lib/mock-data";

export function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const author = searchParams.get("author");
  let result = [...posts];

  if (category) {
    result = result.filter((post) => {
      return post.category === category;
    });
  }
  if (search) {
    result = result.filter((post) => {
      return post.title.toLowerCase().includes(search.toLowerCase());
    });
  }
  if (author) {
    result = result.filter((post) => {
      return post.authorId === Number(author);
    });
  }
  return NextResponse.json(result);
}
