import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/profile") {
    return NextResponse.redirect(new URL("/hello", request.nextUrl));
  }
}

//Can Use ReWrite to redirect to another route without changing the URL in the browser more so for Legacy URL's that you want to keep but want to redirect to another route
