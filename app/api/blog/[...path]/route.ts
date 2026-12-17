import { NextRequest, NextResponse } from "next/server";
import { serverFetch } from "@/app/lib/server-api";

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{ path: string[] }>;
  },
) {
  const { path } = await context.params;

  const endpoint = "/" + path.join("/");

  const allowed =
    /^\/(posts|authors)(\/\d+)?$/.test(endpoint) ||
    ["/about", "/categories"].includes(endpoint);

  if (!allowed) {
    return NextResponse.json({ detail: "Endpoint not found" }, { status: 404 });
  }

  try {
    const response = await serverFetch(endpoint + request.nextUrl.search);

    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { detail: "Backend connection failed" },
      { status: 502 },
    );
  }
}
