import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isUnlockedServer } from "@/lib/unlock";

const LOCKED_PATHS = ["/login", "/letter", "/journey", "/our-moment"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isUnlockedServer()) {
    if (LOCKED_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    if (pathname.startsWith("/images/") || pathname.startsWith("/music/")) {
      return new NextResponse("Locked until 23/12/2026 12:00 AM IST", { status: 403 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/login/:path*",
    "/letter",
    "/letter/:path*",
    "/journey",
    "/journey/:path*",
    "/our-moment",
    "/our-moment/:path*",
    "/images/:path*",
    "/music/:path*",
  ],
};
