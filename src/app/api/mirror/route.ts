import { promises as fs } from "node:fs";
import path from "node:path";
import { adaptMirror, launchPage } from "@/lib/launch";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const PAGE_ROOT = path.join(process.cwd(), "src", "mirror-pages");
const pageCache = new Map<string, Promise<string | null>>();

function notFoundDocument(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page not found | 101 Social</title>
    <style>
      html, body { margin: 0; background: #0a0a0a; color: #f4f2ee; font-family: Inter, Arial, sans-serif; }
      main { min-height: 100vh; display: grid; place-content: center; gap: 20px; padding: 48px; text-align: center; }
      h1 { font-size: clamp(48px, 9vw, 132px); line-height: .88; letter-spacing: -.05em; margin: 0; text-transform: uppercase; }
      p { color: #b9b6af; margin: 0; }
      a { display: inline-block; margin-top: 16px; color: #f4f2ee; font-weight: 600; text-decoration: none; border-bottom: 1px solid currentColor; padding-bottom: 4px; }
    </style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <p>This page has not been captured in the local demo.</p>
      <div><a href="/">Back to home</a></div>
    </main>
  </body>
</html>`;
}

function redirectTarget(pathname: string): string | null {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  // Match the live reference's canonical redirects.
  if (normalized === "/industries/") {
    return "/work/";
  }
  const firstAuthorPage = normalized.match(/^(\/author\/[^/]+\/)page\/1\/$/);
  if (firstAuthorPage) {
    return firstAuthorPage[1];
  }
  return null;
}

async function readPage(pathname: string): Promise<string | null> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  if (!decoded.startsWith("/") || decoded.includes("\0") || decoded.includes("..")) {
    return null;
  }

  const slug = decoded.replace(/^\/+|\/+$/g, "");
  const clean = slug === "101-talent" ? "101-influence" : slug;

  if (process.env.NODE_ENV === "production") {
    const cached = pageCache.get(clean);
    if (cached) {
      return cached;
    }

    const pending = readPageFile(clean);
    pageCache.set(clean, pending);
    return pending;
  }

  return readPageFile(clean);
}

async function readPageFile(clean: string): Promise<string | null> {
  const launch = launchPage(clean);
  if (launch) return launch;
  const candidates = clean
    ? [
        path.join(PAGE_ROOT, clean, "index.html"),
        path.join(PAGE_ROOT, `${clean}.html`),
      ]
    : [path.join(PAGE_ROOT, "index.html")];

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(path.resolve(PAGE_ROOT) + path.sep)) {
      continue;
    }
    try {
      const html = await fs.readFile(resolved, "utf8");
      // Keep the shared navigation consistent across captured pages.
      return adaptMirror(html, clean === "");
    } catch {
      // Try the next candidate.
    }
  }

  return null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const explicitPath = url.searchParams.get("path");
  // A proxy rewrite keeps the original page URL visible to this route handler,
  // while direct requests pass the target through `?path=`.
  const pathname =
    explicitPath ?? (url.pathname === "/api/mirror" ? "/" : url.pathname);

  const location = redirectTarget(pathname);
  if (location) {
    return new Response(null, {
      status: 301,
      headers: {
        location,
        "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  }

  const html = await readPage(pathname);

  if (!html) {
    return new Response(notFoundDocument(), {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    });
  }

  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": process.env.NODE_ENV === "development" ? "no-store" : "public, no-cache",
    },
  });
}

export async function HEAD(request: Request) {
  return GET(request);
}
