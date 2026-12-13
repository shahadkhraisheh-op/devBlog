import { NextResponse } from "next/server";
import { posts, authors, categories } from "@/app/lib/mock-data";

export function GET() {
  return NextResponse.json({
    authors,
    description:
      "devblog is a small blog where our team shares what we learn about CSS, React, TypeScript, testing and performance.",
    stats: [
      { value: posts.length, label: "posts published" },
      { value: authors.length, label: "authors" },
      { value: categories.length, label: "topics" },
      { value: 2024, label: "founded" },
    ],
    reviewNote:
      "Every post is reviewed by another team member before it goes live, and code samples are tested.",
  });
}
