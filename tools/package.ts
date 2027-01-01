import { previewGuard } from "./guard";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, statSync, unlinkSync } from "node:fs";
import retired from "../src/data/noindex.json";
import rules from "../pages/routes.json";

function list() {
  return Array.from(
    new Bun.Glob("**/*").scanSync({ cwd: "dist", onlyFiles: true, dot: true }),
  ).sort();
}
const files: Record<string, { file: string; headers: Record<string, string> }> =
  {};
for (const file of list()) {
  if (file.split("/").at(-1) === ".DS_Store") {
    unlinkSync("dist/" + file);
    continue;
  }
  if (file === "404.html") continue;
  if (/^(_worker\.js|_routes\.json|functions)(\/|$)/.test(file))
    throw Error("Executable Pages output is not permitted");
  if (
    !/^[\w/.-]+\.[\w]+$/.test(file) ||
    file.split("/").some((x) => x.startsWith(".")) ||
    file.endsWith(".map")
  )
    throw Error("Unexpected asset " + file);
  if (statSync("dist/" + file).size > 25 * 1024 * 1024)
    throw Error("Pages asset too large " + file);
  const html = file.endsWith(".html");
  const path =
    file === "index.html"
      ? "/"
      : /(^|\/)blog\/feed\.rss$/.test(file)
        ? "/" + file.slice(0, -4)
        : "/" + file.replace(/\.html$/, "");
  const headers: Record<string, string> = {};
  if (html) {
    headers["content-type"] = "text/html; charset=utf-8";
    if ((retired as string[]).includes(path.replace(/^\/[a-z]{2}\//, "/")))
      headers["x-robots-tag"] = "noindex, follow";
  }
  if (path === "/sitemap.xml")
    headers["content-type"] = "application/xml; charset=utf-8";
  if (path === "/llms.txt")
    headers["content-type"] = "text/plain; charset=utf-8";
  if (path.endsWith(".webmanifest"))
    headers["content-type"] = "application/manifest+json";
  if (path === "/pinterest/blog.xml" || path === "/pinterest/gallery.xml") {
    headers["x-robots-tag"] = "noindex, nofollow";
    headers["content-type"] = "application/rss+xml; charset=utf-8";
  }
  if (path.endsWith("/blog/feed") || path.endsWith("/gallery/feed.xml"))
    headers["content-type"] = "application/rss+xml; charset=utf-8";
  if (
    Object.hasOwn(files, path) ||
    Object.hasOwn(rules.redirects, path) ||
    rules.reserved.some((p) => path === p || path.startsWith(p + "/"))
  )
    throw Error("Duplicate or reserved " + path);
  files[path] = { file, headers };
}
writeFileSync("pages/generated.json", JSON.stringify({ files, ...rules }));
// Native Pages rules for the production artifact. The preview-only guard is
// built separately and has no upstream, credentials or application bindings.
const redirects = Object.entries(rules.redirects).map(
  ([path, rule]) => path + " " + rule.to + " " + rule.status,
);
const headers = [
  "https://cartosketch-marketing.pages.dev/*",
  "  X-Robots-Tag: noindex, nofollow",
  "/*",
  "  X-Content-Type-Options: nosniff",
  "  Referrer-Policy: strict-origin-when-cross-origin",
  "  Cache-Control: public, max-age=0, must-revalidate",
];
for (const prefix of ["/_astro/", "/vite-static/assets/"])
  headers.push(
    prefix + "*",
    "  ! Cache-Control",
    "  Cache-Control: public, max-age=31536000, immutable",
  );
for (const [path, entry] of Object.entries(files)) {
  if (entry.file.endsWith(".rss"))
    redirects.push(path + " /" + entry.file + " 200");
  const custom = Object.entries(entry.headers).filter(
    ([name]) => name !== "content-type" || !entry.file.endsWith(".html"),
  );
  if (custom.length)
    headers.push(
      path,
      ...custom.map(([name, value]) => "  " + name + ": " + value),
    );
}
if (headers.filter((line) => line.startsWith("/")).length > 100)
  throw Error("Too many Pages header rules");
for (const [prefix, rule] of Object.entries(rules.prefixes))
  redirects.push(prefix + "* " + rule.to + ":splat " + rule.status);
writeFileSync("dist/_redirects", redirects.join("\n") + "\n");
writeFileSync("dist/_headers", headers.join("\n") + "\n");
if (process.env.PAGES_ENVIRONMENT === "pages-preview") {
  await previewGuard("dist");
}
const hashes = Object.fromEntries(
  list().map((file) => [
    file,
    createHash("sha256")
      .update(readFileSync("dist/" + file))
      .digest("hex"),
  ]),
);
writeFileSync("checksums.json", JSON.stringify(hashes, null, 2));
console.log("Packaged", Object.keys(files).length, "routes for Pages");
