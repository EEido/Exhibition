// frontend/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PIANO_ACCESS_KEY = process.env.PIANO_ACCESS_KEY;
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/auth/login") {
    const pianoAccessParam = request.nextUrl.searchParams.get("pianoAccess");

    // If the 'pianoAccess' parameter is NOT the correct secret key, rewrite to /not-found and set 404
    if (pianoAccessParam !== PIANO_ACCESS_KEY) {
      return NextResponse.rewrite(new URL("/not-found", request.url), { status: 404 });
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
};
