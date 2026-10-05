import { NextResponse, type NextRequest } from "next/server";
import { unlocalizedPath } from "./app/content/lang";

// Language is part of the URL, so visitors and crawlers receive the same HTML.
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const path = unlocalizedPath(pathname);
  const lang = /^\/en(?:\/|$)/.test(pathname) ? "en" : "ar";

  if (/^\/ar(?:\/|$)/.test(pathname)) {
    const destination = request.nextUrl.clone();
    destination.pathname = path;
    return NextResponse.redirect(destination, 308);
  }

  const requestHeaders = new Headers(request.headers);
  // Overwrite client-supplied values before they reach metadata and rendering.
  requestHeaders.set("x-pi-lang", lang);
  requestHeaders.set("x-pi-path", path);
  const destination = request.nextUrl.clone();
  destination.pathname = path;
  const response = lang === "en"
    ? NextResponse.rewrite(destination, { request: { headers: requestHeaders } })
    : NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Language", lang);
  if (process.env.SITE_INDEXING === "disabled") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|_vinext(?:/|$)|assets(?:/|$)|.*\\..*).*)"],
};
