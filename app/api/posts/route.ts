import { NextResponse } from "next/server";
import { posts } from "@/lib/mock-data";

export function GET() {
  return NextResponse.json(posts);
}
