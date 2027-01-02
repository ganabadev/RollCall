import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "token";

export function proxy(request: NextRequest) {
  if (!request.cookies.has(SESSION_COOKIE)) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/billings/:path*",
    "/dashboard/:path*",
    "/days/:path*",
    "/lectures/:path*",
    "/notifications/:path*",
    "/qr-sessions/:path*",
    "/records/:path*",
    "/reports/:path*",
    "/settings/:path*",
    "/students/:path*",
  ],
};
