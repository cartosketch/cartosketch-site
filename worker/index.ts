import { digest, fileResponse } from "./files";
import { touch } from "./touch.js";
import routes from "./generated.json";

// Use a distinct Tunnel hostname. Same-host fetch would recurse through Pages.
const publicHost = "https://cartosketch.com";
import { validOrigin } from "./origin";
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

async function dynamic(request, env) {
  if (env.MODE !== "rust" || !originReady(env))
    return empty(503, { "Retry-After": "5" });
  const url = new URL(request.url);
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.set("X-CS-Origin-Key", env.ORIGIN_KEY);
  for (const name of [
    "X-CS-Delivery",
    "X-CS-R2-Get",
    "X-CS-R2-Size",
    "X-Preview-Key",
    "X-CS-Landing",
    "X-P1-Case",
    "X-P1-Fault",
    "X-Preview-Touch",
  ])
    headers.delete(name);
  try {
    if (
      ["GET", "HEAD"].includes(request.method) &&
      /^\/(dash|r|api\/v1\/shares)\//.test(url.pathname)
    ) {
      headers.set(
        "X-CS-Delivery",
        await digest("cartosketch-files-v1:" + env.ORIGIN_KEY),
      );
    }
    const upstream = new Request(
      env.RUST_ORIGIN + url.pathname + url.search,
      request,
    );
    const origin = await fetch(
      new Request(upstream, { headers, redirect: "manual" }),
      { cache: "no-store" },
    );
    // A disconnected tunnel can return an edge error document. Never cache,
    // acknowledge or replay a write when the origin's outcome is unknown.
    if ([502, 503, 504, 530].includes(origin.status)) {
      origin.body?.cancel().catch(() => {});
      return empty(503, { "Retry-After": "5" });
    }
    if (
      origin.headers.has("X-CS-R2-Get") ||
      origin.headers.has("X-CS-R2-Size")
    ) {
      return await fileResponse(request, origin);
    }
    const response = new Response(origin.body, origin);
    response.headers.delete("X-CS-Delivery");
    response.headers.delete("X-CS-Origin-Key");
    for (const [key, value] of Object.entries(privateHeaders))
      response.headers.set(key, value);
    return response;
  } catch {
    return empty(503, { "Retry-After": "5" });
  }
}

function originReady(env) {
  return (
    validOrigin(env.RUST_ORIGIN) &&
    /^[a-f0-9]{64}$/.test(env.ORIGIN_KEY || "") &&
    env.ORIGIN_KEY !== env.SIGNER_KEY
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const preview = env.MODE === "preview";
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (
      preview
        ? !local && !url.hostname.endsWith(".pages.dev")
        : url.origin !== publicHost
    )
      return empty(403);
    const path = url.pathname;
    if (path.includes("//") || /%2f|%5c/i.test(path)) return empty(404);
    // Only the configured proof may
    // be served, without forwarding requests or running first-touch.
    if (path === "/indexnow" || path.startsWith("/indexnow/")) {
      const key = env.INDEXNOW_KEY;
      if (env.MODE !== "rust") return empty(503, { "Retry-After": "5" });
      if (
        !["GET", "HEAD"].includes(request.method) ||
        typeof key !== "string" ||
        !/^[A-Za-z0-9-]{8,128}$/.test(key) ||
        path !== "/indexnow/" + key + ".txt"
      )
        return empty(404);
      return new Response(request.method === "HEAD" ? null : key, {
        headers: {
          ...privateHeaders,
          "Content-Type": "text/plain; charset=utf-8",
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    if (/^\/(ar|de|en|es|fr|it|ja|ko|pt|zh)\/login\/?$/.test(path)) {
      return empty(302, { location: "/login" + url.search });
    }
    if (
      [...routes.dynamic, "/p2-assets"].some(
        (base) => path === base || path.startsWith(base + "/"),
      )
    ) {
      return dynamic(request, env);
    }
    if (!["GET", "HEAD"].includes(request.method)) return empty(404);
    // Let crawlers discover their opt-out. Apply before static redirects,
    // asset reads and first-touch. App routes above have a separate policy.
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
    if (preview) headers.set("X-Robots-Tag", "noindex, nofollow");
    if (html) {
      for (const [k, v] of Object.entries(privateHeaders)) headers.set(k, v);
      if (
        env.MODE === "rust" &&
        request.method === "GET" &&
        !/(?:^|;\s*)cs_utm=/.test(request.headers.get("cookie") || "")
      ) {
        const result =
          env.SIGNER_KEY && originReady(env)
            ? await touch(request, env, headers, key)
            : "missing";
        const region = request.cf?.colo;
        if (/^[A-Z]{3}$/.test(region)) {
          console.log(
            JSON.stringify({
              at: new Date().toISOString(),
              region,
              sign_ms: Number(headers.get("X-P1-Sign-Ms")),
              touch: result,
            }),
          );
        }
        headers.delete("X-P1-Sign-Ms");
      }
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
