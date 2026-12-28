import { NextResponse, type NextRequest } from "next/server";

/**
 * Serve the locally captured 101 Social demo through the App Router mirror
 * handler. Static files in `public/` are handled by Next before this proxy.
 */
export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  if (
    request.nextUrl.pathname === "/insights" ||
    request.nextUrl.pathname.startsWith("/insights/")
  ) {
    return NextResponse.next();
  }

  const target = request.nextUrl.clone();
  target.pathname = "/api/mirror";
  target.search = "";
  target.searchParams.set("path", request.nextUrl.pathname);

  return NextResponse.rewrite(target);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|wp-content|wp-includes|cf-fonts|vendor|mirror-pages|robots\\.txt|sitemap|.*\\..*).*)",
  ],
};
