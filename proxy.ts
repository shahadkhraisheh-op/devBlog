import { Role } from './app/lib/auth-types';
import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("access_token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  try {
    const secret = process.env.JWT_SECRET_KEY;
    if (!secret) {
      throw new Error("Missing JWT secret");
    }
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(secret),
      {
        algorithms: ["HS256"],
        issuer: "devblog-api",
        audience: "devblog",
        requiredClaims: ["sub", "iat", "exp"],
      },
    );
    if (payload.role !== "admin" && payload.role !== "user" && payload.role!=="author") {
      throw new Error("Invalid role");
    }
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("access_token");
    return response;
  }
}
export const config = {
  matcher: [
    "/posts/:path*",
    "/about/:path*",
    "/authors/:path*",
    "/admin/:path*",
  ],
};
