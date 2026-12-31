import routes from "./generated.json";
const privateHeaders = {
  "cache-control": "private, no-store",
  "cdn-cache-control": "no-store",
};

function empty(status, extra = {}) {
  return new Response(null, {
    status,
    headers: { ...privateHeaders, ...extra },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) &&
      !url.hostname.endsWith(".pages.dev")
    )
      return empty(403);
    const path = url.pathname;
    if (path.includes("//") || /%2f|%5c/i.test(path)) return empty(404);
    if (path === "/internal" || path.startsWith("/internal/"))
      return empty(404);
    if (
      routes.reserved.some(
        (base) => path === base || path.startsWith(base + "/"),
      )
    ) {
      return empty(503);
    }
    if (!["GET", "HEAD"].includes(request.method)) return empty(404);
    // Let crawlers discover their opt-out. Apply before static redirects,
    // and asset reads.
    if (
      path !== "/robots.txt" &&
      /\b(?:ClaudeBot|Claude-SearchBot|Claude-User|Claude-Web|anthropic-ai)\b/i.test(
        request.headers.get("user-agent") || "",
      )
    )
      return empty(403);
    const key = path === "/" ? path : path.replace(/\/$/, "");
    const prefix = Object.keys(routes.prefixes).find((p) => key.startsWith(p));
    const exact = Object.hasOwn(routes.redirects, key) && routes.redirects[key];
    const rule = exact || (prefix && routes.prefixes[prefix]);
    if (rule) {
      const location =
        rule.to + (exact ? "" : key.slice(prefix.length)) + url.search;
      if (
        !location.startsWith("/") ||
        new URL(location, url).origin !== url.origin
      )
        return empty(404);
      return empty(rule.status, { location });
    }
    const entry = Object.hasOwn(routes.files, key) && routes.files[key];
    if (!entry) return empty(404);
    const html = entry.file.endsWith(".html");
    if (html && request.headers.has("X-Inertia")) return empty(404);
    const assetPath = html ? key : "/" + entry.file;
    const file = await env.ASSETS.fetch(
      new Request(new URL(assetPath, url.origin), { method: request.method }),
    );
    if (file.status !== 200) return empty(502);
    const headers = new Headers(entry.headers);
    if (!headers.has("content-type"))
      headers.set(
        "content-type",
        file.headers.get("content-type") || "application/octet-stream",
      );
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Robots-Tag", "noindex, nofollow");
    if (html) {
      for (const [k, v] of Object.entries(privateHeaders)) headers.set(k, v);
    } else {
      headers.set(
        "Cache-Control",
        key.startsWith("/vite-static/assets/") || key.startsWith("/_astro/")
          ? "public, max-age=31536000, immutable"
          : "public, max-age=0, must-revalidate",
      );
    }
    return new Response(request.method === "HEAD" ? null : file.body, {
      headers,
    });
  },
};
